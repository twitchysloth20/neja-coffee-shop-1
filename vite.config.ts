import { defineConfig, type Plugin } from 'vite';
import { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import { reactRouter } from '@react-router/dev/vite';

type TReactRouterBuildContext = { __reactRouterBuildContext?: { close: () => Promise<void> } };

/**
 * Workaround for @react-router/dev (8.5.1, still in 8.5.3): prerendering starts a `vite preview` server, which loads
 * this config again with a second reactRouter() instance. Preview counts as "serve", so that instance starts its
 * dev file watchers, and closing the preview server never stops them: `vite build` prerenders and then hangs.
 * This closes that instance's resources when the preview server closes. Remove once fixed upstream.
 */
const closeReactRouterWithPreview = (): Plugin => {
  let close: (() => Promise<void>) | undefined;

  return {
    name: 'close-react-router-with-preview',
    apply: (_, env) => Boolean(env.isPreview),
    configResolved(config) {
      close = (config as TReactRouterBuildContext).__reactRouterBuildContext?.close;
    },
    configurePreviewServer(server) {
      server.httpServer.once('close', () => void close?.());
    },
  };
};

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    reactRouter(),
    closeReactRouterWithPreview(),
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
