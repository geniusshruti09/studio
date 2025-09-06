
"use client";

import { useState } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Languages, Loader2, Send, ImagePlus } from 'lucide-react';
import { translateCommunityPost } from '@/ai/flows/translate-community-posts';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';

const initialPosts = [
  {
    id: 1,
    user: 'Ramesh K.',
    avatar: 'https://picsum.photos/id/1011/50/50',
    image: 'https://picsum.photos/seed/wheat/600/400',
    imageHint: 'wheat field',
    originalText: 'My tomato plants are growing well this season! Using organic fertilizer.',
    translatedText: null as string | null,
    isTranslating: false,
    language: 'en',
  },
  {
    id: 2,
    user: 'Sunita M.',
    avatar: 'https://picsum.photos/id/1027/50/50',
    image: 'https://picsum.photos/seed/storage/600/400',
    imageHint: 'grain storage',
    originalText: 'गेहूं की अच्छी फसल। भंडारण के लिए कोई सलाह?',
    translatedText: null,
    isTranslating: false,
    language: 'hi',
  },
  {
    id: 3,
    user: 'Deepak P.',
    avatar: 'https://picsum.photos/id/1005/50/50',
    image: 'https://picsum.photos/seed/ricepaddy/600/400',
    imageHint: 'paddy field sunset',
    originalText: 'ମୋର ଧାନ ଫସଲରେ ଏକ ନୂଆ ପୋକ ଦେଖାଯାଉଛି। କିଛି ପ୍ରତିକାର ଅଛି କି?',
    translatedText: null,
    isTranslating: false,
    language: 'or',
  },
];

type Post = typeof initialPosts[0];

export default function CommunityClient() {
  const [posts, setPosts] = useState(initialPosts);
  const { toast } = useToast();
  const { t } = useLanguage();
  const [showTranslated, setShowTranslated] = useState<{[key: number]: boolean}>({});

  const handleTranslate = async (postId: number, text: string, targetLanguage: string) => {
    const currentPost = posts.find(p => p.id === postId);
    if (!currentPost) return;

    // Toggle showing original vs translated
    if (currentPost.translatedText) {
      setShowTranslated(prev => ({...prev, [postId]: !prev[postId]}));
      return;
    }

    setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: true } : p));
    try {
      const result = await translateCommunityPost({ text, targetLanguage });
      setPosts(posts.map(p => p.id === postId ? { ...p, translatedText: result.translatedText, isTranslating: false } : p));
      setShowTranslated(prev => ({...prev, [postId]: true}));
    } catch (error) {
      toast({ variant: 'destructive', title: t('translationFailed') });
      setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: false } : p));
    }
  };
  
  const PostCard = ({ post }: { post: Post }) => {
    const displayTranslateButton = post.language !== 'en';
    const textToShow = showTranslated[post.id] ? post.translatedText : post.originalText;
    const buttonText = showTranslated[post.id] ? t('showOriginal') : t('translateToEnglish');

    return (
    <Card>
      <CardHeader className="flex flex-row gap-3 space-y-0">
        <Avatar>
          <AvatarImage src={post.avatar} alt={post.user} />
          <AvatarFallback>{post.user.substring(0, 2)}</AvatarFallback>
        </Avatar>
        <div>
          <p className="font-semibold">{post.user}</p>
          <p className="text-sm text-muted-foreground">2 hours ago</p>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <p>{textToShow}</p>
        {post.image && (
          <Image
            src={post.image}
            alt="Community post"
            data-ai-hint={post.imageHint}
            width={600}
            height={400}
            className="rounded-lg aspect-video object-cover"
          />
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        {displayTranslateButton && (
          <Button variant="ghost" size="sm" onClick={() => handleTranslate(post.id, post.originalText, 'en')} disabled={post.isTranslating}>
            {post.isTranslating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Languages className="mr-2 h-4 w-4" />
            )}
            {buttonText}
          </Button>
        )}
        <div className="flex-grow"></div>
        <Button variant="ghost" size="sm">{t('like')}</Button>
        <Button variant="ghost" size="sm">{t('comment')}</Button>
      </CardFooter>
    </Card>
  )};

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/seed/farmerphone/100/100" alt="Farmer using phone" />
              <AvatarFallback>FJ</AvatarFallback>
            </Avatar>
            <Textarea placeholder={t('shareYourMind')} className="flex-grow" />
          </div>
        </CardHeader>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" size="icon">
            <ImagePlus className="h-5 w-5" />
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" /> {t('post')}
          </Button>
        </CardFooter>
      </Card>
      
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
