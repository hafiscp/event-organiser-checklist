type ReadinessSummaryProps = {
  completionPercentage: number;
  completedCount: number;
  totalCount: number;
};

export function ReadinessSummary({
  completionPercentage,
  completedCount,
  totalCount,
}: ReadinessSummaryProps) {
  return (
    <div className="flex flex-wrap justify-between gap-4 px-4 pb-6">
      <div className="flex min-w-72 flex-col gap-3">
        <div className="flex items-center gap-2">
          <span className="px-2 py-1 rounded-md bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
            BETA
          </span>
        </div>
        <h1 className="font-headline text-4xl font-black leading-tight tracking-[-0.033em]">
          Dynamic Event Checklist
        </h1>
        <p className="text-muted-foreground text-base font-normal leading-normal max-w-2xl">
          Your personalized roadmap to a successful event. Mark tasks as complete
          and track your progress towards a flawless launch.
        </p>
      </div>
      <div className="flex flex-col justify-end items-end gap-1 text-right">
        <p className="font-headline text-4xl font-bold text-foreground">
          {Math.round(completionPercentage)}%
        </p>
        <p className="text-muted-foreground text-sm">Event Readiness</p>
        <p className="text-muted-foreground text-xs">
          {completedCount} of {totalCount} tasks completed
        </p>
      </div>
    </div>
  );
}
