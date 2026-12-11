import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// GitHub Pages では https://<user>.github.io/eye-designer/ で公開されるため base を設定する
export default defineConfig({
  plugins: [react()],
  base: '/eye-designer/',
})
