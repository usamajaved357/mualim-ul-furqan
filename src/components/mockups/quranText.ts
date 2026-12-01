import type { Ayah } from './MushafPanel';

/**
 * Surah Al-Fatiha as printed in the 16-line Indo-Pak mushaf most families in Pakistan and the diaspora read
 * from: standing zabar for the long a (الرَّحۡمٰنِ، مٰلِكِ، الۡعٰلَمِيۡنَ), jazm (ۡ) on every sakin letter
 * including the long-vowel letters (الرَّحِيۡمِ، يَوۡمِ), a vowel on the opening alif (اَلۡحَمۡدُ، اِيَّاكَ،
 * اِهۡدِنَا، اَنۡعَمۡتَ), the ۙ stop sign after عَلَيۡهِمۡ, and the madd over الضَّآلِّيۡنَ.
 *
 * Set it in the Quran font (Amiri Quran, `font-quran`), never the calligraphy font: A Thuluth cannot position
 * vowel marks, so harakat land on the wrong letters.
 */
const ayat: [text: string, number: string][] = [
  ['بِسۡمِ اللّٰهِ الرَّحۡمٰنِ الرَّحِيۡمِ', '١'],
  ['اَلۡحَمۡدُ لِلّٰهِ رَبِّ الۡعٰلَمِيۡنَ', '٢'],
  ['الرَّحۡمٰنِ الرَّحِيۡمِ', '٣'],
  ['مٰلِكِ يَوۡمِ الدِّيۡنِ', '٤'],
  ['اِيَّاكَ نَعۡبُدُ وَاِيَّاكَ نَسۡتَعِيۡنُ', '٥'],
  ['اِهۡدِنَا الصِّرَاطَ الۡمُسۡتَقِيۡمَ', '٦'],
  ['صِرَاطَ الَّذِيۡنَ اَنۡعَمۡتَ عَلَيۡهِمۡ ۙ غَيۡرِ الۡمَغۡضُوۡبِ عَلَيۡهِمۡ وَلَا الضَّآلِّيۡنَ', '٧'],
];

export const AL_FATIHA: readonly Ayah[] = ayat.map(([text, number]) => ({ text, number }));

/** The Bismillah, in the same spelling and font as the ayat. */
export const BISMILLAH = AL_FATIHA[0]!.text;
