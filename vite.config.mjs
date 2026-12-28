import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import nova from 'laravel-nova-devtool'

export default defineConfig({
  plugins: [
    vue(),
    nova({
      input: 'resources/js/tool.js',
    }),
  ],
})
