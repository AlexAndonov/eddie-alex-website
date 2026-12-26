// Текстовете на началната страница на двата езика, секция по секция.
import type { Locale } from './index';

export const home = {
  en: {
    meta: {
      title: 'Summit — We help you scale your business',
      description:
        "More clients, more profit. We set one clear goal together and we take care of the marketing. You don't pay us until we reach it.",
    },
    hero: {
      title: 'We help you scale your business.',
      subtitle: 'More clients, more profit.', // на нов ред
      text: "We set one clear goal together and we take care of the marketing. You don't pay us until we reach it.",
      note: '20-minute call · No commitment at all',
      strip: { label: 'What we do', items: ['Websites', 'Paid ads', 'Funnels', 'Copywriting', 'Retention'] },
      photo: 'Photo: Eddie and Alex',
    },
  },
  bg: {
    meta: {
      title: 'Summit — Помагаме ви да разраснете бизнеса си',
      description:
        'Повече клиенти, повече печалба. Заедно поставяме една ясна цел, а ние поемаме маркетинга. Не ни плащате, докато не я постигнем.',
    },
    hero: {
      title: 'Помагаме ви да разраснете бизнеса си.',
      subtitle: 'Повече клиенти, повече печалба.',
      text: 'Заедно поставяме една ясна цел, а ние поемаме маркетинга. Не ни плащате, докато не я постигнем.',
      note: '20-минутен разговор · Без никакъв ангажимент',
      strip: { label: 'С какво се занимаваме', items: ['Сайтове', 'Платена реклама', 'Фунии', 'Текстове', 'Задържане'] },
      photo: 'Снимка: Eddie и Alex',
    },
  },
} satisfies Record<Locale, unknown>;
