import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Add any path aliases you need here
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000, // Match your previous port
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  define: {
    // Add compatibility layer for CRA environment variables
    'process.env': {
      NODE_ENV: JSON.stringify(process.env.NODE_ENV),
      REACT_APP_API_BASE_URL: process.env.REACT_APP_API_BASE_URL || 'https://api.thedestindia.com'
    }
  },
}); 