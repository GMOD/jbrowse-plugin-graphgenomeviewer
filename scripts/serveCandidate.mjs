// Answers a hosted JBrowse's requests for this plugin with the local dist/, on
// the page and on every worker it starts, so a real shipped config loads the
// candidate instead of what jbrowse.org serves. Shared by host-compat-probe.mjs.
// `fixtures` maps a path on the host to a local directory, served the same
// way, so a figure can draw local data on a hosted JBrowse. `documents` maps a
// path on the host to a JSON value served in its place. With no dist
// (undefined), the host loads the published plugin.
//
// serveCandidate(page) returns the candidate files it has fulfilled, so a
// caller can tell a host that loaded the candidate from one that fetched the
// plugin from a url this never intercepted.
import fs from 'node:fs'
import path from 'node:path'

// Where a hosted config names the bundle: the store's versioned path, or the
// demos path older configs still carry.
const DEMOS_PATH = '/demos/graphgenomeviewer/'
const STORE_PATH =
  /\/plugins\/jbrowse-plugin-graphgenomeviewer\/[^/]+\/dist\/(.*)$/

export const ENTRY = 'jbrowse-plugin-graphgenomeviewer.esm.js'

function distRelative(pathname) {
  const demos = pathname.indexOf(DEMOS_PATH)
  return demos === -1
    ? STORE_PATH.exec(pathname)?.[1]
    : pathname.slice(demos + DEMOS_PATH.length)
}

const CONTENT_TYPES = {
  '.js': 'application/javascript',
  '.json': 'application/json',
}

// The file a fixture route names, sliced to the Range a sqlite or tabix
// reader asks for
function fixtureResponse(file, range) {
  const bytes = fs.readFileSync(file)
  const headers = [
    {
      name: 'Content-Type',
      value: CONTENT_TYPES[path.extname(file)] ?? 'application/octet-stream',
    },
    { name: 'Access-Control-Allow-Origin', value: '*' },
    { name: 'Accept-Ranges', value: 'bytes' },
  ]
  const [, from, to] = /bytes=(\d+)-(\d*)/.exec(range ?? '') ?? []
  if (from === undefined) {
    return { responseCode: 200, responseHeaders: headers, body: bytes }
  }
  const start = Number(from)
  const end = Math.min(to ? Number(to) : bytes.length - 1, bytes.length - 1)
  return {
    responseCode: 206,
    responseHeaders: [
      ...headers,
      { name: 'Content-Range', value: `bytes ${start}-${end}/${bytes.length}` },
    ],
    body: bytes.subarray(start, end + 1),
  }
}

export function candidateServer(distDir, fixtures = {}, documents = {}) {
  // The whole dist, by the path under the plugin's url: the entry imports its
  // code-split chunks by their own hashed names, and answering those with the
  // entry would fail in a way that reads as a host incompatibility.
  function candidateFile(url) {
    const { pathname } = new URL(url)
    return distDir !== undefined && pathname.endsWith('.js')
      ? distRelative(pathname)
      : undefined
  }

  function fixtureFile(url) {
    const { pathname } = new URL(url)
    for (const [prefix, dir] of Object.entries(fixtures)) {
      if (pathname.startsWith(prefix)) {
        const file = path.join(dir, pathname.slice(prefix.length))
        return fs.existsSync(file) ? file : undefined
      }
    }
    return undefined
  }

  function respond(request) {
    const document = documents[new URL(request.url).pathname]
    if (document !== undefined) {
      return {
        responseCode: 200,
        responseHeaders: [
          { name: 'Content-Type', value: 'application/json' },
          { name: 'Access-Control-Allow-Origin', value: '*' },
        ],
        body: JSON.stringify(document),
      }
    }
    const fixture = fixtureFile(request.url)
    if (fixture) {
      const range = Object.entries(request.headers).find(
        ([name]) => name.toLowerCase() === 'range',
      )?.[1]
      return fixtureResponse(fixture, range)
    }
    const candidate = candidateFile(request.url)
    if (candidate === undefined) {
      return undefined
    }
    // a file the dist lacks is a 404, never the published one: a run beside a
    // rebuild of dist otherwise drew the published plugin and said nothing
    const file = path.join(distDir, candidate)
    const found = fs.existsSync(file)
    return {
      ...(found ? { candidate } : {}),
      responseCode: found ? 200 : 404,
      responseHeaders: [
        { name: 'Content-Type', value: 'application/javascript' },
        { name: 'Access-Control-Allow-Origin', value: '*' },
      ],
      body: found ? fs.readFileSync(file) : '',
    }
  }

  // Fetch patterns on each target's own session rather than
  // page.setRequestInterception, which pauses every request including the RPC
  // worker's and never resumes those. The worker imports the plugin too, for
  // the RPC methods it serves, so it gets the same interception.
  async function serveOn(client, where, served) {
    client.on('Fetch.requestPaused', async ({ requestId, request }) => {
      try {
        const response = respond(request)
        if (response === undefined) {
          await client.send('Fetch.continueRequest', { requestId })
          return
        }
        const { candidate, body, ...fulfilled } = response
        await client.send('Fetch.fulfillRequest', {
          requestId,
          ...fulfilled,
          body: Buffer.from(body).toString('base64'),
        })
        if (candidate !== undefined) {
          served.push({ file: candidate, where })
        }
        if (process.env.PROBE_DEBUG) {
          console.error(`served ${request.url} to ${where}`)
        }
      } catch {
        await client
          .send('Fetch.failRequest', { requestId, errorReason: 'Failed' })
          .catch(() => {})
      }
    })
    await client.send('Fetch.enable', {
      patterns: [
        { urlPattern: `*${DEMOS_PATH}*` },
        { urlPattern: '*/plugins/jbrowse-plugin-graphgenomeviewer/*' },
        ...[...Object.keys(fixtures), ...Object.keys(documents)].map(
          prefix => ({ urlPattern: `*${prefix}*` }),
        ),
      ],
    })
  }

  return async function serveCandidate(page) {
    const served = []
    page.on('workercreated', worker => {
      serveOn(worker.client, `worker ${worker.url()}`, served).catch(() => {})
    })
    await serveOn(await page.createCDPSession(), 'page', served)
    return served
  }
}
