"use client";

import { useState, useEffect } from 'react';
import SubjectSelector from './subject-selector';
import PracticeSession from './practice-session';
import ResultsDisplay from './results-display';
import type { Question } from '@/lib/types';
import { useRouter } from 'next/navigation';

type TestState = 'selection' | 'practice' | 'results';

export default function TestContainer() {
  const [testState, setTestState] = useState<TestState>('selection');
  const [subject, setSubject] = useState<string | null>(null);
  const [results, setResults] = useState<Question[]>([]);
  const router = useRouter();

  useEffect(() => {
    const savedState = localStorage.getItem('testState');
    if (savedState) {
      try {
        const { testState: savedTestState, subject: savedSubject } = JSON.parse(savedState);
        if(savedTestState === 'practice' && savedSubject) {
          setSubject(savedSubject);
          setTestState('practice');
        }
      } catch (e) {
        // Could be invalid JSON. Clear it.
        localStorage.removeItem('testState');
      }
    }
  }, []);
  
  const handleSubjectSelect = (selectedSubject: string) => {
    setSubject(selectedSubject);
    setTestState('practice');
    try {
      localStorage.setItem('testState', JSON.stringify({ testState: 'practice', subject: selectedSubject }));
    } catch(e) {
      console.error("Could not save test state to local storage", e);
    }
  };

  const handlePracticeComplete = (completedQuestions: Question[]) => {
    setResults(completedQuestions);
    setTestState('results');
    try {
      localStorage.setItem('testResults', JSON.stringify(completedQuestions));
      localStorage.removeItem('testState');
      localStorage.removeItem('practiceSession');
      router.push('/test/results');
    } catch(e) {
      console.error("Could not save test results to local storage", e);
      // Still show results on current page even if storage fails.
    }
  };

  const handleRestart = () => {
    setSubject(null);
    setResults([]);
    setTestState('selection');
    try {
      localStorage.removeItem('testResults');
    } catch (e) {
      console.error("Could not remove test results from local storage", e);
    }
  };
  
  const handleQuit = () => {
    setSubject(null);
    setResults([]);
    setTestState('selection');
    try {
      localStorage.removeItem('testState');
      localStorage.removeItem('practiceSession');
    } catch (e) {
      console.error("Could not remove test state from local storage", e);
    }
  }

  const renderContent = () => {
    switch (testState) {
      case 'selection':
        return <SubjectSelector onSelect={handleSubjectSelect} />;
      case 'practice':
        return <PracticeSession subject={subject!} onComplete={handlePracticeComplete} onQuit={handleQuit} />;
      case 'results':
        return <ResultsDisplay results={results} onRestart={handleRestart} />;
      default:
        return <SubjectSelector onSelect={handleSubjectSelect} />;
    }
  };

  return <div className="container mx-auto p-4 md:p-8">{renderContent()}</div>;
}
