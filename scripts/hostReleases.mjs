// The hosted JBrowse release the plugin supports and is checked on. The build
// binds to the installed @jbrowse/core's names, so this is the support floor
// because `pnpm host-names` fails on an import it does not serve. jbrowse.org's
// main deploys on every jbrowse-components push and is not a release, so no
// check here waits on it.
export const HOST_RELEASES = ['v5.0.0-rc.2', 'v5.0.0-rc.4']
export const SUPPORT_FLOOR = HOST_RELEASES[0]
export const NEWEST_HOST = HOST_RELEASES.at(-1)
