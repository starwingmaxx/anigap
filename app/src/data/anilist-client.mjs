const endpoint = 'https://graphql.anilist.co'
const query = `
  query ($title: String!) {
    Media(search: $title, type: ANIME, season: FALL, seasonYear: 2026) {
      id
      title { english romaji native }
      coverImage { large }
      averageScore
      popularity
      genres
      episodes
      seasonYear
    }
  }
`

function normalize(title) {
  return title.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu, '')
}

export async function lookupTitle({ title, alias }, signal) {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ query, variables: { title } }),
    signal: signal ? AbortSignal.any([signal, AbortSignal.timeout(8000)]) : AbortSignal.timeout(8000),
  })
  if (response.status === 404) return null
  if (!response.ok) {
    const error = new Error(`AniList HTTP ${response.status} ${response.statusText}`.trimEnd())
    error.status = response.status
    throw error
  }
  const payload = await response.json()
  if (payload.errors?.length) throw new Error(payload.errors[0].message)
  const media = payload.data?.Media
  const names = [title, alias].filter(Boolean).map(normalize)
  // AniList search can return a related title for a partial match.
  const matches = Object.values(media?.title ?? {}).some(name => name && names.includes(normalize(name)))
  return matches ? media : null
}
