import { describe, expect, it } from 'vitest'
import { compareGap, compareRank, gapFor, loadRankings } from './rankings.js'

describe('gap score', () => {
  it('scores the observed 18-place split at 100 and favours the lower rank', () => {
    expect(gapFor(24, 6)).toEqual({ gap: 18, gapScore: 100, direction: 'at-favoured' })
    expect(gapFor(1, 9)).toEqual({ gap: 8, gapScore: 44, direction: 'ac-favoured' })
  })

  it('uses 11 for unknown Anime Trending ranks', () => {
    expect(gapFor(3, undefined)).toEqual({ gap: 8, gapScore: 44, direction: 'ac-favoured' })
    expect(gapFor(20, undefined)).toEqual({ gap: 9, gapScore: 50, direction: 'at-favoured' })
  })

  it('uses 21 for unknown Anime Corner ranks', () => {
    expect(gapFor(null, 10)).toEqual({ gap: 11, gapScore: 61, direction: 'at-favoured' })
  })

  it('aligns differences from zero through two and caps scores over 100', () => {
    expect(gapFor(1, 1)).toEqual({ gap: 0, gapScore: 0, direction: 'aligned' })
    expect(gapFor(2, 1).direction).toBe('aligned')
    expect(gapFor(6, 8)).toEqual({ gap: 2, gapScore: 11, direction: 'aligned' })
    expect(gapFor(30, 1).gapScore).toBe(100)
  })
})

describe('seed rankings', () => {
  const titles = loadRankings()

  it('loads the full union with unique IDs, English titles, ranks and finite scores', () => {
    expect(titles).toHaveLength(22)
    expect(new Set(titles.map(title => title.id)).size).toBe(22)
    for (const title of titles) {
      expect(title.title.trim()).not.toBe('')
      expect([title.ac, title.at].some(rank => Number.isInteger(rank) && rank > 0)).toBe(true)
      expect(Number.isFinite(title.gapScore)).toBe(true)
      expect(title.gapScore).toBeGreaterThanOrEqual(0)
      expect(title.gapScore).toBeLessThanOrEqual(100)
    }
  })

  it('keeps exact cross-source ranks and leaves proxy ranks out of the seed records', () => {
    expect(titles.find(title => title.id === 'rayearth')).toMatchObject({ ac: 24, at: 6 })
    expect(titles.find(title => title.id === 'student-council').ac).toBeUndefined()
    expect(titles.find(title => title.id === 'steel-ball-run').at).toBeUndefined()
    expect(titles.find(title => title.id === 'fool-night').at).toBeUndefined()
  })

  it('sorts by score then best rank, and places unknown ranks last in source sorts', () => {
    const sorted = [...titles].sort(compareGap)
    expect(sorted[0].id).toBe('rayearth')
    expect(sorted.filter(title => title.gapScore === 44).slice(0, 3).map(title => title.id))
      .toEqual(['blue-box', 'ranma', 'steel-ball-run'])
    expect([...titles].sort(compareRank('ac')).slice(-2).map(title => title.id))
      .toEqual(['rayearth', 'student-council'])
    expect([...titles].sort(compareRank('at'))[0].id).toBe('ranma')
  })
})
