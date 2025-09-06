
import type { ReactNode } from 'react';
import Header from '@/components/header';
import BottomNav from '@/components/bottom-nav';
import AuthWrapper from './auth-wrapper';
import FarmGuideChatbot from '@/components/farm-guide-chatbot';
import { NotificationSidebar } from '@/components/notification-sidebar';

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <AuthWrapper>
      <div className="flex flex-col h-screen bg-background">
        <Header />
        <main className="flex-grow overflow-y-auto pb-20 md:pb-0 pt-16">
          <div className="container mx-auto px-4 py-6">
            {children}
          </div>
        </main>
        <BottomNav />
        <FarmGuideChatbot />
        <NotificationSidebar />
      </div>
    </AuthWrapper>
  );
}
