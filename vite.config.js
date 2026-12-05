import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages project site: served from /mywebpage/
  base: '/mywebpage/',
  plugins: [react()],
});
