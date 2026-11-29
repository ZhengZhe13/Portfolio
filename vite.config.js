import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Change this if your GitHub repository is not named "Portfolio".
  base: '/Portfolio/',
  plugins: [react()],
})
