import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const IGNORED_TEST_LOGS = ['The tag <search> is unrecognized in this browser']

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    pool: 'vmThreads',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    restoreMocks: true,
    onConsoleLog: (log) => (IGNORED_TEST_LOGS.some((message) => log.includes(message)) ? false : undefined),
  },
})
