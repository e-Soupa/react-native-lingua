import { Unit } from '../types/learning';
import { SPANISH_LESSONS, getLessonById } from './lessons';

export const UNITS: Unit[] = [
  // --- SPANISH UNITS ---
  {
    id: 'es-u1',
    languageId: 'spanish',
    unitNumber: 1,
    title: 'Basics & Greetings',
    description: 'Learn essential greetings, self-introductions, and practice with AI teachers.',
    icon: 'hand-wave',
    color: '#58CC02',
    lessons: [
      getLessonById('es-u1-l1')!,
      getLessonById('es-u1-l2')!,
      getLessonById('es-u1-l3')!,
    ].filter(Boolean),
  },
  {
    id: 'es-u2',
    languageId: 'spanish',
    unitNumber: 2,
    title: 'Cafe & Ordering Food',
    description: 'Order drinks, snacks, ask for the bill, and chat with local baristas.',
    icon: 'coffee',
    color: '#FF9600',
    lessons: [
      getLessonById('es-u2-l1')!,
    ].filter(Boolean),
  },
  {
    id: 'es-u3',
    languageId: 'spanish',
    unitNumber: 3,
    title: 'Travel & Asking Directions',
    description: 'Navigate streets, ask for directions, and talk to hotel concierges.',
    icon: 'compass',
    color: '#1CB0F6',
    lessons: [],
  },

  // --- FRENCH UNITS ---
  {
    id: 'fr-u1',
    languageId: 'french',
    unitNumber: 1,
    title: 'Bases et Salutations',
    description: 'Master French polite greetings, Bonjour, Merci, and meet Pierre.',
    icon: 'hand-wave',
    color: '#1CB0F6',
    lessons: [
      getLessonById('fr-u1-l1')!,
      getLessonById('fr-u1-l2')!,
    ].filter(Boolean),
  },
  {
    id: 'fr-u2',
    languageId: 'french',
    unitNumber: 2,
    title: 'Café et Restaurant',
    description: 'Order croissants, coffee, and converse at a French bistro.',
    icon: 'coffee',
    color: '#FFC800',
    lessons: [],
  },

  // --- GERMAN UNITS ---
  {
    id: 'de-u1',
    languageId: 'german',
    unitNumber: 1,
    title: 'Grundlagen & Greetings',
    description: 'Learn basic German vocabulary, greetings, and introductions.',
    icon: 'book',
    color: '#FF4B4B',
    lessons: [
      getLessonById('de-u1-l1')!,
    ].filter(Boolean),
  },
  {
    id: 'de-u2',
    languageId: 'german',
    unitNumber: 2,
    title: 'Essen und Trinken',
    description: 'Order German food, water, beer, and handle cafe payments.',
    icon: 'coffee',
    color: '#CE82FF',
    lessons: [],
  },

  // --- JAPANESE UNITS ---
  {
    id: 'ja-u1',
    languageId: 'japanese',
    unitNumber: 1,
    title: 'Greetings & Introductions',
    description: 'Master Hiragana sounds, Konnichiwa, and meet Ken Sensei.',
    icon: 'sparkles',
    color: '#CE82FF',
    lessons: [
      getLessonById('ja-u1-l1')!,
      getLessonById('ja-u1-l2')!,
    ].filter(Boolean),
  },
  {
    id: 'ja-u2',
    languageId: 'japanese',
    unitNumber: 2,
    title: 'Food & Dining Out',
    description: 'Order ramen, green tea, and interact politely in Japanese.',
    icon: 'bento',
    color: '#FF9600',
    lessons: [],
  },

  // --- CHINESE UNITS ---
  {
    id: 'zh-u1',
    languageId: 'chinese',
    unitNumber: 1,
    title: 'Pinyin & Greetings',
    description: 'Learn basic tones, Ni Hao, and simple responses.',
    icon: 'star',
    color: '#FF9600',
    lessons: [],
  },
  {
    id: 'zh-u2',
    languageId: 'chinese',
    unitNumber: 2,
    title: 'Daily Life & Food',
    description: 'Order tea, dumplings, and converse with local street vendors.',
    icon: 'home',
    color: '#58CC02',
    lessons: [],
  },
];

export const getUnitsForLanguage = (languageId: string): Unit[] => {
  return UNITS.filter(
    (unit) =>
      unit.languageId.toLowerCase() === languageId.toLowerCase() ||
      unit.id.startsWith(`${languageId.toLowerCase()}-`)
  );
};

export const getUnitById = (unitId: string): Unit | undefined => {
  return UNITS.find((unit) => unit.id === unitId);
};
