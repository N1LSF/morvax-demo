import { defineConfig } from 'vite'

export default defineConfig({
  base: '/morvax-demo/',
  root: 'src',
  publicDir: '../public',
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
  server: {
    port: 3000,
    open: true,
  },
})
