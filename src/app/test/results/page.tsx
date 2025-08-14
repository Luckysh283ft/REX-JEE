import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText } from 'lucide-react';
import TestResults from '@/components/test/test-results';

export default function ResultsPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <TestResults />
      </main>
    </div>
  );
}
