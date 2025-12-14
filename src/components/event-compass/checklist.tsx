"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import type { Category, Task } from "@/lib/types";
import { CHECKLIST_DATA } from "@/lib/checklist-data";
import { useToast } from "@/hooks/use-toast";
import { Header } from "./header";
import { ReadinessSummary } from "./readiness-summary";
import { FilterControls, type FilterType } from "./filter-controls";
import { TaskCard } from "./task-card";

const LOCAL_STORAGE_KEY = "event_compass_tasks";

export function Checklist() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeFilter, setActiveFilter] = useState<FilterType>("all");
  const [expandedAccordion, setExpandedAccordion] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (savedData) {
        setCategories(JSON.parse(savedData));
      } else {
        setCategories(CHECKLIST_DATA);
      }
    } catch (error) {
      console.error("Failed to load data from local storage:", error);
      setCategories(CHECKLIST_DATA);
    }
  }, []);

  useEffect(() => {
    if (categories.length > 0) {
      try {
        localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(categories));
      } catch (error) {
        console.error("Failed to save data to local storage:", error);
      }
    }
  }, [categories]);

  const handleTaskToggle = useCallback((taskId: string) => {
    setCategories((prevCategories) =>
      prevCategories.map((category) => ({
        ...category,
        tasks: category.tasks.map((task) =>
          task.id === taskId
            ? {
                ...task,
                status: task.status === "complete" ? "incomplete" : "complete",
              }
            : task
        ),
      }))
    );
  }, []);

  const handleReset = () => {
    if (confirm("Are you sure you want to clear all your progress? This action cannot be undone.")) {
      setCategories(CHECKLIST_DATA);
      localStorage.removeItem(LOCAL_STORAGE_KEY);
      toast({
        title: "Progress Reset",
        description: "Your checklist has been reset to its default state.",
      });
    }
  };

  const allTasks = useMemo(() => categories.flatMap((cat) => cat.tasks), [categories]);
  const completedCount = useMemo(() => allTasks.filter((t) => t.status === "complete").length, [allTasks]);
  const totalCount = useMemo(() => allTasks.length, [allTasks]);
  const completionPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  const filteredCategories = useMemo(() => {
    if (activeFilter === "all") return categories;
    return categories
      .map((category) => ({
        ...category,
        tasks: category.tasks.filter((task) =>
          activeFilter === "completed"
            ? task.status === "complete"
            : task.status === "incomplete"
        ),
      }))
      .filter((category) => category.tasks.length > 0);
  }, [categories, activeFilter]);
  
  const handleAccordionToggle = (taskId: string) => {
    setExpandedAccordion(prev => (prev === taskId ? null : taskId));
  };
  
  if (categories.length === 0) {
    return null;
  }

  return (
    <>
      <Header completionPercentage={completionPercentage} onReset={handleReset} />
      <main className="px-4 md:px-10 lg:px-40 flex flex-1 justify-center py-8">
        <div className="flex flex-col max-w-[960px] flex-1">
          <ReadinessSummary
            completionPercentage={completionPercentage}
            completedCount={completedCount}
            totalCount={totalCount}
          />
          <FilterControls activeFilter={activeFilter} onFilterChange={setActiveFilter} />

          <div className="flex flex-col gap-8">
            {filteredCategories.map((category) => (
              <section key={category.id} aria-labelledby={`category-title-${category.id}`}>
                <div className="flex items-center gap-3 px-4 pb-4 pt-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-foreground font-bold border">
                    {categories.findIndex(c => c.id === category.id) + 1}
                  </div>
                  <h2 id={`category-title-${category.id}`} className="font-headline text-xl font-bold leading-tight tracking-[-0.015em]">
                    {category.title}
                  </h2>
                  <span className="ml-auto text-xs text-muted-foreground font-medium uppercase tracking-wider">
                    {category.tasks.length} Tasks
                  </span>
                </div>
                <div className="flex flex-col gap-4 px-4">
                  {category.tasks.map((task) => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onTaskToggle={handleTaskToggle}
                      isExpanded={expandedAccordion === task.id}
                      onAccordionToggle={handleAccordionToggle}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
    </>
  );
}
