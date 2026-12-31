import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const paths = ['/ai/interview', '/chat', '/coach', '/topics', '/rag', '/rag2'];

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: Object.fromEntries(paths.map(p => ['^' + p + '(\\?|$)', 'http://localhost:8080']))
  }
});
