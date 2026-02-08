import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@agents': path.resolve(__dirname, './src/agents'),
            '@modules': path.resolve(__dirname, './src/modules'),
            '@core': path.resolve(__dirname, './src/core'),
            '@types': path.resolve(__dirname, './src/types'),
            '@utils': path.resolve(__dirname, './src/utils'),
            '@services': path.resolve(__dirname, './src/services'),
            '@ui': path.resolve(__dirname, './src/ui'),
        },
    },
    server: {
        port: 5173,
        open: true,
    },
});
