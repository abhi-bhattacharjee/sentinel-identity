import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { KeyRound, Download, RefreshCw, Smartphone, ChevronRight, ShieldAlert } from "lucide-react";
import { PageHeader } from "@/components/sentinel/page-header";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { Button } from "@/components/ui/button";
import { recoveryCodes } from "@/lib/mock";

export const Route = createFileRoute("/_shell/recovery")({
  component: RecoveryPage,
});

function RecoveryPage() {
  const [step, setStep] = useState(0);
  const steps = ["Verify identity", "Choose new device", "Migrate keys", "Complete"];
  return (
    <>
      <PageHeader
        title="Recovery Center"
        description="Regain access if you lose a trusted device — without ever revealing a password."
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5 lg:col-span-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-primary" />
              <div className="text-sm font-semibold">Recovery codes</div>
            </div>
            <StatusBadge tone="success">10 unused</StatusBadge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Single-use codes. Store them offline in a password manager or printed in a safe place.
          </p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
            {recoveryCodes.map((c) => (
              <code key={c} className="rounded border border-border bg-background/40 px-2 py-1.5 text-center font-mono text-[11px] tracking-wider">
                {c}
              </code>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" variant="outline"><Download className="mr-1.5 h-3.5 w-3.5" />Download .txt</Button>
            <Button size="sm" variant="outline"><RefreshCw className="mr-1.5 h-3.5 w-3.5" />Regenerate</Button>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <div className="flex items-center gap-2">
            <Smartphone className="h-4 w-4 text-primary" />
            <div className="text-sm font-semibold">Backup device</div>
          </div>
          <div className="mt-3 rounded-md border border-border bg-background/40 p-3 text-xs">
            <div className="text-sm font-medium">iPhone 15 Pro</div>
            <div className="mt-0.5 text-muted-foreground">iOS 17.6 · Safari · Bengaluru</div>
            <div className="mt-2"><StatusBadge tone="success">Ready to receive recovery</StatusBadge></div>
          </div>
          <Button size="sm" variant="outline" className="mt-3 w-full">Change backup device</Button>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <div className="flex items-center gap-2">
          <ShieldAlert className="h-4 w-4 text-amber-300" />
          <div className="text-sm font-semibold">Lost device — replacement wizard</div>
        </div>
        <div className="mt-4 flex items-center gap-2 text-xs">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`grid h-6 w-6 place-items-center rounded-full text-[11px] font-semibold ${i <= step ? "bg-primary/20 text-primary ring-1 ring-primary/30" : "bg-muted text-muted-foreground"}`}>{i + 1}</div>
              <span className={i === step ? "text-foreground" : "text-muted-foreground"}>{s}</span>
              {i < steps.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-border" />}
            </div>
          ))}
        </div>
        <div className="mt-6 rounded-md border border-border bg-background/40 p-5">
          <div className="text-sm font-medium">Step {step + 1}: {steps[step]}</div>
          <p className="mt-1 text-xs text-muted-foreground">
            {step === 0 && "Enter a recovery code, then approve on your backup device."}
            {step === 1 && "Select the device you want to trust going forward."}
            {step === 2 && "We'll bind new device keys and revoke the lost device."}
            {step === 3 && "All done. The lost device is signed out everywhere."}
          </p>
          <div className="mt-4 flex justify-end gap-2">
            <Button variant="ghost" size="sm" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>Back</Button>
            <Button size="sm" disabled={step === steps.length - 1} onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}>
              {step === steps.length - 2 ? "Complete" : "Continue"}
            </Button>
          </div>
        </div>
      </div>

      <div className="rounded-lg border border-border bg-card p-5">
        <div className="text-sm font-semibold">Recovery instructions</div>
        <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-sm text-muted-foreground">
          <li>Use a recovery code from the list above on the sign-in screen.</li>
          <li>Approve the recovery request from your backup device.</li>
          <li>Register your replacement device before dismissing the flow.</li>
          <li>Regenerate your recovery codes once recovery is complete.</li>
        </ol>
      </div>
    </>
  );
}