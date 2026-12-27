import { readFileSync, writeFileSync } from 'node:fs'
import { stageRelease } from './channel-refresh.mjs'
import snapshot from './channel.json' with { type: 'json' }

// Cloudflare Pages runs this from the root of the public release repository.
const approved = JSON.parse(readFileSync('.github/approved.json', 'utf8'))
await stageRelease('.', 'site', approved, snapshot)
writeFileSync(
  'site/_headers',
  `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: microphone=(), camera=(), geolocation=()
  X-Frame-Options: SAMEORIGIN
/assets/*
  Cache-Control: public, max-age=31536000, immutable
/motion/*
  Cache-Control: public, max-age=604800
/reel/*
  Cache-Control: public, max-age=604800
`
)
console.log('Staged the approved portfolio for Cloudflare Pages')
writeFileSync(
  'site/_routes.json',
  JSON.stringify({
    version: 1,
    include: ['/', '/commissions', '/commissions/*', '/projects/*'],
    exclude: []
  })
)

// A top-level 404 stops Pages treating the entire portfolio as a single-page app.
const display = Object.keys(approved).find((name) => name.startsWith('assets/anton-'))
writeFileSync(
  'site/404.html',
  `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex"><title>Page not found · HeroIvan</title>
<link rel="icon" href="/favicon.png"><style>
@font-face{font-family:Anton;src:url('/${display}') format('woff2');font-display:swap}
body{margin:0;background:#0a080d;color:#faf8ff;display:grid;place-content:center;min-height:100svh;text-align:center;font:1rem system-ui,sans-serif}
h1{font:400 clamp(4.5rem,17vw,13rem)/1.05 Anton,Impact,sans-serif;margin:0}
p{margin:1.4rem}a{color:#c7a3ff;text-underline-offset:.3em}a:hover{color:white}
</style></head><body><main><h1>404</h1><p>This page couldn't be found.</p>
<a href="/">Back to HeroIvan</a></main></body></html>`
)
