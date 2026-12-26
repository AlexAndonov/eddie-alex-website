// Гаранцията — показва се на началната страница и на „Как работим“.
import type { Locale } from './index';

export const guarantee = {
  en: {
    title: "If we don't hit the goal, you don't pay us.",
    text: 'We agree on the goal before we start, so we both know exactly what counts as reaching it. Until then, the only thing you cover is the ad budget.',
    steps: ['We set one clear goal together', 'We take care of the marketing', 'You pay when we hit the goal'],
    link: 'How we work',
  },
  bg: {
    title: 'Ако не постигнем целта, не ни плащате.',
    text: 'Уточняваме целта, преди да започнем, за да е ясно и на двете страни кога е постигната. Дотогава покривате само рекламния бюджет.',
    steps: ['Заедно поставяме една ясна цел', 'Ние поемаме маркетинга', 'Плащате, когато постигнем целта'],
    link: 'Как работим',
  },
} satisfies Record<Locale, unknown>;
