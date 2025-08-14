import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { BookOpen, BarChart2, Home, FileText } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-auto flex items-center">
          <Link href="/" className="flex items-center space-x-2 mr-6">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-primary"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>
            <span className="font-bold hidden sm:inline-block">Rex JEE</span>
          </Link>
          <nav className="hidden sm:flex items-center space-x-1">
             <Button variant="ghost" asChild>
                <Link href="/">
                    <Home className="h-4 w-4" />
                    <span className="ml-2">Home</span>
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/test">
                    <BookOpen className="h-4 w-4" />
                    <span className="ml-2">Practice</span>
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/test/results">
                    <FileText className="h-4 w-4" />
                    <span className="ml-2">Results</span>
                </Link>
            </Button>
            <Button variant="ghost" asChild>
                <Link href="/analytics">
                    <BarChart2 className="h-4 w-4" />
                    <span className="ml-2">Analytics</span>
                </Link>
            </Button>
          </nav>
        </div>
        <div className="flex items-center justify-end space-x-2">
           <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
