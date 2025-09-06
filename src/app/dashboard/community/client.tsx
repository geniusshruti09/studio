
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
import { useUser } from '@/contexts/user-context';

const initialPosts = [
  {
    id: 1,
    user: 'Ramesh K.',
    avatar: 'https://i.pravatar.cc/150?u=ramesh',
    image: 'https://images.unsplash.com/photo-1560493676-04071c5f467b?q=80&w=1974&auto=format&fit=crop',
    imageHint: 'wheat field',
    originalText: 'My tomato plants are growing well this season! Using organic fertilizer.',
    translatedText: null as string | null,
    isTranslating: false,
    language: 'en',
  },
  {
    id: 2,
    user: 'Sunita M.',
    avatar: 'https://i.pravatar.cc/150?u=sunita',
    image: 'https://images.unsplash.com/photo-1615486511389-1835c635c3c1?q=80&w=2070&auto=format&fit=crop',
    imageHint: 'grain storage',
    originalText: 'गेहूं की अच्छी फसल। भंडारण के लिए कोई सलाह?',
    translatedText: null,
    isTranslating: false,
    language: 'hi',
  },
  {
    id: 3,
    user: 'Deepak P.',
    avatar: 'https://i.pravatar.cc/150?u=deepak',
    image: 'https://images.unsplash.com/photo-1597402888434-2491139366f4?q=80&w=1974&auto=format&fit=crop',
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
  const { profile } = useUser();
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
              <AvatarImage src={profile?.profilePictureUrl} alt={profile?.name} />
              <AvatarFallback>{profile?.name?.substring(0,2) || 'FJ'}</AvatarFallback>
            </Avatar>
            <Textarea placeholder={t('shareYourMind', { name: profile?.name || 'Farmer' })} className="flex-grow" />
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
