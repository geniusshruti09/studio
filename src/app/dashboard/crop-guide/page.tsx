
"use client";

import CropGuideClient from './client';
import { useLanguage } from '@/contexts/language-context';

export default function CropGuidePage() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-headline text-foreground">
          {t('cropGuideTitle')}
        </h1>
        <p className="text-muted-foreground">
          {t('cropGuideDesc')}
        </p>
      </div>
      <CropGuideClient />
    </div>
  );
}
