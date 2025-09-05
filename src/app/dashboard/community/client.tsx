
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

const initialPosts = [
  {
    id: 1,
    user: 'Ramesh K.',
    avatar: 'https://picsum.photos/id/1011/50/50',
    image: 'https://picsum.photos/seed/tomato/600/400',
    imageHint: 'tomato plant',
    originalText: 'My tomato plants are growing well this season! Using organic fertilizer.',
    translatedText: null as string | null,
    isTranslating: false,
    language: 'en',
  },
  {
    id: 2,
    user: 'Sunita M.',
    avatar: 'https://picsum.photos/id/1027/50/50',
    image: 'https://picsum.photos/seed/wheat/600/400',
    imageHint: 'wheat field',
    originalText: 'गेहूं की अच्छी फसल। भंडारण के लिए कोई सलाह?',
    translatedText: null,
    isTranslating: false,
    language: 'hi',
  },
  {
    id: 3,
    user: 'Deepak P.',
    avatar: 'https://picsum.photos/id/1005/50/50',
    image: 'https://picsum.photos/seed/paddy/600/400',
    imageHint: 'paddy field',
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

  const handleTranslate = async (postId: number, text: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: true } : p));
    try {
      const result = await translateCommunityPost({ text, targetLanguage: 'en' });
      setPosts(posts.map(p => p.id === postId ? { ...p, translatedText: result.translatedText, isTranslating: false } : p));
    } catch (error) {
      toast({ variant: 'destructive', title: 'Translation failed' });
      setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: false } : p));
    }
  };
  
  const PostCard = ({ post }: { post: Post }) => (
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
        <p>{post.translatedText || post.originalText}</p>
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
        {post.language !== 'en' && (
          <Button variant="ghost" size="sm" onClick={() => handleTranslate(post.id, post.originalText)} disabled={post.isTranslating}>
            {post.isTranslating ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Languages className="mr-2 h-4 w-4" />
            )}
            {post.translatedText ? 'Show Original' : 'Translate to English'}
          </Button>
        )}
        <div className="flex-grow"></div>
        <Button variant="ghost" size="sm">Like</Button>
        <Button variant="ghost" size="sm">Comment</Button>
      </CardFooter>
    </Card>
  );

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src="https://picsum.photos/100" alt="Farmer John" />
              <AvatarFallback>FJ</AvatarFallback>
            </Avatar>
            <Textarea placeholder="Share what's on your mind, Farmer John..." className="flex-grow" />
          </div>
        </CardHeader>
        <CardFooter className="flex justify-between">
          <Button variant="ghost" size="icon">
            <ImagePlus className="h-5 w-5" />
          </Button>
          <Button>
            <Send className="mr-2 h-4 w-4" /> Post
          </Button>
        </CardFooter>
      </Card>
      
      {posts.map(post => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
