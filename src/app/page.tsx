import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="flex flex-1 justify-center items-center">
        <div className="text-center max-w-2xl mx-auto px-4">
          <h1 className="text-4xl font-bold tracking-tight">The "Zero-Chaos" Checklists for Events</h1>
          <p className="text-muted-foreground mt-4">
            Planning an event involves a thousand moving parts. We’ve organized them all into one master workflow.
            Ensure nothing falls through the cracks—from Ticket Sales to Event ROI.
          </p>
          <Button asChild className="mt-6">
            <Link href="/planner">
              Create My Event Blueprint
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
