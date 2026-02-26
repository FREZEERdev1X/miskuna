import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Book, ChevronLeft, Play, Pause, Bookmark } from 'lucide-react';
import { fetchSurahs, fetchSurahVerses, Surah, Ayah } from '../services/quranService';

export default function QuranView() {
  const { t, i18n } = useTranslation();
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [verses, setVerses] = useState<Ayah[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadSurahs = async () => {
      try {
        const data = await fetchSurahs();
        setSurahs(data);
      } catch (error) {
        console.error('Failed to fetch surahs', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadSurahs();
  }, []);

  const handleSurahClick = async (surah: Surah) => {
    setIsLoading(true);
    setSelectedSurah(surah);
    try {
      const data = await fetchSurahVerses(surah.id);
      setVerses(data);
    } catch (error) {
      console.error('Failed to fetch verses', error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredSurahs = surahs.filter(s => 
    s.name_simple.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.name_arabic.includes(searchQuery)
  );

  if (selectedSurah) {
    return (
      <div className="space-y-6">
        <button 
          onClick={() => setSelectedSurah(null)}
          className="flex items-center gap-2 text-islamic-green dark:text-islamic-gold font-medium mb-4"
        >
          <ChevronLeft size={20} />
          {t('quran')}
        </button>

        <div className="bg-islamic-green p-8 rounded-3xl text-white text-center shadow-lg relative overflow-hidden">
          <div className="relative z-10">
            <h2 className="text-3xl font-bold mb-2">{selectedSurah.name_arabic}</h2>
            <p className="text-white/80">{selectedSurah.name_simple} • {selectedSurah.verses_count} {t('verses') || 'Ayahs'}</p>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        </div>

        <div className="space-y-8 mt-6">
          {isLoading ? (
            <div className="flex justify-center p-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-islamic-green"></div>
            </div>
          ) : (
            verses.map((ayah, index) => (
              <div key={ayah.id} className="border-b border-islamic-navy/10 dark:border-white/10 pb-6">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-8 h-8 rounded-full bg-islamic-beige dark:bg-islamic-gold/20 flex items-center justify-center text-xs font-bold text-islamic-green dark:text-islamic-gold">
                    {index + 1}
                  </div>
                  <div className="flex gap-4 text-islamic-navy/40 dark:text-islamic-beige/40">
                    <button><Bookmark size={18} /></button>
                    <button><Play size={18} /></button>
                  </div>
                </div>
                <p className="quran-text text-3xl text-right mb-4 leading-loose">
                  {ayah.text_uthmani}
                </p>
                <p className="text-sm text-islamic-navy/70 dark:text-islamic-beige/70 leading-relaxed">
                  {ayah.translation}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-islamic-navy/40 dark:text-islamic-beige/40" size={18} />
        <input 
          type="text"
          placeholder={t('searchQuran')}
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white dark:bg-white/5 border border-islamic-navy/10 dark:border-white/10 rounded-2xl py-3 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-islamic-green/20"
        />
      </div>

      <div className="grid grid-cols-1 gap-3">
        {isLoading ? (
          <div className="flex justify-center p-12">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-islamic-green"></div>
          </div>
        ) : (
          filteredSurahs.map((surah) => (
            <button
              key={surah.id}
              onClick={() => handleSurahClick(surah)}
              className="flex justify-between items-center p-4 bg-white dark:bg-white/5 rounded-2xl border border-islamic-navy/5 dark:border-white/5 hover:border-islamic-green/30 transition-all group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-islamic-beige dark:bg-islamic-gold/10 flex items-center justify-center font-bold text-islamic-green dark:text-islamic-gold group-hover:bg-islamic-green group-hover:text-white transition-colors">
                  {surah.id}
                </div>
                <div className="text-left">
                  <h4 className="font-bold">{surah.name_simple}</h4>
                  <p className="text-[10px] text-islamic-navy/50 dark:text-islamic-beige/50 uppercase tracking-wider">
                    {surah.revelation_place} • {surah.verses_count} {t('verses') || 'Ayahs'}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-quran text-xl text-islamic-green dark:text-islamic-gold">{surah.name_arabic}</p>
              </div>
            </button>
          ))
        )}
      </div>
    </div>
  );
}
