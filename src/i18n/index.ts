// Езици и адреси. Английският е основен (/services), българският е под /bg (/bg/uslugi).
// Линковете в сайта минават през linker(), за да сочат винаги към страницата на текущия език.

export const locales = ['en', 'bg'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

// Адресът на всяка страница на двата езика (без водеща наклонена черта).
export const routes = {
  home: { en: '', bg: '' },
  services: { en: 'services', bg: 'uslugi' },
  process: { en: 'how-we-work', bg: 'kak-rabotim' },
  projects: { en: 'projects', bg: 'proekti' },
  about: { en: 'about', bg: 'za-nas' },
  contact: { en: 'contact', bg: 'kontakt' },
  checklist: { en: 'website-checklist', bg: 'proverka-na-saita' },
  privacy: { en: 'privacy', bg: 'privacy' }, // текстът е само на английски
} as const;
export type RouteKey = keyof typeof routes;

export const toLocale = (value: string | undefined): Locale =>
  locales.find((l) => l === value) ?? defaultLocale;

export function pathFor(key: RouteKey, locale: Locale, hash = ''): string {
  const parts = [locale === defaultLocale ? '' : locale, routes[key][locale]].filter(Boolean);
  return `/${parts.join('/')}${hash}`;
}

/** В компонент: const to = linker(Astro.currentLocale);  →  to('contact'), to('process', '#analiz') */
export const linker = (currentLocale: string | undefined) => (key: RouteKey, hash = '') =>
  pathFor(key, toLocale(currentLocale), hash);

/** Коя страница стои на този адрес (null при 404). */
export function routeFromPath(pathname: string): RouteKey | null {
  const path = pathname.replace(/\/$/, '') || '/';
  const keys = Object.keys(routes) as RouteKey[];
  return keys.find((key) => locales.some((l) => pathFor(key, l) === path)) ?? null;
}

// Текстовете на менюто.
export const navKeys = ['services', 'process', 'projects', 'about'] as const;

export const ui = {
  en: {
    nav: { services: 'Services', process: 'How we work', projects: 'Projects', about: 'About' },
    cta: 'Get a free audit',
    home: 'home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile navigation',
    menu: 'Menu',
    language: 'Language',
    skip: 'Skip to content',
  },
  bg: {
    nav: { services: 'Услуги', process: 'Как работим', projects: 'Проекти', about: 'За нас' },
    cta: 'Искам безплатен анализ',
    home: 'начало',
    mainNav: 'Основна навигация',
    mobileNav: 'Мобилна навигация',
    menu: 'Меню',
    language: 'Език',
    skip: 'Към съдържанието',
  },
} satisfies Record<Locale, unknown>;
