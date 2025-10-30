import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'
export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      'jkc-ui': resolve(__dirname, '../packages/index.ts'),
      'jkc-ui-styles': resolve(__dirname, '../packages/styles/index.scss'),
    },
  },
})
