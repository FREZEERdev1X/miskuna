export interface Surah {
  id: number;
  name_arabic: string;
  name_complex: string;
  name_simple: string;
  verses_count: number;
  revelation_place: string;
}

export interface Ayah {
  id: number;
  verse_key: string;
  text_uthmani: string;
  text_indopak: string;
  translation?: string;
}

const BASE_URL = 'https://api.quran.com/api/v4';

export const fetchSurahs = async (): Promise<Surah[]> => {
  const response = await fetch(`${BASE_URL}/chapters?language=ar`);
  const data = await response.json();
  return data.chapters;
};

export const fetchSurahVerses = async (surahId: number, language: string = 'en'): Promise<Ayah[]> => {
  const response = await fetch(`${BASE_URL}/quran/verses/uthmani?chapter_number=${surahId}`);
  const data = await response.json();
  
  const translationResponse = await fetch(`${BASE_URL}/quran/translations/131?chapter_number=${surahId}`); // 131 is Dr. Mustafa Khattab
  const translationData = await translationResponse.json();

  return data.verses.map((v: any, index: number) => ({
    ...v,
    translation: translationData.translations[index]?.text
  }));
};
