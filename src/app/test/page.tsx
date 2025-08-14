import Header from '@/components/header';
import TestContainer from '@/components/test/test-container';

export default function TestPage() {
  return (
    <div className="flex flex-col w-full min-h-screen">
      <Header />
      <main className="flex-1">
        <TestContainer />
      </main>
    </div>
  );
}
