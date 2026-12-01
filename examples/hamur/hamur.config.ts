import css from '@hamur/css';
import tailwindcss from '@tailwindcss/postcss';
import { createMdxPlugin } from 'fumadocs-mdx/bun';
import { defineConfig } from 'hamur';

export default defineConfig({
  framework: 'react',
  modules: [css],
  css: ['~/app.css'],
  cssCompilers: {
    postcss: { plugins: [tailwindcss()] },
  },
  build: {
    plugins: [createMdxPlugin()],
  },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      bodyAttrs: { class: 'flex flex-col min-h-screen' },
    },
  },
});
