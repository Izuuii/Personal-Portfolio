import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import contributions from './api/contributions.js'

// Vercel serves /api in production; this does the same for `npm run dev` and `npm run preview`.
const localApi = {
  name: 'local-api',
  configureServer: (server) => { server.middlewares.use('/api/contributions', contributions) },
  configurePreviewServer: (server) => { server.middlewares.use('/api/contributions', contributions) },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), localApi],
})
