
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useLanguage } from '@/contexts/language-context';
import { Search, PlusCircle } from 'lucide-react';
import { useUser } from '@/contexts/user-context';

const initialListings = [
  {
    id: '1',
    name: 'Organic Tomato Seeds',
    price: 150,
    category: 'seeds',
    image: 'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?q=80&w=1780&auto=format&fit=crop',
    imageHint: 'tomato seeds',
    seller: 'Sunita M.',
    sellerAvatar: 'https://i.pravatar.cc/150?u=sunita',
  },
  {
    id: '2',
    name: 'Heavy Duty Garden Hoe',
    price: 800,
    category: 'tools',
    image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1770&auto=format&fit=crop',
    imageHint: 'gardening tools',
    seller: 'Ramesh K.',
    sellerAvatar: 'https://i.pravatar.cc/150?u=ramesh',
  },
  {
    id: '3',
    name: 'NPK Fertilizer (5kg)',
    price: 550,
    category: 'fertilizers',
    image: 'https://images.unsplash.com/photo-1605152276807-4e64f434a99d?q=80&w=1770&auto=format&fit=crop',
    imageHint: 'fertilizer bag',
    seller: 'Deepak P.',
    sellerAvatar: 'https://i.pravatar.cc/150?u=deepak',
  },
  {
    id: '4',
    name: 'High-Yield Paddy Seeds',
    price: 300,
    category: 'seeds',
    image: 'https://images.unsplash.com/photo-1530018369974-72a35a6504a3?q=80&w=1770&auto=format&fit=crop',
    imageHint: 'rice grains',
    seller: 'Priya S.',
    sellerAvatar: 'https://i.pravatar.cc/150?u=priya',
  },
];

type Listing = typeof initialListings[0];

const ListingCard = ({ listing }: { listing: Listing }) => (
    <Card className="overflow-hidden">
        <div className="relative aspect-square w-full">
            <Image 
                src={listing.image}
                alt={listing.name}
                data-ai-hint={listing.imageHint}
                fill
                className="object-cover"
            />
        </div>
        <CardContent className="p-4">
            <h3 className="font-semibold text-lg truncate">{listing.name}</h3>
            <p className="text-primary font-bold text-xl mt-1">₹{listing.price}</p>
        </CardContent>
        <CardFooter className="flex justify-between items-center p-4 pt-0">
             <div className="flex items-center gap-2">
                <Avatar className="h-8 w-8">
                    <AvatarImage src={listing.sellerAvatar} alt={listing.seller} />
                    <AvatarFallback>{listing.seller.substring(0, 2)}</AvatarFallback>
                </Avatar>
                <span className="text-sm text-muted-foreground">{listing.seller}</span>
             </div>
             <Button size="sm">View</Button>
        </CardFooter>
    </Card>
);


export default function MarketplaceClient() {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [listings, setListings] = useState(initialListings);
  
  const filteredListings = listings.filter(listing => {
    const matchesCategory = category === 'all' || listing.category === category;
    const matchesSearch = listing.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 justify-between">
            <div className="relative flex-grow">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                    type="search"
                    placeholder={t('searchPlaceholder')}
                    className="w-full pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>
            <div className="flex gap-4">
                <Select value={category} onValueChange={setCategory}>
                    <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder={t('allCategories')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="all">{t('allCategories')}</SelectItem>
                        <SelectItem value="seeds">{t('seeds')}</SelectItem>
                        <SelectItem value="fertilizers">{t('fertilizers')}</SelectItem>
                        <SelectItem value="tools">{t('tools')}</SelectItem>
                    </SelectContent>
                </Select>
                 <Button className="w-full sm:w-auto">
                    <PlusCircle className="mr-2 h-5 w-5" />
                    {t('addListing')}
                </Button>
            </div>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredListings.map((listing) => (
                <ListingCard key={listing.id} listing={listing} />
            ))}
        </div>
        
        {filteredListings.length === 0 && (
             <div className="text-center py-10 border-2 border-dashed rounded-lg col-span-full">
                <p className="text-lg font-semibold">No listings found</p>
                <p className="text-muted-foreground mb-4">Try adjusting your search or category filters.</p>
            </div>
        )}
    </div>
  );
}
