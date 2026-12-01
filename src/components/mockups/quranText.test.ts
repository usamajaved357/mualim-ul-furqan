import { AL_FATIHA, BISMILLAH } from './quranText';

const STANDING_ZABAR = 'ٰ';
const JAZM = 'ۡ';
const PLAIN_SUKUN = 'ْ';

describe('AL_FATIHA', () => {
  it('has all seven ayat, numbered in order', () => {
    expect(AL_FATIHA.map((a) => a.number)).toEqual(['١', '٢', '٣', '٤', '٥', '٦', '٧']);
  });

  it('follows the Indo-Pak mushaf spelling', () => {
    const text = AL_FATIHA.map((a) => a.text).join(' ');
    // Standing zabar, not a written alif, for the long a.
    for (const word of ['الرَّحۡمٰنِ', 'مٰلِكِ', 'الۡعٰلَمِيۡنَ', 'اللّٰهِ', 'لِلّٰهِ']) {
      expect(text).toContain(word);
      expect(word).toContain(STANDING_ZABAR);
    }
    // A vowel on the opening alif, and the madd over الضَّآلِّيۡنَ.
    for (const word of ['اَلۡحَمۡدُ', 'اِيَّاكَ', 'اِهۡدِنَا', 'اَنۡعَمۡتَ', 'الضَّآلِّيۡنَ'])
      expect(text).toContain(word);
  });

  it('marks every sakin letter with the Indo-Pak jazm, never the round sukun', () => {
    for (const { text } of AL_FATIHA) {
      expect(text).not.toContain(PLAIN_SUKUN);
    }
    expect(AL_FATIHA[0]!.text.split(JAZM)).toHaveLength(4); // بِسۡمِ، الرَّحۡمٰنِ، الرَّحِيۡمِ
  });

  it('exposes the Bismillah as the first ayah', () => {
    expect(BISMILLAH).toBe(AL_FATIHA[0]!.text);
  });
});
