
"use client";

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Bot, X, Send, Loader2, Mic, Volume2, VolumeX } from 'lucide-react';
import { askFarmGuideAssistant } from '@/ai/flows/farm-guide-chatbot-flow';
import { useUser } from '@/contexts/user-context';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { useLanguage } from './../contexts/language-context';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';
import { cn } from '@/lib/utils';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

// Check for SpeechRecognition and SpeechSynthesis APIs
const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
const speechRecognitionAvailable = !!SpeechRecognition;
const speechSynthesisAvailable = 'speechSynthesis' in window;

export default function FarmGuideChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isTtsEnabled, setIsTtsEnabled] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Hello! I'm the FarmGuide Assistant. How can I help you today? You can ask me about how to use the app or for general farming advice.",
    },
  ]);
  const { profile } = useUser();
  const { t, language } = useLanguage();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);


  useEffect(() => {
    if (scrollAreaRef.current) {
        scrollAreaRef.current.scrollTo({
            top: scrollAreaRef.current.scrollHeight,
            behavior: 'smooth'
        });
    }
  }, [messages]);

  useEffect(() => {
    if (speechRecognitionAvailable) {
        recognitionRef.current = new SpeechRecognition();
        const recognition = recognitionRef.current;
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = language;

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            handleSendMessage(null, transcript); // Automatically send after speech is recognized
            setIsListening(false);
        };

        recognition.onerror = (event: any) => {
            console.error('Speech recognition error', event.error);
            setIsListening(false);
        };

         recognition.onend = () => {
            setIsListening(false);
        };
    }
  }, [language]);


  const speak = (text: string) => {
    if (!speechSynthesisAvailable || !isTtsEnabled) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = (e) => {
        console.error("Speech synthesis error", e);
        setIsSpeaking(false);
    };
    window.speechSynthesis.speak(utterance);
  }

  const handleSendMessage = async (e: React.FormEvent | null, text: string = input) => {
    e?.preventDefault();
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const result = await askFarmGuideAssistant({ question: text, language });
      const assistantMessage: Message = { role: 'assistant', content: result.answer };
      setMessages(prev => [...prev, assistantMessage]);
      speak(result.answer);
    } catch (error) {
      const errorMessage: Message = { role: 'assistant', content: "Sorry, I'm having trouble connecting. Please try again later." };
      setMessages(prev => [...prev, errorMessage]);
      speak(errorMessage.content);
    } finally {
      setIsLoading(false);
    }
  };

  const handleMicClick = () => {
    if (!speechRecognitionAvailable) {
        alert("Speech recognition is not available in your browser.");
        return;
    }

    if (isListening) {
        recognitionRef.current.stop();
        setIsListening(false);
    } else {
        recognitionRef.current.lang = language;
        recognitionRef.current.start();
        setIsListening(true);
    }
  };
  
  const toggleTts = () => {
    setIsTtsEnabled(prev => {
        if (prev && isSpeaking) {
            window.speechSynthesis.cancel();
        }
        return !prev;
    });
  };

  return (
    <>
      <div className="fixed bottom-20 right-4 z-50 md:bottom-6">
        <Button onClick={() => setIsOpen(!isOpen)} size="icon" className="rounded-full w-14 h-14 shadow-lg">
          {isOpen ? <X /> : <Bot />}
        </Button>
      </div>

      {isOpen && (
        <Card className="fixed bottom-20 right-4 z-40 w-[calc(100vw-32px)] max-w-sm h-[60vh] flex flex-col shadow-2xl md:bottom-24">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
                <Bot /> FarmGuide Assistant
            </CardTitle>
             <div className="flex items-center gap-1">
                 {speechSynthesisAvailable && (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button variant="ghost" size="icon" onClick={toggleTts}>
                                    {isTtsEnabled ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5 text-muted-foreground" />}
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                                <p>{isTtsEnabled ? t('chatbotSpeakerOn') : t('chatbotSpeakerOff')}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                 )}
                <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-4 w-4" />
                </Button>
            </div>
          </CardHeader>
          
          <CardContent className="flex-grow overflow-hidden p-0">
            <ScrollArea className="h-full p-6" ref={scrollAreaRef}>
              <div className="space-y-4">
                {messages.map((message, index) => (
                  <div key={index} className={`flex items-start gap-3 ${message.role === 'user' ? 'justify-end' : ''}`}>
                    {message.role === 'assistant' && (
                      <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex items-center justify-center">
                        <Bot className="h-5 w-5" />
                      </Avatar>
                    )}
                    <div className={`rounded-lg px-3 py-2 max-w-[80%] text-sm ${
                        message.role === 'user'
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted'
                      }`}
                    >
                      {message.content}
                    </div>
                     {message.role === 'user' && (
                      <Avatar className="h-8 w-8">
                        <AvatarImage src={profile?.profilePictureUrl} />
                        <AvatarFallback>{profile?.name?.substring(0,2) || 'U'}</AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}
                {isLoading && (
                    <div className="flex items-start gap-3">
                         <Avatar className="h-8 w-8 bg-primary text-primary-foreground flex items-center justify-center">
                            <Bot className="h-5 w-5" />
                        </Avatar>
                        <div className="rounded-lg px-3 py-2 bg-muted">
                            <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                        </div>
                    </div>
                )}
              </div>
            </ScrollArea>
          </CardContent>

          <CardFooter>
            <form onSubmit={handleSendMessage} className="flex w-full items-center space-x-2">
              <Input
                id="message"
                placeholder={isListening ? t('chatbotMicOn') : 'Ask a question...'}
                className="flex-1"
                autoComplete="off"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={isLoading || isListening}
              />
               {speechRecognitionAvailable && (
                    <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <Button type="button" size="icon" variant="outline" onClick={handleMicClick} disabled={isLoading} className={cn(isListening && 'bg-destructive text-destructive-foreground hover:bg-destructive/90')}>
                                    <Mic className="h-4 w-4" />
                                </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                               <p>{isListening ? t('chatbotMicOn') : t('chatbotMicOff')}</p>
                            </TooltipContent>
                        </Tooltip>
                    </TooltipProvider>
                )}
              <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
                <Send className="h-4 w-4" />
                <span className="sr-only">Send</span>
              </Button>
            </form>
          </CardFooter>
        </Card>
      )}
    </>
  );
}
