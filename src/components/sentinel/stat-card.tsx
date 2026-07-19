import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  trend,
  tone = "default",
}: {
  label: string;
  value: React.ReactNode;
  hint?: React.ReactNode;
  icon?: LucideIcon;
  trend?: string;
  tone?: "default" | "success" | "warning" | "danger";
}) {
  const toneRing = {
    default: "ring-border",
    success: "ring-emerald-500/30",
    warning: "ring-amber-500/30",
    danger: "ring-rose-500/30",
  }[tone];
  return (
    <div className={cn("rounded-lg border border-border bg-card p-5 ring-1 ring-inset", toneRing)}>
      <div className="flex items-center justify-between">
        <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</div>
        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">{value}</div>
        {trend && <div className="text-xs text-muted-foreground">{trend}</div>}
      </div>
      {hint && <div className="mt-1 text-xs text-muted-foreground">{hint}</div>}
    </div>
  );
}