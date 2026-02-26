import { Coordinates, CalculationMethod, PrayerTimes, SunnahTimes, Qibla } from 'adhan';
import { format } from 'date-fns';
import { formatInTimeZone } from 'date-fns-tz';

export const getPrayerTimes = (lat: number, lng: number, date: Date = new Date(), method: string = 'UmmAlQura') => {
  const coordinates = new Coordinates(lat, lng);
  let params;
  
  switch (method) {
    case 'Egyptian': params = CalculationMethod.Egyptian(); break;
    case 'Karachi': params = CalculationMethod.Karachi(); break;
    case 'Dubai': params = CalculationMethod.Dubai(); break;
    case 'Qatar': params = CalculationMethod.Qatar(); break;
    case 'Kuwait': params = CalculationMethod.Kuwait(); break;
    case 'MoonsightingCommittee': params = CalculationMethod.MoonsightingCommittee(); break;
    case 'Singapore': params = CalculationMethod.Singapore(); break;
    case 'Turkey': params = CalculationMethod.Turkey(); break;
    case 'Tehran': params = CalculationMethod.Tehran(); break;
    case 'NorthAmerica': params = CalculationMethod.NorthAmerica(); break;
    case 'MuslimWorldLeague': params = CalculationMethod.MuslimWorldLeague(); break;
    default: params = CalculationMethod.UmmAlQura();
  }

  const prayerTimes = new PrayerTimes(coordinates, date, params);
  
  return {
    fajr: prayerTimes.fajr,
    sunrise: prayerTimes.sunrise,
    dhuhr: prayerTimes.dhuhr,
    asr: prayerTimes.asr,
    maghrib: prayerTimes.maghrib,
    isha: prayerTimes.isha,
    current: prayerTimes.currentPrayer(),
    next: prayerTimes.nextPrayer(),
    timeForNext: prayerTimes.timeForPrayer(prayerTimes.nextPrayer()),
  };
};

export const getQiblaDirection = (lat: number, lng: number) => {
  const coordinates = new Coordinates(lat, lng);
  return Qibla(coordinates);
};

export const getHijriDate = (date: Date = new Date()) => {
  return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-uma', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
};
