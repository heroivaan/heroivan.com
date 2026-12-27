// This file also runs from the release ZIP, with only Node and Python installed.
import { createHash } from 'node:crypto'
import {
  appendFileSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  writeFileSync
} from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { latest, lineup, remoteStill, renderChannel, stillPath } from './channel.mjs'
import snapshot from './channel.json' with { type: 'json' }

const boundary = /<!-- screenings:start -->[\s\S]*?<!-- screenings:end -->/g
const read = (path) => JSON.parse(readFileSync(path, 'utf8'))

export function replaceScreenings(html, data) {
  const matches = html.match(boundary)
  if (matches?.length !== 1 || matches[0] !== renderChannel(snapshot))
    throw Error('Unrecognized portfolio release')
  return html.replace(boundary, () => renderChannel(data))
}

export async function check(scheduled, base, readChannel = latest) {
  let data
  try {
    data = await readChannel()
  } catch (err) {
    if (scheduled) throw err
    console.warn('YouTube unavailable during release. Using the verified snapshot.')
    data = snapshot
  }
  const section = renderChannel(data)
  if (scheduled) {
    const page = await fetch(base, { signal: AbortSignal.timeout(15000), cache: 'no-store' })
    if (!page.ok) throw Error('Published page returned HTTP ' + page.status)
    const html = await page.text()
    if (html.includes(section)) return null
  }
  return data
}

// Only fetch YouTube stills constructed from validated video IDs. A missing
// thumbnail must never replace a working page with a broken one.
export async function downloadStill(id, short) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) throw Error('Invalid thumbnail ID')
  const primary = remoteStill(id, short)
  for (const url of [primary, new URL('hqdefault.jpg', primary)]) {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' })
    if (!res.ok || res.headers.get('content-type')?.split(';')[0] !== 'image/jpeg') continue
    const max = 4 * 1024 * 1024
    let size = 0
    const chunks = []
    for await (const chunk of res.body) {
      size += chunk.length
      if (size > max) throw Error('Oversized thumbnail')
      chunks.push(chunk)
    }
    const jpg = Buffer.concat(chunks)
    if (size > 1024 && jpg.readUInt16BE(0) === 0xffd8 && jpg.readUInt16BE(size - 2) === 0xffd9)
      return jpg
  }
  throw Error('No thumbnail for ' + id)
}

export async function stageRelease(from, to, manifest, data, download = downloadStill) {
  const root = realpathSync(from)
  const dest = resolve(to)
  const wanted = renderChannel(data)
  const selected = lineup(data).map((v) => stillPath(v.id))
  if (!Object.hasOwn(manifest, 'index.html')) throw Error('Missing homepage')
  mkdirSync(dest)
  for (const [name, digest] of Object.entries(manifest)) {
    if (
      !/^(?:\.nojekyll|CNAME|[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*\.(?:html|css|js|png|webp|jpg|woff2|txt|xml))$/.test(
        name
      )
    )
      throw Error('Unexpected path ' + name)
    const path = resolve(root, name)
    if (!lstatSync(path).isFile() || realpathSync(path) !== path)
      throw Error('Unexpected file link ' + name)
    const bytes = readFileSync(path)
    if (createHash('sha256').update(bytes).digest('hex') !== digest)
      throw Error('File differs from approved export: ' + name)
    if (name.startsWith('reel/') && !selected.includes(name)) continue
    const target = resolve(dest, name)
    mkdirSync(dirname(target), { recursive: true })
    if (name === 'index.html') {
      const html = replaceScreenings(bytes.toString('utf8'), data)
      if (!html.includes(wanted)) throw Error('Missing video links')
      writeFileSync(target, html)
    } else writeFileSync(target, bytes)
  }
  await Promise.all(
    selected.map(async (name, i) => {
      if (Object.hasOwn(manifest, name)) return
      mkdirSync(resolve(dest, 'reel'), { recursive: true })
      const jpg = await download(lineup(data)[i].id, i > 0)
      writeFileSync(resolve(dest, name), jpg, { flag: 'wx' })
    })
  )
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { RUNNER_TEMP, GITHUB_OUTPUT, GITHUB_EVENT_NAME, PAGE_URL } = process.env
  const selection = resolve(RUNNER_TEMP, 'selection.json')
  if (process.argv[2] === 'check') {
    const data = await check(GITHUB_EVENT_NAME === 'schedule', PAGE_URL)
    if (data) writeFileSync(selection, JSON.stringify(data))
    appendFileSync(GITHUB_OUTPUT, 'publish=' + Boolean(data) + '\n')
    console.log(
      data ? 'Preparing the portfolio with the latest uploads.' : 'The featured videos are current.'
    )
  } else if (process.argv[2] === 'stage') {
    await stageRelease(
      'release',
      resolve(RUNNER_TEMP, 'site'),
      read('release/.github/approved.json'),
      read(selection)
    )
  } else throw Error('Specify check or stage')
}
