import { createFileRoute, Link } from "@tanstack/react-router";
import { ShieldCheck, Laptop2, Activity, KeyRound, ArrowUpRight, Fingerprint, MapPin } from "lucide-react";
import { StatCard } from "@/components/sentinel/stat-card";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { PageHeader } from "@/components/sentinel/page-header";
import { Button } from "@/components/ui/button";
import { auditLog, devices, loginActivity } from "@/lib/mock";
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_shell/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <>
      <PageHeader
        title="Welcome back, Alex"
        description="Here's a snapshot of your account security and recent activity."
        actions={<>
          <Button variant="outline" size="sm" asChild><Link to="/security">Security center</Link></Button>
          <Button size="sm" asChild><Link to="/approvals">Review approvals <ArrowUpRight className="ml-1 h-3.5 w-3.5" /></Link></Button>
        </>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Security Score" value="94%" hint="+2% from last week" icon={ShieldCheck} tone="success" trend="Excellent" />
        <StatCard label="Active Sessions" value="3" hint="2 verified · 1 idle" icon={Fingerprint} />
        <StatCard label="Trusted Devices" value="4" hint="1 needs review" icon={Laptop2} tone="warning" />
        <StatCard label="Risk Score" value="18" hint="Low risk · 24h avg" icon={Activity} tone="success" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Login activity</div>
              <div className="text-xs text-muted-foreground">Approved vs blocked, last 7 days</div>
            </div>
            <StatusBadge tone="info">Live</StatusBadge>
          </div>
          <div className="mt-4 h-56">
            <ResponsiveContainer>
              <AreaChart data={loginActivity} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="ok" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="bad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.64 0.22 25)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="oklch(0.64 0.22 25)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="day" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} width={30} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 6, fontSize: 12 }} />
                <Area type="monotone" dataKey="approved" stroke="var(--primary)" fill="url(#ok)" strokeWidth={2} />
                <Area type="monotone" dataKey="blocked" stroke="oklch(0.64 0.22 25)" fill="url(#bad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <div className="text-sm font-semibold">Quick security overview</div>
          <div className="mt-4 space-y-3">
            {[
              { icon: ShieldCheck, label: "Passwordless enforced", state: "success" as const, value: "On" },
              { icon: KeyRound, label: "Recovery codes", state: "success" as const, value: "10 unused" },
              { icon: MapPin, label: "Location step-up", state: "warning" as const, value: "Off" },
              { icon: Laptop2, label: "Device review needed", state: "warning" as const, value: "1" },
            ].map((r) => (
              <div key={r.label} className="flex items-center gap-3 rounded-md border border-border bg-background/40 p-3">
                <r.icon className="h-4 w-4 text-muted-foreground" />
                <div className="flex-1 text-sm">{r.label}</div>
                <StatusBadge tone={r.state}>{r.value}</StatusBadge>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card lg:col-span-2">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="text-sm font-semibold">Recent activity</div>
            <Link to="/audit" className="text-xs text-primary hover:underline">View audit log →</Link>
          </div>
          <ul className="divide-y divide-border">
            {auditLog.slice(0, 5).map((e) => (
              <li key={e.id} className="flex items-center gap-3 px-4 py-3 text-sm">
                <span className={`h-1.5 w-1.5 rounded-full ${e.severity === "critical" ? "bg-rose-400" : e.severity === "warning" ? "bg-amber-400" : "bg-emerald-400"}`} />
                <div className="min-w-0 flex-1">
                  <div className="truncate">{e.event}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{e.detail}</div>
                </div>
                <div className="hidden text-[11px] text-muted-foreground sm:block">{e.device}</div>
                <div className="ml-2 font-mono text-[11px] text-muted-foreground">{e.ts.slice(11)}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card">
          <div className="flex items-center justify-between border-b border-border p-4">
            <div className="text-sm font-semibold">Trusted devices</div>
            <Link to="/devices" className="text-xs text-primary hover:underline">Manage →</Link>
          </div>
          <ul className="divide-y divide-border">
            {devices.slice(0, 4).map((d) => (
              <li key={d.id} className="flex items-center gap-3 px-4 py-3">
                <div className="grid h-8 w-8 place-items-center rounded-md bg-muted">
                  <Laptop2 className="h-4 w-4 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm">{d.name}</div>
                  <div className="truncate text-[11px] text-muted-foreground">{d.os} · {d.city}</div>
                </div>
                <StatusBadge tone={d.trust === "high" ? "success" : d.trust === "medium" ? "warning" : "danger"}>
                  {d.trust}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}