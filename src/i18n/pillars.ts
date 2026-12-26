// Как работим (началната страница): проучване → 3-те неща → подобряване.
// „3“ се пише с цифра нарочно. Третото е grow, а не retain, защото не всеки бизнес има повторни покупки.
import type { Locale } from './index';

export const pillars = {
  en: {
    title: 'Growth comes down to 3 things.',
    highlight: 'We work on all of them.',
    first: {
      title: 'It starts with market research.',
      text: 'Everything we do is built on it. We find out exactly who your best client is, what they want and why they buy.',
    },
    items: [
      { title: 'Attract', text: 'The right people find you, through paid ads and free channels.' },
      { title: 'Convert', text: 'More of them become clients. We work on your offer, funnel and website while we bring people in, so the interest is not wasted.' },
      { title: 'Grow', text: 'Each client is worth more to you. That can be a better package, an add-on or a reason to come back. It depends on what you sell.' },
    ],
    last: {
      title: 'Then we make it all run better.',
      text: 'We see what already works and look for ways to do more of it for less. Where it makes sense, we automate it with AI.',
    },
  },
  bg: {
    title: 'Растежът се свежда до 3 неща.',
    highlight: 'Ние работим по всички.',
    first: {
      title: 'Започваме с проучване на пазара.',
      text: 'Всичко, което правим, стъпва на него. Разбираме точно кой е най-добрият ви клиент, какво иска и защо купува.',
    },
    items: [
      { title: 'Привличане', text: 'Правилните хора ви намират, чрез платена реклама и безплатни канали.' },
      { title: 'Превръщане', text: 'Повече от тях стават клиенти. Работим по офертата, фунията и сайта, докато привличаме хора, за да не се губи интересът им.' },
      { title: 'Надграждане', text: 'Всеки клиент ви носи повече. Това може да е по-добър пакет, допълнителна услуга или причина да се върне. Зависи какво продавате.' },
    ],
    last: {
      title: 'Накрая правим така, че всичко да върви по-добре.',
      text: 'Гледаме кое вече работи и търсим как да правим повече от него с по-малко разходи. Където има смисъл, го автоматизираме с AI.',
    },
  },
} satisfies Record<Locale, unknown>;
