"use client";

import { useState, useEffect, useCallback } from 'react';
import { getQuestion } from '@/app/test/actions';
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Lightbulb, Check, X, Timer, LogOut, Sparkles, Loader2 } from 'lucide-react';
import type { Question } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

interface PracticeSessionProps {
  subject: string;
  onComplete: (results: Question[]) => void;
  onQuit: () => void;
}

const NUM_QUESTIONS = 5;
const TIME_PER_QUESTION = 180; // 3 minutes in seconds

export default function PracticeSession({ subject, onComplete, onQuit }: PracticeSessionProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isAnswerShown, setIsAnswerShown] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(undefined);
  const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
  const { toast } = useToast();

  const loadQuestion = useCallback(async () => {
    if (questions.length >= NUM_QUESTIONS) return;
    setIsLoading(true);
    setError(null);
    setIsAnswerShown(false);
    setSelectedOption(undefined);
    
    const result = await getQuestion(subject);
    if (result.error) {
      setError(result.error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else {
      setQuestions(prev => [...prev, {
        id: prev.length,
        subject,
        questionText: result.question!,
        options: result.options!,
        answerText: result.answer!,
        explanation: result.explanation!,
        userResult: 'unanswered'
      }]);
      setTimeLeft(TIME_PER_QUESTION);
    }
    setIsLoading(false);
  }, [subject, questions.length, toast]);

  useEffect(() => {
    loadQuestion();
  }, [loadQuestion]);


  useEffect(() => {
    if (!isLoading && currentIndex < NUM_QUESTIONS && !isAnswerShown) {
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            handleShowAnswer();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isLoading, currentIndex, isAnswerShown]);

  const handleShowAnswer = () => {
    if (isSubmitting) return;
    setIsSubmitting(true);
    
    // Simulate a small delay to show loading state
    setTimeout(() => {
      setIsAnswerShown(true);
      const currentQuestion = questions[currentIndex];
      const isCorrect = selectedOption?.startsWith(currentQuestion.answerText);
      
      const updatedQuestions = [...questions];
      updatedQuestions[currentIndex].userResult = isCorrect ? 'correct' : 'incorrect';
      updatedQuestions[currentIndex].userSelectedOption = selectedOption;
      setQuestions(updatedQuestions);
      setIsSubmitting(false);
    }, 500);
  };

  const handleNextQuestion = () => {
    if (currentIndex < NUM_QUESTIONS - 1) {
      setCurrentIndex(prev => prev + 1);
      if (currentIndex + 1 === questions.length) {
        loadQuestion();
      } else {
        setIsAnswerShown(false);
        setSelectedOption(undefined);
        setTimeLeft(TIME_PER_QUESTION);
      }
    } else {
      onComplete(questions);
    }
  };
  
  const currentQuestion = questions[currentIndex];

  if (isLoading && !currentQuestion) {
    return (
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
          <Skeleton className="h-4 w-1/2" />
        </CardHeader>
        <CardContent className="space-y-4 mt-6">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
          <Skeleton className="h-8 w-full" />
        </CardContent>
        <CardFooter>
          <Skeleton className="h-10 w-32" />
        </CardFooter>
      </Card>
    );
  }

  if (error) {
    return (
       <Alert variant="destructive" className="max-w-4xl mx-auto">
        <AlertTitle>प्रश्न लोड करने में विफल</AlertTitle>
        <AlertDescription>
          {error}
          <div className="mt-4">
            <Button onClick={() => loadQuestion()}>पुनः प्रयास करें</Button>
          </div>
        </AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="max-w-4xl mx-auto">
       <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{subject} अभ्यास</h2>
        <Button variant="ghost" size="sm" onClick={onQuit}><LogOut className="mr-2 h-4 w-4" /> छोड़ें</Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle>प्रश्न {currentIndex + 1} / {NUM_QUESTIONS}</CardTitle>
              <CardDescription>नीचे दिए गए सही विकल्प का चयन करें।</CardDescription>
            </div>
            <div className="flex items-center gap-2 text-lg font-semibold text-primary">
              <Timer className="h-5 w-5" />
              <span>{Math.floor(timeLeft / 60)}:{('0' + (timeLeft % 60)).slice(-2)}</span>
            </div>
          </div>
          <Progress value={((currentIndex + 1) / NUM_QUESTIONS) * 100} className="mt-4" />
        </CardHeader>

        <CardContent className="space-y-6">
          <p className="text-lg leading-relaxed whitespace-pre-wrap">{currentQuestion?.questionText}</p>
          
          <RadioGroup 
            value={selectedOption} 
            onValueChange={setSelectedOption}
            disabled={isAnswerShown || isSubmitting}
          >
            {currentQuestion?.options.map((option, index) => {
              const isCorrect = option.startsWith(currentQuestion.answerText);
              const isSelected = selectedOption === option;
              const isIncorrectSelection = isSelected && !isCorrect;
              
              let variant = '';
              if (isAnswerShown) {
                if (isCorrect) variant = 'border-green-500 bg-green-500/10';
                if (isIncorrectSelection) variant = 'border-red-500 bg-red-500/10';
              }

              return (
              <div key={index} className={cn("flex items-center space-x-2 p-3 rounded-md border", variant)}>
                <RadioGroupItem value={option} id={`option-${index}`} />
                <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer">{option}</Label>
              </div>
            )})}
          </RadioGroup>

          {!isAnswerShown && (
            <Button onClick={handleShowAnswer} disabled={!selectedOption || isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? 'जाँच हो रही है...' : 'उत्तर सबमिट करें'}
            </Button>
          )}

          {isAnswerShown && (
            <div className="p-4 bg-secondary rounded-lg space-y-4 animate-in fade-in">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                विस्तृत व्याख्या:
              </h3>
              <p className="whitespace-pre-wrap">{currentQuestion?.explanation}</p>
              
               <Alert className={currentQuestion.userResult === 'correct' ? 'border-green-500 text-green-700' : 'border-red-500 text-red-700'}>
                  <AlertDescription className="flex items-center gap-2 font-semibold">
                    {currentQuestion.userResult === 'correct' ? <Check className="h-5 w-5" /> : <X className="h-5 w-5" />}
                    {currentQuestion.userResult === 'correct' ? 'आपका उत्तर सही था!' : 'आपका उत्तर गलत था।'}
                     सही उत्तर: {currentQuestion.answerText}
                  </AlertDescription>
                </Alert>
            </div>
          )}
        </CardContent>

        <CardFooter>
          {isAnswerShown && (
            <Button onClick={handleNextQuestion} className="w-full md:w-auto ml-auto">
              {currentIndex < NUM_QUESTIONS - 1 ? 'अगला प्रश्न' : 'सत्र समाप्त करें'}
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  );
}
