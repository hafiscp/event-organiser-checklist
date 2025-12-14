'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { PriorityCard } from './_components/priority-card';
import { Badge } from '@/components/ui/badge';
import { X, ArrowUp, ArrowDown } from 'lucide-react';
import Link from 'next/link';

const ALL_PRIORITIES = [
  'Design',
  'Personalisation',
  'Revenue',
  'Profit',
  'Community Retention',
  'Recurring Event',
  'Student Centric',
];

export default function PrioritiesPage() {
  const [selectedPriorities, setSelectedPriorities] = useState<string[]>([]);

  const togglePriority = (priority: string) => {
    setSelectedPriorities((prev) =>
      prev.includes(priority)
        ? prev.filter((p) => p !== priority)
        : [...prev, priority]
    );
  };

  const movePriority = (index: number, direction: 'up' | 'down') => {
    const newPriorities = [...selectedPriorities];
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex >= 0 && newIndex < newPriorities.length) {
      const temp = newPriorities[index];
      newPriorities[index] = newPriorities[newIndex];
      newPriorities[newIndex] = temp;
      setSelectedPriorities(newPriorities);
    }
  };

  const availablePriorities = ALL_PRIORITIES.filter(
    (p) => !selectedPriorities.includes(p)
  );

  return (
    <main className="flex-1 flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8 w-full">
      <div className="w-full max-w-[720px] flex flex-col gap-6">
        <div className="flex flex-col gap-2 pt-4">
          <h1 className="text-3xl md:text-4xl font-black leading-tight tracking-tight">Set Your Priorities</h1>
          <p className="text-muted-foreground text-base md:text-lg font-normal leading-relaxed">
            Select and rank the most important aspects of your event. This will help us tailor your checklist.
          </p>
        </div>

        <div className="bg-card/50 border border-border/50 rounded-xl p-6 md:p-8 shadow-xl backdrop-blur-sm">
          <div className="flex flex-col gap-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Selected Priorities ({selectedPriorities.length})</h3>
              {selectedPriorities.length > 0 ? (
                <div className="flex flex-col gap-3">
                  {selectedPriorities.map((priority, index) => (
                    <div key={priority} className="flex items-center gap-4 p-4 rounded-lg bg-secondary border">
                      <Badge variant="default" className="text-lg">{index + 1}</Badge>
                      <span className="font-semibold text-lg flex-1">{priority}</span>
                      <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" onClick={() => movePriority(index, 'up')} disabled={index === 0}>
                          <ArrowUp className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => movePriority(index, 'down')} disabled={index === selectedPriorities.length - 1}>
                          <ArrowDown className="h-5 w-5" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => togglePriority(priority)}>
                          <X className="h-5 w-5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 px-4 border-2 border-dashed border-border/80 rounded-lg">
                  <p className="text-muted-foreground">Select priorities from the list below to get started.</p>
                </div>
              )}
            </div>

            <div className="h-px bg-border/50 w-full"></div>
            
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wide mb-4">Available Priorities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {availablePriorities.map((priority) => (
                  <PriorityCard
                    key={priority}
                    priority={priority}
                    onClick={() => togglePriority(priority)}
                  />
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Button asChild size="lg" className="w-full h-14 text-base font-bold shadow-lg shadow-blue-900/20 active:scale-[0.98]">
                <Link href="/planner/checklist">
                  <span>Generate Checklist</span>
                  <span className="material-symbols-outlined text-xl">arrow_forward</span>
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
