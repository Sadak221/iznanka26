// Атаки беспилотников на Ставропольский край с 2024 года. Источники в каждой строке.
// Статус: ok = подтверждено, part = подтверждено частично, check = нужна проверка
export const ATTACKS_UPDATED = '18 декабря 2026';
export const ATTACKS = [
  { d: '10.12.2026', where: 'Невинномысск', target: '«Невинномысский Азот»', what: 'Губернатор: атака на промзону, обломки в Михайловске, пострадавших нет', st: 'ok', src: [['Euromaidan Press','https://euromaidanpress.com/2026/12/10/two-raids-in-14-days-drones-return-to-the-russian-town-whose-azot-plant-feeds-explosives-makers-as-a-rostov-on-don-high-rise-is-damaged/']] },
  { d: '26.11.2026', where: 'Невинномысск', target: 'ГРЭС и «Азот»', what: 'Губернатор: 88 дронов, 2 пострадавших, повреждены школа и дома', st: 'ok', src: [['Вёрстка','https://verstka.media/?p=56985'],['Медуза','https://meduza.io/news/2026/11/26/ukrainskie-voennye-nanesli-udar-po-nevinnomysskoy-gres-v-stavropolskom-krae']] },
  { d: '13.10.2026', where: 'Невинномысск', target: 'нет данных', what: 'Упоминание о повреждениях, деталей нет', st: 'check', src: [['The Moscow Times','https://ru.themoscowtimes.com/2026/11/26/ukraina-atakovala-pitayushchuyu-severnyy-kavkaz-elektrostanciyu-v-stavropolskom-a812975']] },
  { d: '22.07.2026', where: 'Невинномысск', target: 'Склад Wildberries', what: 'Пожар на складе, 5 пострадавших, режим ЧС', st: 'ok', src: [['Медуза','https://meduza.io/feature/2026/07/22/ukraina-vtoroy-raz-za-nedelyu-atakovala-sklady-wildberries-na-kubani-i-stavropolie-masshtabnye-pozhary']] },
  { d: '19.07.2026', where: 'Михайловск', target: 'Нефтебазы', what: 'Губернатор: 2 очага пожара, детонация, режим ЧС', st: 'ok', src: [['Главред','https://glavred.net/world/v-stavropolskom-krae-rf-drony-atakovali-neftebazu-obyavlena-chs-10781717.html']] },
  { d: '13.07.2026', where: 'Михайловск', target: 'Нефтебаза', what: 'Пожар по данным OSINT, официально не сообщалось', st: 'check', src: [['Главред','https://glavred.net/world/v-stavropolskom-krae-rf-drony-atakovali-neftebazu-obyavlena-chs-10781717.html']] },
  { d: '09.07.2026', where: 'Хутор Вязники', target: 'Нефтебаза', what: 'Губернатор: пожар на промобъекте, пострадавших нет', st: 'ok', src: [['Mail.ru / РИА','https://news.mail.ru/incident/71568807/']] },
  { d: '16.05.2026', where: 'Невинномысск', target: '«Азот»', what: 'Губернатор: налёт отражён; на видео зарево у завода', st: 'part', src: [['Медуза','https://meduza.io/news/2026/05/16/ukrainskie-drony-atakovali-stavropolskiy-kray-po-dannym-telegram-kanalov-v-nevinnomysske-zagorelsya-himicheskiy-zavod-azot']] },
  { d: '01.04.2026', where: 'Будённовск', target: '«Ставролен»', what: 'Власти не сообщали; спутник NASA зафиксировал 3 очага', st: 'part', src: [['Радио Свобода','https://www.svoboda.org/a/bespilotniki-atakovali-neftehimicheskiy-zavod-v-stavropoljskom-krae/33722177.html']] },
  { d: '19.03.2026', where: 'Невинномысск', target: 'Промзона', what: 'Губернатор: повреждены фасады и окна, ранена женщина', st: 'ok', src: [['Mezha','https://mezha.net/eng/bukvy/drones_attacked_nevinnomyssk/']] },
  { d: '14.01.2026', where: 'Невинномысск', target: 'Промзона, «Азот»', what: 'Пожары в промзоне, школьников перевели на дистанционку', st: 'ok', src: [['Кавказский узел','https://www.eng.kavkaz-uzel.eu/articles/72826']] },
  { d: '23.12.2025', where: 'Будённовск', target: '«Ставролен»', what: 'Губернатор: возгорания в промзоне, пострадавших нет', st: 'ok', src: [['The Moscow Times','https://ru.themoscowtimes.com/2025/12/23/ukrainskie-droni-v-tretii-raz-za-god-udarili-po-odnomu-iz-krupneishih-proizvoditelei-polietilena-v-rossii-a183475']] },
  { d: '04.12.2025', where: 'Невинномысск', target: '«Азот»', what: 'Упоминание атаки, деталей нет', st: 'check', src: [['The Moscow Times','https://ru.themoscowtimes.com/2026/05/16/droni-vsu-atakovali-odin-iz-krupneishih-v-rossii-zavodov-po-proizvodstvu-komponentov-dlya-vzrivchatki-a195465']] },
  { d: '12.11.2025', where: 'Будённовск', target: '«Ставролен»', what: 'Губернатор: обломки вызвали возгорание в промзоне', st: 'ok', src: [['Kyiv Post','https://www.kyivpost.com/uk/post/64085']] },
  { d: '29.10.2025', where: 'Будённовск', target: '«Ставролен»', what: 'Заявлено ВСУ, власти края не сообщали', st: 'check', src: [['Факты','https://fakty.com.ua/ru/svit/20251112-urazheno-zavod-stavrolen-u-budonnovsku-genshtab/']] },
  { d: '12.08.2025', where: 'Ставрополь', target: '«Монокристалл»', what: 'Губернатор подтвердил атаку, выбиты стёкла в соцобъекте', st: 'ok', src: [['Kyiv Post','https://www.kyivpost.com/uk/amp/post/57967']] },
  { d: '26.07.2025', where: 'Ставрополь', target: '«Сигнал»', what: 'Губернатор: попадания в промобъекты, небольшой пожар', st: 'ok', src: [['Zaxid','https://zaxid.net/bezpilotniki_atakuvali_zavod_z_virobnitstva_rebiv_u_stavropoli_n1615609']] },
  { d: '25.07.2025', where: 'Невинномысск', target: '«Азот»', what: 'Губернатор: 37 сбитых; Минобороны: 5 над краем', st: 'ok', src: [['Медуза','https://meduza.io/news/2025/07/25/ukrainskie-drony-udarili-po-nevinnomyssku-v-stavropolie-tselyu-ataki-stal-himicheskiy-kombinat-azot']] },
  { d: '14.06.2025', where: 'Невинномысск', target: 'Промзона, «Азот»', what: 'Губернатор: обломки в промзоне, 1 пострадавший', st: 'ok', src: [['Mail.ru','https://news.mail.ru/incident/66564679/']] },
  { d: '02.05.2025', where: 'Село Московское', target: 'Воинская часть', what: 'Губернатор: падение фрагментов, пострадавших нет', st: 'part', src: [['Радио Свобода','https://www.svoboda.org/a/drony-atakovali-voinskuyu-chastj-kosmicheskoy-razvedki-v-stavropoljskom-krae-utverzhdayut-v-kieve/33402904.html']] },
  { d: '01.11.2024', where: 'Светлоград', target: 'Нефтебаза', what: 'Губернатор: дрон упал на нефтебазу, пострадавших нет', st: 'ok', src: [['Медиазона','https://zona.media/news/2024/11/01/neftebaza']] },
  { d: '04.07.2024', where: 'Село Московское', target: 'Воинская часть', what: 'Губернатор: 2 дрона упали, инфраструктура не пострадала', st: 'part', src: [['Радио Свобода','https://www.svoboda.org/a/bespilotniki-atakovali-stavropoljskiy-kray-tseljyu-mogla-bytj-voyskovaya-chastj/33021358.html']] },
] as const;
export const DEAD = {
  updated: '16 декабря 2026',
  rows: [
    { n: '7 262', who: '«Важные истории»', how: 'Записи ЗАГС о смертях из утёкшей базы Росстата, 24.02.2022–28.09.2026', href: 'https://istories.media/war-map/region/07/' },
    { n: '4 378', who: '«Медиазона» и Би-би-си', how: 'Поимённо, у каждого имени есть источник. Счётчик на 16.12.2026', href: 'https://200.zona.media/%D0%A1%D1%82%D0%B0%D0%B2%D1%80%D0%BE%D0%BF%D0%BE%D0%BB%D1%8C%D1%81%D0%BA%D0%B8%D0%B9_%D0%BA%D1%80%D0%B0%D0%B9/' },
    { n: '992', who: 'Официальные сообщения', how: 'Губернатор и главы округов. Подсчёт «Кавказского узла» на 06.12.2026', href: 'https://www.kavkaz-uzel.ru/articles/428960' },
  ],
};
