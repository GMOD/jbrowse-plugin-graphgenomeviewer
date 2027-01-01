import { el } from '@jbrowse/bandage-core/el'
import { render } from '@testing-library/react'

import ElTree from './ElTree'

test('a core element tree renders with its SVG attributes and test ids', () => {
  const { container } = render(
    <svg>
      <ElTree
        el={el(
          'g',
          { class: 'bar', 'data-testid': 'graph-bar' },
          el('rect', { x: 2, 'stroke-width': 1.5 }),
          el('text', { 'text-anchor': 'middle' }, 'pass 1'),
        )}
      />
    </svg>,
  )
  const g = container.querySelector('[data-testid="graph-bar"]')!
  expect(g.getAttribute('class')).toBe('bar')
  expect(g.querySelector('rect')!.getAttribute('stroke-width')).toBe('1.5')
  expect(g.querySelector('text')!.getAttribute('text-anchor')).toBe('middle')
  expect(g.textContent).toBe('pass 1')
})
