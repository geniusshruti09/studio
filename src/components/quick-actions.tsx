
"use client";

import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sprout, ScanLine, LineChart, BookOpen, Store, Trophy } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const QuickActions = () => {
  const { t } = useLanguage();

  const actions = [
    {
      title: t('cropRecommendations'),
      href: '/dashboard/crop-recommendation',
      icon: Sprout,
      description: t('aiDrivenSuggestions'),
    },
    {
      title: t('diseaseDetector'),
      href: '/dashboard/disease-detector',
      icon: ScanLine,
      description: t('identifyPlantDiseases'),
    },
    {
      title: t('marketPredictor'),
      href: '/dashboard/market-predictor',
      icon: LineChart,
      description: t('forecastMarketPrices'),
    },
    {
      title: t('cropGuide'),
      href: '/dashboard/crop-guide',
      icon: BookOpen,
      description: t('learnAboutCrops'),
    },
    {
      title: t('marketplace'),
      href: '/dashboard/marketplace',
      icon: Store,
      description: t('buySellGoods'),
    },
    {
      title: "Leaderboard",
      href: '/dashboard/leaderboard',
      icon: Trophy,
      description: "See top users",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('quickActions')}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
          {actions.map(({ title, href, icon: Icon, description }) => (
            <Link key={title} href={href} passHref>
              <div className="flex flex-col items-center justify-center p-4 border rounded-lg h-full text-center hover:bg-muted/50 transition-colors">
                <Icon className="w-10 h-10 mb-2 text-primary" />
                <p className="font-semibold text-sm">{title}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default QuickActions;
