import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds directly into the Spring Boot app's static resources folder,
// under /js/ so the bundle stays reachable through SecurityConfig's
// existing "/js/**" permitAll rule (login/register pages need it
// before the user is authenticated). Nothing in SecurityConfig is
// changed - the build just targets a path it already allows.
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: '../restaurant/src/main/resources/static',
    emptyOutDir: false, // keep existing static/videos, style.css etc. intact
    rollupOptions: {
      output: {
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: (assetInfo) =>
          assetInfo.name && assetInfo.name.endsWith('.css')
            ? 'js/app.css'
            : 'js/[name][extname]'
      }
    }
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:8080',
      '/login': 'http://localhost:8080',
      '/logout': 'http://localhost:8080',
      '/register': 'http://localhost:8080',
      '/videos': 'http://localhost:8080'
    }
  }
})
