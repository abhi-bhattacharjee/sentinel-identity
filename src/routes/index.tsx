import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ShieldCheck, Fingerprint, Laptop2, GitPullRequestArrow, Activity, ScrollText,
  ArrowRight, CheckCircle2, Lock, Users, MapPin, Sparkles,
} from "lucide-react";
import { SentinelLogo } from "@/components/sentinel/logo";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-20 border-b border-border bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-6 px-4 sm:px-6 lg:px-8">
          <SentinelLogo />
          <nav className="ml-6 hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#platform" className="hover:text-foreground">Platform</a>
            <a href="#workflow" className="hover:text-foreground">Approval Workflow</a>
            <a href="#security" className="hover:text-foreground">Security</a>
            <a href="#customers" className="hover:text-foreground">Customers</a>
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Link to="/login" className="text-sm text-muted-foreground hover:text-foreground">Sign in</Link>
            <Button asChild size="sm"><Link to="/dashboard">Open console <ArrowRight className="ml-1 h-3.5 w-3.5" /></Link></Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            background: "radial-gradient(600px 300px at 20% 0%, oklch(0.72 0.16 245 / 0.25), transparent 60%), radial-gradient(500px 260px at 80% 10%, oklch(0.72 0.16 155 / 0.15), transparent 60%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
          <StatusBadge tone="info"><Sparkles className="h-3 w-3" />New — Adaptive Risk Engine v4</StatusBadge>
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Passwordless identity, adaptive risk, and enterprise approvals — in one console.
          </h1>
          <p className="mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Sentinel replaces passwords, SMS, and email OTPs with trusted devices, contextual risk scoring,
            and multi-level approval workflows built for banking, SaaS, and internal platforms.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link to="/dashboard">Launch demo console <ArrowRight className="ml-1.5 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/login">Try adaptive login</Link></Button>
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> SOC 2 Type II</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> ISO 27001</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> GDPR & DPDP</span>
            <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" /> FIDO2 / WebAuthn ready</span>
          </div>
        </div>

        {/* Console preview strip */}
        <div className="relative mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-primary/5">
            <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-500/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
              <span className="ml-3 font-mono text-[11px] text-muted-foreground">sentinel.io/console/approvals</span>
            </div>
            <div className="grid gap-0 md:grid-cols-3">
              {[
                { icon: Fingerprint, label: "Session verified", value: "MacBook Pro · Bengaluru", tone: "success" as const },
                { icon: Activity, label: "Risk score", value: "82 · High", tone: "danger" as const },
                { icon: GitPullRequestArrow, label: "Approvals pending", value: "3 requests", tone: "warning" as const },
              ].map((c, i) => (
                <div key={i} className="border-b border-border p-5 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</span>
                    <c.icon className="h-4 w-4 text-muted-foreground" />
                  </div>
                  <div className="mt-3 text-lg font-semibold tabular-nums">{c.value}</div>
                  <div className="mt-2"><StatusBadge tone={c.tone}>Live</StatusBadge></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="platform" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-widest text-primary">Platform</div>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Three layers of protection, one clean surface.</h2>
          </div>
          <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3">
            {[
              { icon: Laptop2, title: "Trusted Device Authentication",
                body: "Cryptographically bound device keys replace passwords, SMS, and email OTPs. Users tap approve on a known device — nothing to type, nothing to phish." },
              { icon: Activity, title: "Adaptive Risk-Based Auth",
                body: "Contextual signals — device, location, VPN, failed attempts — feed a live risk score. Low risk breezes through, high risk triggers step-up or manager review." },
              { icon: GitPullRequestArrow, title: "Multi-Level Approval Workflows",
                body: "Policies like 2 of 3 Managers, 1 Senior Approver, or 3 Team Members gate transfers, deployments, and privileged access — with a full audit trail." },
            ].map((f) => (
              <div key={f.title} className="bg-card p-6">
                <div className="grid h-10 w-10 place-items-center rounded-md bg-primary/12 text-primary ring-1 ring-primary/25">
                  <f.icon className="h-5 w-5" />
                </div>
                <div className="mt-4 text-base font-semibold">{f.title}</div>
                <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.body}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Workflow */}
      <section id="workflow" className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-primary">Approval Workflow</div>
              <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">From request to release, on the record.</h2>
              <p className="mt-4 text-muted-foreground">
                Model your organization's real approval chain. Wire transfers, production deploys, IAM
                changes, and break-glass access all flow through the same auditable pipeline.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Policy templates: 1 Senior Approver · 2 of 3 Managers · 3 Team Members",
                  "Time-boxed requests with automatic expiry",
                  "Every action signed, timestamped, and exportable",
                  "Slack, Teams, and email delivery — plus native push",
                ].map((t) => (
                  <li key={t} className="flex gap-2 text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-mono text-[11px] text-muted-foreground">APR-2041</div>
                  <div className="text-sm font-semibold">Wire transfer ₹5,00,000</div>
                </div>
                <StatusBadge tone="warning">Pending · 2 of 3 Managers</StatusBadge>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { name: "Alex Johnson", role: "Manager", state: "Approved", tone: "success" as const, time: "12:04" },
                  { name: "Dana Park", role: "Manager", state: "Pending", tone: "warning" as const, time: "—" },
                  { name: "Ravi Kulkarni", role: "Manager", state: "Pending", tone: "warning" as const, time: "—" },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-3 rounded-md border border-border bg-background/40 p-3">
                    <div className="grid h-8 w-8 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                      {s.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium">{s.name}</div>
                      <div className="text-[11px] text-muted-foreground">{s.role} · {s.time}</div>
                    </div>
                    <StatusBadge tone={s.tone}>{s.state}</StatusBadge>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-xs text-muted-foreground">
                <span>Expires in 2h 48m</span>
                <span className="font-mono">policy://finance.wire.high-value</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className="border-b border-border">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { icon: Lock, k: "No passwords", v: "Zero phishable secrets. Ever." },
              { icon: MapPin, k: "Context-aware", v: "Location, network, and device fingerprint at every step." },
              { icon: Users, k: "Multi-approver", v: "Quorum policies enforced end-to-end." },
              { icon: ScrollText, k: "Full audit", v: "Immutable log with severity and export." },
            ].map((c) => (
              <div key={c.k} className="rounded-lg border border-border bg-card p-5">
                <c.icon className="h-5 w-5 text-primary" />
                <div className="mt-3 text-sm font-semibold">{c.k}</div>
                <div className="mt-1 text-xs text-muted-foreground">{c.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customers strip */}
      <section id="customers" className="border-b border-border bg-card/30">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Trusted by security teams at
          </div>
          <div className="mt-6 grid grid-cols-2 items-center gap-6 opacity-70 sm:grid-cols-3 md:grid-cols-6">
            {["NIMBUS", "ARCLIGHT", "FINBRIDGE", "OCTANE", "HELIX", "NORTHWIND"].map((n) => (
              <div key={n} className="text-center font-mono text-sm tracking-[0.2em] text-muted-foreground">{n}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-4xl px-4 py-20 text-center sm:px-6">
          <ShieldCheck className="mx-auto h-8 w-8 text-primary" />
          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Ready to see it in action?</h2>
          <p className="mt-3 text-muted-foreground">Explore the console with realistic enterprise data — no signup required.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg"><Link to="/dashboard">Open console <ArrowRight className="ml-1.5 h-4 w-4" /></Link></Button>
            <Button asChild size="lg" variant="outline"><Link to="/login">Try adaptive login</Link></Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <SentinelLogo />
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground">Platform</a>
            <a href="#" className="hover:text-foreground">Docs</a>
            <a href="#" className="hover:text-foreground">Security</a>
            <a href="#" className="hover:text-foreground">Compliance</a>
            <a href="#" className="hover:text-foreground">Status</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </nav>
          <div className="text-xs text-muted-foreground">© 2026 Sentinel Security, Inc.</div>
        </div>
      </footer>
    </div>
  );
}
