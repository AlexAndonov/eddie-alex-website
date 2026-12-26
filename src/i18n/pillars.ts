// Трите стълба (началната страница). „Харчат повече“ е част от третия, не отделна стъпка.
import type { Locale } from './index';

export const pillars = {
  en: {
    title: 'Growth comes down to three things.',
    highlight: 'We work on all three.', // бялата част
    step: (n: number) => `Step ${n} of 3`,
    items: [
      { title: 'Attract', text: 'The right people find you. More visibility and channels that keep bringing in new clients.' },
      { title: 'Convert', text: 'Interested people become clients. A clearer offer, stronger messages and an easier way to reach you.' },
      { title: 'Retain & grow', text: 'Clients come back, spend more each time and refer others. You get more from every client you already have.' },
    ],
  },
  bg: {
    title: 'Растежът се свежда до три неща.',
    highlight: 'Ние работим и по трите.',
    step: (n: number) => `Стъпка ${n} от 3`,
    items: [
      { title: 'Привличане', text: 'Правилните хора ви намират. Повече видимост и канали, които носят нови клиенти.' },
      { title: 'Превръщане', text: 'Интересът се превръща в клиенти. По-ясна оферта, по-силни послания и по-лесен начин да се свържат с вас.' },
      { title: 'Задържане и надграждане', text: 'Клиентите се връщат, харчат повече всеки път и ви препоръчват. Получавате повече от всеки клиент, който вече имате.' },
    ],
  },
} satisfies Record<Locale, unknown>;
