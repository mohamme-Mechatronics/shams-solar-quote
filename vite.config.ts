// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
  vite: {
    plugins: [
      VitePWA({
        strategies: "generateSW",
        registerType: "autoUpdate",
        injectRegister: null,
        filename: "sw.js",
        outDir: "dist/client",
        manifest: false,
        devOptions: { enabled: false },
        workbox: {
          navigateFallback: null,
          additionalManifestEntries: [{"url": "/__l5e/assets-v1/866b71df-eec1-4f85-bf43-5843cbe15867/apple-touch-icon.png", "revision": null}, {"url": "/__l5e/assets-v1/d208c404-78c2-4dfa-85c3-d7e03c1d540c/favicon.ico", "revision": null}, {"url": "/__l5e/assets-v1/38557863-d87a-4d81-b5b5-58aeba1b1507/favicon.png", "revision": null}, {"url": "/__l5e/assets-v1/a0ed85b1-07d9-4f80-8086-2d6481716fe2/icon-192.png", "revision": null}, {"url": "/__l5e/assets-v1/e2169e4a-d7e6-4bcc-be6c-ad524ceb59af/icon-512.png", "revision": null}, {"url": "/__l5e/assets-v1/046663ff-f418-47c4-889c-84e53354e484/quote-header.jpg", "revision": null}, {"url": "/__l5e/assets-v1/fb8f600a-46ab-4dd3-a139-63671ec25594/quote-qr.jpg", "revision": null}, {"url": "/__l5e/assets-v1/733618d4-1f20-422f-91fb-d10ce08c92f0/brand--rafal-logo.png", "revision": null}, {"url": "/__l5e/assets-v1/7c2f8a7f-ebb0-4b72-b2ad-e44f0d936f1c/fonts--cairo-ar.woff2", "revision": null}, {"url": "/__l5e/assets-v1/6d69586a-2910-47fb-8e6e-b279e0c1c9cb/fonts--cairo-la.woff2", "revision": null}],
          globPatterns: ["**/*.{js,css,woff2,png,jpg,webp,ico,svg,webmanifest}"],
          maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
          runtimeCaching: [
            {
              urlPattern: ({ request, url }) => request.mode === "navigate" && !url.pathname.startsWith("/~oauth"),
              handler: "NetworkFirst",
              options: { networkTimeoutSeconds: 3 },
            },
            {
              urlPattern: ({ url }) => url.origin === self.location.origin && (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/__l5e/assets-v1/")),
              handler: "CacheFirst",
              options: { cacheName: "rafal-assets" },
            },
            {
              urlPattern: ({ url }) => url.origin === self.location.origin && url.pathname.endsWith(".pdf"),
              handler: "CacheFirst",
              options: { cacheName: "rafal-datasheets" },
            },
            {
              urlPattern: ({ url }) => url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com",
              handler: "CacheFirst",
              options: { cacheName: "rafal-fonts", cacheableResponse: { statuses: [0, 200] } },
            },
          ],
        },
      }),
    ],
  },
});
