import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/sentinel/page-header";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { StatusBadge } from "@/components/sentinel/status-badge";
import { currentUser } from "@/lib/mock";

export const Route = createFileRoute("/_shell/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" description="Manage your profile, preferences, and enterprise controls." />
      <Tabs defaultValue="profile">
        <TabsList className="flex-wrap">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="devices">Trusted Devices</TabsTrigger>
          <TabsTrigger value="sessions">Sessions</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="mt-4">
          <Section title="Profile" desc="How you appear across the Sentinel console.">
            <Field label="Full name"><Input defaultValue={currentUser.name} /></Field>
            <Field label="Work email"><Input defaultValue={currentUser.email} type="email" /></Field>
            <Field label="Role"><Input defaultValue={currentUser.role} /></Field>
            <Field label="Organization"><Input defaultValue={currentUser.org} disabled /></Field>
            <Field label="Bio"><Textarea placeholder="A short description visible to your approvers." /></Field>
            <SaveBar />
          </Section>
        </TabsContent>

        <TabsContent value="notifications" className="mt-4">
          <Section title="Notifications" desc="Choose how Sentinel reaches you.">
            <Toggle label="Push — trusted device" desc="Approval requests via push on your bound devices." defaultChecked />
            <Toggle label="Email digest" desc="Daily summary of authentication and approval activity." defaultChecked />
            <Toggle label="Slack alerts" desc="Send high-severity events to #security-alerts." />
            <Toggle label="SMS (fallback only)" desc="Only used when all trusted devices are unavailable." />
            <SaveBar />
          </Section>
        </TabsContent>

        <TabsContent value="appearance" className="mt-4">
          <Section title="Appearance" desc="Only dark theme is available in this preview.">
            <Field label="Theme">
              <Select defaultValue="dark">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="dark">Dark (default)</SelectItem>
                  <SelectItem value="system" disabled>System — coming soon</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <Field label="Density">
              <Select defaultValue="comfortable">
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="comfortable">Comfortable</SelectItem>
                  <SelectItem value="compact">Compact</SelectItem>
                </SelectContent>
              </Select>
            </Field>
            <SaveBar />
          </Section>
        </TabsContent>

        <TabsContent value="devices" className="mt-4">
          <Section title="Trusted Device Preferences" desc="Rules applied to every trusted device you register.">
            <Toggle label="Require approval for new devices" desc="Any new device must be approved from an existing trusted device." defaultChecked />
            <Toggle label="Auto-revoke inactive devices" desc="Remove trust after 60 days without activity." defaultChecked />
            <Toggle label="Location-based step-up" desc="Request approval when signing in from a new country." />
            <Toggle label="Block sign-ins over VPN" desc="Reject sessions when a VPN egress is detected." />
            <SaveBar />
          </Section>
        </TabsContent>

        <TabsContent value="sessions" className="mt-4">
          <Section title="Session Management" desc="Currently active sessions across your devices.">
            <div className="space-y-2">
              {[
                { d: "MacBook Pro 16\"", meta: "Chrome 126 · Bengaluru · this device", cur: true },
                { d: "iPhone 15 Pro", meta: "Safari · Bengaluru · 1h ago", cur: false },
                { d: "Windows Laptop", meta: "Edge 125 · Mumbai · idle", cur: false },
              ].map((s, i) => (
                <div key={i} className="flex items-center gap-3 rounded-md border border-border bg-background/40 p-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="truncate text-sm font-medium">{s.d}</span>
                      {s.cur && <StatusBadge tone="info">This session</StatusBadge>}
                    </div>
                    <div className="text-[11px] text-muted-foreground">{s.meta}</div>
                  </div>
                  <Button variant="ghost" size="sm" disabled={s.cur}>Revoke</Button>
                </div>
              ))}
            </div>
            <div className="mt-4"><Button variant="outline" size="sm">Sign out all other sessions</Button></div>
          </Section>
        </TabsContent>

        <TabsContent value="security" className="mt-4">
          <Section title="Security Preferences" desc="High-assurance controls for your account.">
            <Toggle label="Passwordless enforced" desc="Passwords are permanently disabled for this account." defaultChecked />
            <Toggle label="Require step-up for financial approvals" desc="Extra device confirmation for wire transfers above ₹1,00,000." defaultChecked />
            <Toggle label="Enable enterprise fallback" desc="Approvers can vouch for you if all devices are lost." defaultChecked />
            <Toggle label="Share risk telemetry with security team" desc="Helps tune adaptive policies." />
            <SaveBar />
          </Section>
        </TabsContent>
      </Tabs>
    </>
  );
}

function Section({ title, desc, children }: { title: string; desc?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-card">
      <div className="border-b border-border p-5">
        <div className="text-sm font-semibold">{title}</div>
        {desc && <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>}
      </div>
      <div className="space-y-5 p-5">{children}</div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[200px_1fr] sm:items-center sm:gap-6">
      <Label className="text-xs text-muted-foreground">{label}</Label>
      <div className="max-w-md">{children}</div>
    </div>
  );
}

function Toggle({ label, desc, defaultChecked }: { label: string; desc: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-start gap-4 rounded-md border border-border bg-background/40 p-3">
      <div className="min-w-0 flex-1">
        <div className="text-sm font-medium">{label}</div>
        <div className="mt-0.5 text-xs text-muted-foreground">{desc}</div>
      </div>
      <Switch defaultChecked={defaultChecked} />
    </div>
  );
}

function SaveBar() {
  return (
    <div className="flex justify-end gap-2 border-t border-border pt-4">
      <Button variant="ghost" size="sm">Cancel</Button>
      <Button size="sm">Save changes</Button>
    </div>
  );
}