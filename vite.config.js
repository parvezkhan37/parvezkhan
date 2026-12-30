import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import seo from './seo.config.js'

export default defineConfig({ plugins: [react(), seo()], base: '/' })
