
"use client";

import DashboardCarousel from '@/components/dashboard-carousel';
import WeatherWidget from '@/components/weather-widget';
import SmartIrrigationWidget from '@/components/smart-irrigation-widget';
import SoilHealthPassport from '@/components/soil-health-passport';
import QuickActions from '@/components/quick-actions';
import CommunityPreview from '@/components/community-preview';
import { useLanguage } from '@/contexts/language-context';
import { useUser } from '@/contexts/user-context';

export default function DashboardPage() {
  const { t } = useLanguage();
  const { profile } = useUser();

  const welcomeMessage = profile?.name 
    ? t('welcome', { name: profile.name })
    : t('welcome', { name: 'Farmer' });

  return (
    <div className="space-y-6">
      <DashboardCarousel />
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          {welcomeMessage}
        </h1>
        <p className="text-muted-foreground">{t('farmOverview')}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <WeatherWidget />
          <SmartIrrigationWidget />
          <QuickActions />
        </div>
        <div className="space-y-6">
          <SoilHealthPassport />
          <CommunityPreview />
        </div>
      </div>
    </div>
  );
}
