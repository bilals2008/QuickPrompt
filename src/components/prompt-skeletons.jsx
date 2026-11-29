import { cn } from "@/lib/utils"

/** Placeholder cards shown while the first page of prompts is loading. */
export function PromptSkeletons({ viewMode = "grid", count = 6 }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "w-full",
        viewMode === "grid"
          ? "grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          : "flex flex-col gap-2"
      )}
    >
      {Array.from({ length: count }, (_, i) => (
        <div
          key={i}
          className="h-28 animate-pulse rounded-xl border border-border/60 bg-muted/40"
        />
      ))}
    </div>
  )
}
