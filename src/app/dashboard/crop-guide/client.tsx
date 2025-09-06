
"use client";

import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/contexts/language-context';

const crops = [
  {
    nameKey: 'rice',
    image: 'https://images.unsplash.com/photo-1597994025812-4a40739343dd?q=80&w=870&auto=format&fit=crop',
    imageHint: 'rice paddy field',
    descriptionKey: 'riceDesc',
  },
  {
    nameKey: 'wheat',
    image: 'https://images.unsplash.com/photo-1542282218-1355a1a1b1a7?q=80&w=870&auto=format&fit=crop',
    imageHint: 'wheat field sunset',
    descriptionKey: 'wheatDesc',
  },
  {
    nameKey: 'tomatoes',
    image: 'https://images.unsplash.com/photo-1594057288624-9359e1997565?q=80&w=774&auto=format&fit=crop',
    imageHint: 'tomato plants',
    descriptionKey: 'tomatoesDesc',
  },
  {
    nameKey: 'potatoes',
    image: 'https://images.unsplash.com/photo-1595454133445-67152a65893e?q=80&w=870&auto=format&fit=crop',
    imageHint: 'potato harvest',
    descriptionKey: 'potatoesDesc',
  },
];

export default function CropGuideClient() {
  const { t } = useLanguage();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {crops.map((crop) => (
        <Card key={crop.nameKey}>
          <CardHeader>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
                <Image 
                    src={crop.image} 
                    alt={t(crop.nameKey)}
                    data-ai-hint={crop.imageHint}
                    fill
                    className="object-cover"
                />
            </div>
          </CardHeader>
          <CardContent>
            <h2 className="text-xl font-bold font-headline">{t(crop.nameKey)}</h2>
            <p className="text-muted-foreground mt-2">{t(crop.descriptionKey)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
