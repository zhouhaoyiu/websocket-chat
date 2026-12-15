import { resolve } from 'node:path'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rolldownOptions: {
      input: { index: resolve('index.html'), entry: resolve('entry.html') }
    }
  }
})
