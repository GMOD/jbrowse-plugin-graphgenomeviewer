import { leaderBubble } from './bubbleLeader'

import type { MinigraphBubble } from '@jbrowse/bandage-core/bubbles/bubbleLine'

const bubble = (segments: string, extra: Partial<MinigraphBubble> = {}) =>
  ({ segments, start: 0, end: 10, ...extra }) as MinigraphBubble

const outer = bubble('1,2,3,4,5,6')
const inner = bubble('2,3,4')
const source = (props: Partial<Parameters<typeof leaderBubble>[0]>) => ({
  hoveredBubble: null,
  hoveredNode: null,
  litNode: null,
  selectedNode: null,
  chosenHover: 'nodes',
  bubbles: [outer, inner],
  ...props,
})
const hovering = (id: string) => ({ hoveredNode: id, litNode: id })

test('a node in nested bubbles leads to the innermost', () => {
  expect(leaderBubble(source(hovering('3+')))).toBe(inner)
  expect(leaderBubble(source(hovering('5-')))).toBe(outer)
})

test('node names are matched as written, an s prefix included', () => {
  const named = bubble('s1,s3,s9')
  expect(leaderBubble(source({ ...hovering('s3+'), bubbles: [named] }))).toBe(
    named,
  )
  expect(leaderBubble(source({ ...hovering('3+'), bubbles: [named] }))).toBe(
    null,
  )
})

test('a hovered node wins over a hovered bubble, then the selected node', () => {
  expect(
    leaderBubble(source({ hoveredBubble: outer, ...hovering('3+') })),
  ).toBe(inner)
  expect(leaderBubble(source({ hoveredBubble: outer }))).toBe(outer)
  expect(leaderBubble(source({ ...hovering('5+'), selectedNode: '3+' }))).toBe(
    outer,
  )
  expect(leaderBubble(source({ selectedNode: '3+' }))).toBe(inner)
  expect(leaderBubble(source({}))).toBeNull()
})

test('with hover off only the selection leads', () => {
  const off = {
    chosenHover: 'off',
    hoveredBubble: outer,
    hoveredNode: null,
    litNode: null,
  }
  expect(leaderBubble(source(off))).toBeNull()
  expect(leaderBubble(source({ ...off, selectedNode: '3+' }))).toBe(inner)
})

test('a covering bubble and a node in no bubble lead nowhere', () => {
  expect(
    leaderBubble(
      source({
        ...hovering('3+'),
        bubbles: [bubble('1,3,9', { covering: true })],
      }),
    ),
  ).toBeNull()
  expect(leaderBubble(source(hovering('42+')))).toBeNull()
})
