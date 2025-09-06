
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Droplets, Clock, CloudSun } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const SmartIrrigationWidget = () => {
  const { t } = useLanguage();

  const suggestions = [
    {
      title: "Today's Schedule (Hot & Sunny)",
      icon: CloudSun,
      advice: "Water early morning (5-7 AM) to reduce evaporation. Deep watering recommended.",
    },
    {
      title: "Watering Amount",
      icon: Droplets,
      advice: "Approx. 1-1.5 inches for loamy soil. Check soil moisture before starting.",
    },
    {
      title: "Next 3 Days",
      icon: Clock,
      advice: "Similar conditions expected. Monitor for rain on Thursday before watering.",
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('smartIrrigation')}</CardTitle>
        <CardDescription>{t('aiWateringAdvice')}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {suggestions.map((suggestion, index) => (
           <div key={index} className="flex items-start gap-3">
             <div className="p-2 bg-primary/10 rounded-md mt-1">
                <suggestion.icon className="h-5 w-5 text-primary" />
             </div>
             <div>
               <h3 className="font-semibold text-sm">{suggestion.title}</h3>
               <p className="text-sm text-muted-foreground">{suggestion.advice}</p>
             </div>
           </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default SmartIrrigationWidget;
