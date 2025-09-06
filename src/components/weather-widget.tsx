
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sun, Cloud, CloudRain, CloudDrizzle, CloudSun, Wind, Droplets } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';
import { Separator } from './ui/separator';

const forecast = [
  { day: 'Tue', Icon: CloudSun, temp: '28°' },
  { day: 'Wed', Icon: Sun, temp: '32°' },
  { day: 'Thu', Icon: CloudRain, temp: '25°' },
  { day: 'Fri', Icon: CloudDrizzle, temp: '26°' },
  { day: 'Sat', Icon: Cloud, temp: '29°' },
];

const WeatherWidget = () => {
  const { t } = useLanguage();
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('todaysWeather')}</CardTitle>
        <CardDescription>{t('weatherLocation')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Current Weather */}
          <div className="flex items-center gap-6">
            <Sun className="w-20 h-20 text-amber-500" />
            <div>
              <div className="text-5xl font-bold">30°C</div>
              <div className="text-lg text-muted-foreground">{t('clearSkies')}</div>
            </div>
          </div>
          
          {/* Additional Details */}
          <div className="flex flex-col items-end gap-2 text-sm text-muted-foreground">
            <div>{t('feelsLike')}: 33°C</div>
            <div className="flex items-center gap-1.5">
              <Droplets className="w-4 h-4" /> {t('humidity')}: 65%
            </div>
            <div className="flex items-center gap-1.5">
              <Wind className="w-4 h-4" /> {t('wind')}: 12 km/h
            </div>
          </div>
        </div>
        
        <Separator className="my-6" />

        {/* 5-Day Forecast */}
        <div>
          <h3 className="text-sm font-semibold mb-2">{t('fiveDayForecast')}</h3>
          <div className="grid grid-cols-5 gap-2 text-center">
              {forecast.map(({ day, Icon, temp }) => (
                <div key={day} className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-muted/50">
                  <span className="text-xs font-medium text-muted-foreground">{day}</span>
                  <Icon className="w-7 h-7 text-foreground" />
                  <span className="text-sm font-bold">{temp}</span>
                </div>
              ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherWidget;

