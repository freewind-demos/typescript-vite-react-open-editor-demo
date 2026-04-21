import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import OpenEditor from '@open-editor/vite'

export default defineConfig({
  plugins: [OpenEditor(), react()],
})
