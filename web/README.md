# LLMBridge landing page (`web/`)

The public landing page. The Starko chat widget and Starko error tracking are set up here only. The `ip/` dashboard and the `aup/` backend have neither.

## Starko

- **Chat widget:** the `widget.js` snippet in `index.html`, loaded once for the whole page.
- **Error tracking:** `@starko-one/sdk` (browser setup), initialised once in `src/main.ts` before the Vue app is created. Uncaught errors and unhandled rejections are reported automatically.
- **Source maps:** `vite.config.ts` adds `starkoVitePlugin` only when `STARKO_API_KEY` is set at build time. Without it the build is unchanged.

For readable stack traces: create a secret key in Starko (Settings → Error tracking → Secret keys, with the "Upload source maps" scope) and add it as `STARKO_API_KEY` to your build environment (your CI or hosting provider's secrets). Without it the build is unchanged and errors are still reported, with minified stack traces.
