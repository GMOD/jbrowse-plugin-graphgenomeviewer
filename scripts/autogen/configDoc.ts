// docs/config.md's tables, from the live config schemas and their source's
// docstrings, as jbrowse-components' config pages are: a schema's `#config`
// block gives its description and examples, each slot's `#slot` block or its
// `description` what it does, and the live schema its type and default. The
// view's own props come from their `#property` blocks.

import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

import {
  getConfigurationSchemaMetadata,
  isSlotDefinitionEntry,
} from '@jbrowse/core/configuration'
import { getUnionSubtypes, isUnionType } from '@jbrowse/mobx-state-tree'
import {
  getLeadingCommentRanges,
  isCallExpression,
  isObjectLiteralExpression,
  isPropertyAssignment,
  isSpreadAssignment,
  isStringLiteral,
} from 'typescript/ast'
import { API } from 'typescript/sync'

import GbzBaseSyntenyAdapter from '../../src/GbzBaseSyntenyAdapter/configSchema.ts'
import GfaTabixAdapter from '../../src/GfaTabixAdapter/configSchema.ts'
import GfaWalksSyntenyAdapter from '../../src/GfaWalksSyntenyAdapter/configSchema.ts'
import { configSchemaFactory } from '../../src/LinearGraphDisplay/configSchema.ts'
import MinigraphBubbleAdapter from '../../src/MinigraphBubbleAdapter/configSchema.ts'
import { ggvDefaults } from '../../src/graphSpec/hostSpec.ts'
import { specPaths } from '@jbrowse/bandage-core/grammar/read'
import {
  code,
  markdownTable,
  sourceHeader,
  writeBlocks,
} from '@jbrowse/autogen'

import type { Block } from '@jbrowse/autogen'
import type { ConfigSlotDefinition } from '@jbrowse/core/configuration'
import type { IAnyType } from '@jbrowse/mobx-state-tree'
import type {
  Node,
  ObjectLiteralElementLike,
  ObjectLiteralExpression,
  SourceFile,
} from 'typescript/ast'

export const GENERATOR = 'scripts/autogen/configDoc.ts'
const FILE = 'docs/config.md'
const REPO =
  'https://github.com/GMOD/jbrowse-plugin-graphgenomeviewer/blob/main'
const CORE_SPEC =
  'https://github.com/GMOD/bandage-core/blob/main/docs/spec.md#channels'

const sourceFiles = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap(entry =>
    entry.isDirectory()
      ? sourceFiles(join(dir, entry.name))
      : /\.tsx?$/.test(entry.name) && !entry.name.includes('.test.')
        ? [join(dir, entry.name)]
        : [],
  )

const commentText = (raw: string) =>
  raw
    .replace(/^\/\*\*/, '')
    .replace(/\*\/$/, '')
    .split('\n')
    .map(line => line.replace(/^\s*\* ?/, ''))
    .join('\n')
    .trim()

// the text of a doc block, its tag lines left out
const untagged = (text: string) =>
  text
    .split('\n')
    .filter(line => !line.startsWith('#'))
    .join('\n')
    .trim()

// a doc block's markdown on one line, for a table cell: a fenced example
// becomes inline code
function oneLine(markdown: string) {
  return markdown
    .replace(/```\w*\n([\s\S]*?)```/g, (_, body: string) =>
      body
        .split('\n')
        .filter(Boolean)
        .map(line => code(line.trim()))
        .join(' or '),
    )
    .replace(/\s*\n\s*/g, ' ')
    .trim()
}

interface SchemaCall {
  file: string
  name: string | undefined
  docs: Map<string, string>
}

function parsed<T>(
  file: string,
  read: (source: SourceFile, text: string) => T,
) {
  const text = readFileSync(file, 'utf8')
  const api = new API({ cwd: process.cwd() })
  try {
    return read(api.createSourceFile(file, text).sourceFile, text)
  } finally {
    api.close()
  }
}

// the doc block on each property of each ConfigurationSchema call's slot table
const schemaCalls = (file: string) =>
  parsed(file, (source, text) => {
    const calls: SchemaCall[] = []
    const visit = (node: Node) => {
      const [first, table] = isCallExpression(node) ? node.arguments : []
      if (
        isCallExpression(node) &&
        node.expression.getText(source) === 'ConfigurationSchema' &&
        table &&
        isObjectLiteralExpression(table)
      ) {
        calls.push({
          file,
          name: first && isStringLiteral(first) ? first.text : undefined,
          docs: propertyDocs(table, text),
        })
      }
      node.forEachChild(visit)
    }
    visit(source)
    return calls
  })

const propertyName = (property: ObjectLiteralElementLike) =>
  isSpreadAssignment(property) ? undefined : property.name.getText()

function propertyDocs(table: ObjectLiteralExpression, text: string) {
  return new Map(
    table.properties.flatMap(property => {
      const ranges =
        getLeadingCommentRanges(text, property.getFullStart()) ?? []
      const doc = ranges
        .map(range => text.slice(range.pos, range.end))
        .findLast(comment => comment.startsWith('/**'))
      const name = propertyName(property)
      return doc && name ? [[name, untagged(commentText(doc))] as const] : []
    }),
  )
}

const CALLS = sourceFiles('src').flatMap(file =>
  readFileSync(file, 'utf8').includes('ConfigurationSchema(')
    ? schemaCalls(file)
    : [],
)

// the slot docs of the schema `name`, or of the one call in `file` that names
// its schema by a parameter
const docsOf = (name: string, file: string) =>
  (
    CALLS.find(call => call.name === name) ??
    CALLS.find(call => call.file === file && call.name === undefined)
  )?.docs ?? new Map<string, string>()

interface ConfigBlock {
  description: string
  examples: string[]
}

function configBlock(name: string, file: string): ConfigBlock {
  const text = readFileSync(file, 'utf8')
  const block = [...text.matchAll(/\/\*\*[\s\S]*?\*\//g)]
    .map(([comment]) => commentText(comment))
    .find(comment => comment.startsWith(`#config ${name}\n`))
  const [prose = '', ...examples] = (block ?? '').split(/^#example\s*$/m)
  return {
    description: untagged(prose),
    examples: examples.map(example => example.trim()),
  }
}

function enumValues(model: IAnyType | undefined) {
  return model && isUnionType(model)
    ? getUnionSubtypes(model).flatMap(type =>
        'value' in type && typeof type.value === 'string' ? [type.value] : [],
      )
    : []
}

function shownDefault(value: unknown) {
  const location =
    typeof value === 'object' && value !== null && 'uri' in value
      ? value.uri
      : value
  return location === undefined || location === '' ? '' : code(location)
}

const isChannel = (keys: readonly string[]) =>
  keys.includes('scale') && (keys.includes('field') || keys.includes('value'))

type Slot =
  | { kind: 'slot'; path: string; doc?: string; entry: ConfigSlotDefinition }
  | {
      kind: 'channel' | 'object'
      path: string
      doc?: string
      keys: string[]
      schema: string
    }

// every slot of a schema, a sub-schema's by its path, a channel as one
function slotsOf(schema: IAnyType, file: string, prefix = ''): Slot[] {
  const metadata = getConfigurationSchemaMetadata(schema)
  const docs = metadata
    ? docsOf(metadata.name, file)
    : new Map<string, string>()
  return Object.entries(metadata?.definition ?? {}).flatMap(
    ([key, entry]): Slot[] => {
      const path = `${prefix}${key}`
      const doc = docs.get(key)
      const inner =
        typeof entry === 'object' && !isSlotDefinitionEntry(entry)
          ? { type: entry, metadata: getConfigurationSchemaMetadata(entry) }
          : undefined
      const keys = Object.keys(inner?.metadata?.definition ?? {})
      const schemaName = inner?.metadata?.name ?? ''
      return isSlotDefinitionEntry(entry)
        ? [{ kind: 'slot', path, doc, entry }]
        : inner?.metadata && isChannel(keys)
          ? [{ kind: 'channel', path, doc, keys, schema: schemaName }]
          : inner?.metadata
            ? [
                { kind: 'object', path, doc, keys, schema: schemaName },
                ...slotsOf(inner.type, file, `${path}.`),
              ]
            : []
    },
  )
}

function slotRow(slot: Slot) {
  return slot.kind === 'slot'
    ? [
        code(slot.path),
        enumValues(slot.entry.model)
          .map(value => code(value))
          .join(', ') || code(slot.entry.type),
        shownDefault(slot.entry.defaultValue),
        oneLine(slot.doc ?? slot.entry.description ?? ''),
      ]
    : slot.kind === 'channel'
      ? [
          code(slot.path),
          `a channel: ${slot.keys.map(k => code(k)).join(', ')}`,
          '',
          `${oneLine(slot.doc ?? '')} ${
            slot.schema === 'FeatureColor'
              ? "Its keys are a gene track's; see [Gene colours](genes.md#gene-colours)"
              : `Its keys are bandage-core's; see [Channels](${CORE_SPEC})`
          }`.trim(),
        ]
      : [code(slot.path), 'an object', '', oneLine(slot.doc ?? '')]
}

const slotRows = (schema: IAnyType, file: string) =>
  slotsOf(schema, file)
    .filter(slot => slot.kind !== 'object' || slot.doc)
    .map(slotRow)

interface Documented {
  name: string
  file: string
  schema: IAnyType
}

const SCHEMAS: readonly Documented[] = [
  {
    name: 'LinearGraphDisplay',
    file: 'src/LinearGraphDisplay/configSchema.ts',
    schema: configSchemaFactory(),
  },
  {
    name: 'GfaTabixAdapter',
    file: 'src/GfaTabixAdapter/configSchema.ts',
    schema: GfaTabixAdapter,
  },
  {
    name: 'GfaWalksSyntenyAdapter',
    file: 'src/GfaWalksSyntenyAdapter/configSchema.ts',
    schema: GfaWalksSyntenyAdapter,
  },
  {
    name: 'GbzBaseSyntenyAdapter',
    file: 'src/GbzBaseSyntenyAdapter/configSchema.ts',
    schema: GbzBaseSyntenyAdapter,
  },
  {
    name: 'MinigraphBubbleAdapter',
    file: 'src/MinigraphBubbleAdapter/configSchema.ts',
    schema: MinigraphBubbleAdapter,
  },
]

function schemaBlock({ name, file, schema }: Documented): Block {
  const { description, examples } = configBlock(name, file)
  return {
    file: FILE,
    name,
    content: [
      sourceHeader({
        what: `the \`${name}\` config schema`,
        path: file,
        url: `${REPO}/${file}`,
      }),
      description,
      ...examples,
      markdownTable(
        ['Slot', 'Type', 'Default', 'What it does'],
        slotRows(schema, file),
      ),
    ].join('\n\n'),
  }
}

const DEFAULT_CASES = [
  {
    stated: 'a node layout, no `transform`',
    mode: 'force',
    bandage: false,
  },
  {
    stated: 'a node layout and a `transform` with no fold',
    mode: 'force',
    bandage: true,
  },
  {
    stated: '`layout.mode` `tubemap` or `tubemapref`',
    mode: 'tubemap',
    bandage: false,
  },
] as const

function defaultsBlock(): Block {
  const file = 'src/graphSpec/hostSpec.ts'
  return {
    file: FILE,
    name: 'GGV defaults',
    content: [
      sourceHeader({
        what: '`ggvDefaults`',
        path: file,
        url: `${REPO}/${file}`,
      }),
      markdownTable(
        ['The spec states', 'GGV adds, where the spec leaves it unset'],
        DEFAULT_CASES.map(({ stated, mode, bandage }) => [
          stated,
          code(ggvDefaults(mode, bandage)),
        ]),
      ),
    ].join('\n\n'),
  }
}

// the props of the `types.model({ ... })` calls in `file`, each with its
// initializer and its `#property` doc
const modelProps = (file: string) =>
  parsed(file, (source, text) => {
    const rows: (readonly string[])[] = []
    const visit = (node: Node) => {
      const [table] = isCallExpression(node) ? node.arguments : []
      if (
        isCallExpression(node) &&
        node.expression.getText(source) === 'types.model' &&
        table &&
        isObjectLiteralExpression(table)
      ) {
        const docs = propertyDocs(table, text)
        for (const property of table.properties) {
          const name = propertyName(property) ?? ''
          rows.push([
            code(name),
            isPropertyAssignment(property)
              ? code(property.initializer.getText(source).replace(/\s+/g, ' '))
              : '',
            oneLine(docs.get(name) ?? ''),
          ])
        }
      }
      node.forEachChild(visit)
    }
    visit(source)
    return rows
  })

function viewBlock(): Block {
  const files = [
    'src/GraphGenomeView/viewModel.ts',
    'src/GraphGenomeView/pane/paneBase.ts',
  ]
  return {
    file: FILE,
    name: 'GraphGenomeView',
    content: [
      sourceHeader({
        what: "the view's model",
        path: files[0] ?? '',
        url: `${REPO}/${files[0] ?? ''}`,
      }),
      markdownTable(
        ['Prop', 'Type', 'What it holds'],
        files.flatMap(file => modelProps(file)),
      ),
    ].join('\n\n'),
  }
}

const channelPath = (path: string) =>
  /^(.*\.encoding\.[A-Za-z]+)\./.exec(path)?.[1] ?? path

// the spec's keys a display config has no slot for, which a view's spec takes
function unslottedBlock(): Block {
  const display = SCHEMAS[0]
  const slotted = new Set(
    display
      ? slotsOf(display.schema, display.file)
          .filter(slot => slot.kind !== 'object')
          .map(slot => slot.path)
      : [],
  )
  const keys = [
    ...new Set(specPaths().map(p => channelPath(p.path.replace(/\[\]/g, '')))),
  ].filter(
    path =>
      !slotted.has(path) &&
      // a slot over the key, or, for a channel, one of its own members
      ![...slotted].some(
        slot => path.startsWith(`${slot}.`) || slot.startsWith(`${path}.`),
      ),
  )
  return {
    file: FILE,
    name: 'unslotted',
    content: keys.map(key => code(key)).join(', '),
  }
}

export const configDocBlocks = () => [
  unslottedBlock(),
  ...SCHEMAS.map(schemaBlock),
  defaultsBlock(),
  viewBlock(),
]

if (import.meta.main) {
  writeBlocks(configDocBlocks(), GENERATOR)
}
