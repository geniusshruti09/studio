
import type { Metadata } from 'next';
import { Toaster } from "@/components/ui/toaster";
import { LanguageProvider } from '@/contexts/language-context';
import { UserProvider } from '@/contexts/user-context';
import './globals.css';

export const metadata: Metadata = {
  title: 'FarmGuide',
  description: 'Your Smart Farming Companion',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"   
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:ital,wght@0,400;0,700;1,400;1,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <LanguageProvider>
          <UserProvider>
            {children}
            <Toaster />
          </UserProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
