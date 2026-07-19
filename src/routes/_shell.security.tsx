import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Laptop2, KeyRound, Fingerprint, Check, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { StatCard } from "@/components/sentinel/stat-card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { securityChecklist } from "@/lib/mock";

export const Route = createFileRoute("/_shell/security")({
  component: SecurityPage,
});

function SecurityPage() {
  const done = securityChecklist.filter((i) => i.done).length;
  return (
    <>
      <PageHeader
        title="Security Center"
        description="Your account's security posture at a glance."
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Security Score" value="94%" tone="success" icon={ShieldCheck} hint="Excellent" />
        <StatCard label="Trusted Devices" value="4" icon={Laptop2} />
        <StatCard label="Active Sessions" value="3" icon={Fingerprint} />
        <StatCard label="Recovery Codes" value="10 / 10" icon={KeyRound} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Security checklist</div>
              <div className="text-xs text-muted-foreground">{done} of {securityChecklist.length} complete</div>
            </div>
            <div className="w-40"><Progress value={(done / securityChecklist.length) * 100} /></div>
          </div>
          <ul className="mt-4 divide-y divide-border rounded-md border border-border">
            {securityChecklist.map((item, i) => (
              <li key={i} className="flex items-center gap-3 bg-background/40 px-4 py-3">
                <div className={`grid h-6 w-6 place-items-center rounded-full ${item.done ? "bg-emerald-500/15 text-emerald-300" : "border border-dashed border-border text-muted-foreground"}`}>
                  {item.done && <Check className="h-3.5 w-3.5" />}
                </div>
                <div className={`flex-1 text-sm ${item.done ? "text-muted-foreground line-through" : ""}`}>{item.label}</div>
                {!item.done && <Button size="sm" variant="ghost">Enable <ChevronRight className="ml-1 h-3.5 w-3.5" /></Button>}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-6">
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="text-sm font-semibold">Recommendations</div>
            <div className="mt-3 space-y-3">
              {[
                { t: "Enable location step-up", d: "Require approval for sign-ins outside India.", tone: "warning" as const },
                { t: "Review Windows Laptop", d: "Trust dropped to medium — last active 3 days ago.", tone: "warning" as const },
                { t: "Rotate recovery codes", d: "Suggested every 90 days. Last: today.", tone: "info" as const },
              ].map((r, i) => (
                <div key={i} className="rounded-md border border-border bg-background/40 p-3">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-medium">{r.t}</div>
                    <StatusBadge tone={r.tone}>{r.tone === "warning" ? "action" : "tip"}</StatusBadge>
                  </div>
                  <div className="mt-1 text-[11px] text-muted-foreground">{r.d}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-lg border border-border bg-card p-5">
            <div className="text-sm font-semibold">Recovery</div>
            <div className="mt-1 text-xs text-muted-foreground">10 codes remaining · last regenerated today.</div>
            <Button asChild variant="outline" size="sm" className="mt-3 w-full"><Link to="/recovery">Open Recovery Center</Link></Button>
          </div>
        </div>
      </div>
    </>
  );
}