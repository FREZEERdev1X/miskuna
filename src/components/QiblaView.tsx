import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'motion/react';
import { Compass as CompassIcon, Navigation, ChevronLeft } from 'lucide-react';
import { getQiblaDirection } from '../services/islamicService';

export default function QiblaView({ onBack }: { onBack: () => void }) {
  const { t } = useTranslation();
  const [heading, setHeading] = useState(0);
  const [qiblaDir, setQiblaDir] = useState(0);
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude;
        const lng = pos.coords.longitude;
        setLocation({ lat, lng });
        setQiblaDir(getQiblaDirection(lat, lng));
      },
      () => setError("Location access denied")
    );

    const handleOrientation = (e: any) => {
      if (e.webkitCompassHeading) {
        setHeading(e.webkitCompassHeading);
      } else if (e.alpha) {
        setHeading(360 - e.alpha);
      }
    };

    window.addEventListener('deviceorientation', handleOrientation, true);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const relativeQibla = (qiblaDir - heading + 360) % 360;

  return (
    <div className="flex flex-col items-center justify-center h-full space-y-12 py-8">
      <div className="w-full">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-islamic-green dark:text-islamic-gold font-medium mb-4"
        >
          <ChevronLeft size={20} />
          {t('appName')}
        </button>
      </div>
      <div className="text-center">
        <h2 className="text-2xl font-bold text-islamic-green dark:text-islamic-gold">{t('qibla')}</h2>
        <p className="text-sm text-islamic-navy/60 dark:text-islamic-beige/60 mt-1">
          {location ? `${location.lat.toFixed(2)}°, ${location.lng.toFixed(2)}°` : 'Detecting location...'}
        </p>
      </div>

      <div className="relative w-72 h-72 flex items-center justify-center">
        {/* Compass Ring */}
        <div className="absolute inset-0 rounded-full border-4 border-islamic-beige dark:border-islamic-gold/10 shadow-inner" />
        
        {/* Cardinal Points */}
        <div className="absolute top-4 font-bold text-xs opacity-40">N</div>
        <div className="absolute bottom-4 font-bold text-xs opacity-40">S</div>
        <div className="absolute left-4 font-bold text-xs opacity-40">W</div>
        <div className="absolute right-4 font-bold text-xs opacity-40">E</div>

        {/* Compass Needle */}
        <motion.div 
          animate={{ rotate: -heading }}
          transition={{ type: 'spring', stiffness: 50 }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <div className="w-1 h-full bg-islamic-navy/10 dark:bg-white/10 rounded-full" />
        </motion.div>

        {/* Qibla Indicator */}
        <motion.div 
          animate={{ rotate: relativeQibla }}
          transition={{ type: 'spring', stiffness: 50 }}
          className="absolute inset-0 flex flex-col items-center pt-8"
        >
          <div className="relative">
            <Navigation 
              size={48} 
              className="text-islamic-green dark:text-islamic-gold fill-current" 
              style={{ transform: 'rotate(0deg)' }}
            />
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-islamic-green dark:bg-islamic-gold text-white dark:text-islamic-navy px-3 py-1 rounded-full text-[10px] font-bold whitespace-nowrap shadow-lg">
              KAABA
            </div>
          </div>
        </motion.div>

        {/* Center Point */}
        <div className="w-4 h-4 rounded-full bg-islamic-navy dark:bg-islamic-beige z-20 shadow-lg border-2 border-white dark:border-islamic-navy" />
      </div>

      <div className="bg-white dark:bg-white/5 p-6 rounded-3xl border border-islamic-navy/5 dark:border-white/5 text-center max-w-xs">
        <p className="text-sm leading-relaxed opacity-80">
          {t('qiblaInstruction') || 'Point your device towards the Kaaba. Ensure you are away from metallic objects for better accuracy.'}
        </p>
        <div className="mt-4 flex items-center justify-center gap-2 text-islamic-green dark:text-islamic-gold font-bold">
          <CompassIcon size={20} />
          {qiblaDir.toFixed(1)}°
        </div>
      </div>
    </div>
  );
}
