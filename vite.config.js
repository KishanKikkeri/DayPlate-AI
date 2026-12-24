import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { createHandler } from './api/plan.js'

export default defineConfig(({mode}) => {
  const plan = createHandler(loadEnv(mode, process.cwd(), 'GEMINI_'))
  const install = server => { server.middlewares.use('/api/plan', plan) }
  return {plugins:[react(), {name:'planner', configureServer:install, configurePreviewServer:install}],
    envPrefix:'DAYPLATE_PUBLIC_',server:{fs:{deny:['.env*','*.{crt,pem}','**/.git/**']}}}
})
