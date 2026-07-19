# 🛡️ Sentinel Guardian
### Adaptive Passwordless Identity Verification Platform

> **Sentinel Guardian** is a modern passwordless authentication platform that replaces traditional passwords and OTPs with trusted devices, contextual risk analysis, and enterprise approval workflows.

Built as a full-stack authentication solution, Sentinel combines a modern frontend with a scalable backend to demonstrate the future of secure enterprise identity management.

---

## 🚀 Features

### 🔐 Passwordless Authentication
- Login using registered email
- Trusted device recognition
- Session token generation
- Password-free sign in

### 📱 Trusted Device Verification
- Device fingerprint validation
- Registered device detection
- Secure session establishment

### ⚡ Adaptive Risk Engine
- Contextual risk evaluation
- Device-based trust scoring
- Enterprise-ready authentication flow

### 👥 Enterprise Approval Workflow
- Approval request simulation
- Waiting room for authentication
- Secure approval process

### 📊 Security Dashboard
- Security score overview
- Active session monitoring
- Trusted devices management
- Risk analytics
- Login activity visualization

### 📜 Audit & Governance
- Audit logs
- Session tracking
- Recovery workflow
- Security settings

---

# 🏗️ System Architecture

```text
                ┌────────────────────────┐
                │      React Frontend     │
                │     (Lovable + Vite)    │
                └────────────┬────────────┘
                             │
                        Fetch API
                             │
                ┌────────────▼────────────┐
                │        Xano Backend      │
                │   REST APIs & Database   │
                └────────────┬────────────┘
                             │
               ┌─────────────▼─────────────┐
               │       Xano Database        │
               │ Users │ Sessions │ Devices │
               │ Audit │ Risk │ Recovery    │
               └────────────────────────────┘
```

---

# 🛠️ Tech Stack

## Frontend

- React
- TypeScript
- Vite
- TanStack Router
- Tailwind CSS
- shadcn/ui
- Lucide Icons

## Backend

- Xano
- REST APIs

## Database

- Xano Database

## Version Control

- Git
- GitHub

---

# 📂 Project Structure

```text
src
│
├── components
│   ├── sentinel
│   └── ui
│
├── hooks
│
├── lib
│   └── api.ts
│
├── routes
│   ├── login.tsx
│   ├── waiting.tsx
│   ├── dashboard.tsx
│   ├── approvals.tsx
│   ├── devices.tsx
│   ├── recovery.tsx
│   ├── audit.tsx
│   └── settings.tsx
│
└── router.tsx
```

---

# 🔄 Authentication Flow

```text
User Login
     │
     ▼
Enter Email
     │
     ▼
Login API (Xano)
     │
     ▼
Validate User
     │
     ▼
Generate Session
     │
     ▼
Trusted Device Verification
     │
     ▼
Approval Request
     │
     ▼
Dashboard Access
```

---

# 📡 Backend APIs

Implemented REST APIs include:

- Login
- Logout
- Dashboard
- Users
- Devices
- Sessions
- Approvals
- Audit Logs
- Recovery Codes
- Risk Events

---

# 🗄️ Database Tables

- Users
- Sessions
- Devices
- Approvals
- Audit Logs
- Risk Events
- Recovery Codes
- Event Logs

---

# ✨ Current Implementation

✅ Passwordless Login

✅ Xano Backend Integration

✅ Session Creation

✅ Trusted Device Flow

✅ Waiting Approval Screen

✅ Dashboard UI

✅ REST API Integration

---

# 📈 Future Enhancements

- WebAuthn / Passkey Authentication
- Real Device Fingerprinting
- Push Notification Approval
- AI-based Risk Scoring
- Geolocation Intelligence
- Multi-factor Risk Policies
- Live Analytics Dashboard
- SIEM Integration
- OAuth & SSO Support

---

# ⚙️ Local Setup

Clone the repository

```bash
git clone https://github.com/DevOps-Tally/LoneBrewer.git
```

Install dependencies

```bash
npm install
```

Run development server

```bash
npm run dev
```

Open

```
http://localhost:8080
```

---

# 👨‍💻 Developed By

**Abhishek Bhattacharjee**

B.Tech Computer Science Engineering  
KIIT University

---

# 📜 License

This project was developed for educational purposes and hackathon demonstration.

---

## ⭐ If you found this project interesting, consider giving it a star!