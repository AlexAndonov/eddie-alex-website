// Услугите според това докъде е стигнал бизнесът (началната страница): 3 етапа.
// Без цени засега: всичко е по запитване. Маркетингът се плаща при постигната цел.
import type { Locale } from './index';

export const services = {
  en: {
    title: 'Which one sounds like you?',
    lead: 'We start where your business is right now.',
    allLink: 'All services',
    popular: 'Most businesses start here',
    note: 'Marketing is free until we reach the goal we set together. You only cover the ad budget.',
    items: [
      {
        title: 'Getting started',
        heading: "You have the skill, but no clients yet.",
        steps: ['Find your best customers', 'Build an offer they want', 'Launch a website that brings enquiries'],
        goal: 'Goal: your first enquiries',
        link: 'Start from zero',
      },
      {
        title: 'Ready to grow',
        heading: "People like what you do. You need more of them.",
        steps: ['Set one clear goal together', 'Run ads to the right people', 'Turn clicks into enquiries'],
        goal: 'Goal: more sales',
        link: 'Grow with us',
      },
      {
        title: 'Room for more',
        heading: "You're doing well, but there's more in it.",
        steps: ['Find what already works', 'Help each customer buy more', 'Bring customers back again'],
        goal: 'Goal: more from each customer',
        link: 'Get more from it',
      },
    ],
  },
  bg: {
    title: 'Къде се разпознавате?',
    lead: 'Започваме оттам, където е бизнесът ви сега.',
    allLink: 'Всички услуги',
    popular: 'Повечето бизнеси започват оттук',
    note: 'За маркетинга не плащате, докато не постигнем целта, която сме поставили заедно. Вие покривате само рекламния бюджет.',
    items: [
      {
        title: 'В началото',
        heading: "Умеете работата си, но още нямате клиенти.",
        steps: ['Намираме точните клиенти', 'Правим оферта, която искат', 'Пускаме сайт, който носи запитвания'],
        goal: 'Цел: първите ви запитвания',
        link: 'Започнете от нулата',
      },
      {
        title: 'Готови за растеж',
        heading: "Харесват работата ви. Трябват ви още клиенти.",
        steps: ['Заедно поставяме ясна цел', 'Рекламираме на точните хора', 'Кликовете стават запитвания'],
        goal: 'Цел: повече продажби',
        link: 'Растете с нас',
      },
      {
        title: 'Може и повече',
        heading: "Върви ви добре, но може и повече.",
        steps: ['Откриваме какво вече работи', 'Помагаме да купуват повече', 'Връщаме клиентите отново'],
        goal: 'Цел: повече от всеки клиент',
        link: 'Вземете повече',
      },
    ],
  },
} satisfies Record<Locale, unknown>;
