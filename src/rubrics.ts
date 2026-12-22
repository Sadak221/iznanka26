export const RUBRICS = {
  razbor:   { path: 'razbory',  name: 'Разборы',           short: 'Разбор',    desc: 'Большие материалы о том, что происходит с краем и почему.' },
  proverka: { path: 'proverka', name: 'Проверка',          short: 'Проверка',  desc: 'Проверяем заявления ставропольских чиновников по первоисточникам.' },
  cifra:    { path: 'cifra',    name: 'Цифра недели',      short: 'Цифра',     desc: 'Одна цифра из статистики, документов или заявлений и что за ней стоит.' },
  voyna:    { path: 'voyna',    name: 'Война и край',      short: 'Война',     desc: 'Атаки беспилотников на Ставрополье и погибшие жители края.' },
  ceny:     { path: 'ceny',     name: 'Цены',              short: 'Цены',      desc: 'Сколько стоит жизнь на Ставрополье: продукты, бензин, ЖКХ, проезд.' },
  puls:     { path: 'puls',     name: 'Пульс бизнеса',     short: 'Бизнес',    desc: 'Закрытия, банкротства, кредиты: что происходит с бизнесом края.' },
  korotko:  { path: 'korotko',  name: 'Коротко',           short: 'Коротко',   desc: 'Главное за день по краю: несколько заметок, у каждой ссылка на источник.' },
  nedelya:  { path: 'nedelya',  name: 'Неделя на изнанке', short: 'Неделя',    desc: 'Главное за неделю коротко и со ссылками.' },
} as const;
export type RubricKey = keyof typeof RUBRICS;
export const RUBRIC_KEYS = Object.keys(RUBRICS) as RubricKey[];
export const url = (p: { id: string; data: { rubric: RubricKey } }) => `/${RUBRICS[p.data.rubric].path}/${p.id}/`;
// длина самого длинного слова: по ней CSS уменьшает заголовок, чтобы слово не вылезло за экран
export const longestWord = (t: string) => Math.max(...t.split(/[\s-]+/).map(w => w.length));
export const ruDate = (d: Date) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }).replace(' г.', '');
