
"use client";

import MarketPredictorClient from './client';
import { useLanguage } from '@/contexts/language-context';

export default function MarketPredictorPage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          {t('marketPredictorTitle')}
        </h1>
        <p className="text-muted-foreground">
          {t('marketPredictorDesc')}
        </p>
      </div>
      <MarketPredictorClient />
    </div>
  );
}
