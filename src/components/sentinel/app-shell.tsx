import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard, Laptop2, GitPullRequestArrow, Activity,
  ScrollText, ShieldCheck, LifeBuoy, Settings, Search, Bell, ChevronsUpDown, LogOut,
} from "lucide-react";
import { SentinelLogo } from "./logo";
import { StatusBadge } from "./status-badge";
import { cn } from "@/lib/utils";
import { currentUser } from "@/lib/mock";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const nav = [
  { group: "Overview", items: [
    { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/risk", label: "Risk", icon: Activity },
  ]},
  { group: "Identity", items: [
    { to: "/devices", label: "Trusted Devices", icon: Laptop2 },
    { to: "/security", label: "Security Center", icon: ShieldCheck },
    { to: "/recovery", label: "Recovery", icon: LifeBuoy },
  ]},
  { group: "Governance", items: [
    { to: "/approvals", label: "Approvals", icon: GitPullRequestArrow, badge: "3" },
    { to: "/audit", label: "Audit Logs", icon: ScrollText },
  ]},
  { group: "Account", items: [
    { to: "/settings", label: "Settings", icon: Settings },
  ]},
];

export function AppShell() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex min-h-dvh w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden w-64 shrink-0 border-r border-sidebar-border bg-sidebar lg:flex lg:flex-col">
        <div className="flex h-14 items-center border-b border-sidebar-border px-4">
          <Link to="/" className="flex-1">
            <SentinelLogo />
          </Link>
        </div>
        <div className="px-3 py-3">
          <div className="flex items-center gap-2 rounded-md border border-sidebar-border bg-background/40 px-2.5 py-1.5 text-xs text-muted-foreground">
            <Search className="h-3.5 w-3.5" />
            <span className="flex-1">Search…</span>
            <kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[10px]">⌘K</kbd>
          </div>
        </div>
        <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-6">
          {nav.map((g) => (
            <div key={g.group}>
              <div className="px-2 pb-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/70">
                {g.group}
              </div>
              <ul className="space-y-0.5">
                {g.items.map((item) => {
                  const active = pathname === item.to || pathname.startsWith(item.to + "/");
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to}
                        className={cn(
                          "group flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-sidebar-foreground/80 hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                        )}
                      >
                        <Icon className={cn("h-4 w-4", active ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                        <span className="flex-1">{item.label}</span>
                        {"badge" in item && item.badge && (
                          <span className="rounded-full bg-primary/15 px-1.5 py-0.5 text-[10px] font-medium text-primary ring-1 ring-primary/25">
                            {item.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <div className="border-t border-sidebar-border p-3">
          <div className="rounded-md border border-sidebar-border bg-background/40 p-3">
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_3px] shadow-emerald-500/20" />
              <div className="text-xs font-medium">All systems operational</div>
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">Region ap-south-1 · 99.99% SLA</div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur sm:px-6">
          <Link to="/" className="lg:hidden">
            <SentinelLogo showWord={false} />
          </Link>
          <div className="hidden items-center gap-2 text-xs text-muted-foreground md:flex">
            <span>Sentinel</span>
            <span className="text-border">/</span>
            <span className="text-foreground">{titleFor(pathname)}</span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <StatusBadge tone="success">Session verified</StatusBadge>
            <Button variant="ghost" size="icon" className="h-8 w-8" aria-label="Notifications">
              <Bell className="h-4 w-4" />
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2 rounded-md border border-border bg-card px-2 py-1 text-left hover:bg-accent">
                  <div className="grid h-6 w-6 place-items-center rounded-full bg-primary/20 text-[11px] font-semibold text-primary">
                    {currentUser.initials}
                  </div>
                  <div className="hidden leading-tight sm:block">
                    <div className="text-xs font-medium">{currentUser.name}</div>
                    <div className="text-[10px] text-muted-foreground">{currentUser.role}</div>
                  </div>
                  <ChevronsUpDown className="h-3.5 w-3.5 text-muted-foreground" />
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>{currentUser.email}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/settings">Account settings</Link></DropdownMenuItem>
                <DropdownMenuItem asChild><Link to="/security">Security center</Link></DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link to="/login" className="text-muted-foreground"><LogOut className="mr-2 h-3.5 w-3.5" />Sign out</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl space-y-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

function titleFor(path: string) {
  const map: Record<string, string> = {
    "/dashboard": "Dashboard",
    "/devices": "Trusted Devices",
    "/approvals": "Approvals",
    "/risk": "Risk",
    "/audit": "Audit Logs",
    "/security": "Security Center",
    "/recovery": "Recovery",
    "/settings": "Settings",
  };
  return map[path] ?? "Console";
}