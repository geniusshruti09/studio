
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
    image: 'https://picsum.photos/seed/vegetables/400/200',
    imageHint: 'vegetable harvest',
    text: 'My tomato plants are growing well this season! Using organic fertilizer.',
  },
  {
    user: 'Sunita M.',
    avatar: 'https://picsum.photos/id/1027/50/50',
    image: 'https://picsum.photos/seed/farmequipment/400/200',
    imageHint: 'farm equipment',
    text: 'Good wheat harvest. Any advice for storing?',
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
              <Image
                src={post.image}
                alt="Community post"
                data-ai-hint={post.imageHint}
                width={400}
                height={200}
                className="rounded-lg mt-2 aspect-video object-cover"
              />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};

export default CommunityPreview;
