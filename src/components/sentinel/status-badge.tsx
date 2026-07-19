import { cn } from "@/lib/utils";

type Tone = "info" | "success" | "warning" | "danger" | "neutral";

const toneMap: Record<Tone, string> = {
  info: "bg-primary/12 text-primary ring-primary/25",
  success: "bg-emerald-500/12 text-emerald-300 ring-emerald-500/25",
  warning: "bg-amber-500/12 text-amber-300 ring-amber-500/25",
  danger: "bg-rose-500/12 text-rose-300 ring-rose-500/30",
  neutral: "bg-muted text-muted-foreground ring-border",
};

export function StatusBadge({
  tone = "neutral",
  children,
  dot = true,
  className,
}: {
  tone?: Tone;
  children: React.ReactNode;
  dot?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset",
        toneMap[tone],
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current opacity-80" />}
      {children}
    </span>
  );
}