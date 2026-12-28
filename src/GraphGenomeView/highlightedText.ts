import { panSNHaplotype } from '@jbrowse/bandage-core/pansn'

// How many of the walks a picker lists are highlighted. A haplotype has a walk for
// each of its contigs, as many over a whole chromosome, so they are counted as
// haplotypes only where each has one
export function highlightedText(
  picked: number,
  choices: readonly { name: string }[],
) {
  const haplotypes = new Set(
    choices.map(({ name }) => panSNHaplotype(name) ?? name),
  )
  return `${picked} of ${choices.length} ${haplotypes.size < choices.length ? 'contigs' : 'haplotypes'}`
}
