import Header from '@/components/header';
import ChatInterface from '@/components/tutor/chat-interface';

export default function TutorPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header />
      <main className="flex-1">
        <ChatInterface />
      </main>
    </div>
  );
}
