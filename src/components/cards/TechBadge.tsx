import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { TechItem } from "@/types";

export function TechBadge({ item }: { item: TechItem }) {
  return (
    <TooltipProvider delayDuration={100}>
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="group relative flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-2 text-sm text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/50 hover:bg-surface-elevated hover:shadow-[0_0_24px_-12px_var(--accent)]">
            <span className="size-1.5 rounded-full bg-accent/70 transition-all group-hover:bg-accent group-hover:shadow-[0_0_10px_var(--accent)]" />
            {item.name}
          </div>
        </TooltipTrigger>
        {item.description ? (
          <TooltipContent
            side="top"
            className="border border-border bg-surface text-foreground"
          >
            {item.description}
          </TooltipContent>
        ) : null}
      </Tooltip>
    </TooltipProvider>
  );
}
