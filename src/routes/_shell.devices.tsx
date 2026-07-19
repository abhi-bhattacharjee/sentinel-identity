import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Laptop2, Smartphone, Tablet, Plus, MoreHorizontal, Pencil, Trash2, Globe } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { devices } from "@/lib/mock";

export const Route = createFileRoute("/_shell/devices")({
  component: DevicesPage,
});

const iconFor = (name: string) => name.toLowerCase().includes("iphone") ? Smartphone : name.toLowerCase().includes("ipad") ? Tablet : Laptop2;

function DevicesPage() {
  const [addOpen, setAddOpen] = useState(false);
  return (
    <>
      <PageHeader
        title="Trusted Devices"
        description="Cryptographically bound devices that can approve your sign-ins."
        actions={
          <Dialog open={addOpen} onOpenChange={setAddOpen}>
            <DialogTrigger asChild>
              <Button size="sm"><Plus className="mr-1.5 h-3.5 w-3.5" /> Add device</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Register a new trusted device</DialogTitle>
                <DialogDescription>Scan the QR code from your new device, or send an enrollment link to yourself.</DialogDescription>
              </DialogHeader>
              <div className="grid grid-cols-[auto,1fr] gap-4">
                <div className="grid h-32 w-32 place-items-center rounded-md border border-border bg-background/40">
                  <div className="grid grid-cols-8 gap-0.5">
                    {Array.from({ length: 64 }).map((_, i) => (
                      <span key={i} className={`h-2 w-2 ${Math.random() > 0.45 ? "bg-foreground" : "bg-transparent"}`} />
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Or send enrollment link</Label>
                  <Input placeholder="you@company.com" defaultValue="alex.johnson@sentinel.io" />
                  <p className="text-[11px] text-muted-foreground">Link expires in 10 minutes. Requires approval from your current device.</p>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setAddOpen(false)}>Cancel</Button>
                <Button onClick={() => setAddOpen(false)}>Send link</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        }
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {devices.map((d) => {
          const Icon = iconFor(d.name);
          return (
            <div key={d.id} className="flex flex-col rounded-lg border border-border bg-card p-5">
              <div className="flex items-start gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-md bg-muted">
                  <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <div className="truncate font-medium">{d.name}</div>
                    {d.current && <StatusBadge tone="info">This device</StatusBadge>}
                  </div>
                  <div className="mt-0.5 truncate text-xs text-muted-foreground">{d.os} · {d.browser}</div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="More options"><MoreHorizontal className="h-4 w-4" /></Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem><Pencil className="mr-2 h-3.5 w-3.5" /> Rename</DropdownMenuItem>
                    <DropdownMenuItem className="text-rose-300 focus:text-rose-300"><Trash2 className="mr-2 h-3.5 w-3.5" /> Remove</DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-[11px]">
                <Meta k="Trust level" v={<StatusBadge tone={d.trust === "high" ? "success" : d.trust === "medium" ? "warning" : "danger"}>{d.trust}</StatusBadge>} />
                <Meta k="Last active" v={<span className="font-medium">{d.lastActive}</span>} />
                <Meta k="Location" v={<span className="inline-flex items-center gap-1 font-medium"><Globe className="h-3 w-3" />{d.city}, {d.country}</span>} />
                <Meta k="Health" v={<span className="font-medium tabular-nums">{d.health}%</span>} />
              </div>

              <div className="mt-3">
                <Progress value={d.health} />
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

function Meta({ k, v }: { k: string; v: React.ReactNode }) {
  return (
    <div>
      <div className="text-muted-foreground">{k}</div>
      <div className="mt-0.5">{v}</div>
    </div>
  );
}