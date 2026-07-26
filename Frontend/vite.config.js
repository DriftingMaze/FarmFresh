import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/auth': 'http://localhost:5000',
      '/products': 'http://localhost:5000',
      '/orders': 'http://localhost:5000',
      '/payment': 'http://localhost:5000',
      '/uploads': 'http://localhost:5000'
    }
  }
});
