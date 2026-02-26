import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { 
  Moon, 
  Sun, 
  Languages, 
  Bell, 
  Shield, 
  Info, 
  ChevronRight,
  User,
  Heart,
  Share2,
  Clock,
  Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface SettingsViewProps {
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  calculationMethod: string;
  setCalculationMethod: (val: string) => void;
  isAdhanEnabled: boolean;
  setIsAdhanEnabled: (val: boolean) => void;
  adhanVoice: string;
  setAdhanVoice: (val: string) => void;
}

export default function SettingsView({ 
  isDarkMode, 
  setIsDarkMode, 
  calculationMethod, 
  setCalculationMethod,
  isAdhanEnabled,
  setIsAdhanEnabled,
  adhanVoice,
  setAdhanVoice
}: SettingsViewProps) {
  const { t, i18n } = useTranslation();
  const [showMethodSelector, setShowMethodSelector] = useState(false);
  const [showVoiceSelector, setShowVoiceSelector] = useState(false);

  const methods = [
    { id: 'Egyptian', label: t('egyptian') },
    { id: 'UmmAlQura', label: t('ummAlQura') },
    { id: 'MuslimWorldLeague', label: t('muslimWorldLeague') },
    { id: 'NorthAmerica', label: t('isna') },
    { id: 'Karachi', label: t('karachi') },
    { id: 'Dubai', label: t('dubai') },
    { id: 'Qatar', label: t('qatar') },
    { id: 'Kuwait', label: t('kuwait') },
    { id: 'Turkey', label: t('turkey') },
  ];

  const voices = [
    { id: 'makkah', label: t('makkah') },
    { id: 'madinah', label: t('madinah') },
    { id: 'cairo', label: t('cairo') },
    { id: 'jerusalem', label: t('jerusalem') },
  ];

  const sections = [
    {
      title: t('account') || 'Account',
      items: [
        { icon: User, label: t('profile') || 'Profile', value: 'Hamdy Deab' },
        { icon: Heart, label: t('favorites') || 'Favorites', value: '' },
      ]
    },
    {
      title: t('preferences') || 'Preferences',
      items: [
        { 
          icon: Languages, 
          label: t('language'), 
          value: i18n.language === 'ar' ? 'العربية' : 'English',
          onClick: () => i18n.changeLanguage(i18n.language === 'ar' ? 'en' : 'ar')
        },
        { 
          icon: isDarkMode ? Moon : Sun, 
          label: t('theme'), 
          value: isDarkMode ? t('dark') : t('light'),
          onClick: () => setIsDarkMode(!isDarkMode)
        },
        { 
          icon: Clock, 
          label: t('calculationMethod'), 
          value: methods.find(m => m.id === calculationMethod)?.label || calculationMethod,
          onClick: () => setShowMethodSelector(true)
        },
        { icon: Bell, label: t('notifications') || 'Notifications', value: 'On' },
      ]
    },
    {
      title: t('adhanSettings'),
      items: [
        { 
          icon: Bell, 
          label: t('enableAdhan'), 
          value: isAdhanEnabled ? 'On' : 'Off',
          onClick: () => setIsAdhanEnabled(!isAdhanEnabled)
        },
        { 
          icon: User, 
          label: t('adhanVoice'), 
          value: voices.find(v => v.id === adhanVoice)?.label || adhanVoice,
          onClick: () => setShowVoiceSelector(true)
        },
        { 
          icon: Play, 
          label: t('testAdhan') || 'Test Adhan Audio', 
          value: '',
          onClick: () => {
            const url = 'https://www.islamcan.com/audio/adhan/azan1.mp3';
            const audio = new Audio(url);
            audio.play().catch(err => alert("Please interact with the page first to enable audio."));
          }
        },
      ]
    },
    {
      title: t('support') || 'Support',
      items: [
        { icon: Shield, label: t('privacyPolicy') || 'Privacy Policy', value: '' },
        { icon: Info, label: t('aboutApp') || 'About Maskana', value: 'v1.0.0' },
        { icon: Share2, label: t('shareApp') || 'Share with Friends', value: '' },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col items-center py-6">
        <div className="w-24 h-24 rounded-full bg-islamic-green dark:bg-islamic-gold p-1 shadow-xl mb-4">
          <img 
            src="https://picsum.photos/seed/user/200" 
            alt="Profile" 
            className="w-full h-full rounded-full object-cover border-4 border-white dark:border-islamic-navy"
            referrerPolicy="no-referrer"
          />
        </div>
        <h3 className="text-xl font-bold">Hamdy Deab</h3>
        <p className="text-sm text-islamic-navy/50 dark:text-islamic-beige/50">hamdydeab9@gmail.com</p>
      </div>

      {sections.map((section, idx) => (
        <div key={idx} className="space-y-3">
          <h4 className="px-4 text-[10px] font-bold uppercase tracking-[0.2em] text-islamic-navy/40 dark:text-islamic-beige/40">
            {section.title}
          </h4>
          <div className="bg-white dark:bg-white/5 rounded-3xl border border-islamic-navy/5 dark:border-white/5 overflow-hidden">
            {section.items.map((item, itemIdx) => {
              const Icon = item.icon;
              return (
                <button
                  key={itemIdx}
                  onClick={item.onClick}
                  className={cn(
                    "w-full flex justify-between items-center p-4 hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-left",
                    itemIdx !== section.items.length - 1 && "border-b border-islamic-navy/5 dark:border-white/5"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-islamic-beige dark:bg-islamic-gold/10 flex items-center justify-center text-islamic-green dark:text-islamic-gold">
                      <Icon size={20} />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2 text-islamic-navy/40 dark:text-islamic-beige/40 max-w-[150px]">
                    <span className="text-xs truncate">{item.value}</span>
                    <ChevronRight size={16} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      <AnimatePresence>
        {showMethodSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setShowMethodSelector(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-islamic-beige dark:bg-islamic-navy w-full max-w-[480px] rounded-t-[40px] p-8 shadow-2xl border-t border-white/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-islamic-navy/10 dark:bg-white/10 rounded-full mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-6 text-center">{t('calculationMethod')}</h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-2">
                {methods.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setCalculationMethod(m.id);
                      setShowMethodSelector(false);
                    }}
                    className={cn(
                      "w-full p-4 rounded-2xl text-left flex justify-between items-center transition-all",
                      calculationMethod === m.id 
                        ? "bg-islamic-green text-white shadow-lg" 
                        : "bg-white dark:bg-white/5 border border-islamic-navy/5 dark:border-white/5"
                    )}
                  >
                    <span className="font-medium text-sm">{m.label}</span>
                    {calculationMethod === m.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setShowMethodSelector(false)}
                className="w-full mt-6 py-4 bg-islamic-navy/5 dark:bg-white/5 rounded-2xl font-bold"
              >
                {t('cancel') || 'Cancel'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showVoiceSelector && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-sm"
            onClick={() => setShowVoiceSelector(false)}
          >
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-islamic-beige dark:bg-islamic-navy w-full max-w-[480px] rounded-t-[40px] p-8 shadow-2xl border-t border-white/20"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-1.5 bg-islamic-navy/10 dark:bg-white/10 rounded-full mx-auto mb-6" />
              <h3 className="text-xl font-bold mb-6 text-center">{t('adhanVoice')}</h3>
              <div className="space-y-2">
                {voices.map((v) => (
                  <button
                    key={v.id}
                    onClick={() => {
                      setAdhanVoice(v.id);
                      setShowVoiceSelector(false);
                    }}
                    className={cn(
                      "w-full p-4 rounded-2xl text-left flex justify-between items-center transition-all",
                      adhanVoice === v.id 
                        ? "bg-islamic-green text-white shadow-lg" 
                        : "bg-white dark:bg-white/5 border border-islamic-navy/5 dark:border-white/5"
                    )}
                  >
                    <span className="font-medium text-sm">{v.label}</span>
                    {adhanVoice === v.id && <div className="w-2 h-2 rounded-full bg-white" />}
                  </button>
                ))}
              </div>
              <button 
                onClick={() => setShowVoiceSelector(false)}
                className="w-full mt-6 py-4 bg-islamic-navy/5 dark:bg-white/5 rounded-2xl font-bold"
              >
                {t('cancel') || 'Cancel'}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="text-center pt-4">
        <p className="text-[10px] text-islamic-navy/30 dark:text-islamic-beige/30 uppercase tracking-widest">
          Made with spiritual love for the Ummah
        </p>
      </div>
    </div>
  );
}
