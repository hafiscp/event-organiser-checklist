'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Plus } from 'lucide-react';

interface PriorityCardProps {
  priority: string;
  onClick: () => void;
}

export function PriorityCard({ priority, onClick }: PriorityCardProps) {
  return (
    <Card
      className="cursor-pointer hover:bg-accent hover:border-primary/50 transition-all group"
      onClick={onClick}
    >
      <CardContent className="p-4 flex flex-col items-center justify-center gap-2 text-center">
        <span className="font-semibold text-base">{priority}</span>
        <div className="h-8 w-8 rounded-full bg-secondary group-hover:bg-primary flex items-center justify-center transition-all">
          <Plus className="h-5 w-5 text-muted-foreground group-hover:text-primary-foreground" />
        </div>
      </CardContent>
    </Card>
  );
}
