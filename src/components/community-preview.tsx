
"use client";

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/language-context';

const posts = [
  {
    user: 'Ramesh K.',
    avatar: 'https://picsum.photos/id/1011/50/50',
    image: 'https://images.stockcake.com/public/e/6/e/e6e4865c-08b7-4633-b428-f5658462485e_large/farmers-tending-crops-stockcake.jpg',
    imageHint: 'farmer working',
    text: 'My wheat crop is looking great this season!',
  },
  {
    user: 'Sunita M.',
    avatar: 'https://picsum.photos/id/1027/50/50',
    image: 'https://www.allaboutlean.com/wp-content/uploads/2021/11/Tomato-Harvest-Armenia.jpg',
    imageHint: 'tomato harvest',
    text: 'Just harvested my first batch of tomatoes. They are delicious!',
  },
];

const CommunityPreview = () => {
  const { t } = useLanguage();
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
            <CardTitle>{t('community')}</CardTitle>
            <CardDescription>{t('latestFromFarmers')}</CardDescription>
        </div>
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/community">
            {t('viewAll')} <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {posts.map((post, index) => (
          <div key={index} className="flex gap-3">
            <Avatar>
              <AvatarImage src={post.avatar} alt={post.user} />
              <AvatarFallback>{post.user.substring(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="space-y-1">
              <p className="font-semibold text-sm">{post.user}</p>
              <p className="text-sm text-muted-foreground">{post.text}</p>
              <div className="relative w-full aspect-video mt-2 rounded-lg overflow-hidden">
                <Image
                  src={post.image}
                  alt="Community post"
                  data-ai-hint={post.imageHint}
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default CommunityPreview;
