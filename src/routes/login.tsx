import { login } from "@/lib/api";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ShieldCheck, Fingerprint, Laptop2, MapPin, Wifi, ArrowRight, Loader2, ArrowLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SentinelLogo } from "@/components/sentinel/logo";
import { StatusBadge } from "@/components/sentinel/status-badge";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("alex.johnson@sentinel.io");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
  e.preventDefault();

  console.log("Submit clicked");

  try {
    setSubmitting(true);

    console.log("Calling login API...");

    const result = await login(email);

    console.log(result);

    navigate({ to: "/waiting" });

  } catch (err) {
    console.error(err);
  } finally {
    setSubmitting(false);
  }
};

  const recognized = email.includes("@");

  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      {/* Left */}
      <div className="flex flex-col justify-between border-r border-border bg-card/30 p-8 lg:p-12">
        <Link to="/" className="inline-flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground">
          <ArrowLeft className="h-3.5 w-3.5" /> Back to sentinel.io
        </Link>
        <div className="max-w-md">
          <SentinelLogo />
          <h1 className="mt-8 text-3xl font-semibold tracking-tight">Sign in without a password.</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Enter your work email — we'll verify your identity through a trusted device.
            No passwords. No SMS codes. No email OTPs.
          </p>
          <div className="mt-8 space-y-3">
            {[
              { icon: Fingerprint, t: "Cryptographic device keys", d: "Bound to your MacBook Pro and iPhone 15 Pro." },
              { icon: MapPin, t: "Contextual risk scoring", d: "Location, network, and behavior evaluated in real time." },
              { icon: ShieldCheck, t: "Enterprise approval fallback", d: "High-risk sessions escalate to your approver quorum." },
            ].map((f) => (
              <div key={f.t} className="flex gap-3 rounded-md border border-border bg-background/40 p-3">
                <f.icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <div className="text-sm font-medium">{f.t}</div>
                  <div className="text-xs text-muted-foreground">{f.d}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="text-xs text-muted-foreground">© 2026 Sentinel · SOC 2 Type II · ISO 27001</div>
      </div>

      {/* Right */}
      <div className="flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="text-xs font-semibold uppercase tracking-widest text-primary">Adaptive Login</div>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight">Verify your identity</h2>
          <p className="mt-1 text-sm text-muted-foreground">We'll send an approval request to your trusted device.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div className="space-y-1.5">
              <Label htmlFor="email">Work email or username</Label>
              <Input id="email" type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" autoFocus />
            </div>

            <div className="rounded-md border border-border bg-card p-4">
              <div className="flex items-center justify-between">
                <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Device Recognition</div>
                {recognized ? <StatusBadge tone="success">Trusted</StatusBadge> : <StatusBadge tone="warning">Unrecognized</StatusBadge>}
              </div>
              <div className="mt-3 flex items-start gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-md bg-muted text-muted-foreground">
                  <Laptop2 className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1 text-sm">
                  <div className="truncate font-medium">MacBook Pro 16" · Chrome 126</div>
                  <div className="text-[11px] text-muted-foreground">Registered 4 months ago · Bengaluru, IN</div>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 text-[11px]">
                <div className="rounded border border-border bg-background/40 p-2">
                  <div className="text-muted-foreground">Location</div>
                  <div className="mt-0.5 font-medium">Bengaluru, IN</div>
                </div>
                <div className="rounded border border-border bg-background/40 p-2">
                  <div className="text-muted-foreground">Network</div>
                  <div className="mt-0.5 font-medium">Corporate Wi-Fi</div>
                </div>
                <div className="rounded border border-border bg-background/40 p-2">
                  <div className="text-muted-foreground">Risk</div>
                  <div className="mt-0.5 font-medium text-emerald-300">Low · 18</div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
              <Wifi className="h-3 w-3" /> Signals collected: IP, ASN, device fingerprint, WebAuthn attestation
            </div>

            <Button type="submit" size="lg" className="w-full" disabled={submitting || !email}>
              {submitting ? (<><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending to device…</>) :
                (<>Continue with trusted device <ArrowRight className="ml-1.5 h-4 w-4" /></>)}
            </Button>

            <p className="text-center text-[11px] text-muted-foreground">
              Lost access?{" "}
              <Link to="/recovery" className="text-primary hover:underline">Use a recovery flow</Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}