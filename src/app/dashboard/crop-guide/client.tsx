
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/language-context';
import { Search, Loader2 } from 'lucide-react';
import { getCropInfo, type CropInfo } from '@/ai/flows/get-crop-info-flow';
import { useToast } from '@/hooks/use-toast';

const initialCrops: CropInfo[] = [
  {
    name: 'Rice',
    description: 'Requires significant water and labor. Best grown in flooded paddies in tropical climates.',
    image: 'https://images.unsplash.com/photo-1597994025812-4a40739343dd?q=80&w=870&auto=format&fit=crop',
    imageHint: 'rice paddy field',
    isAiGenerated: false,
  },
  {
    name: 'Wheat',
    description: 'A staple grain grown worldwide. Prefers temperate climates and well-drained soil.',
    image: 'https://images.unsplash.com/photo-1542282218-1355a1a1b1a7?q=80&w=870&auto=format&fit=crop',
    imageHint: 'wheat field sunset',
    isAiGenerated: false,
  },
  {
    name: 'Tomatoes',
    description: 'Popular fruit vegetable. Needs plenty of sun and can be grown in fields or greenhouses.',
    image: 'https://images.unsplash.com/photo-1594057288624-9359e1997565?q=80&w=774&auto=format&fit=crop',
    imageHint: 'tomato plants',
    isAiGenerated: false,
  },
  {
    name: 'Potatoes',
    description: 'Versatile tuber crop. Grows well in cool climates with loose, sandy soil.',
    image: 'https://images.unsplash.com/photo-1595454133445-67152a65893e?q=80&w=870&auto=format&fit=crop',
    imageHint: 'potato harvest',
    isAiGenerated: false,
  },
];

const CropCard = ({ crop }: { crop: CropInfo }) => (
    <Card>
    <CardHeader>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image 
                src={crop.image} 
                alt={crop.name}
                data-ai-hint={crop.imageHint}
                fill
                className="object-cover"
            />
        </div>
    </CardHeader>
    <CardContent>
        <h2 className="text-xl font-bold font-headline">{crop.name}</h2>
        <p className="text-muted-foreground mt-2">{crop.description}</p>
    </CardContent>
    </Card>
);

export default function CropGuideClient() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState('');
  const [crops, setCrops] = useState(initialCrops);
  const [isSearching, setIsSearching] = useState(false);

  const filteredCrops = crops.filter(crop =>
    crop.name.toLowerCase().includes(searchQuery.toLowerCase()) && !crop.isAiGenerated
  );
  
  const aiSearchedCrop = crops.find(crop => crop.isAiGenerated);

  const handleAiSearch = async () => {
    if (!searchQuery.trim()) return;
    setIsSearching(true);
    try {
        const result = await getCropInfo({ cropName: searchQuery });
        
        // Remove previous AI result before adding new one
        const updatedCrops = crops.filter(c => !c.isAiGenerated);
        setCrops([result, ...updatedCrops]);

    } catch (error) {
        toast({ variant: 'destructive', title: "Search Failed", description: "Could not fetch information for this crop."});
        console.error("AI Crop Search Failed:", error);
    } finally {
        setIsSearching(false);
    }
  };


  const showAiSearchButton = searchQuery.length > 0 && filteredCrops.length === 0 && !aiSearchedCrop;

  return (
    <div className="space-y-6">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
                type="search"
                placeholder="Search for a crop..."
                className="w-full max-w-sm pl-10"
                value={searchQuery}
                onChange={(e) => {
                    setSearchQuery(e.target.value);
                    // Clear AI result if search query changes
                    if (aiSearchedCrop) {
                        setCrops(crops.filter(c => !c.isAiGenerated));
                    }
                }}
            />
        </div>

        {aiSearchedCrop && (
            <div className="border-l-4 border-primary pl-4 py-2">
                <h3 className="text-lg font-semibold">AI Search Result for "{aiSearchedCrop.name}"</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
                    <CropCard crop={aiSearchedCrop} />
                </div>
                 <hr className="my-6" />
                 <h3 className="text-lg font-semibold">Common Crops</h3>
            </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCrops.map((crop) => (
                <CropCard key={crop.name} crop={crop} />
            ))}
        </div>

        {showAiSearchButton && (
            <div className="text-center py-10 border-2 border-dashed rounded-lg">
                <p className="text-lg font-semibold">No crop named "{searchQuery}" in our guide.</p>
                <p className="text-muted-foreground mb-4">Would you like to ask our AI assistant?</p>
                <Button onClick={handleAiSearch} disabled={isSearching}>
                    {isSearching ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Search className="mr-2 h-4 w-4" />}
                    Search for "{searchQuery}" with AI
                </Button>
            </div>
        )}

        {searchQuery.length > 0 && filteredCrops.length === 0 && !showAiSearchButton && !aiSearchedCrop &&(
            <div className="text-center py-10">
                <p className="text-lg font-semibold">No crops found</p>
                <p className="text-muted-foreground">Try adjusting your search or use the AI search button.</p>
            </div>
        )}
    </div>
  );
}
