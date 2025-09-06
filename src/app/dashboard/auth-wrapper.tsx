
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@/contexts/user-context';
import { Skeleton } from '@/components/ui/skeleton';

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();

  useEffect(() => {
    // If not loading and no user, redirect to login page
    if (!loading && !user) {
      router.replace('/');
    }
  }, [user, loading, router]);

  // While loading, show a skeleton screen
  if (loading || !user) {
    return (
      <div className="flex flex-col h-screen bg-background">
        <header className="fixed top-0 left-0 right-0 z-40 bg-card/80 backdrop-blur-sm border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Skeleton className="h-8 w-32" />
                <div className="flex items-center gap-2 md:gap-4">
                    <Skeleton className="h-9 w-24 hidden md:block" />
                    <Skeleton className="h-9 w-9 rounded-full" />
                    <Skeleton className="h-9 w-9 rounded-full" />
                </div>
            </div>
        </header>
        <main className="flex-grow overflow-y-auto pt-16">
          <div className="container mx-auto px-4 py-6 space-y-6">
            <Skeleton className="h-32 w-full rounded-lg" />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <Skeleton className="h-48 w-full rounded-lg" />
                    <Skeleton className="h-48 w-full rounded-lg" />
                </div>
                <div className="space-y-6">
                    <Skeleton className="h-64 w-full rounded-lg" />
                    <Skeleton className="h-64 w-full rounded-lg" />
                </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  // If user is logged in, render the children
  return <>{children}</>;
}
