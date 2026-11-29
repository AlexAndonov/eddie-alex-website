# Какво остава преди пускане

## Съдържание (от вас)
- [ ] Телефонът на Eddie — във футъра ([Footer.astro](src/components/Footer.astro)) и на [kontakt.astro](src/pages/kontakt.astro). Сега там е само номерът на Alex.
- [ ] Обща снимка на Eddie и Alex за началната страница (вертикална, 4:5).
- [ ] Отделни снимки на Eddie и Alex за „За нас“ (хоризонтални, 4:3).
- [ ] Скрийншоти на двата проекта (4:3).
- [ ] Проекти в [home.ts](src/data/home.ts): името на проекта за детски сън + текст „задача / подход / решения“ и за двата.
- [ ] „За нас“: роли, кратко представяне, история (3 абзаца) и заглавие на историята.
- [ ] Пълните имена на двамата в [privacy.astro](src/pages/privacy.astro) (нужни за GDPR).
- [ ] Капарото е сложено условно на 50% — потвърдете или сменете в [Guarantee.astro](src/components/sections/Guarantee.astro).

## Технически
- [ ] Истинският домейн в [astro.config.mjs](astro.config.mjs) (сега: eddieandalex.com). От него зависят sitemap и robots.txt.
- [ ] Хостинг (Netlify / Vercel / Cloudflare Pages) + въвеждане на `PUBLIC_WEB3FORMS_KEY` и `PUBLIC_CAL_LINK` в настройките на хостинга.
- [ ] Тестова заявка през формата на живия сайт — стига ли до имейла.
- [ ] Снимка за споделяне (OG image, 1200×630) — показва се, когато линкът се прати във Viber/Facebook/Messenger.
- [ ] След пускане: добавяне на сайта в Google Search Console и подаване на sitemap-index.xml.

## Готово
- [x] Страница 404
- [x] sitemap (автоматично при build) и robots.txt
