import { RpcMethodType } from '@jbrowse/core/pluggableElementTypes'

import { adapterImplementing } from './adapterImplementing.ts'

import type { RpcExecuteArgs } from '@jbrowse/core/rpc/RpcRegistry'

// What the lines of a track's events file fold at, in bp: the haplotypes' paths
// without their small changes, from which a window over the view's bp cap is drawn.
// Undefined where the track has none. It reads the events file's header, so a view
// asks only for a window that wide.

export interface GetWalkLinesArgs {
  adapterConfig: Record<string, unknown>
}

declare module '@jbrowse/core/rpc/RpcRegistry' {
  interface RpcRegistry {
    GetWalkLines: {
      args: GetWalkLinesArgs
      return: { floor: number } | undefined
    }
  }
}

interface LinesAdapter {
  getLinesHeader(opts: {
    signal?: AbortSignal
  }): Promise<{ floor: number } | undefined>
}

export default class GetWalkLines extends RpcMethodType<'GetWalkLines'> {
  name = 'GetWalkLines' as const

  async execute(args: RpcExecuteArgs<'GetWalkLines'>) {
    const { adapter } = await adapterImplementing<LinesAdapter>(
      this.pluginManager,
      args,
      'getLinesHeader',
    )
    return adapter?.getLinesHeader({ signal: args.signal })
  }
}
