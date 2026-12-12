import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    //vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url))
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './tests/setup.js',
    testTimeout: 10000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'lcov'],
      reportsDirectory: './coverage',
      include: [
        'src/services/**/*.js',
        'src/stores/**/*.js',
        'src/composables/**/*.js',
        'src/utils/**/*.js',
        'src/config/**/*.js',
        'src/validation/**/*.js',
        'src/router/**/*.js',
        'src/constants/**/*.js'
      ],
      exclude: [
        'src/main.js',
        'src/**/*.vue'
      ]
    }
  }
})
