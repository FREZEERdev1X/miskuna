import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Coffee, Heart, ChevronRight, ChevronLeft } from 'lucide-react';
import { cn } from '../lib/utils';

interface Dhikr {
  text: string;
  count: number;
  description?: string;
}

const adhkarData: Record<string, Dhikr[]> = {
  morning: [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1 },
    { text: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ", count: 1 },
    { text: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ", count: 100 },
  ],
  evening: [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ", count: 1 },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ", count: 1 },
  ],
  after_prayer: [
    { text: "أستغفر الله", count: 3 },
    { text: "اللهم أنت السلام ومنك السلام تباركت يا ذا الجلال والإكرام", count: 1 },
    { text: "سُبْحَانَ اللَّهِ", count: 33 },
    { text: "الْحَمْدُ لِلَّهِ", count: 33 },
    { text: "اللَّهُ أَكْبَرُ", count: 33 },
  ]
};

export default function AdhkarView() {
  const { t } = useTranslation();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [counts, setCounts] = useState<Record<number, number>>({});

  const handleDhikrClick = (index: number, max: number) => {
    const current = counts[index] || 0;
    if (current < max) {
      setCounts({ ...counts, [index]: current + 1 });
      if ('vibrate' in navigator) navigator.vibrate(30);
    }
  };

  if (selectedCategory) {
    const dhikrs = adhkarData[selectedCategory];
    return (
      <div className="space-y-6">
        <button 
          onClick={() => { setSelectedCategory(null); setCounts({}); }}
          className="flex items-center gap-2 text-islamic-green dark:text-islamic-gold font-medium mb-4"
        >
          <ChevronLeft size={20} />
          {t('adhkar')}
        </button>

        <div className="space-y-4">
          {dhikrs.map((dhikr, idx) => {
            const current = counts[idx] || 0;
            const isCompleted = current >= dhikr.count;
            return (
              <button
                key={idx}
                onClick={() => handleDhikrClick(idx, dhikr.count)}
                className={cn(
                  "w-full text-right p-6 rounded-3xl border transition-all relative overflow-hidden",
                  isCompleted 
                    ? "bg-islamic-green/10 border-islamic-green/20 opacity-60" 
                    : "bg-white dark:bg-white/5 border-islamic-navy/5 dark:border-white/5 shadow-sm active:scale-[0.98]"
                )}
              >
                <p className="font-quran text-2xl leading-relaxed mb-4">{dhikr.text}</p>
                <div className="flex justify-between items-center">
                  <div className="flex gap-1">
                    {Array.from({ length: dhikr.count }).map((_, i) => (
                      <div 
                        key={i} 
                        className={cn(
                          "w-1.5 h-1.5 rounded-full",
                          i < current ? "bg-islamic-green dark:bg-islamic-gold" : "bg-islamic-navy/10 dark:bg-white/10"
                        )} 
                      />
                    ))}
                  </div>
                  <span className="text-xs font-bold text-islamic-green dark:text-islamic-gold">
                    {current} / {dhikr.count}
                  </span>
                </div>
                {isCompleted && (
                  <div className="absolute inset-0 bg-islamic-green/5 pointer-events-none" />
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  const categories = [
    { id: 'morning', title: t('morningAdhkar'), icon: Sun, color: 'bg-orange-500' },
    { id: 'evening', title: t('eveningAdhkar'), icon: Moon, color: 'bg-indigo-500' },
    { id: 'after_prayer', title: t('afterPrayerAdhkar'), icon: Coffee, color: 'bg-emerald-500' },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold mb-6">{t('adhkar')}</h2>
      <div className="grid grid-cols-1 gap-4">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className="flex items-center justify-between p-6 bg-white dark:bg-white/5 rounded-3xl border border-islamic-navy/5 dark:border-white/5 shadow-sm group hover:border-islamic-green/30 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg", cat.color)}>
                  <Icon size={24} />
                </div>
                <div className="text-left">
                  <h4 className="font-bold text-lg">{cat.title}</h4>
                  <p className="text-xs text-islamic-navy/40 dark:text-islamic-beige/40">
                    {adhkarData[cat.id].length} {t('items') || 'Items'}
                  </p>
                </div>
              </div>
              <ChevronRight className="text-islamic-navy/20 dark:text-white/20 group-hover:text-islamic-green transition-colors" />
            </button>
          );
        })}
      </div>
    </div>
  );
}
