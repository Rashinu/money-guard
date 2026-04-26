import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-dom') || id.includes('react-router')) return 'vendor';
            if (id.includes('@reduxjs') || id.includes('redux-persist') || id.includes('react-redux')) return 'redux';
            if (id.includes('chart.js') || id.includes('react-chartjs')) return 'charts';
            if (id.includes('react-hook-form') || id.includes('yup') || id.includes('@hookform')) return 'forms';
            if (id.includes('react-datepicker') || id.includes('react-toastify') || id.includes('react-loader')) return 'ui';
            return 'vendor';
          }
        },
      },
    },
  },
});
