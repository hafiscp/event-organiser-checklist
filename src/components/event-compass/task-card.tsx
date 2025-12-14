"use client";

import type { Task } from "@/lib/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Info, TrendingUp, Zap, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type TaskCardProps = {
  task: Task;
  onTaskToggle: (taskId: string) => void;
  isExpanded: boolean;
  onAccordionToggle: (value: string) => void;
};

export function TaskCard({ task, onTaskToggle, isExpanded, onAccordionToggle }: TaskCardProps) {
  const isComplete = task.status === "complete";

  return (
    <Accordion
      type="single"
      collapsible
      value={isExpanded ? task.id : ''}
      onValueChange={() => onAccordionToggle(task.id)}
      className="w-full"
    >
      <AccordionItem
        value={task.id}
        className={cn(
          "group rounded-xl border bg-card overflow-hidden transition-all shadow-md",
          isComplete ? "border-border/50 bg-card/50" : "hover:border-primary/50 hover:bg-secondary",
        )}
      >
        <div className="flex items-start gap-4 p-5 cursor-pointer select-none">
          <div className="flex items-center justify-center pt-1">
            <Checkbox
              id={`task-${task.id}`}
              checked={isComplete}
              onCheckedChange={() => onTaskToggle(task.id)}
              aria-labelledby={`label-${task.id}`}
              className="h-6 w-6 rounded"
            />
          </div>
          <AccordionTrigger asChild className="flex-1 p-0 hover:no-underline">
            <div className="flex flex-1 items-center justify-between">
              <div className="flex-1">
                  <h3
                    id={`label-${task.id}`}
                    className={cn(
                      "text-lg font-bold text-left",
                      isComplete ? "text-muted-foreground line-through" : "text-foreground"
                    )}
                  >
                    {task.label}
                  </h3>
                  <p className={cn("text-sm text-left", isComplete ? "text-muted-foreground/70" : "text-muted-foreground")}>
                    {task.subcategory}
                  </p>
              </div>
              <ChevronDown
                className={cn(
                  "h-5 w-5 shrink-0 transition-transform duration-200 ml-4",
                  isExpanded ? "rotate-180" : "",
                  isComplete ? "text-muted-foreground/70" : "text-primary"
                )}
              />
            </div>
          </AccordionTrigger>
        </div>

        <AccordionContent>
          <div className="flex flex-col gap-6 px-5 pb-6 pt-2 border-t border-border/50 bg-background">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <Info className="h-3.5 w-3.5" /> What
                </span>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {task.what}
                </p>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
                  <TrendingUp className="h-3.5 w-3.5" /> Why
                </span>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {task.why}
                </p>
              </div>
            </div>

            <div className="rounded-lg bg-primary/10 border-l-4 border-primary p-4 flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
              <div className="flex flex-col gap-1">
                <span className="text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-1.5 mb-1">
                  <Zap className="h-3.5 w-3.5" /> How MakeMyPass Helps
                </span>
                <p className="text-sm text-primary-foreground/90">
                  {task.help.text}
                </p>
              </div>
              <Button asChild size="sm" className="shrink-0 whitespace-nowrap">
                <a href={task.help.button.url}>{task.help.button.text}</a>
              </Button>
            </div>
          </div>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
