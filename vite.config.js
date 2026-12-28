import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import process from 'node:process'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'API_NINJAS_')

  return {
    plugins: [react()],
    server: {
      proxy: {
        '^/api/(quoteoftheday|randomquotes)(\\?|$)': {
          target: 'https://api.api-ninjas.com',
          changeOrigin: true,
          rewrite: path => path.replace(/^\/api/, '/v2'),
          headers: { 'X-Api-Key': env.API_NINJAS_KEY || '' },
          bypass(req, res) {
            if (!env.API_NINJAS_KEY) {
              res.writeHead(503, { 'Content-Type': 'application/json' })
              res.end(JSON.stringify({ error: 'missing_key' }))
              return req.url
            }
          },
        },
      },
    },
  }
})
