export const currentUser = {
  name: "Alex Johnson",
  email: "alex.johnson@sentinel.io",
  role: "Senior Engineering Manager",
  initials: "AJ",
  org: "Acme Corp",
  country: "India",
};

export type Device = {
  id: string;
  name: string;
  os: string;
  browser: string;
  country: string;
  city: string;
  trust: "high" | "medium" | "low";
  health: number;
  lastActive: string;
  current?: boolean;
};

export const devices: Device[] = [
  { id: "d1", name: "MacBook Pro 16\"", os: "macOS 14.5", browser: "Chrome 126", country: "India", city: "Bengaluru", trust: "high", health: 98, lastActive: "2 minutes ago", current: true },
  { id: "d2", name: "iPhone 15 Pro", os: "iOS 17.6", browser: "Safari", country: "India", city: "Bengaluru", trust: "high", health: 96, lastActive: "1 hour ago" },
  { id: "d3", name: "Windows Laptop", os: "Windows 11", browser: "Edge 125", country: "India", city: "Mumbai", trust: "medium", health: 74, lastActive: "3 days ago" },
  { id: "d4", name: "iPad Air", os: "iPadOS 17", browser: "Safari", country: "Singapore", city: "Singapore", trust: "low", health: 42, lastActive: "2 weeks ago" },
];

export type Approval = {
  id: string;
  title: string;
  description: string;
  requester: string;
  amount?: string;
  policy: string;
  status: "pending" | "approved" | "rejected" | "expired";
  approvers: { name: string; role: string; state: "approved" | "pending" | "rejected" }[];
  submitted: string;
  expires: string;
  risk: "low" | "medium" | "high";
};

export const approvals: Approval[] = [
  {
    id: "APR-2041", title: "Wire transfer ₹5,00,000", description: "Vendor payout — Acme Logistics Pvt Ltd",
    requester: "Priya Menon", amount: "₹5,00,000", policy: "2 of 3 Managers", status: "pending", risk: "high",
    approvers: [
      { name: "Alex Johnson", role: "Manager", state: "approved" },
      { name: "Dana Park", role: "Manager", state: "pending" },
      { name: "Ravi Kulkarni", role: "Manager", state: "pending" },
    ],
    submitted: "12 min ago", expires: "in 2h 48m",
  },
  {
    id: "APR-2039", title: "Production Deployment — payments-svc v4.12", description: "Rollout to production cluster (region: ap-south-1)",
    requester: "Sam Rivera", policy: "1 Senior Approver", status: "pending", risk: "medium",
    approvers: [{ name: "Elena Costa", role: "Senior Approver", state: "pending" }],
    submitted: "34 min ago", expires: "in 4h 12m",
  },
  {
    id: "APR-2038", title: "IAM policy change — S3 audit bucket", description: "Grant read to security-analytics role",
    requester: "Jordan Lee", policy: "3 Team Members", status: "approved", risk: "low",
    approvers: [
      { name: "Alex Johnson", role: "Team", state: "approved" },
      { name: "Miguel Alvarez", role: "Team", state: "approved" },
      { name: "Nina Weiss", role: "Team", state: "approved" },
    ],
    submitted: "yesterday", expires: "—",
  },
  {
    id: "APR-2035", title: "Refund override — Order #88214", description: "Customer refund above standard threshold",
    requester: "Kai Tanaka", amount: "₹42,500", policy: "2 of 3 Managers", status: "rejected", risk: "medium",
    approvers: [
      { name: "Alex Johnson", role: "Manager", state: "rejected" },
      { name: "Dana Park", role: "Manager", state: "approved" },
      { name: "Ravi Kulkarni", role: "Manager", state: "rejected" },
    ],
    submitted: "2 days ago", expires: "—",
  },
  {
    id: "APR-2029", title: "Admin console access — 24h", description: "Break-glass access to billing admin",
    requester: "Morgan Bell", policy: "1 Senior Approver", status: "expired", risk: "high",
    approvers: [{ name: "Elena Costa", role: "Senior Approver", state: "pending" }],
    submitted: "5 days ago", expires: "expired",
  },
];

export const riskFactors = [
  { key: "trusted", label: "Trusted Device", weight: -20, active: true, tone: "good" as const },
  { key: "browser", label: "Known Browser", weight: -10, active: true, tone: "good" as const },
  { key: "newdevice", label: "New Device", weight: 25, active: false, tone: "bad" as const },
  { key: "location", label: "Unknown Location", weight: 18, active: true, tone: "bad" as const },
  { key: "vpn", label: "VPN Detected", weight: 22, active: true, tone: "bad" as const },
  { key: "failed", label: "Multiple Failed Attempts", weight: 30, active: true, tone: "bad" as const },
];

export const riskTimeline = [
  { t: "00:00", score: 22 },
  { t: "04:00", score: 28 },
  { t: "08:00", score: 41 },
  { t: "12:00", score: 55 },
  { t: "14:00", score: 62 },
  { t: "16:00", score: 74 },
  { t: "18:00", score: 82 },
  { t: "20:00", score: 78 },
];

export const loginActivity = [
  { day: "Mon", approved: 42, blocked: 3 },
  { day: "Tue", approved: 51, blocked: 5 },
  { day: "Wed", approved: 38, blocked: 2 },
  { day: "Thu", approved: 64, blocked: 7 },
  { day: "Fri", approved: 71, blocked: 4 },
  { day: "Sat", approved: 22, blocked: 1 },
  { day: "Sun", approved: 18, blocked: 0 },
];

export type AuditEvent = {
  id: string;
  ts: string;
  event: string;
  actor: string;
  device: string;
  browser: string;
  country: string;
  severity: "info" | "warning" | "critical";
  detail: string;
};

export const auditLog: AuditEvent[] = [
  { id: "e1", ts: "2026-07-19 14:32:11", event: "Login approved", actor: "alex.johnson", device: "MacBook Pro", browser: "Chrome 126", country: "IN", severity: "info", detail: "Trusted device match, low risk" },
  { id: "e2", ts: "2026-07-19 14:18:02", event: "Approval granted", actor: "alex.johnson", device: "iPhone 15 Pro", browser: "Safari", country: "IN", severity: "info", detail: "APR-2038 IAM policy change" },
  { id: "e3", ts: "2026-07-19 13:04:44", event: "New device registered", actor: "priya.menon", device: "Windows Laptop", browser: "Edge 125", country: "IN", severity: "warning", detail: "Requires approval by 2 managers" },
  { id: "e4", ts: "2026-07-19 12:41:19", event: "VPN detected", actor: "morgan.bell", device: "Linux Desktop", browser: "Firefox 127", country: "NL", severity: "warning", detail: "Location anomaly, step-up requested" },
  { id: "e5", ts: "2026-07-19 11:22:07", event: "Failed login attempt", actor: "unknown", device: "—", browser: "Chrome 118", country: "RU", severity: "critical", detail: "5 attempts, account locked for 15m" },
  { id: "e6", ts: "2026-07-19 10:55:33", event: "Recovery codes regenerated", actor: "alex.johnson", device: "MacBook Pro", browser: "Chrome 126", country: "IN", severity: "info", detail: "10 new codes issued" },
  { id: "e7", ts: "2026-07-19 09:14:08", event: "Policy updated", actor: "elena.costa", device: "MacBook Air", browser: "Chrome 126", country: "IT", severity: "info", detail: "Wire transfer policy: 2 of 3 → 2 of 3 (unchanged), threshold ₹4L → ₹5L" },
  { id: "e8", ts: "2026-07-19 08:02:51", event: "Device removed", actor: "alex.johnson", device: "Old iPad", browser: "Safari", country: "IN", severity: "info", detail: "User-initiated cleanup" },
];

export const recoveryCodes = [
  "4H2K-9XPQ-LM82", "7T3D-BW1N-QR45", "PL9V-2YXC-KJ71", "88ZR-MN04-VBQP", "3XFN-QW7T-YKLM",
  "GH2P-8DCR-LNZ9", "V7W1-KMXP-2QRT", "N4YF-9BLD-PXQ3", "R6M8-JCVK-2WNP", "T1XQ-70DR-BMFY",
];

export const securityChecklist = [
  { label: "Register a second trusted device", done: true },
  { label: "Download recovery codes", done: true },
  { label: "Review active sessions monthly", done: true },
  { label: "Enable location-based step-up", done: false },
  { label: "Review approval policy assignments", done: false },
];
