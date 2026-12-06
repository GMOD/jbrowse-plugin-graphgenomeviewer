// What a walk file's cut left hollow, and what the spec asks to be read in
// full, as the view and its components read them: every read of the reader's
// `abridged` result and of an `unabridged` value is here, so a change to
// either is made in one place.
import {
  askedForText,
  displacedSince,
  hollowDetailsTitleText,
  hollowHaplotypes,
  hollowHoverActionText,
  hollowWalkOf,
  loadInFullText,
  missedAdviceText,
  missedText,
  notReadYetText,
  sequenceUnreadText,
  tooLargeHereText,
  unreadErrorText,
} from '@jbrowse/bandage-core/abridgedKey'
import { unabridgedOf } from '@jbrowse/bandage-core/grammar/spec'
import {
  placeholderHoverText,
  placeholderWalk,
} from '@jbrowse/bandage-core/hoverText'
import { panSNHaplotype } from '@jbrowse/bandage-core/pansn'

import type {
  AbridgedCut,
  HollowReason,
  Unabridged,
  WalkApp,
} from '@jbrowse/bandage-core/abridgedKey'
import type { GraphNode } from '@jbrowse/bandage-core/types'

export type { AbridgedCut, Unabridged, WalkApp }

// The one name a hollow walk goes by: its haplotype, which a Load reads
export const hollowLabel = (name: string) => panSNHaplotype(name) ?? name

// Whether a Load can read a hollow haplotype here, or why it cannot
export type HollowStatus = 'loadable' | 'tooLarge' | 'failed'

export interface HollowHaplotype {
  haplotype: string
  bp: number
  status: HollowStatus
}

const statusOf = ({
  loadable,
  reason,
}: {
  loadable: boolean
  reason: HollowReason
}): HollowStatus =>
  loadable ? 'loadable' : reason === 'unread' ? 'failed' : 'tooLarge'

const loadableOf = (status: HollowStatus) => status === 'loadable'
const reasonOf = (status: HollowStatus): HollowReason =>
  status === 'failed' ? 'unread' : 'size'

// Each haplotype with a hollow stretch, its bp here summed over its walks
export const hollowByHaplotype = (
  abridged: AbridgedCut | undefined,
): HollowHaplotype[] =>
  hollowHaplotypes(abridged ?? { hollow: [] }).map(held => ({
    haplotype: held.haplotype,
    bp: held.bp,
    status: statusOf(held),
  }))

// the walks a cut left hollow, by name
export const hollowWalkNames = (abridged: AbridgedCut | undefined) =>
  (abridged?.hollow ?? []).map(walk => walk.name)

// whether a cut read any walk in full
export const readsAnyInFull = (abridged: AbridgedCut | undefined) =>
  (abridged?.inFull.length ?? 0) > 0

// how many haplotypes `before` read in full that `after` leaves hollow
export const displacedCount = (
  before: AbridgedCut | undefined,
  after: AbridgedCut,
) => (before ? displacedSince(before, after).length : 0)

// What the key says of the walks asked for in full that stay hollow, the
// advice alone for the line under one of them, and whether a narrower region
// would read them
export const missedNote = (abridged: AbridgedCut | undefined, app: WalkApp) =>
  abridged && missedText(abridged, app, hollowLabel)

export function missedAdvice(abridged: AbridgedCut | undefined, app: WalkApp) {
  const missed = abridged?.missed
  return abridged && missed
    ? missedAdviceText({ ...abridged, missed }, app)
    : ''
}

export const missedForItsSize = (abridged: AbridgedCut | undefined) =>
  abridged?.missed?.zoomHelps === true

// why a walk's sequence could not be read, where that left it hollow
export function unreadError(abridged: AbridgedCut | undefined, walk: string) {
  const haplotype = hollowLabel(walk)
  return unreadErrorText(
    abridged?.unread.find(unread => hollowLabel(unread.name) === haplotype)
      ?.error,
  )
}

// A cut's result as it crosses from the worker: each unread walk's error as
// its message, where an Error may not cross
export const sentAbridged = (abridged: AbridgedCut): AbridgedCut => ({
  ...abridged,
  unread: abridged.unread.map(({ name, error }) => ({
    name,
    error: unreadErrorText(error),
  })),
})

// What a hovered hollow node says in place of a node's name and length
export const hollowHover = (
  node: GraphNode,
  abridged: AbridgedCut | undefined,
) => placeholderHoverText(node, abridged?.hollow)

// The second line of a hollow node's hover, where a Load can read its walk
export function hollowHoverAction(
  node: GraphNode,
  abridged: AbridgedCut | undefined,
) {
  const walk = placeholderWalk(node)
  const held =
    walk === undefined ? undefined : hollowWalkOf(abridged?.hollow, walk)
  return held?.loadable
    ? hollowHoverActionText(held.haplotype, 'plugin')
    : undefined
}

export const hollowTitle = (
  { haplotype, status }: HollowHaplotype,
  bp: number,
) => hollowDetailsTitleText(haplotype, bp, loadableOf(status), reasonOf(status))

// What stands where Load would for a haplotype a Load cannot read here, and
// the line under it: `advice` where it is too large, `error` where its
// sequence could not be read
export const cannotLoad = (
  { haplotype, status }: HollowHaplotype,
  advice: string,
  error: string,
) =>
  status === 'failed'
    ? { label: sequenceUnreadText(haplotype), under: error }
    : { label: tooLargeHereText(haplotype), under: advice }

// Load for a haplotype, and the line under it
export const canLoad = ({ haplotype, bp }: HollowHaplotype) => ({
  label: loadInFullText(haplotype),
  under: notReadYetText(bp),
})

// The asked-for list's entry where the spec asks for every haplotype
export const EVERY_HAPLOTYPE_TEXT = 'every haplotype'

// what a spec's data states to read in full, `auto` where it states nothing
export const statedUnabridged = unabridgedOf

export const READ_EVERY: Unabridged = true
export const READ_NONE: Unabridged = false

export const readsEvery = (unabridged: Unabridged | undefined) =>
  unabridged === READ_EVERY

// the haplotypes a spec asks for by name, in the order asked
export const askedNames = (unabridged: Unabridged | undefined) =>
  typeof unabridged === 'object' ? unabridged : []

// Whether a cut asks for walks by name, or for every one, which `auto` does
// not
export const namesWalks = (unabridged: Unabridged | undefined) =>
  readsEvery(unabridged) || askedNames(unabridged).length > 0

// The spec's list with one haplotype more, or as it is where it holds it or
// asks for every one
export const withAsked = (
  unabridged: Unabridged,
  haplotype: string,
): Unabridged =>
  readsEvery(unabridged) || askedNames(unabridged).includes(haplotype)
    ? unabridged
    : [...askedNames(unabridged), haplotype]

// The spec's list less one haplotype, or as many as fit where that leaves
// none or no haplotype is named
export function withoutAsked(
  unabridged: Unabridged,
  haplotype?: string,
): Unabridged | undefined {
  const kept = askedNames(unabridged).filter(name => name !== haplotype)
  return haplotype !== undefined && kept.length > 0 ? kept : undefined
}

// What a cut reads in full: what the spec states, and under a list or
// `auto` the walks the view itself draws the nodes of after it, which a spec
// that reads none or every one already settles
export function cutUnabridged(
  stated: Unabridged,
  wanted: readonly string[],
): Unabridged {
  const names =
    typeof stated === 'boolean'
      ? []
      : Array.from(new Set([...askedNames(stated), ...wanted]))
  return typeof stated === 'boolean'
    ? stated
    : names.length > 0
      ? names
      : 'auto'
}

// The asked-for haplotypes as the key lists them, each missed one with why,
// or every haplotype where the spec states them all
export function askedChips(
  unabridged: Unabridged,
  abridged: AbridgedCut | undefined,
): { name?: string; text: string }[] {
  const missed = abridged?.missed?.names ?? []
  return readsEvery(unabridged)
    ? [{ text: EVERY_HAPLOTYPE_TEXT }]
    : askedNames(unabridged).map(name => ({
        name,
        text: askedForText(
          name,
          missed.find(miss => miss.name === name)?.reason,
        ),
      }))
}
