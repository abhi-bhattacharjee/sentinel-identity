import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Smartphone, Loader2, ShieldCheck, X, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SentinelLogo } from "@/components/sentinel/logo";
import { StatusBadge } from "@/components/sentinel/status-badge";

export const Route = createFileRoute("/waiting")({
  component: WaitingPage,
});

function WaitingPage() {
  const [progress, setProgress] = useState(15);
  const navigate = useNavigate();
  useEffect(() => {
    const t = setInterval(() => setProgress((p) => (p >= 92 ? 92 : p + 3)), 400);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="grid min-h-screen place-items-center bg-background p-6">
      <div className="w-full max-w-lg">
        <div className="mb-6 flex items-center justify-between">
          <SentinelLogo />
          <StatusBadge tone="warning"><Clock className="h-3 w-3" />Awaiting approval</StatusBadge>
        </div>
        <div className="rounded-xl border border-border bg-card p-8">
          <div className="relative mx-auto grid h-24 w-24 place-items-center rounded-full bg-primary/10 ring-1 ring-primary/25">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/10" />
            <Smartphone className="h-9 w-9 text-primary" />
          </div>
          <h1 className="mt-6 text-center text-xl font-semibold tracking-tight">Approve on your trusted device</h1>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            We sent a push to your <span className="font-medium text-foreground">iPhone 15 Pro</span>. Confirm to complete sign-in.
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Waiting for confirmation…</span>
              <span className="font-mono tabular-nums text-muted-foreground">{progress}%</span>
            </div>
            <Progress value={progress} />
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="h-3.5 w-3.5 animate-spin" /> Session expires in 04:32
            </div>
          </div>

          <div className="mt-8 rounded-md border border-border bg-background/40 p-4">
            <div className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">Session details</div>
            <div className="mt-2 space-y-1.5 font-mono text-[11px]">
              <Row k="Session ID" v="sess_01HZ8K2Q4X7B9V" />
              <Row k="Origin" v="MacBook Pro · Chrome 126" />
              <Row k="Location" v="Bengaluru, IN" />
              <Row k="Risk" v="Low · 18" />
            </div>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between">
            <Button variant="ghost" size="sm" asChild><Link to="/login"><X className="mr-1.5 h-3.5 w-3.5" />Cancel request</Link></Button>
            <Button size="sm" onClick={() => navigate({ to: "/dashboard" })}>
              <ShieldCheck className="mr-1.5 h-3.5 w-3.5" /> Simulate approval
            </Button>
          </div>
        </div>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Not seeing the request? <Link to="/recovery" className="text-primary hover:underline">Use recovery</Link>
        </p>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{k}</span>
      <span className="truncate text-foreground">{v}</span>
    </div>
  );
}