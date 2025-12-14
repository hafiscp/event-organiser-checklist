import { Globe } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex flex-1 justify-center items-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight">Welcome to Event Compass</h1>
          <p className="text-muted-foreground mt-2">Your event checklist will appear here once configured.</p>
        </div>
      </div>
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
