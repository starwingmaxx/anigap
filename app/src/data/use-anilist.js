import { useEffect, useState } from 'react'
import bundled from './anilist.json'
import { lookupTitle } from './anilist-client.mjs'
import { readStored, writeStored } from '../storage.js'

const key = 'anigap:anilist:fall-2026:v1'
const lifetime = 7 * 24 * 60 * 60 * 1000

function readCache() {
  const cache = readStored(key, {})
  return Object.fromEntries(Object.entries(cache).filter(([, entry]) =>
    entry && Date.now() - entry.savedAt < lifetime && entry.media !== undefined
  ))
}

export function useAniList(titles) {
  const [metadata, setMetadata] = useState(() => ({
    ...bundled.titles,
    ...Object.fromEntries(Object.entries(readCache()).map(([id, entry]) => [id, entry.media])),
  }))

  useEffect(() => {
    const controller = new AbortController()
    const cache = readCache()

    async function enrich() {
      for (const title of titles) {
        const { id } = title
        if (controller.signal.aborted) return
        if (Object.hasOwn(cache, id)) continue
        try {
          const media = await lookupTitle(title, controller.signal)
          if (controller.signal.aborted) return
          cache[id] = { savedAt: Date.now(), media }
          setMetadata(previous => ({ ...previous, [id]: media }))
          writeStored(key, cache)
        } catch {
          // Leave bundled data available when the endpoint cannot be reached.
          return
        }
      }
    }

    enrich()
    return () => controller.abort()
  }, [titles])

  return metadata
}
