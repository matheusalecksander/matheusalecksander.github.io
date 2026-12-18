# Matheus Alecksander · Portfolio

Meu portfolio pessoal: a trajetória contada em scroll, projetos paralelos e estudos de caso, em português e inglês.

**No ar:** https://matheusalecksander.github.io

## Stack

- [Astro](https://astro.build) (site estático, TypeScript)
- [GSAP](https://gsap.com) e [Lenis](https://lenis.darkroom.engineering) para as animações e o scroll
- Deploy no GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)

## Rodando localmente

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # astro check + build em dist/
npm test         # testes (node --test)
```

## Estrutura

```
src/
├── components/   seções da home (hero, capítulos da trajetória, projetos, contato)
├── i18n/
│   ├── ui.ts       textos da home em PT e EN
│   ├── case.ts     estudos de caso
│   └── locale.ts   idiomas e escolha automática pelo navegador
├── layouts/      layout base (meta tags, Open Graph, hreflang)
├── pages/
│   ├── index.astro           raiz: redireciona para /pt/ ou /en/
│   └── [lang]/[slug]/        página de cada estudo de caso
└── styles/       CSS global
public/           currículos em PDF, imagens de prévia e favicon
```

## Idiomas

As rotas são `/pt/` e `/en/`. A raiz escolhe o idioma pela preferência salva no seletor ou, se não houver, pelo idioma do navegador (inglês como padrão). Todo texto novo entra nos dois idiomas em `src/i18n/`.

## Adicionando um estudo de caso

1. Escreva o case em PT e EN em `src/i18n/case.ts` e registre em `cases` com um slug (ex.: `devteam`). A página `/<idioma>/<slug>/` é gerada sozinha.
2. Aponte para ele: num projeto de `ui.ts`, com `case: '<slug>'` e `caseLabel`, ou com um link direto num capítulo da trajetória.
