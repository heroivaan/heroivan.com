// Pages routes only the portfolio documents here. Only the homepage accesses the channel cache.
// Redirect the stable Pages hostname. Keep deployment-specific previews accessible.
const productionPagesHost = 'heroivan.pages.dev'
const channel = 'UCeKaSelBHV14MsK1-nlOj4g'
const playlists = { long: 'UULF' + channel.slice(2), short: 'UUSH' + channel.slice(2) }
const empty = { long: [], short: [] }
const maxBytes = 512 * 1024

function titleText(title) {
  const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" }
  return title
    .replace(
      /&(amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);/g,
      (_, key) => entities[key] || String.fromCodePoint(Number(key.slice(1).replace(/^x/, '0x')))
    )
    .replace(/\s+/g, ' ')
    .trim()
}

function parseFeed(xml, kind) {
  // Read only the simple text fields in YouTube's Atom feeds. Never insert feed HTML.
  if (xml.length > maxBytes || xml.includes('<!') || !xml.trimEnd().endsWith('</feed>'))
    throw Error('Invalid Atom document')
  const [head, ...entries] = xml.split('<entry>')
  const tag = (input, name) => input.match(new RegExp('<' + name + '>([^<]*)</' + name + '>'))?.[1]
  if (
    !head.includes('xmlns="http://www.w3.org/2005/Atom"') ||
    ![channel, channel.slice(2)].includes(tag(head, 'yt:channelId')) ||
    (playlists[kind] && tag(head, 'yt:playlistId') !== playlists[kind])
  )
    throw Error('Wrong feed')
  const groups = { long: new Map(), short: new Map() }
  for (const entry of entries) {
    const id = tag(entry, 'yt:videoId')
    const title = titleText(tag(entry, 'title') || '')
    const date = tag(entry, 'published') || ''
    const published = Date.parse(date)
    if (
      tag(entry, 'yt:channelId') !== channel ||
      !/^[\w-]{11}$/.test(id || '') ||
      !title ||
      title.length > 150 ||
      !/(Z|[+-]\d\d:\d\d)$/.test(date) ||
      !Number.isFinite(published)
    )
      throw Error('Bad video')
    if (id === 'Uh_3maeHjKg') continue // Archived stream in the mixed feed.
    let slot = kind
    if (kind === 'feed') {
      const link = entry.match(/<link rel="alternate" href="([^"]+)"/)?.[1]
      if (link === 'https://www.youtube.com/shorts/' + id) slot = 'short'
      else if (link === 'https://www.youtube.com/watch?v=' + id) slot = 'long'
      else continue
    }
    groups[slot].set(id, { id, title, published })
  }
  const sorted = (group) => [...group.values()].sort((a, b) => b.published - a.published)
  return { long: sorted(groups.long), short: sorted(groups.short) }
}

async function readFeed(kind) {
  try {
    const query = kind === 'feed' ? 'channel_id=' + channel : 'playlist_id=' + playlists[kind]
    const res = await fetch('https://www.youtube.com/feeds/videos.xml?' + query, {
      headers: { 'Accept-Language': 'en', 'User-Agent': 'HeroIvan.com/1.0' },
      redirect: 'error',
      signal: AbortSignal.timeout(5000)
    })
    if (!res.ok || Number(res.headers.get('Content-Length')) > maxBytes) return empty
    return parseFeed(await res.text(), kind)
  } catch {
    return empty
  }
}

async function thumbnail(id, short) {
  for (const size of [short ? 'oardefault' : 'maxresdefault', 'hqdefault']) {
    const src = 'https://i.ytimg.com/vi/' + id + '/' + size + '.jpg'
    const res = await fetch(src, {
      method: 'HEAD',
      redirect: 'error',
      signal: AbortSignal.timeout(3500)
    })
    if (res.ok && res.headers.get('Content-Type')?.startsWith('image/jpeg')) return src
  }
  throw Error('Thumbnail not yet ready')
}

async function latest(local) {
  let [{ long }, { short }] = await Promise.all([readFeed('long'), readFeed('short')])
  if (!long.length || short.length < 2) {
    const fallback = await readFeed('feed')
    if (!long.length) long = fallback.long
    if (short.length < 2) short = fallback.short
  }
  const lineup = [long[0], short[0], short[1]]
  if (lineup.some((v) => !v) || new Set(lineup.map((v) => v.id)).size < 3)
    throw Error('Incomplete channel')
  return Promise.all(
    lineup.map(async ({ id, title }, i) => ({
      id,
      title,
      src: local.has(id) ? './reel/' + id + '.jpg' : await thumbnail(id, i > 0)
    }))
  )
}

async function refresh(cache, key, local, previous) {
  let items, delay
  try {
    items = await latest(local)
    delay = 30 * 60
  } catch {
    // A temporary YouTube error must not replace the last good lineup.
    items = previous?.items || null
    delay = 5 * 60
  }
  await cache.put(
    key,
    Response.json(
      { items, next: Date.now() + delay * 1000 },
      {
        headers: { 'Cache-Control': 'public, max-age=604800' }
      }
    )
  )
}

function render(section, items) {
  let index = 0
  const updated = section.replace(
    /<a class="screening (episode|short)"[\s\S]*?<\/a>/g,
    (link, kind) => {
      const { id, src, title } = items[index++]
      const safe = title
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
      const short = kind === 'short'
      const href = 'https://www.youtube.com/' + (short ? 'shorts/' : 'watch?v=') + id
      return link
        .replace(/href="[^"]+"/, () => 'href="' + href + '"')
        .replace(/src="[^"]+"/, () => 'src="' + src + '"')
        .replace(
          /aria-label="[^"]+"/,
          () =>
            'aria-label="Watch ' +
            safe +
            ' on YouTube' +
            (short ? ' Shorts' : '') +
            ' (opens in a new tab)"'
        )
        .replace(/<h3>[^<]*<\/h3>/, () => '<h3>' + safe + '</h3>')
    }
  )
  return index === 3 ? updated : section
}

export async function onRequest(context) {
  const url = new URL(context.request.url)
  if (url.hostname === 'www.heroivan.com' || url.hostname === productionPagesHost)
    return Response.redirect('https://heroivan.com' + url.pathname + url.search, 301)
  if (context.request.method !== 'GET' || url.pathname !== '/') return context.next()
  // The static ETag describes the packaged version, not today's selection.
  const request = new Request(context.request)
  request.headers.delete('If-None-Match')
  request.headers.delete('If-Modified-Since')
  const page = await context.next(request)
  if (page.status !== 200 || !page.headers.get('Content-Type')?.includes('text/html')) return page
  const html = await page.text()
  const segment = html.match(/<!-- screenings:start -->[\s\S]*?<!-- screenings:end -->/)?.[0]
  const headers = new Headers(page.headers)
  for (const name of ['ETag', 'Last-Modified', 'Content-Length', 'Content-Encoding'])
    headers.delete(name)
  headers.set('Cache-Control', 'no-cache')
  headers.set('X-Content-Type-Options', 'nosniff')
  headers.set('X-Frame-Options', 'SAMEORIGIN')
  headers.set('Referrer-Policy', 'strict-origin-when-cross-origin')
  headers.set('Permissions-Policy', 'microphone=(), camera=(), geolocation=()')
  try {
    const local = new Set([...segment.matchAll(/src="\.\/reel\/([\w-]{11})\.jpg"/g)].map((m) => m[1]))
    if (local.size === 3) {
      const cache = await caches.open('heroivan-channel-v1')
      const key = new Request(url.origin + '/.channel/v1/' + [...local].join('/'))
      const saved = await (await cache.match(key))?.json()
      if (!saved || saved.next <= Date.now())
        context.waitUntil(
          refresh(cache, key, local, saved).catch(() => console.warn('Channel cache write failed'))
        )
      if (saved?.items)
        return new Response(
          html.replace(segment, () => render(segment, saved.items)),
          { headers }
        )
    }
  } catch {
    // Cache unavailable or release format changed. Leave the baked-in gallery intact.
  }
  return new Response(html, { headers })
}
