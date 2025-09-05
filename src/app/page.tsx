
import AuthForm from '@/components/auth-form';
import LanguageSwitcher from '@/components/language-switcher';
import Logo from '@/components/logo';

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full bg-background relative overflow-hidden">
      {/* Background decoration */}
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
      
      <div className="absolute bottom-4 text-sm text-foreground/60 z-10">
        Made for Farmers
      </div>
    </div>
  );
}
