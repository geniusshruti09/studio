
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthForm from '@/components/auth-form';
import LanguageSwitcher from '@/components/language-switcher';
import Logo from '@/components/logo';
import { useUser } from '@/contexts/user-context';
import { Skeleton } from '@/components/ui/skeleton';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.replace('/dashboard');
    }
  }, [user, loading, router]);

  if (loading || user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-background">
        <Skeleton className="h-[500px] w-full max-w-sm" />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-accent/10 z-0"></div>
      <div className="absolute -bottom-1/3 -left-1/4 w-96 h-96 bg-primary/20 rounded-full filter blur-3xl opacity-50 animate-pulse"></div>
      <div className="absolute -top-1/3 -right-1/4 w-96 h-96 bg-accent/20 rounded-full filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>

      <div className="absolute top-4 right-4 z-20">
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-sm z-10 p-4">
        <div className="flex justify-center mb-6">
          <Logo />
        </div>
        <h1 className="text-2xl font-headline font-bold text-center mb-2 text-foreground">Welcome to FarmGuide</h1>
        <p className="text-center text-muted-foreground mb-8">Your Smart Farming Companion</p>
        <AuthForm />
      </div>
      
      <div className="absolute bottom-4 text-sm text-muted-foreground z-10 flex items-center gap-4">
        <span className="text-foreground/60">Made for Farmers</span>
        <Separator orientation="vertical" className="h-4 bg-foreground/20" />
        <Link href="#" className="hover:text-foreground transition-colors">Contact Us</Link>
        <Separator orientation="vertical" className="h-4 bg-foreground/20" />
        <Link href="#" className="hover:text-foreground transition-colors">Help & Support</Link>
      </div>
    </div>
  );
}
