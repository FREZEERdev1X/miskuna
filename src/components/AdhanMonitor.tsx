import React, { useEffect, useState, useRef } from 'react';
import { getPrayerTimes } from '../services/islamicService';
import { format, isSameMinute } from 'date-fns';

interface AdhanMonitorProps {
  calculationMethod: string;
  isAdhanEnabled: boolean;
  adhanVoice: string;
}

const ADHAN_URLS: Record<string, string> = {
  makkah: 'https://www.islamcan.com/audio/adhan/azan1.mp3',
  madinah: 'https://www.islamcan.com/audio/adhan/azan2.mp3',
  cairo: 'https://www.islamcan.com/audio/adhan/azan3.mp3',
  jerusalem: 'https://www.islamcan.com/audio/adhan/azan21.mp3',
};

export default function AdhanMonitor({ calculationMethod, isAdhanEnabled, adhanVoice }: AdhanMonitorProps) {
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastPlayedRef = useRef<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLocation({ lat: 30.0444, lng: 31.2357 })
    );
  }, []);

  useEffect(() => {
    if (!isAdhanEnabled) return;

    const checkPrayerTime = () => {
      if (!location) return;

      const now = new Date();
      const prayerTimes = getPrayerTimes(location.lat, location.lng, now, calculationMethod);
      
      const prayers = [
        { name: 'fajr', time: prayerTimes.fajr },
        { name: 'dhuhr', time: prayerTimes.dhuhr },
        { name: 'asr', time: prayerTimes.asr },
        { name: 'maghrib', time: prayerTimes.maghrib },
        { name: 'isha', time: prayerTimes.isha },
      ];

      const currentMinute = format(now, 'yyyy-MM-dd HH:mm');

      prayers.forEach(prayer => {
        if (isSameMinute(now, prayer.time) && lastPlayedRef.current !== `${prayer.name}-${currentMinute}`) {
          playAdhan(prayer.name);
          lastPlayedRef.current = `${prayer.name}-${currentMinute}`;
        }
      });
    };

    const playAdhan = (prayerName: string) => {
      console.log(`Playing Adhan for ${prayerName}`);
      const url = ADHAN_URLS[adhanVoice] || ADHAN_URLS.makkah;
      
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(url);
      audioRef.current = audio;
      audio.play().catch(err => console.error("Audio playback failed:", err));
    };

    const interval = setInterval(checkPrayerTime, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, [location, calculationMethod, isAdhanEnabled, adhanVoice]);

  return null; // This component doesn't render anything
}
