import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

// Khai báo lại __dirname tương thích với ES Module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Cấu hình ký tự @ trỏ tới thư mục src
      '@': path.resolve(__dirname, './src'),
    },
  },
});