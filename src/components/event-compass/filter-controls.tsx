"use client";

import { Button } from "@/components/ui/button";

export type FilterType = "all" | "pending" | "completed";

type FilterControlsProps = {
  activeFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
};

export function FilterControls({
  activeFilter,
  onFilterChange,
}: FilterControlsProps) {
  const filters: { label: string; value: FilterType }[] = [
    { label: "All Tasks", value: "all" },
    { label: "Pending", value: "pending" },
    { label: "Completed", value: "completed" },
  ];

  return (
    <div className="sticky top-[68px] z-20 bg-background/80 backdrop-blur-sm px-4 py-3 border-b border-border -mx-4 md:mx-0 mb-6">
      <div className="flex gap-2 overflow-x-auto no-scrollbar items-center">
        {filters.map(({ label, value }) => (
          <Button
            key={value}
            variant={activeFilter === value ? "default" : "secondary"}
            size="sm"
            className="rounded-full shrink-0"
            onClick={() => onFilterChange(value)}
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
