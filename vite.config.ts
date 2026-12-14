import { defineConfig } from 'vite'
import { devtools } from '@tanstack/devtools-vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { nitro } from 'nitro/vite'

const config = defineConfig({
  resolve: { tsconfigPaths: true },
  plugins: [
    devtools(),
    tailwindcss(),
    tanstackStart(),
    viteReact(),
    // Nitro produces the deployable server: `.output` (node-server) for Docker/Coolify
    // and `.vercel/output` automatically when Vercel sets VERCEL=1.
    nitro({ compressPublicAssets: true }),
  ],
})

export default config
