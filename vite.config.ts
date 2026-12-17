import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import { tanstackRouter } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [tanstackRouter({ target: 'react', autoCodeSplitting: true }), react(), tailwindcss()],
	resolve: {
		alias: {
			'@': fileURLToPath(new URL('./src', import.meta.url)),
			'@common': fileURLToPath(new URL('./common', import.meta.url)),
			'@data': fileURLToPath(new URL('./data', import.meta.url)),
		},
	},
	server: {
		// Em desenvolvimento, /api vai para o wrangler (Pages Functions + D1 local)
		proxy: { '/api': 'http://localhost:8788' },
	},
});
