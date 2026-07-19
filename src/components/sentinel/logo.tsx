import { ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function SentinelLogo({ className, showWord = true }: { className?: string; showWord?: boolean }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="grid h-8 w-8 place-items-center rounded-md bg-primary/15 text-primary ring-1 ring-primary/30">
        <ShieldCheck className="h-4 w-4" />
      </div>
      {showWord && (
        <div className="leading-tight">
          <div className="text-sm font-semibold tracking-tight text-foreground">Sentinel</div>
          <div className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground">Adaptive Identity</div>
        </div>
      )}
    </div>
  );
}