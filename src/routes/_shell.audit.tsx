import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Download, Filter } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { auditLog } from "@/lib/mock";

export const Route = createFileRoute("/_shell/audit")({
  component: AuditPage,
});

function AuditPage() {
  const [q, setQ] = useState("");
  const [sev, setSev] = useState("all");

  const rows = auditLog.filter((e) => {
    if (sev !== "all" && e.severity !== sev) return false;
    if (q && !`${e.event} ${e.actor} ${e.device} ${e.detail}`.toLowerCase().includes(q.toLowerCase())) return false;
    return true;
  });

  return (
    <>
      <PageHeader
        title="Audit Logs"
        description="Immutable, signed record of every authentication and approval event."
        actions={<Button variant="outline" size="sm"><Download className="mr-1.5 h-3.5 w-3.5" /> Export CSV</Button>}
      />

      <div className="flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search events, users, devices…" className="pl-8" />
        </div>
        <Select value={sev} onValueChange={setSev}>
          <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All severities</SelectItem>
            <SelectItem value="info">Info</SelectItem>
            <SelectItem value="warning">Warning</SelectItem>
            <SelectItem value="critical">Critical</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="outline" size="sm"><Filter className="mr-1.5 h-3.5 w-3.5" /> More filters</Button>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="hidden grid-cols-[160px_1fr_140px_140px_100px_100px] items-center gap-4 border-b border-border bg-background/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground lg:grid">
          <div>Timestamp</div><div>Event</div><div>Actor</div><div>Device</div><div>Country</div><div>Severity</div>
        </div>
        {rows.length === 0 ? (
          <div className="p-10 text-center text-sm text-muted-foreground">No events match your filters.</div>
        ) : rows.map((e) => (
          <div key={e.id} className="grid grid-cols-1 gap-y-1 gap-x-4 border-b border-border px-4 py-3 last:border-b-0 lg:grid-cols-[160px_1fr_140px_140px_100px_100px] lg:items-center">
            <div className="font-mono text-[11px] text-muted-foreground">{e.ts}</div>
            <div className="min-w-0">
              <div className="truncate text-sm font-medium">{e.event}</div>
              <div className="truncate text-[11px] text-muted-foreground">{e.detail}</div>
            </div>
            <div className="truncate font-mono text-xs">{e.actor}</div>
            <div className="truncate text-xs text-muted-foreground">{e.device} · {e.browser}</div>
            <div className="text-xs">{e.country}</div>
            <div><StatusBadge tone={e.severity === "critical" ? "danger" : e.severity === "warning" ? "warning" : "info"}>{e.severity}</StatusBadge></div>
          </div>
        ))}
      </div>
    </>
  );
}