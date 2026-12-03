import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
import { SEO_RELEASE_STATE } from './src/data/seoEnvironment.js'

if (SEO_RELEASE_STATE === 'production' && process.env.AQUABLAST_PRODUCTION_APPROVED !== 'yes') {
  throw new Error('Production SEO requires explicit launch approval.')
}

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        caseStudy: resolve(import.meta.dirname, 'case-study.html'),
        projects: resolve(import.meta.dirname, 'projects.html'),
      },
    },
  },
})
