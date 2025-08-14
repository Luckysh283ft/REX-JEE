"use client";

import { useState, useEffect } from 'react';
import type { Question } from '@/lib/types';
import ResultsDisplay from './results-display';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import { Button } from '../ui/button';
import Link from 'next/link';

export default function TestResults() {
    const [results, setResults] = useState<Question[] | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const storedResults = localStorage.getItem('testResults');
        if (storedResults) {
            try {
                const parsedResults = JSON.parse(storedResults);
                setResults(parsedResults);
            } catch (error) {
                console.error("Failed to parse test results from localStorage", error);
                setResults(null);
            }
        }
        setIsLoading(false);
    }, []);

    const handleRestart = () => {
        localStorage.removeItem('testResults');
        window.location.href = '/test';
    };

    if (isLoading) {
        return <div>Loading results...</div>;
    }

    if (!results || results.length === 0) {
        return (
            <div className="flex-1 container mx-auto p-4 md:p-8 flex items-center justify-center">
                <Card className="max-w-md w-full text-center">
                    <CardHeader>
                        <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                            <FileText className="h-12 w-12 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <CardTitle className="text-2xl mb-2">No Results Found</CardTitle>
                        <p className="text-muted-foreground mb-4">
                            You haven't completed any test sessions yet.
                        </p>
                        <Button asChild>
                            <Link href="/test">Start a New Test</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    return <ResultsDisplay results={results} onRestart={handleRestart} />;
}
