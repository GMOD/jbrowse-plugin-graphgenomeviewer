// Every generated block in the repo's docs, in one run: `pnpm autogen` writes
// them, `pnpm autogen --check` names each stale one and writes nothing

import { runAutogen } from '@jbrowse/autogen'

runAutogen([
  {
    name: 'config reference',
    argv: [
      'node',
      '--import',
      '@jbrowse/autogen/register',
      'scripts/autogen/configDoc.ts',
    ],
  },
])
