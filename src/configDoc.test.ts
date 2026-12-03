import { GENERATOR, configDocBlocks } from '../scripts/autogen/configDoc.ts'
import { staleFiles } from '../scripts/autogen/lib.ts'

test('docs/config.md shows the config schemas as they are: run pnpm autogen where it does not', () => {
  expect(staleFiles(configDocBlocks(), GENERATOR)).toEqual([])
})
