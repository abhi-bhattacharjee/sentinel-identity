import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, X, Filter, ChevronRight, GitPullRequestArrow, Clock, CheckCircle2, XCircle } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { StatCard } from "@/components/sentinel/stat-card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle,
} from "@/components/ui/sheet";
import { approvals, type Approval } from "@/lib/mock";

export const Route = createFileRoute("/_shell/approvals")({
  component: ApprovalsPage,
});

function ApprovalsPage() {
  const [sel, setSel] = useState<Approval | null>(null);
  const [tab, setTab] = useState("pending");

  const filtered = approvals.filter((a) => tab === "all" || a.status === tab);
  const counts = {
    pending: approvals.filter((a) => a.status === "pending").length,
    approved: approvals.filter((a) => a.status === "approved").length,
    rejected: approvals.filter((a) => a.status === "rejected").length,
    expired: approvals.filter((a) => a.status === "expired").length,
  };

  return (
    <>
      <PageHeader
        title="Enterprise Approvals"
        description="Multi-level approval workflows for privileged actions, transfers, and deployments."
        actions={<Button variant="outline" size="sm"><Filter className="mr-1.5 h-3.5 w-3.5" /> Filters</Button>}
      />

      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Pending" value={counts.pending} icon={Clock} tone="warning" />
        <StatCard label="Approved (24h)" value={counts.approved} icon={CheckCircle2} tone="success" />
        <StatCard label="Rejected (24h)" value={counts.rejected} icon={XCircle} tone="danger" />
        <StatCard label="Expired (7d)" value={counts.expired} icon={GitPullRequestArrow} />
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="pending">Pending ({counts.pending})</TabsTrigger>
          <TabsTrigger value="approved">Approved</TabsTrigger>
          <TabsTrigger value="rejected">Rejected</TabsTrigger>
          <TabsTrigger value="expired">Expired</TabsTrigger>
          <TabsTrigger value="all">All</TabsTrigger>
        </TabsList>
        <TabsContent value={tab} className="mt-4">
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <div className="hidden grid-cols-[1.6fr_1fr_1fr_auto] items-center gap-4 border-b border-border bg-background/40 px-4 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground md:grid">
              <div>Request</div>
              <div>Policy</div>
              <div>Status</div>
              <div />
            </div>
            {filtered.length === 0 ? (
              <div className="p-8 text-center text-sm text-muted-foreground">No approvals in this tab.</div>
            ) : filtered.map((a) => (
              <button
                key={a.id}
                onClick={() => setSel(a)}
                className="grid w-full grid-cols-1 items-center gap-4 border-b border-border px-4 py-3 text-left last:border-b-0 hover:bg-accent/40 md:grid-cols-[1.6fr_1fr_1fr_auto]"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] text-muted-foreground">{a.id}</span>
                    <StatusBadge tone={a.risk === "high" ? "danger" : a.risk === "medium" ? "warning" : "success"} dot={false}>{a.risk} risk</StatusBadge>
                  </div>
                  <div className="mt-0.5 truncate text-sm font-medium">{a.title}</div>
                  <div className="truncate text-[11px] text-muted-foreground">Requested by {a.requester} · {a.submitted}</div>
                </div>
                <div className="text-xs text-muted-foreground">{a.policy}</div>
                <div><StatusBadge tone={statusTone(a.status)}>{a.status}</StatusBadge></div>
                <ChevronRight className="hidden h-4 w-4 text-muted-foreground md:block" />
              </button>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      <Sheet open={!!sel} onOpenChange={(o) => !o && setSel(null)}>
        <SheetContent className="w-full sm:max-w-lg">
          {sel && (
            <>
              <SheetHeader>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] text-muted-foreground">{sel.id}</span>
                  <StatusBadge tone={statusTone(sel.status)}>{sel.status}</StatusBadge>
                </div>
                <SheetTitle className="text-left">{sel.title}</SheetTitle>
                <SheetDescription className="text-left">{sel.description}</SheetDescription>
              </SheetHeader>

              <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
                <Cell k="Requester" v={sel.requester} />
                <Cell k="Policy" v={sel.policy} />
                <Cell k="Amount" v={sel.amount ?? "—"} />
                <Cell k="Risk" v={<StatusBadge tone={sel.risk === "high" ? "danger" : sel.risk === "medium" ? "warning" : "success"}>{sel.risk}</StatusBadge>} />
                <Cell k="Submitted" v={sel.submitted} />
                <Cell k="Expires" v={sel.expires} />
              </div>

              <div className="mt-6">
                <div className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">Approval timeline</div>
                <ol className="space-y-3">
                  {sel.approvers.map((ap, i) => (
                    <li key={i} className="flex items-center gap-3 rounded-md border border-border bg-background/40 p-3">
                      <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                        {ap.name.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">{ap.name}</div>
                        <div className="text-[11px] text-muted-foreground">{ap.role}</div>
                      </div>
                      <StatusBadge tone={ap.state === "approved" ? "success" : ap.state === "rejected" ? "danger" : "warning"}>{ap.state}</StatusBadge>
                    </li>
                  ))}
                </ol>
              </div>

              {sel.status === "pending" && (
                <div className="mt-6 flex gap-2">
                  <Button className="flex-1"><Check className="mr-1.5 h-3.5 w-3.5" /> Approve</Button>
                  <Button variant="outline" className="flex-1"><X className="mr-1.5 h-3.5 w-3.5" /> Reject</Button>
                </div>
              )}
            </>
          )}
        </SheetContent>
      </Sheet>
    </>
  );
}

function statusTone(s: string): "success" | "warning" | "danger" | "neutral" {
  return s === "approved" ? "success" : s === "pending" ? "warning" : s === "rejected" ? "danger" : "neutral";
}

function Cell({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div className="rounded-md border border-border bg-background/40 p-3">
      <div className="text-[10px] uppercase tracking-widest text-muted-foreground">{k}</div>
      <div className="mt-1 text-sm">{v}</div>
    </div>
  );
}