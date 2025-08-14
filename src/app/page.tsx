import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, MessageSquare, ClipboardList, BarChart2 } from 'lucide-react';
import Header from '@/components/header';
import ThemeSelector from '@/components/theme-selector';

export default function Dashboard() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header />
      <main className="flex-1 container mx-auto p-4 md:p-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-primary mb-2">Rex JEE में आपका स्वागत है</h1>
          <p className="text-lg md:text-xl text-muted-foreground">JEE में महारत हासिल करने के लिए आपका व्यक्तिगत AI साथी।</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <Card className="hover:shadow-lg transition-shadow duration-300 hover:border-primary lg:col-span-2">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <ClipboardList className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle>अभ्यास सत्र</CardTitle>
                  <CardDescription>केंद्रित अभ्यास के लिए असीमित प्रश्न उत्पन्न करें।</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                भौतिकी, रसायन और गणित में AI-जनित प्रश्नों की एक अंतहीन आपूर्ति के साथ अपने कौशल को तेज करें। तुरंत प्रतिक्रिया प्राप्त करें और हर अवधारणा में महारत हासिल करें।
              </p>
              <Button asChild>
                <Link href="/test">
                  नया टेस्ट शुरू करें <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
          
          <Card className="hover:shadow-lg transition-shadow duration-300 hover:border-primary">
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MessageSquare className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <CardTitle>AI स्टडी ट्यूटर</CardTitle>
                  <CardDescription>अपने संदेहों को तुरंत दूर करें।</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="mb-4">
                किसी अवधारणा पर अटक गए हैं? चरण-दर-चरण स्पष्टीकरण के लिए हमारे AI ट्यूटर से अंग्रेजी या हिंदी में चैट करें।
              </p>
              <Button asChild>
                <Link href="/tutor">
                  ट्यूटर से बात करें <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="md:col-span-2 lg:col-span-3 hover:shadow-lg transition-shadow duration-300 opacity-60 cursor-not-allowed">
             <CardHeader>
              <div className="flex items-center gap-4">
                <div className="bg-muted p-3 rounded-full">
                  <BarChart2 className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <CardTitle>प्रदर्शन विश्लेषण</CardTitle>
                  <CardDescription>अपनी प्रगति को ट्रैक करें और कमजोरियों को पहचानें।</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
               <p className="mb-4">
                आपके प्रदर्शन में विस्तृत अंतर्दृष्टि, जिसमें कमजोर क्षेत्र विश्लेषण, अध्ययन स्ट्रीक्स और उपलब्धियां शामिल हैं। (जल्द आ रहा है)
               </p>
              <Button disabled>
                विश्लेषण देखें
              </Button>
            </CardContent>
          </Card>
        </div>
        
        <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold mb-4">एक नई थीम चुनें</h2>
            <ThemeSelector />
        </div>

      </main>
    </div>
  );
}
