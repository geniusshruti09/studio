
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { useLanguage } from '@/contexts/language-context';
import { Search } from 'lucide-react';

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
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCrops = crops.filter(crop =>
    t(crop.nameKey).toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search for a crop..."
                className="w-full max-w-sm pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCrops.map((crop) => (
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

        {filteredCrops.length === 0 && (
            <div className="text-center py-10">
                <p className="text-lg font-semibold">No crops found</p>
                <p className="text-muted-foreground">Try adjusting your search.</p>
            </div>
        )}
    </div>
  );
}
