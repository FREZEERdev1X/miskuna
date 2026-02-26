import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, Play, Info } from 'lucide-react';
import { cn } from '../lib/utils';

const names = [
  { ar: "الرَّحْمَنُ", en: "Ar-Rahman", meaning: "The Most Gracious" },
  { ar: "الرَّحِيمُ", en: "Ar-Raheem", meaning: "The Most Merciful" },
  { ar: "الْمَلِكُ", en: "Al-Malik", meaning: "The King" },
  { ar: "الْقُدُّوسُ", en: "Al-Quddus", meaning: "The Most Holy" },
  { ar: "السَّلَامُ", en: "As-Salam", meaning: "The Source of Peace" },
  { ar: "الْمُؤْمِنُ", en: "Al-Mu'min", meaning: "The Giver of Faith" },
  { ar: "الْمُهَيْمِنُ", en: "Al-Muhaymin", meaning: "The Guardian" },
  { ar: "الْعَزِيزُ", en: "Al-Aziz", meaning: "The Almighty" },
  { ar: "الْجَبَّارُ", en: "Al-Jabbar", meaning: "The Compeller" },
  { ar: "الْمُتَكَبِّرُ", en: "Al-Mutakabbir", meaning: "The Supreme" },
  { ar: "الْخَالِقُ", en: "Al-Khaliq", meaning: "The Creator" },
  { ar: "الْبَارِئُ", en: "Al-Bari'", meaning: "The Producer" },
  { ar: "الْمُصَوِّرُ", en: "Al-Musawwir", meaning: "The Fashioner" },
  // ... adding more would be too much for this demo, but these are the first 13
];

export default function NamesOfAllahView({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation();
  const [selectedName, setSelectedName] = useState<any>(null);

  return (
    <div className="space-y-6">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 text-islamic-green dark:text-islamic-gold font-medium mb-4"
      >
        <ChevronLeft size={20} />
        {t('appName')}
      </button>

      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-islamic-green dark:text-islamic-gold">{t('namesOfAllah')}</h2>
        <p className="text-sm text-islamic-navy/40 dark:text-islamic-beige/40">The 99 Beautiful Names of Allah</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {names.map((name, idx) => (
          <button
            key={idx}
            onClick={() => setSelectedName(name)}
            className="p-6 bg-white dark:bg-white/5 rounded-3xl border border-islamic-navy/5 dark:border-white/5 shadow-sm hover:border-islamic-green/30 transition-all text-center group"
          >
            <span className="text-xs font-bold text-islamic-navy/20 dark:text-white/10 mb-2 block">
              {String(idx + 1).padStart(2, '0')}
            </span>
            <h3 className="font-quran text-3xl mb-2 text-islamic-green dark:text-islamic-gold group-hover:scale-110 transition-transform">
              {name.ar}
            </h3>
            <h4 className="font-bold text-sm">{name.en}</h4>
            <p className="text-[10px] text-islamic-navy/40 dark:text-islamic-beige/40 mt-1">{name.meaning}</p>
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selectedName && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm"
            onClick={() => setSelectedName(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-islamic-beige dark:bg-islamic-navy w-full max-w-xs rounded-[40px] p-8 text-center shadow-2xl border border-white/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-16 h-16 bg-islamic-green dark:bg-islamic-gold rounded-2xl flex items-center justify-center text-white mx-auto mb-6 shadow-lg">
                <Play size={32} />
              </div>
              <h2 className="font-quran text-6xl mb-4 text-islamic-green dark:text-islamic-gold">{selectedName.ar}</h2>
              <h3 className="text-2xl font-bold mb-2">{selectedName.en}</h3>
              <p className="text-islamic-navy/60 dark:text-islamic-beige/60 mb-8">{selectedName.meaning}</p>
              <button 
                onClick={() => setSelectedName(null)}
                className="w-full py-4 bg-islamic-green text-white rounded-2xl font-bold shadow-lg active:scale-95 transition-transform"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
