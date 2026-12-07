import { defineConfig } from 'vite';
import { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { reactRouter } from '@react-router/dev/vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    reactRouter(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  css: {
    // lightningcss resolves the @custom-media breakpoints imported from @neja-digital/css (vars/breakpoints.css),
    // so the template's media queries share the library's single source: `@media (--tablet) { ... }`
    transformer: 'lightningcss',
    lightningcss: {
      drafts: { customMedia: true },
    },
  },
  optimizeDeps: {
    // Used by the root route. Without this Vite discovers it late and re-optimizes while the page is loaded,
    // which leaves the browser with mismatched cached modules
    include: ['react-cookie-manager'],
  },
});
