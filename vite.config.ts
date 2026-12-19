import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  base: '/uran-al-website/',
  plugins: [react()],
})
