// The GBZ adapter's own refusal, marked regionTooLarge so core shows it as a
// zoom-in notice, or gbz-base's when it reaches the display unwrapped
export function isNodeLimitError(error: unknown) {
  return (
    error instanceof Error &&
    (error.name === 'NodeLimitError' ||
      (error as { regionTooLarge?: unknown }).regionTooLarge === true ||
      /reads more than nodeLimit|^Subgraph size limit of \d+ nodes exceeded/.test(
        error.message,
      ))
  )
}

// Whether a walk file refused a window for what it would read of it, or a cut of it
export function isReadLimitError(error: unknown) {
  return (
    isNodeLimitError(error) ||
    (error instanceof Error && error.name === 'DepartureReadError')
  )
}

export function isUnzoomableNodeLimitError(
  error: unknown,
): error is Error & { bytes: number } {
  return (
    isNodeLimitError(error) &&
    error instanceof Error &&
    'zoomHelps' in error &&
    error.zoomHelps === false &&
    'bytes' in error &&
    typeof error.bytes === 'number'
  )
}

/**
 * Why the haplotype paths of an events file draw no graph of a window. There is no cut to
 * draw in its place, so it is marked regionTooLarge: core shows it as a notice, and the
 * track takes its next narrower cut
 */
export class LinesRefusedError extends Error {
  override name = 'LinesRefusedError'
  readonly regionTooLarge = true

  constructor(reason: string) {
    super(
      `No graph is drawn here: ${reason}. A narrower region or fewer haplotypes may draw.`,
    )
  }
}

export function isLinesRefusedError(error: unknown) {
  return error instanceof Error && error.name === 'LinesRefusedError'
}

export class DrawLimitError extends Error {
  override name = 'DrawLimitError'
}

export function isDrawLimitError(error: unknown) {
  return error instanceof DrawLimitError
}
