import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base so the build works from any subpath (e.g. inside a landing page).
export default defineConfig({
  base: './',
  plugins: [react()],
});
