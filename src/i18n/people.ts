// NEXDAN founders (BRIEF-v2). One entry per person; every field except `slug` and `name` is optional
// and the UI hides what is missing (initials avatar until a photo exists).
// NEVER invent credentials, specialties, registrations, photos or bios. Fill the TODOs only from the
// founders' own information. Slugs must match the founder routes in routes.ts.
import type { PersonProfile } from './types';

export const people: PersonProfile[] = [
  {
    slug: 'dr-wisam',
    route: 'founderWisam',
    name: { ar: 'د. وسام', en: 'Dr Wisam' }, // TODO(owner): full name in Arabic and English
    initials: { ar: 'و', en: 'W' },
    title: { ar: 'شريك مؤسس', en: 'Co-founder' },
    // TODO(owner): specialty: { ar: '', en: '' },
    // TODO(owner): scfhsNumber: '',            // SCFHS registration number, as printed on the licence
    // TODO(owner): scfhsClassification: { ar: '', en: '' },
    // TODO(owner): photo: { src: '/people/dr-wisam.webp', width: 800, height: 800, alt: { ar: '', en: '' } },
    // TODO(owner): linkedin: '',
    // TODO(owner): shortBio / bio / focus / education / experience, in his own words
  },
  {
    slug: 'dr-abdul-rahman',
    route: 'founderAbdulRahman',
    name: { ar: 'د. عبدالرحمن', en: 'Dr Abdul Rahman' }, // TODO(owner): full name
    initials: { ar: 'ع', en: 'AR' },
    title: { ar: 'شريك مؤسس', en: 'Co-founder' },
    // TODO(owner): specialty, scfhsNumber, scfhsClassification, photo, linkedin, bio, focus, education, experience
  },
  {
    slug: 'astafa-ali',
    route: 'founderAstafa',
    name: { ar: 'Astafa Ali', en: 'Astafa Ali' }, // TODO(owner): confirm whether he wants an Arabic spelling
    initials: { ar: 'AA', en: 'AA' },
    title: { ar: 'شريك مؤسس والشريك التقني', en: 'Co-founder and technical partner' },
    organisation: {
      name: 'Finova Solutions',
      url: 'https://finovasolutions.tech',
      role: { ar: 'الرئيس التنفيذي', en: 'CEO' },
    },
    // TODO(owner): photo, linkedin, bio, focus, education, experience
  },
];

export const personBySlug = (slug: string) => people.find((p) => p.slug === slug);
