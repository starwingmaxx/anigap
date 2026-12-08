import seed from './seed.json'

export const { sources, season, updated } = seed
export const gapScale = 18
export const directionLabel = {
  'ac-favoured': 'Anime Corner favoured',
  'at-favoured': 'Anime Trending favoured',
  aligned: 'Aligned',
}

export function gapFor(ac, at) {
  // An unknown rank uses its seed window edge + 1 for scoring only.
  // Keep actual ranks separately so the UI never reports the proxy as a rank.
  const rankAC = ac ?? sources.ac.window + 1
  const rankAT = at ?? sources.at.window + 1
  const gap = Math.abs(rankAC - rankAT)
  const direction = gap <= 2 ? 'aligned' : rankAC < rankAT ? 'ac-favoured' : 'at-favoured'
  return { gap, gapScore: Math.min(100, Math.round(gap / gapScale * 100)), direction }
}

export function loadRankings() {
  return seed.titles.map(title => ({ ...title, ...gapFor(title.ac, title.at) }))
}

export function compareGap(a, b) {
  return b.gapScore - a.gapScore ||
    Math.min(a.ac ?? Infinity, a.at ?? Infinity) - Math.min(b.ac ?? Infinity, b.at ?? Infinity)
}

export function compareRank(source) {
  return (a, b) => (a[source] ?? Infinity) - (b[source] ?? Infinity) || compareGap(a, b)
}
