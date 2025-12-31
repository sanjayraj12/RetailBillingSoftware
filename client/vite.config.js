import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'




export default defineConfig({
  plugins: [react({
    // allow JSX in .js files
    include: '**/*.{js,jsx,ts,tsx}'
  })]
})
