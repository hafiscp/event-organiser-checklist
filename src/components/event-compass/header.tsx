"use client";

import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { CalendarCheck, RotateCcw } from "lucide-react";

type HeaderProps = {
  completionPercentage: number;
  onReset: () => void;
};

export function Header({ completionPercentage, onReset }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="px-4 md:px-10 lg:px-40 py-3 flex items-center justify-between max-w-[1280px] mx-auto w-full">
        <div className="flex items-center gap-3 text-foreground">
          <div className="size-8 text-primary">
            <CalendarCheck className="h-8 w-8" />
          </div>
          <h2 className="text-lg font-bold leading-tight tracking-[-0.015em] hidden sm:block">
            Event Compass
          </h2>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm" onClick={onReset}>
            <RotateCcw className="mr-2 h-4 w-4" />
            Clear All
          </Button>
        </div>
      </div>
      <Progress value={completionPercentage} className="h-1 rounded-none bg-border" />
    </header>
  );
}
