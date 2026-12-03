import { refusingUndeclaredKeys } from '@jbrowse/core/configuration'

import { configSpec } from './configSpec'
import { specWith, withSamples } from './specPath'
import { restoredView } from '../GraphGenomeView/modelTestSupport'
import { configSchemaFactory } from '../LinearGraphDisplay/configSchema'

test.each(['layoutMode', 'color', 'layers', 'subgraphHaplotypes'])(
  'a graph genome view snapshot holding the old %s is refused naming it',
  key => {
    expect(() => restoredView({ [key]: 'x' })).toThrow(key)
  },
)

test.each(['layoutMode', 'encoding', 'size', 'layers', 'drawing', 'key'])(
  'a display config writing the old %s slot is refused naming it',
  key => {
    expect(() =>
      refusingUndeclaredKeys(() =>
        configSchemaFactory().create({
          type: 'LinearGraphDisplay',
          displayId: 'old',
          [key]: 'x',
        }),
      ),
    ).toThrow(key)
  },
)

test.each([
  [{ layout: { mood: 'ordered' } }, 'mood'],
  [{ layout: { mode: 'sideways' } }, 'sideways'],
])(
  'a graph genome view snapshot whose spec is %j is refused naming %s',
  (spec, named) => {
    expect(() => restoredView({ spec })).toThrow(named)
  },
)

test('withSamples adds the sample table beside a facet or tube colour naming a column, and leaves any other spec as it is', () => {
  const table = { url: 'samples.tsv' }
  expect(
    withSamples({ facet: { field: 'population' } }, 'samples.tsv'),
  ).toEqual({
    facet: { field: 'population' },
    data: { samples: table },
  })
  expect(
    withSamples(
      { tubes: { encoding: { color: { field: 'population' } } } },
      'samples.tsv',
    ),
  ).toMatchObject({ data: { samples: table } })
  const own = {
    facet: { field: 'population' },
    data: { samples: { url: 'a' } },
  }
  expect(withSamples(own, 'samples.tsv')).toBe(own)
  const built = { facet: { field: 'walk' } }
  expect(withSamples(built, 'samples.tsv')).toBe(built)
  const column = { facet: { field: 'population' } }
  expect(withSamples(column, undefined)).toBe(column)
})

test('specWith writes a value at its path, unsets it with undefined and drops what that empties, and refuses what the grammar lacks', () => {
  const spec = specWith({}, ['layout', 'quality'], 3)
  expect(spec).toEqual({ layout: { quality: 3 } })
  expect(specWith(spec, ['layout', 'mode'], 'ordered')).toEqual({
    layout: { quality: 3, mode: 'ordered' },
  })
  expect(specWith(spec, ['layout', 'quality'], undefined)).toEqual({})
  expect(() => specWith(spec, ['layout', 'mode'], 'sideways')).toThrow(
    'sideways',
  )
  expect(
    specWith({}, ['facet', 'field'], 'population', 'samples.tsv'),
  ).toMatchObject({ data: { samples: { url: 'samples.tsv' } } })
})

test('configSpec reads the slots a config states, a facet column beside the sample table, and names a slot the reader refuses', () => {
  const config = configSchemaFactory().create({
    type: 'LinearGraphDisplay',
    displayId: 'spec',
    layout: { mode: 'ordered' },
    facet: { field: 'population' },
  })
  const withTable = configSpec(config, 'samples.tsv')
  expect(withTable.problems).toEqual([])
  expect(withTable.spec).toMatchObject({
    layout: { mode: 'ordered' },
    facet: { field: 'population' },
    data: { samples: { url: 'samples.tsv' } },
  })
  const without = configSpec(config)
  expect(without.spec.layout?.mode).toBe('ordered')
  expect(without.spec.facet).toBeUndefined()
  expect(without.problems.map(problem => problem.path)).toEqual(['facet.field'])
})
