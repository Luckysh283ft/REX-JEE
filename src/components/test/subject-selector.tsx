"use client";

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Atom, FlaskConical, Calculator, ArrowRight } from 'lucide-react';

interface SubjectSelectorProps {
  onSelect: (subject: string) => void;
}

const subjects = [
  { name: 'भौतिकी', en_name: 'Physics', icon: Atom },
  { name: 'रसायन', en_name: 'Chemistry', icon: FlaskConical },
  { name: 'गणित', en_name: 'Mathematics', icon: Calculator },
];

export default function SubjectSelector({ onSelect }: SubjectSelectorProps) {
  return (
    <div className="max-w-2xl mx-auto text-center">
      <h1 className="text-3xl font-bold mb-2">एक नया अभ्यास सत्र शुरू करें</h1>
      <p className="text-muted-foreground mb-8">शुरू करने के लिए एक विषय चुनें।</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {subjects.map((subject) => (
          <Card key={subject.name} className="p-4 flex flex-col items-center justify-center hover:shadow-lg transition-shadow hover:border-primary">
            <CardContent className="p-0 flex flex-col items-center gap-4">
              <div className="bg-primary/10 p-4 rounded-full">
                <subject.icon className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-xl font-semibold">{subject.name}</h2>
              <Button onClick={() => onSelect(subject.en_name)} className="w-full">
                शुरू करें <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
