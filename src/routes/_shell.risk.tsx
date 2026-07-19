import { createFileRoute } from "@tanstack/react-router";
import { Activity, TrendingUp, AlertTriangle, ShieldCheck, MapPin, Wifi, Laptop2, Globe } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { StatCard } from "@/components/sentinel/stat-card";
import { riskFactors, riskTimeline } from "@/lib/mock";
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceArea } from "recharts";

export const Route = createFileRoute("/_shell/risk")({
  component: RiskPage,
});

function RiskPage() {
  const score = 82;
  const band = score >= 70 ? { tone: "danger" as const, label: "High" } : score >= 40 ? { tone: "warning" as const, label: "Medium" } : { tone: "success" as const, label: "Low" };

  return (
    <>
      <PageHeader
        title="Risk Dashboard"
        description="Adaptive risk scoring based on device, location, network, and behavioral signals."
      />

      <div className="grid gap-4 md:grid-cols-4">
        <div className="rounded-lg border border-border bg-card p-5 md:col-span-2">
          <div className="flex items-center justify-between">
            <div className="text-xs uppercase tracking-wider text-muted-foreground">Overall Risk Score</div>
            <StatusBadge tone={band.tone}>{band.label}</StatusBadge>
          </div>
          <div className="mt-3 flex items-end gap-3">
            <div className="text-5xl font-semibold tabular-nums">{score}</div>
            <div className="pb-2 text-xs text-muted-foreground">/ 100</div>
          </div>
          <div className="mt-4 h-2 overflow-hidden rounded-full bg-muted">
            <div className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500" style={{ width: `${score}%` }} />
          </div>
          <div className="mt-2 flex justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
            <span>Low</span><span>Medium</span><span>High</span>
          </div>
        </div>
        <StatCard label="Anomalies (24h)" value="7" icon={AlertTriangle} tone="warning" hint="+3 vs yesterday" />
        <StatCard label="Blocked sessions" value="12" icon={ShieldCheck} tone="success" hint="Policy enforced" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Risk score, last 24h</div>
              <div className="text-xs text-muted-foreground">Bands: Low (0–39) · Medium (40–69) · High (70+)</div>
            </div>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="mt-4 h-64">
            <ResponsiveContainer>
              <LineChart data={riskTimeline} margin={{ left: -20, right: 8, top: 8, bottom: 0 }}>
                <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="t" stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--muted-foreground)" fontSize={11} tickLine={false} axisLine={false} width={30} domain={[0, 100]} />
                <ReferenceArea y1={70} y2={100} fill="oklch(0.64 0.22 25)" fillOpacity={0.08} />
                <ReferenceArea y1={40} y2={70} fill="oklch(0.80 0.15 80)" fillOpacity={0.08} />
                <Tooltip contentStyle={{ background: "var(--popover)", border: "1px solid var(--border)", borderRadius: 6, fontSize: 12 }} />
                <Line type="monotone" dataKey="score" stroke="var(--primary)" strokeWidth={2} dot={{ r: 3, fill: "var(--primary)" }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <div className="text-sm font-semibold">Contributing factors</div>
          <div className="mt-4 space-y-2">
            {riskFactors.map((f) => (
              <div key={f.key} className="flex items-center justify-between rounded-md border border-border bg-background/40 p-3">
                <div>
                  <div className="text-sm">{f.label}</div>
                  <div className="text-[11px] text-muted-foreground">{f.active ? "Active signal" : "Not present"}</div>
                </div>
                <div className={`font-mono text-sm tabular-nums ${f.weight > 0 ? "text-rose-300" : "text-emerald-300"}`}>
                  {f.weight > 0 ? "+" : ""}{f.weight}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border p-4">
          <div className="text-sm font-semibold">Recent anomalies</div>
          <StatusBadge tone="warning">7 open</StatusBadge>
        </div>
        <ul className="divide-y divide-border">
          {[
            { icon: MapPin, t: "Location anomaly", d: "Sign-in from Amsterdam (usual: Bengaluru)", tone: "danger" as const, when: "14 min ago" },
            { icon: Wifi, t: "VPN detected", d: "Traffic egress through NordVPN NL-124", tone: "warning" as const, when: "22 min ago" },
            { icon: Laptop2, t: "New device attempt", d: "Ubuntu 22.04 · Firefox 127 · rejected by policy", tone: "danger" as const, when: "1h ago" },
            { icon: Activity, t: "Impossible travel", d: "Bengaluru → Frankfurt in 42 minutes", tone: "danger" as const, when: "3h ago" },
            { icon: Globe, t: "ASN change", d: "Airtel → Reliance Jio (same city)", tone: "warning" as const, when: "5h ago" },
          ].map((a, i) => (
            <li key={i} className="flex items-center gap-3 px-4 py-3 text-sm">
              <a.icon className="h-4 w-4 text-muted-foreground" />
              <div className="min-w-0 flex-1">
                <div className="truncate font-medium">{a.t}</div>
                <div className="truncate text-[11px] text-muted-foreground">{a.d}</div>
              </div>
              <StatusBadge tone={a.tone}>{a.tone === "danger" ? "high" : "medium"}</StatusBadge>
              <div className="ml-2 text-[11px] text-muted-foreground">{a.when}</div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}