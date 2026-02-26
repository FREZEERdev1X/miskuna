import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { RotateCcw, Plus, History } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TasbeehView() {
  const { t } = useTranslation();
  const [count, setCount] = useState(0);
  const [goal, setGoal] = useState(33);
  const [total, setTotal] = useState(0);

  const handleIncrement = () => {
    const newCount = count + 1;
    setCount(newCount);
    setTotal(prev => prev + 1);
    
    // Haptic feedback simulation
    if ('vibrate' in navigator) {
      navigator.vibrate(50);
    }

    if (newCount === goal) {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#2D5A27', '#C5A059', '#F5F2ED']
      });
    }
  };

  const handleReset = () => {
    setCount(0);
  };

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-8 py-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-islamic-green dark:text-islamic-gold">{t('tasbeehCounter')}</h2>
        <p className="text-sm text-islamic-navy/60 dark:text-islamic-beige/60 mt-1">
          {t('total') || 'Total'}: {total}
        </p>
      </div>

      {/* Counter Display */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        onClick={handleIncrement}
        className="relative w-64 h-64 rounded-full bg-white dark:bg-white/5 shadow-2xl border-8 border-islamic-beige dark:border-islamic-gold/20 flex items-center justify-center group"
      >
        <div className="absolute inset-4 rounded-full border-2 border-dashed border-islamic-green/20 dark:border-islamic-gold/20 animate-[spin_20s_linear_infinite]" />
        
        <div className="text-center z-10">
          <motion.span 
            key={count}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-7xl font-bold text-islamic-green dark:text-islamic-gold block"
          >
            {count}
          </motion.span>
          <span className="text-sm text-islamic-navy/40 dark:text-islamic-beige/40 font-medium">
            / {goal}
          </span>
        </div>

        {/* Tap Indicator */}
        <div className="absolute bottom-10 text-[10px] font-bold text-islamic-green/40 dark:text-islamic-gold/40 uppercase tracking-[0.2em]">
          {t('tapToCount') || 'Tap to Count'}
        </div>
      </motion.button>

      {/* Controls */}
      <div className="flex gap-4 w-full max-w-xs">
        <button 
          onClick={handleReset}
          className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-white/5 py-4 rounded-2xl border border-islamic-navy/10 dark:border-white/10 font-bold text-sm hover:bg-red-50 dark:hover:bg-red-900/10 hover:text-red-500 transition-colors"
        >
          <RotateCcw size={18} />
          {t('reset')}
        </button>
        <div className="flex-1 flex items-center justify-center gap-2 bg-white dark:bg-white/5 py-4 rounded-2xl border border-islamic-navy/10 dark:border-white/10 font-bold text-sm">
          <History size={18} />
          {t('history') || 'History'}
        </div>
      </div>

      {/* Goal Selector */}
      <div className="flex gap-2">
        {[33, 99, 100, 1000].map(g => (
          <button
            key={g}
            onClick={() => { setGoal(g); setCount(0); }}
            className={cn(
              "px-4 py-2 rounded-xl text-xs font-bold transition-all",
              goal === g 
                ? "bg-islamic-green text-white shadow-lg" 
                : "bg-white dark:bg-white/5 text-islamic-navy/60 dark:text-islamic-beige/60 border border-islamic-navy/10 dark:border-white/10"
            )}
          >
            {g}
          </button>
        ))}
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
