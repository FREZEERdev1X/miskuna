import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Calendar, ChevronLeft, ChevronRight, Clock } from 'lucide-react';
import { getPrayerTimes } from '../services/islamicService';
import { format, addDays, startOfMonth, endOfMonth, eachDayOfInterval } from 'date-fns';
import { cn } from '../lib/utils';

export default function PrayerTimesView({ calculationMethod }: { calculationMethod: string }) {
  const { t, i18n } = useTranslation();
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocation({ lat: 30.0444, lng: 31.2357 })
    );
  }, []);

  const prayerTimes = location ? getPrayerTimes(location.lat, location.lng, selectedDate, calculationMethod) : null;

  const prayers = prayerTimes ? [
    { name: t('fajr'), time: prayerTimes.fajr, id: 'fajr' },
    { name: t('sunrise'), time: prayerTimes.sunrise, id: 'sunrise' },
    { name: t('dhuhr'), time: prayerTimes.dhuhr, id: 'dhuhr' },
    { name: t('asr'), time: prayerTimes.asr, id: 'asr' },
    { name: t('maghrib'), time: prayerTimes.maghrib, id: 'maghrib' },
    { name: t('isha'), time: prayerTimes.isha, id: 'isha' },
  ] : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-white dark:bg-white/5 p-4 rounded-2xl border border-islamic-navy/5 dark:border-white/5">
        <button onClick={() => setSelectedDate(addDays(selectedDate, -1))} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full">
          <ChevronLeft size={20} />
        </button>
        <div className="text-center">
          <h3 className="font-bold">{format(selectedDate, 'MMMM dd, yyyy')}</h3>
          <p className="text-[10px] text-islamic-navy/50 dark:text-islamic-beige/50 uppercase tracking-widest">{format(selectedDate, 'EEEE')}</p>
        </div>
        <button onClick={() => setSelectedDate(addDays(selectedDate, 1))} className="p-2 hover:bg-black/5 dark:hover:bg-white/5 rounded-full">
          <ChevronRight size={20} />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {prayers.map((prayer) => (
          <div 
            key={prayer.id}
            className="flex justify-between items-center p-5 bg-white dark:bg-white/5 rounded-3xl border border-islamic-navy/5 dark:border-white/5 shadow-sm"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-islamic-beige dark:bg-islamic-gold/10 flex items-center justify-center">
                <Clock size={24} className="text-islamic-green dark:text-islamic-gold" />
              </div>
              <div>
                <h4 className="font-bold text-lg">{prayer.name}</h4>
                <p className="text-xs text-islamic-navy/40 dark:text-islamic-beige/40">Notification On</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-islamic-green dark:text-islamic-gold">
                {format(prayer.time, 'h:mm')}
              </p>
              <p className="text-[10px] font-bold opacity-40 uppercase tracking-tighter">
                {format(prayer.time, 'a')}
              </p>
            </div>
          </div>
        ))}
      </div>

      <section className="bg-islamic-navy text-white p-6 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex items-center gap-4">
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center">
            <Calendar className="text-islamic-gold" size={24} />
          </div>
          <div>
            <h4 className="font-bold">{t('monthlyTimetable') || 'Monthly Timetable'}</h4>
            <p className="text-xs text-white/60">View full schedule for {format(selectedDate, 'MMMM')}</p>
          </div>
          <ChevronRight className="ml-auto text-white/40" />
        </div>
        <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-islamic-gold/10 rounded-full blur-2xl" />
      </section>
    </div>
  );
}
