// Стълбата с услугите (началната страница).
// Сайтът (Build, Improve) се плаща като готов продукт. Маркетингът (Scale) се плаща при постигната цел.
import type { Locale } from './index';

export const services = {
  en: {
    title: "We start where your business is ",
    highlight: 'right now.',
    allLink: 'All services & packages',
    step: (n: number) => `Step ${n}`,
    if: 'If…',
    more: 'More',
    moreAbout: 'about',
    featured: 'Most clients start here',
    start: 'Start',
    growth: 'Growth',
    note: 'Websites are a one-off project: you pay for the finished site. Marketing is paid only when we hit the goal we set together.',
    items: [
      {
        label: 'BUILD',
        situation: "You don't have a website, or the one you have isn't working for you.",
        title: 'Build the foundation',
        highlights: ['A website built around your business', 'A clear path to a call or enquiry', 'Fast, mobile-ready, with SEO basics'],
        price: 'From €350',
        billing: 'One-off, for the finished site',
      },
      {
        label: 'IMPROVE',
        situation: 'You have a website and visitors, but few enquiries.',
        title: 'Improve your results',
        highlights: ['Audit: where you lose visitors', 'Redesign and stronger copy', 'Tracking every enquiry'],
        price: 'Fixed price',
        billing: 'Quoted after the free audit',
      },
      {
        label: 'SCALE',
        situation: 'You already have clients and want more, more predictably.',
        title: 'Accelerate growth',
        highlights: ['Paid ads and strategy', 'A funnel that converts', 'Retention and automation'],
        price: 'Pay on results',
        billing: 'Only when we hit the goal',
      },
    ],
  },
  bg: {
    title: 'Започваме оттам, където е ',
    highlight: 'бизнесът ви сега.',
    allLink: 'Всички услуги и пакети',
    step: (n: number) => `Стъпка ${n}`,
    if: 'Ако…',
    more: 'Повече',
    moreAbout: 'за',
    featured: 'Най-често започват тук',
    start: 'Начало',
    growth: 'Растеж',
    note: 'Сайтът е еднократен проект: плащате за готовия сайт. Маркетингът се плаща само когато постигнем целта, която сме поставили заедно.',
    items: [
      {
        label: 'BUILD',
        situation: 'Нямате сайт или имате, но не работи за вас.',
        title: 'Изградете основата',
        highlights: ['Сайт, изграден около бизнеса ви', 'Ясен път до обаждане или запитване', 'Бърз, за телефон, с основно SEO'],
        price: 'От €350',
        billing: 'Еднократно, за готовия сайт',
      },
      {
        label: 'IMPROVE',
        situation: 'Имате сайт и посетители, но малко запитвания.',
        title: 'Подобрете резултатите',
        highlights: ['Одит: къде губите посетителите', 'Редизайн и по-силни текстове', 'Проследяване на всяко запитване'],
        price: 'Фиксирана цена',
        billing: 'Казваме я след безплатния анализ',
      },
      {
        label: 'SCALE',
        situation: 'Вече имате клиенти и искате повече, по-предвидимо.',
        title: 'Ускорете растежа',
        highlights: ['Платена реклама и стратегия', 'Фуния, която превръща', 'Задържане и автоматизации'],
        price: 'Плащате при резултат',
        billing: 'Само когато постигнем целта',
      },
    ],
  },
} satisfies Record<Locale, unknown>;
