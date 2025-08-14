"use client";

import { useState, useRef, useEffect, FormEvent } from 'react';
import { askTutor } from '@/app/tutor/actions';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { Send, Languages } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { ChatMessage } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [language, setLanguage] = useState<'English' | 'Hindi'>('Hindi');
  const [isLoading, setIsLoading] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    const savedMessages = localStorage.getItem('chatHistory');
    if (savedMessages) {
      setMessages(JSON.parse(savedMessages));
    } else {
        // Set initial message from AI
        setMessages([
            {
                role: 'ai',
                content: 'नमस्ते! मैं Rex हूँ, आपका JEE सहायक। आप मुझसे कोई भी सवाल पूछ सकते हैं।'
            }
        ])
    }
  }, []);

  useEffect(() => {
    if (messages.length) {
      localStorage.setItem('chatHistory', JSON.stringify(messages));
    }
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({ top: scrollAreaRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [messages]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    const result = await askTutor(input, language);

    setIsLoading(false);
    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
      setMessages(prev => prev.slice(0, prev.length -1));
    } else {
      const aiMessage: ChatMessage = { role: 'ai', content: result.response! };
      setMessages(prev => [...prev, aiMessage]);
    }
  };

  return (
    <div className="container mx-auto p-4 md:p-8 flex justify-center">
      <Card className="w-full max-w-3xl h-[80vh] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>AI स्टडी ट्यूटर</CardTitle>
          <div className="flex items-center gap-2">
            <Languages className="h-4 w-4 text-muted-foreground" />
            <Select value={language} onValueChange={(value: 'English' | 'Hindi') => setLanguage(value)}>
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="English">English</SelectItem>
                <SelectItem value="Hindi">हिन्दी</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent className="flex-1 overflow-hidden">
          <ScrollArea className="h-full pr-4" ref={scrollAreaRef}>
            <div className="space-y-4">
              {messages.map((message, index) => (
                <div key={index} className={cn('flex items-end gap-2', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                  {message.role === 'ai' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="robot" alt="AI Avatar" />
                       <AvatarFallback>AI</AvatarFallback>
                    </Avatar>
                  )}
                  <div className={cn(
                    'p-3 rounded-lg max-w-[80%]',
                    message.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary'
                  )}>
                    <p className="whitespace-pre-wrap">{message.content}</p>
                  </div>
                   {message.role === 'user' && (
                    <Avatar className="h-8 w-8">
                       <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="person" alt="User Avatar" />
                       <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex items-end gap-2 justify-start">
                   <Avatar className="h-8 w-8">
                      <AvatarImage src="https://placehold.co/40x40.png" data-ai-hint="robot" alt="AI Avatar" />
                      <AvatarFallback>AI</AvatarFallback>
                   </Avatar>
                  <div className="p-3 rounded-lg bg-secondary">
                    <Skeleton className="h-4 w-8" />
                  </div>
                </div>
              )}
               {messages.length === 0 && !isLoading && (
                <div className="text-center text-muted-foreground pt-16">
                  <p>अपनी JEE तैयारी के बारे में कुछ भी पूछें!</p>
                  <p className="text-sm">उदाहरण: "न्यूटन का तीसरा नियम समझाओ" or "Give me some tips for studying"</p>
                </div>
              )}
            </div>
          </ScrollArea>
        </CardContent>
        <CardFooter>
          <form onSubmit={handleSubmit} className="flex w-full items-center space-x-2">
            <Textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="अपना संदेश यहाँ लिखें..."
              className="flex-1"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSubmit(e as any);
                }
              }}
              rows={1}
            />
            <Button type="submit" disabled={isLoading}>
              <Send className="h-4 w-4" />
            </Button>
          </form>
        </CardFooter>
      </Card>
    </div>
  );
}
