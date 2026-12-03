// Every generated block in the repo's docs, in one run: `pnpm autogen` writes
// them, `pnpm autogen --check` names each stale one and writes nothing

import { runAutogen } from './autogen/lib.ts'

runAutogen([
  {
    name: 'config reference',
    argv: [
      'node',
      '--import',
      './scripts/autogen/lib.ts',
      'scripts/autogen/configDoc.ts',
    ],
  },
])
