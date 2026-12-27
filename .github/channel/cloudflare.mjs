import { readFileSync, writeFileSync } from 'node:fs'
import { stageRelease } from './channel-refresh.mjs'
import snapshot from './channel.json' with { type: 'json' }

// Cloudflare Pages runs this from the root of the public release repository.
const approved = JSON.parse(readFileSync('.github/approved.json', 'utf8'))
await stageRelease('.', 'site', approved, snapshot)
writeFileSync('site/_headers', `/*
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
`)
console.log('Staged the approved portfolio for Cloudflare Pages')
