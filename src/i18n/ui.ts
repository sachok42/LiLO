export type Lang = 'en' | 'lt';

export type PageRoute = '' | 'format' | 'problems' | 'when-and-where';

export const ui = {
  en: {
    brandName: 'Lithuanian Linguistics Olympiad',
    navLabel: 'Main navigation',
    nav: {
      home: 'Home',
      format: 'Format',
      problems: 'Sample Problems',
      event: 'When & Where',
    },
    defaultDescription:
      'Lithuanian Linguistics Olympiad (LiLO) — competition format, sample problems, and event details.',
    pages: {
      homeTitleSuffix: '(LiLO)',
      formatTitle: 'Competition Format — Lithuanian Linguistics Olympiad (LiLO)',
      problemsTitle: 'Sample Problems — Lithuanian Linguistics Olympiad (LiLO)',
      eventTitle: 'When & Where — Lithuanian Linguistics Olympiad (LiLO)',
    },
    hero: {
      ctaProblems: 'Try Sample Problems',
      ctaEvent: 'When & Where',
    },
    problems: {
      label: (index: number) => `Problem ${index}`,
      by: 'By',
      showSolution: 'Show official solution',
    },
    langToggle: {
      switchLabel: 'Perjungti į lietuvių kalbą',
    },
    iolFootnote: {
      text: 'Pending accreditation or confirmation of guest participation from the IOL Board.',
      backLabel: 'Back to reference',
    },
  },
  lt: {
    brandName: 'Lietuvos lingvistikos olimpiada',
    navLabel: 'Pagrindinė navigacija',
    nav: {
      home: 'Pradžia',
      format: 'Formatas',
      problems: 'Užduotys',
      event: 'Kada ir kur',
    },
    defaultDescription:
      'Lietuvos lingvistikos olimpiada (LiLO) – olimpiados formatas, pavyzdinės užduotys ir renginio informacija.',
    pages: {
      homeTitleSuffix: '(LiLO)',
      formatTitle: 'Olimpiados formatas — Lietuvos lingvistikos olimpiada (LiLO)',
      problemsTitle: 'Pavyzdinės užduotys — Lietuvos lingvistikos olimpiada (LiLO)',
      eventTitle: 'Kada ir kur — Lietuvos lingvistikos olimpiada (LiLO)',
    },
    hero: {
      ctaProblems: 'Išbandyk pavyzdines užduotis',
      ctaEvent: 'Kada ir kur vyks olimpiada',
    },
    problems: {
      label: (index: number) => `${index} užduotis`,
      by: 'Parengė',
      showSolution: 'Rodyti oficialų sprendimą',
    },
    langToggle: {
      switchLabel: 'Switch to English',
    },
    iolFootnote: {
      text: 'Laukiama IOL valdybos akreditacijos arba svečio teisių patvirtinimo.',
      backLabel: 'Grįžti į tekstą',
    },
  },
} as const;

export function getBasePath(): string {
  return import.meta.env.BASE_URL.replace(/\/$/, '');
}

export function getLocalizedHref(lang: Lang, route: PageRoute): string {
  const base = getBasePath();
  const langPrefix = `/${lang}`;
  if (!route) {
    return `${base}${langPrefix}/`;
  }
  return `${base}${langPrefix}/${route}`;
}

export function getLocalizedPath(lang: Lang, route: PageRoute): string {
  const href = getLocalizedHref(lang, route);
  return href.replace(/\/$/, '') || '/';
}
