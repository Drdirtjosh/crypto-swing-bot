# SwingBot v6 (Zero-Dependency Cloudflare Worker PWA)

## Why v6 Loads Instantly
- **Zero npm runtime dependencies:** Removed `ccxt` (which caused bundle bloat/build failures on Cloudflare Workers) and replaced it with a native Kraken REST + Web Crypto API client (~30 KB total bundle).
- **Graceful KV fallback:** Deploys and loads immediately even before `BOT_KV` is bound in Cloudflare Settings -> Bindings.
- **Neon `$` Home Screen Icon:** Serves a real 192x192 PNG (`/apple-touch-icon.png` and `/icon.png`) of a glowing neon green dollar sign on pure black for both iOS and Android.

## Quick Deploy
1. Upload unzipped files to GitHub.
2. Import into Cloudflare Workers & Pages -> Deploy.
3. In Cloudflare Worker -> **Settings -> Bindings**, add a KV Namespace named `BOT_KV`.
4. Open your Worker URL on your phone and tap **Share -> Add to Home Screen**.
