"use client";

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { CheckCircle2, XCircle, RefreshCw } from 'lucide-react';
import type { Question } from '@/lib/types';

interface ResultsDisplayProps {
  results: Question[];
  onRestart: () => void;
}

export default function ResultsDisplay({ results, onRestart }: ResultsDisplayProps) {
  const score = useMemo(() => {
    return results.filter(q => q.userResult === 'correct').length;
  }, [results]);

  const percentage = useMemo(() => {
    return (score / results.length) * 100;
  }, [score, results.length]);

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold">Session Results</h1>
        <p className="text-muted-foreground">Here's how you performed in {results[0]?.subject}.</p>
      </div>

      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground">Your Score</p>
            <p className="text-3xl font-bold">{score} / {results.length}</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground">Percentage</p>
            <p className="text-3xl font-bold">{percentage.toFixed(0)}%</p>
          </div>
          <div className="p-4 bg-secondary rounded-lg">
            <p className="text-sm text-muted-foreground">Total Questions</p>
            <p className="text-3xl font-bold">{results.length}</p>
          </div>
        </CardContent>
      </Card>

      <h2 className="text-2xl font-bold mb-4">Question Breakdown</h2>
      <Accordion type="single" collapsible className="w-full">
        {results.map((q, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger>
              <div className="flex items-center gap-4 w-full">
                {q.userResult === 'correct' ? (
                  <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="h-5 w-5 text-red-500 flex-shrink-0" />
                )}
                <span className="text-left flex-1 truncate">Question {index + 1}: {q.questionText}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="space-y-4">
              <p className="font-semibold">Question:</p>
              <p className="whitespace-pre-wrap">{q.questionText}</p>

              <p className="font-semibold">Your Answer:</p>
              <p className={`whitespace-pre-wrap ${q.userResult === 'correct' ? 'text-green-600' : 'text-red-600'}`}>
                {q.userSelectedOption || 'Not answered'}
              </p>

              <p className="font-semibold">Correct Answer:</p>
              <p className="whitespace-pre-wrap">{q.answerText}</p>
              
              <p className="font-semibold">Explanation:</p>
              <p className="whitespace-pre-wrap">{q.explanation}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      
      <div className="text-center mt-8">
        <Button onClick={onRestart}>
          <RefreshCw className="mr-2 h-4 w-4" /> Start Another Session
        </Button>
      </div>
    </div>
  );
}
