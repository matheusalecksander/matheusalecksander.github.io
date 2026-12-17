export const LOCALES = ['pt', 'en'] as const;
export type Locale = (typeof LOCALES)[number];
export const STORAGE_KEY = 'lang';

const isLocale = (v: string | null | undefined): v is Locale => v === 'pt' || v === 'en';

/** Escolha salva no seletor vence; senão, o primeiro idioma do navegador que temos; senão, inglês. */
export function pickLocale(saved: string | null, browserLangs: readonly string[]): Locale {
  if (isLocale(saved)) return saved;
  for (const lang of browserLangs) {
    const base = lang.toLowerCase().split('-')[0];
    if (isLocale(base)) return base;
  }
  return 'en';
}
