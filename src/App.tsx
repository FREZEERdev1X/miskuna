import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, 
  BookOpen, 
  Compass, 
  Clock, 
  Settings, 
  Moon, 
  Sun, 
  Languages,
  Hash,
  Heart
} from 'lucide-react';
import './i18n';
import { cn } from './lib/utils';

// Components
import HomeView from './components/HomeView';
import QuranView from './components/QuranView';
import PrayerTimesView from './components/PrayerTimesView';
import QiblaView from './components/QiblaView';
import TasbeehView from './components/TasbeehView';
import AdhkarView from './components/AdhkarView';
import NamesOfAllahView from './components/NamesOfAllahView';
import SettingsView from './components/SettingsView';
import AdhanMonitor from './components/AdhanMonitor';

export default function App() {
  const { t, i18n } = useTranslation();
  const [activeTab, setActiveTab] = useState('home');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [calculationMethod, setCalculationMethod] = useState(() => {
    return localStorage.getItem('calculationMethod') || 'Egyptian';
  });
  const [isAdhanEnabled, setIsAdhanEnabled] = useState(() => {
    return localStorage.getItem('isAdhanEnabled') === 'true';
  });
  const [adhanVoice, setAdhanVoice] = useState(() => {
    return localStorage.getItem('adhanVoice') || 'makkah';
  });

  useEffect(() => {
    localStorage.setItem('calculationMethod', calculationMethod);
  }, [calculationMethod]);

  useEffect(() => {
    localStorage.setItem('isAdhanEnabled', String(isAdhanEnabled));
  }, [isAdhanEnabled]);

  useEffect(() => {
    localStorage.setItem('adhanVoice', adhanVoice);
  }, [adhanVoice]);

  useEffect(() => {
    document.documentElement.dir = i18n.language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const tabs = [
    { id: 'home', icon: Home, label: t('appName') },
    { id: 'quran', icon: BookOpen, label: t('quran') },
    { id: 'prayer', icon: Clock, label: t('prayerTimes') },
    { id: 'adhkar', icon: Heart, label: t('adhkar') },
    { id: 'tasbeeh', icon: Hash, label: t('tasbeeh') },
    { id: 'settings', icon: Settings, label: t('settings') },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <HomeView setActiveTab={setActiveTab} calculationMethod={calculationMethod} />;
      case 'quran': return <QuranView />;
      case 'prayer': return <PrayerTimesView calculationMethod={calculationMethod} />;
      case 'adhkar': return <AdhkarView />;
      case 'tasbeeh': return <TasbeehView />;
      case 'qibla': return <QiblaView onBack={() => setActiveTab('home')} />;
      case 'names': return <NamesOfAllahView onBack={() => setActiveTab('home')} />;
      case 'settings': return (
        <SettingsView 
          isDarkMode={isDarkMode} 
          setIsDarkMode={setIsDarkMode} 
          calculationMethod={calculationMethod}
          setCalculationMethod={setCalculationMethod}
          isAdhanEnabled={isAdhanEnabled}
          setIsAdhanEnabled={setIsAdhanEnabled}
          adhanVoice={adhanVoice}
          setAdhanVoice={setAdhanVoice}
        />
      );
      default: return <HomeView setActiveTab={setActiveTab} calculationMethod={calculationMethod} />;
    }
  };

  return (
    <div className="mobile-container bg-islamic-beige dark:bg-islamic-navy text-islamic-navy dark:text-islamic-beige overflow-hidden">
      <AdhanMonitor 
        calculationMethod={calculationMethod} 
        isAdhanEnabled={isAdhanEnabled} 
        adhanVoice={adhanVoice} 
      />
      {/* Header */}
      <header className="p-4 flex justify-between items-center bg-white/50 dark:bg-black/20 backdrop-blur-md sticky top-0 z-50 border-b border-islamic-navy/5 dark:border-white/5">
        <h1 className="text-xl font-bold text-islamic-green dark:text-islamic-gold">
          {t('appName')}
        </h1>
        <div className="flex gap-2">
          <button 
            onClick={() => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            <Languages size={20} />
          </button>
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 px-4 pt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Tab Bar */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-[480px] mx-auto bg-white/80 dark:bg-islamic-navy/90 backdrop-blur-lg border-t border-islamic-navy/10 dark:border-white/10 px-2 py-3 z-50">
        <div className="flex justify-around items-center">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "flex flex-col items-center gap-1 transition-all duration-300",
                  isActive 
                    ? "text-islamic-green dark:text-islamic-gold scale-110" 
                    : "text-islamic-navy/40 dark:text-islamic-beige/40"
                )}
              >
                <Icon size={isActive ? 24 : 20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium">{tab.label}</span>
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="w-1 h-1 rounded-full bg-islamic-green dark:bg-islamic-gold mt-0.5"
                  />
                )}
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
