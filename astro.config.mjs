import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://matheusalecksander.github.io',
  i18n: {
    defaultLocale: 'en',
    locales: ['pt', 'en'],
    // a raiz (/) tem página própria que escolhe o idioma pelo navegador
    routing: { prefixDefaultLocale: true, redirectToDefaultLocale: false },
  },
});
