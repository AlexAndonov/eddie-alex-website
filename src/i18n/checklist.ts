// Безплатният списък „Проверете сайта си за 5 минути“ (отделна страница).
import type { Locale } from './index';

export const checklist = {
  en: {
    meta: { title: 'Check your website in 5 minutes — Summit', description: '10 things to check on your website today. Free, no email needed.' },
    title: 'Check your website in 5 minutes.',
    lead: 'Take your phone, open your website and tick what is already in place.',
    teaser: { text: '10 things you can look at today. Free, no email needed.', link: 'Open the checklist' },
    progress: '{n} of 10 in place',
    items: [
      { title: "It's clear what you offer within 5 seconds.", how: "Show the first screen to someone who doesn't know your business. Ask them what you do." },
      { title: 'The main button shows without scrolling.', how: "Open the home page on your phone and don't touch it. You should already see what to press." },
      { title: 'The phone number opens a call.', how: "Tap it on your phone. If nothing happens, people have to copy it by hand." },
      { title: 'The page opens in under 3 seconds.', how: 'Turn off Wi-Fi and open it on mobile data, the way most people see it.' },
      { title: 'There is proof from real clients.', how: 'Look for reviews with names, photos of your work or a finished project.' },
      { title: 'People know what to expect.', how: 'They should find a price, a price range or a short explanation of what happens after they contact you.' },
      { title: 'The form asks only for what you need.', how: 'A name, a contact and one question are usually enough to reply.' },
      { title: 'Enquiries actually reach you.', how: 'Send yourself a test through the form. Check your spam folder too.' },
      { title: 'Google shows the right details.', how: 'Search for your business name. Check the phone, opening hours and website link.' },
      { title: 'You can see where enquiries come from.', how: 'You should be able to say how many people visited last month and how many contacted you.' },
    ],
    endTitle: 'Start with the first box you left empty.',
    endText: "Some of these take ten minutes to fix yourself. If you'd like a second pair of eyes on the rest, we'll go through them together.",
    note: '20-minute call. No commitment at all.',
  },
  bg: {
    meta: { title: 'Проверете сайта си за 5 минути — Summit', description: '10 неща, които да проверите в сайта си още днес. Безплатно и без имейл.' },
    title: 'Проверете сайта си за 5 минути.',
    lead: 'Вземете телефона си, отворете сайта и отметнете това, което вече е наред.',
    teaser: { text: '10 неща, които може да погледнете още днес. Безплатно и без имейл.', link: 'Към списъка' },
    progress: '{n} от 10 са наред',
    items: [
      { title: 'За 5 секунди става ясно какво предлагате.', how: 'Покажете първия екран на човек, който не познава бизнеса ви. Попитайте го с какво се занимавате.' },
      { title: 'Основният бутон се вижда без скролване.', how: 'Отворете началната страница на телефона и не я пипайте. Вече трябва да виждате какво да натиснете.' },
      { title: 'Телефонният номер започва обаждане.', how: 'Натиснете го на телефона си. Ако нищо не стане, хората трябва да го преписват на ръка.' },
      { title: 'Страницата се отваря за под 3 секунди.', how: 'Изключете Wi-Fi и я отворете с мобилен интернет, както я виждат повечето хора.' },
      { title: 'Има доказателство от истински клиенти.', how: 'Потърсете отзиви с имена, снимки на ваша работа или завършен проект.' },
      { title: 'Хората знаят какво да очакват.', how: 'Трябва да намират цена, ориентировъчна цена или кратко обяснение какво следва, след като ви пишат.' },
      { title: 'Формата пита само за нужното.', how: 'Име, контакт и един въпрос обикновено стигат, за да отговорите.' },
      { title: 'Запитванията наистина стигат до вас.', how: 'Изпратете си пробно запитване през формата. Проверете и папката със спам.' },
      { title: 'Google показва верните данни.', how: 'Потърсете името на бизнеса си. Проверете телефона, работното време и линка към сайта.' },
      { title: 'Виждате откъде идват запитванията.', how: 'Трябва да може да кажете колко души са влезли миналия месец и колко от тях са ви писали.' },
    ],
    endTitle: 'Започнете от първото, което не сте отметнали.',
    endText: 'Някои от нещата се оправят за десет минути и без наша помощ. Ако искате още един поглед върху останалите, ще ги минем заедно.',
    note: '20-минутен разговор. Без никакъв ангажимент.',
  },
} satisfies Record<Locale, unknown>;
