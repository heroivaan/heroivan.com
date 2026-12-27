// One renderer for the local build, development preview and scheduled Pages refresh.
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { fileURLToPath } from 'node:url'
import snapshot from './channel.json' with { type: 'json' }

const escape = (text) =>
  text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
export const stillPath = (id) => 'reel/' + id + '.jpg'
export const remoteStill = (id, short) =>
  'https://i.ytimg.com/vi/' + id + '/' + (short ? 'oardefault' : 'maxresdefault') + '.jpg'
export const lineup = (data) => [data.episode, ...data.shorts]

export async function latest() {
  const { stdout } = await promisify(execFile)(
    'python3',
    ['-B', fileURLToPath(new URL('youtube.py', import.meta.url))],
    { timeout: 20000, maxBuffer: 16384 }
  )
  return JSON.parse(stdout)
}

const play =
  '<svg viewBox="0 0 12 12" fill="currentColor" shape-rendering="crispEdges" aria-hidden="true"><path d="M2 1H4V2H6V3H8V4H10V5H12V7H10V8H8V9H6V10H4V11H2Z"/></svg>'
function film(item, short, src) {
  const title = escape(item.title)
  const url = 'https://www.youtube.com/' + (short ? 'shorts/' : 'watch?v=') + item.id
  return `<a class="screening ${short ? 'short' : 'episode'}" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Watch ${title} on YouTube${short ? ' Shorts' : ''} (opens in a new tab)">
    <div class="screen-frame">
      <img loading="lazy" decoding="async" alt="" width="${short ? 1080 : 1280}" height="${short ? 1920 : 720}" src="${src}" />
      <span class="screen-play ore" aria-hidden="true">${play}</span>
    </div>
    <h3>${title}</h3>
  </a>`
}

export function renderChannel(data = snapshot, preview = false) {
  const entries = lineup(data)
  if (
    entries.length !== 3 ||
    new Set(entries.map((v) => v.id)).size !== 3 ||
    entries.some(
      (v) =>
        !/^[A-Za-z0-9_-]{11}$/.test(v.id) ||
        !v.title.trim() ||
        v.title.length > 200 ||
        !Number.isFinite(Date.parse(v.published))
    )
  )
    throw Error('Invalid HeroIvan video selection')
  const screens = entries.map((item, i) => {
    const local = !preview || lineup(snapshot).some((v) => v.id === item.id)
    return film(item, i > 0, local ? './' + stillPath(item.id) : remoteStill(item.id, i > 0))
  })
  return `<!-- screenings:start -->
  <div class="screen-wall">${screens.join('\n')}</div>
  <!-- screenings:end -->`
}

// The draft server refreshes in the background. A visitor never waits on YouTube.
let current = snapshot,
  checkedAt = 0
export function previewChannel() {
  if (Date.now() - checkedAt > 30 * 60 * 1000) {
    checkedAt = Date.now()
    latest()
      .then((data) => {
        renderChannel(data, true)
        current = data
      })
      .catch(() => console.warn('YouTube is unavailable. Keeping the last verified lineup.'))
  }
  return current
}
