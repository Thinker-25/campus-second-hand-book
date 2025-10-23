import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
export default defineConfig({
   resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
       // '@': path.resolve(__dirname, './src')
    }
  },
  plugins: [vue()],
  server: {
    port: 3000,
    open: true,
    host: true,
    browser: 'chrome',
    
    proxy: {
      '/api': {
        ws: true,
        target: 'http://127.0.0.1:5000',
      
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      },
      // 新增Google Fonts代理配置
      '/fonts': {
        target: 'http://fonts.googleapis.com',  // 使用HTTP协议
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/fonts/, '')
      }
    }
  },
})
