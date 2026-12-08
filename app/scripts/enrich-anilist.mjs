import { readFile, writeFile, rename } from 'node:fs/promises'
import { lookupTitle } from '../src/data/anilist-client.mjs'

const seed = JSON.parse(await readFile(new URL('../src/data/seed.json', import.meta.url), 'utf8'))
const destination = new URL('../src/data/anilist.json', import.meta.url)
const temporary = new URL('../src/data/anilist.json.tmp', import.meta.url)
const { titles } = JSON.parse(await readFile(destination, 'utf8'))

for (const entry of seed.titles) {
  const { id, title } = entry
  try {
    const media = await lookupTitle(entry)
    titles[id] = media
    console.log(media ? `Matched ${title} (AniList ${media.id})` : `No AniList result for ${title}`)
  } catch (error) {
    console.error(`Stopped at "${title}": ${error.message}`)
    if (error.cause) console.error(error.cause.message)
    process.exitCode = 1
    break
  }
}

const output = JSON.stringify({ titles }, null, 2) + '\n'
if (output !== await readFile(destination, 'utf8')) {
  await writeFile(temporary, output)
  await rename(temporary, destination)
}
console.log(`Bundled AniList metadata: ${Object.values(titles).filter(Boolean).length}/${seed.titles.length} titles.`)
