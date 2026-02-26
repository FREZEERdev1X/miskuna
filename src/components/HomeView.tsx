import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Clock, MapPin, Calendar as CalendarIcon, ChevronRight, Compass, Heart, Star, BookOpen } from 'lucide-react';
import { getPrayerTimes, getHijriDate } from '../services/islamicService';
import { format } from 'date-fns';
import { cn } from '../lib/utils';

interface HomeViewProps {
  setActiveTab: (tab: string) => void;
  calculationMethod: string;
}

export default function HomeView({ setActiveTab, calculationMethod }: HomeViewProps) {
  const { t, i18n } = useTranslation();
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [prayerTimes, setPrayerTimes] = useState<any>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        // Fallback to Cairo if geolocation fails
        setLocation({ lat: 30.0444, lng: 31.2357 });
      }
    );
  }, []);

  useEffect(() => {
    if (location) {
      setPrayerTimes(getPrayerTimes(location.lat, location.lng, new Date(), calculationMethod));
    }
  }, [location, calculationMethod]);

  const prayers = prayerTimes ? [
    { name: t('fajr'), time: prayerTimes.fajr, id: 'fajr' },
    { name: t('sunrise'), time: prayerTimes.sunrise, id: 'sunrise' },
    { name: t('dhuhr'), time: prayerTimes.dhuhr, id: 'dhuhr' },
    { name: t('asr'), time: prayerTimes.asr, id: 'asr' },
    { name: t('maghrib'), time: prayerTimes.maghrib, id: 'maghrib' },
    { name: t('isha'), time: prayerTimes.isha, id: 'isha' },
  ] : [];

  const nextPrayer = prayerTimes?.next;
  const timeForNext = prayerTimes?.timeForNext;

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-islamic-green p-6 text-white shadow-xl">
        <div className="relative z-10">
          <div className="flex justify-between items-start mb-4">
            <div>
              <p className="text-white/70 text-sm mb-1">{getHijriDate()}</p>
              <h2 className="text-2xl font-bold">{format(currentTime, 'h:mm:ss a')}</h2>
            </div>
            <div className="bg-white/20 backdrop-blur-md p-2 rounded-xl">
              <MapPin size={20} />
            </div>
          </div>
          
          <div className="mt-8">
            <p className="text-white/70 text-sm uppercase tracking-wider">{t('nextPrayer')}</p>
            <h3 className="text-4xl font-bold capitalize">{nextPrayer ? t(nextPrayer) : '...'}</h3>
            <p className="text-xl mt-1 opacity-90">
              {timeForNext ? format(timeForNext, 'h:mm a') : '--:--'}
            </p>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -left-10 -top-10 w-32 h-32 bg-islamic-gold/20 rounded-full blur-2xl" />
      </section>

      {/* Quick Actions */}
      <section className="flex justify-between gap-2">
        {[
          { id: 'qibla', icon: Compass, label: t('qibla'), color: 'bg-blue-500' },
          { id: 'adhkar', icon: Heart, label: t('adhkar'), color: 'bg-pink-500' },
          { id: 'names', icon: Star, label: '99 Names', color: 'bg-amber-500' },
        ].map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.id}
              onClick={() => setActiveTab(action.id)}
              className="flex-1 flex flex-col items-center gap-2 p-3 bg-white dark:bg-white/5 rounded-2xl border border-islamic-navy/5 dark:border-white/5 shadow-sm"
            >
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white", action.color)}>
                <Icon size={20} />
              </div>
              <span className="text-[10px] font-bold">{action.label}</span>
            </button>
          );
        })}
      </section>

      {/* Quick Access Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-white/5 p-4 rounded-2xl shadow-sm border border-islamic-navy/5 dark:border-white/5">
          <div className="w-10 h-10 bg-islamic-beige dark:bg-islamic-gold/20 rounded-xl flex items-center justify-center mb-3">
            <CalendarIcon className="text-islamic-green dark:text-islamic-gold" size={20} />
          </div>
          <h4 className="font-bold text-sm">{t('hadithOfDay')}</h4>
          <p className="text-[10px] text-islamic-navy/60 dark:text-islamic-beige/60 mt-1 line-clamp-2">
            "The best among you are those who have the best manners and character."
          </p>
        </div>
        <div className="bg-white dark:bg-white/5 p-4 rounded-2xl shadow-sm border border-islamic-navy/5 dark:border-white/5">
          <div className="w-10 h-10 bg-islamic-beige dark:bg-islamic-gold/20 rounded-xl flex items-center justify-center mb-3">
            <BookOpen className="text-islamic-green dark:text-islamic-gold" size={20} />
          </div>
          <h4 className="font-bold text-sm">{t('verseOfDay')}</h4>
          <p className="text-[10px] text-islamic-navy/60 dark:text-islamic-beige/60 mt-1 line-clamp-2">
            "Verily, with hardship comes ease." (94:6)
          </p>
        </div>
      </section>

      {/* Prayer Times List */}
      <section className="bg-white dark:bg-white/5 rounded-3xl p-4 shadow-sm border border-islamic-navy/5 dark:border-white/5">
        <div className="flex justify-between items-center mb-4 px-2">
          <h3 className="font-bold text-lg flex items-center gap-2">
            <Clock size={20} className="text-islamic-green dark:text-islamic-gold" />
            {t('prayerTimes')}
          </h3>
          <button className="text-islamic-green dark:text-islamic-gold text-xs font-medium">
            {t('hijriDate')}
          </button>
        </div>
        <div className="space-y-2">
          {prayers.map((prayer) => (
            <div 
              key={prayer.id}
              className={cn(
                "flex justify-between items-center p-3 rounded-2xl transition-colors",
                nextPrayer === prayer.id 
                  ? "bg-islamic-green/10 dark:bg-islamic-gold/10 border border-islamic-green/20 dark:border-islamic-gold/20" 
                  : "hover:bg-black/5 dark:hover:bg-white/5"
              )}
            >
              <span className={cn(
                "font-medium",
                nextPrayer === prayer.id ? "text-islamic-green dark:text-islamic-gold" : ""
              )}>
                {prayer.name}
              </span>
              <span className={cn(
                "font-bold",
                nextPrayer === prayer.id ? "text-islamic-green dark:text-islamic-gold" : ""
              )}>
                {format(prayer.time, 'h:mm a')}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
