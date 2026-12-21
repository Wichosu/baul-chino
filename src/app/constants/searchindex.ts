export type SearchGroup = 'hsk3' | 'hsk2' | 'tools' | 'pages';

export type SearchEntry = {
  id: string;
  href: string;
  group: SearchGroup;
  // full message path, e.g. Navbar.Descriptions.HskAudios
  titleKey: string;
  descriptionKey?: string;
  // shown before the translated title: "HSK 4A · Audio"
  titlePrefix?: string;
  // bilingual on purpose: people search in either language
  keywords: string[];
};

const newHskLevels = [
  { anchor: 'hsk-1', label: 'HSK 1' },
  { anchor: 'hsk-2', label: 'HSK 2' },
  { anchor: 'hsk-3', label: 'HSK 3' },
  { anchor: 'hsk-4a', label: 'HSK 4A' },
  { anchor: 'hsk-4b', label: 'HSK 4B' },
];

const legacyAudioLevels = [
  { anchor: 'hsk-1', label: 'HSK 1' },
  { anchor: 'hsk-2', label: 'HSK 2' },
  { anchor: 'hsk-3', label: 'HSK 3' },
  { anchor: 'hsk-4a', label: 'HSK 4' },
  { anchor: 'hsk-5a', label: 'HSK 5' },
  { anchor: 'hsk-6a', label: 'HSK 6' },
];

// Hand-kept rather than generated: this is a curated map of the site, not a
// dump of every audio track. Roughly 30 rows, all static, so it ships in the
// client bundle without a search service.
export const searchEntries: SearchEntry[] = [
  {
    id: 'new-hsk-books',
    href: '/new-hsk-books-2026',
    group: 'hsk3',
    titleKey: 'Navbar.NewHskBooks2026',
    descriptionKey: 'Navbar.Descriptions.NewHskBooks2026',
    keywords: [
      'hsk 3.0',
      '2026',
      'books',
      'libros',
      'textbook',
      'workbook',
      'download',
      'descargar',
      'pdf',
    ],
  },
  {
    id: 'new-hsk-audios',
    href: '/new-hsk-audios-2026',
    group: 'hsk3',
    titleKey: 'Navbar.NewHskAudios2026',
    descriptionKey: 'Navbar.Descriptions.NewHskAudios2026',
    keywords: [
      'hsk 3.0',
      '2026',
      'audio',
      'audios',
      'listen',
      'escuchar',
      'mp3',
      'zip',
    ],
  },
  {
    id: 'new-hsk-mock-test',
    href: '/new-hsk-mock-test-2026',
    group: 'hsk3',
    titleKey: 'Navbar.NewHskMockTest2026',
    descriptionKey: 'Navbar.Descriptions.NewHskMockTest2026',
    keywords: [
      'hsk 3.0',
      '2026',
      'mock',
      'test',
      'exam',
      'examen',
      'practice',
      'practicar',
      'sample',
      'muestra',
      'speaking',
      'oral',
      'audio',
      'pdf',
    ],
  },
  ...newHskLevels.flatMap((level): SearchEntry[] => [
    {
      id: `${level.anchor}-books`,
      href: `/new-hsk-books-2026#${level.anchor}`,
      group: 'hsk3',
      titleKey: 'HomePage.Levels.Books',
      titlePrefix: level.label,
      keywords: [
        level.label.toLowerCase(),
        'level',
        'nivel',
        'books',
        'libros',
        'textbook',
        'libro',
        'workbook',
        'cuaderno',
      ],
    },
    {
      id: `${level.anchor}-audio`,
      href: `/new-hsk-audios-2026#${level.anchor}`,
      group: 'hsk3',
      titleKey: 'HomePage.Levels.Audio',
      titlePrefix: level.label,
      keywords: [
        level.label.toLowerCase(),
        'level',
        'nivel',
        'audio',
        'audios',
        'listen',
        'escuchar',
      ],
    },
  ]),

  {
    id: 'hsk-books',
    href: '/libros-hsk',
    group: 'hsk2',
    titleKey: 'Navbar.HskBooks',
    descriptionKey: 'Navbar.Descriptions.HskBooks',
    keywords: [
      'hsk 2.0',
      'legacy',
      'legado',
      'books',
      'libros',
      'download',
      'descargar',
      'pdf',
    ],
  },
  {
    id: 'hsk-audios',
    href: '/hsk-audios',
    group: 'hsk2',
    titleKey: 'Navbar.HskAudios',
    descriptionKey: 'Navbar.Descriptions.HskAudios',
    keywords: [
      'hsk 2.0',
      'legacy',
      'legado',
      'audio',
      'audios',
      'listen',
      'escuchar',
      'zip',
    ],
  },
  {
    id: 'hsk-mock-test',
    href: '/hsk-mock-test',
    group: 'hsk2',
    titleKey: 'Navbar.HskMockTest',
    descriptionKey: 'Navbar.Descriptions.HskMockTest',
    keywords: [
      'hsk 2.0',
      'legacy',
      'legado',
      'mock',
      'test',
      'exam',
      'examen',
    ],
  },
  ...legacyAudioLevels.map(
    (level): SearchEntry => ({
      id: `legacy-${level.anchor}-audio`,
      href: `/hsk-audios#${level.anchor}`,
      group: 'hsk2',
      titleKey: 'HomePage.Levels.Audio',
      titlePrefix: level.label,
      keywords: [
        level.label.toLowerCase(),
        'level',
        'nivel',
        'audio',
        'audios',
        'listen',
        'escuchar',
      ],
    })
  ),

  {
    id: 'tones',
    href: '/tones',
    group: 'tools',
    titleKey: 'Navbar.Tones',
    descriptionKey: 'Navbar.Descriptions.Tones',
    keywords: [
      'tones',
      'tonos',
      'tone',
      'tono',
      'pronunciation',
      'pronunciacion',
      'pronunciación',
      'pinyin',
      'vowels',
      'vocales',
      'neutral tone',
      'tono neutro',
    ],
  },
  {
    id: 'channels',
    href: '/canales',
    group: 'tools',
    titleKey: 'Navbar.Channels',
    descriptionKey: 'Navbar.Descriptions.Channels',
    keywords: ['youtube', 'channels', 'canales', 'video', 'videos'],
  },
  {
    id: 'anki',
    href: '/mazos-anki',
    group: 'tools',
    titleKey: 'Navbar.AnkiDecks',
    descriptionKey: 'Navbar.Descriptions.AnkiDecks',
    keywords: ['anki', 'decks', 'mazos', 'flashcards', 'tarjetas', 'vocabulary'],
  },
  {
    id: 'hanzi',
    href: '/hanzi',
    group: 'tools',
    titleKey: 'Navbar.Hanzi',
    descriptionKey: 'Navbar.Descriptions.Hanzi',
    keywords: [
      'hanzi',
      'characters',
      'caracteres',
      'stroke',
      'trazos',
      'radicals',
      'radicales',
    ],
  },
  {
    id: 'templates',
    href: '/plantillas',
    group: 'tools',
    titleKey: 'Navbar.Templates',
    descriptionKey: 'Navbar.Descriptions.Templates',
    keywords: [
      'templates',
      'plantillas',
      'writing',
      'caligrafia',
      'caligrafía',
      'paper',
    ],
  },
  {
    id: 'template-generator',
    href: '/plantillas/generador',
    group: 'tools',
    titleKey: 'Navbar.TemplateGenerator',
    descriptionKey: 'Navbar.Descriptions.TemplateGenerator',
    keywords: [
      'generator',
      'generador',
      'templates',
      'plantillas',
      'pdf',
      'custom',
    ],
  },

  {
    id: 'home',
    href: '/',
    group: 'pages',
    titleKey: 'Navbar.Home',
    descriptionKey: 'HomePage.HeroTitle',
    keywords: ['home', 'inicio', 'start', 'baul chino', 'baúl chino'],
  },
  {
    id: 'about',
    href: '/about',
    group: 'pages',
    titleKey: 'Navbar.About',
    descriptionKey: 'Navbar.Descriptions.About',
    keywords: ['about', 'acerca', 'author', 'autor', 'contact'],
  },
  {
    id: 'roadmap',
    href: '/roadmap',
    group: 'pages',
    titleKey: 'Navbar.Roadmap',
    descriptionKey: 'Navbar.Descriptions.Roadmap',
    keywords: [
      'roadmap',
      'plan',
      'done',
      'missing',
      'coming soon',
      'hecho',
      'falta',
      'proximamente',
      'próximamente',
    ],
  },
  {
    id: 'support',
    href: '/support',
    group: 'pages',
    titleKey: 'Navbar.Support',
    descriptionKey: 'Navbar.Descriptions.Support',
    keywords: ['support', 'apoyar', 'donate', 'donar', 'kofi', 'ko-fi'],
  },
];
