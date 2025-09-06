
"use client";

import { useState, useRef } from 'react';
import Image from 'next/image';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
import { Languages, Loader2, Send, ImagePlus, X } from 'lucide-react';
import { translateCommunityPost } from '@/ai/flows/translate-community-posts';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/contexts/language-context';
import { useUser } from '@/contexts/user-context';
import { Input } from '@/components/ui/input';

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

type Post = (typeof initialPosts)[0];

const PostCard = ({ post, onTranslate }: { post: Post; onTranslate: (postId: number, text: string, targetLang: string) => void }) => {
    const { t } = useLanguage();
    const [showTranslated, setShowTranslated] = useState(false);

    const textToShow = showTranslated && post.translatedText ? post.translatedText : post.originalText;
    let buttonText = post.language !== 'en' ? t('translateToEnglish') : '';
    if (post.translatedText) {
        buttonText = showTranslated ? t('showOriginal') : t('translateToEnglish');
    }

    const handleTranslateClick = () => {
        if (post.translatedText) {
            setShowTranslated(prev => !prev);
        } else {
            onTranslate(post.id, post.originalText, 'en');
        }
    };
    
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
          <div className="relative aspect-video w-full overflow-hidden rounded-lg">
            <Image
              src={post.image}
              alt="Community post"
              data-ai-hint={post.imageHint}
              fill
              className="object-cover"
            />
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between">
        {post.language !== 'en' && (
          <Button variant="ghost" size="sm" onClick={handleTranslateClick} disabled={post.isTranslating}>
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

export default function CommunityClient() {
  const [posts, setPosts] = useState(initialPosts);
  const [newPostText, setNewPostText] = useState('');
  const [newPostImage, setNewPostImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const { toast } = useToast();
  const { t } = useLanguage();
  const { profile } = useUser();

  const handleTranslate = async (postId: number, text: string, targetLanguage: string) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: true } : p));
    try {
      const result = await translateCommunityPost({ text, targetLanguage });
      setPosts(currentPosts => 
        currentPosts.map(p => 
          p.id === postId 
          ? { ...p, translatedText: result.translatedText, isTranslating: false } 
          : p
        )
      );
    } catch (error) {
      toast({ variant: 'destructive', title: t('translationFailed') });
      setPosts(posts.map(p => p.id === postId ? { ...p, isTranslating: false } : p));
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setNewPostImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreatePost = () => {
    if (!newPostText.trim() && !newPostImage) {
      toast({ variant: 'destructive', title: "Cannot create empty post." });
      return;
    }
    setIsPosting(true);

    // Simulate AI processing and post creation
    setTimeout(() => {
        const newPost: Post = {
            id: posts.length + 1,
            user: profile?.name || 'You',
            avatar: profile?.profilePictureUrl || 'https://i.pravatar.cc/150?u=you',
            originalText: newPostText,
            image: imagePreview || '',
            imageHint: 'new post',
            translatedText: null,
            isTranslating: false,
            language: 'en',
        };

        setPosts([newPost, ...posts]);
        setNewPostText('');
        setNewPostImage(null);
        setImagePreview(null);
        setIsPosting(false);
        toast({ title: "Post created successfully!"});
    }, 1000);
  };
  
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <Card>
        <CardHeader>
            <div className="flex items-start gap-3">
                <Avatar>
                <AvatarImage src={profile?.profilePictureUrl} alt={profile?.name} />
                <AvatarFallback>{profile?.name?.substring(0,2) || 'FJ'}</AvatarFallback>
                </Avatar>
                <Textarea 
                    placeholder={t('shareYourMind', { name: profile?.name || 'Farmer' })} 
                    className="flex-grow"
                    value={newPostText}
                    onChange={(e) => setNewPostText(e.target.value)} 
                />
            </div>
            {imagePreview && (
                <div className="mt-4 pl-12 relative">
                    <Image src={imagePreview} alt="Image preview" width={100} height={100} className="rounded-lg" />
                    <Button 
                        variant="destructive" size="icon" 
                        className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                        onClick={() => {
                            setNewPostImage(null);
                            setImagePreview(null);
                            if(fileInputRef.current) fileInputRef.current.value = '';
                        }}
                    >
                        <X className="h-4 w-4" />
                    </Button>
                </div>
            )}
        </CardHeader>
        <CardFooter className="flex justify-between">
            <Button variant="ghost" size="icon" onClick={() => fileInputRef.current?.click()}>
                <ImagePlus className="h-5 w-5" />
            </Button>
            <Input 
                type="file" 
                ref={fileInputRef} 
                className="hidden"
                accept="image/*" 
                onChange={handleFileChange} 
            />
          <Button onClick={handleCreatePost} disabled={isPosting}>
            {isPosting ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />} 
            {t('post')}
          </Button>
        </CardFooter>
      </Card>
      
      {posts.map(post => <PostCard key={post.id} post={post} onTranslate={handleTranslate} />)}
    </div>
  );
}
