import Header from '@/components/header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart2 } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8 flex items-center justify-center">
        <Card className="max-w-md w-full text-center">
          <CardHeader>
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <BarChart2 className="h-12 w-12 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <CardTitle className="text-2xl mb-2">Analytics Coming Soon!</CardTitle>
            <p className="text-muted-foreground">
              We're working hard to bring you detailed performance tracking. Stay tuned!
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
