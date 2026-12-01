import type { IconName } from '@/components/ui';

export interface ClassroomFeature {
  icon: IconName;
  title: string;
  body: string;
}

export const leftFeatures: ClassroomFeature[] = [
  {
    icon: 'book',
    title: 'Shared mushaf',
    body: "Each ayah highlighted as it's read.",
  },
  {
    icon: 'pen',
    title: 'Tajweed rules, colour-coded',
    body: 'Makharij and rules marked on the shared page.',
  },
  {
    icon: 'captions',
    title: 'Live captions',
    body: 'Every correction written on screen as it is said.',
  },
];

export const rightFeatures: ClassroomFeature[] = [
  {
    icon: 'video',
    title: 'Private Google Meet',
    body: 'Your own link for every class, sent by email.',
  },
  {
    icon: 'whatsapp',
    title: 'Homework on WhatsApp',
    body: 'Practice notes and audio after each class.',
  },
  {
    icon: 'record',
    title: 'Lesson recordings',
    body: 'On request, to practise along at home.',
  },
];

/**
 * The rules in the ayah highlighted on the shared page (Al-Fatiha 6, اِهۡدِنَا الصِّرَاطَ الۡمُسۡتَقِيۡمَ): the lam of
 * الصِّرَاطَ merges into the ص, the madd on صِرَا, and the heavy ص and ط. Change these with the ayah.
 */
export const tajweedTags = [
  { label: 'Lam shamsiyyah', className: 'bg-mint text-brand' },
  { label: 'Madd · 2 counts', className: 'bg-sand text-earth' },
  { label: 'Tafkheem', className: 'bg-[#fbe7e5] text-[#8e2f2b]' },
] as const;

/** Example call shown in the classroom mockup (illustrative names and code). */
export const classroomCall = {
  lesson: 'Tajweed lesson',
  code: 'mqf-tjwd-fth',
  time: '5:30 PM',
  student: 'Aisha',
  parent: 'Mum',
  caption: 'Beautiful! Keep the ṣād heavy in aṣ-ṣirāṭ, and hold the madd for two counts.',
} as const;

export const setupChecklist = ['Camera', 'Microphone', 'Google Meet'] as const;
