import { Checklist } from '@/components/event-compass/checklist';
import { Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Checklist />
      <footer className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-md px-4">
        <div className="bg-card border border-border rounded-lg shadow-2xl p-3 flex items-center justify-center gap-3">
          <Globe className="h-4 w-4 text-muted-foreground" />
          <p className="text-muted-foreground text-xs">
            Your progress is saved locally in this browser.
          </p>
        </div>
      </footer>
    </div>
  );
}
