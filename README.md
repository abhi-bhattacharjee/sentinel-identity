# 🛡️ Sentinel
### Adaptive Passwordless Identity Verification Platform

> **Sentinel** is a modern passwordless authentication platform that replaces traditional passwords and OTPs with trusted devices, contextual risk analysis, and enterprise approval workflows.

Built as a full-stack authentication solution, Sentinel combines a modern React frontend with a Xano backend to demonstrate secure enterprise identity management.

---

# 🌐 Live Demo

**Website**

https://sentinel-identity.vercel.app

Experience Sentinel instantly without any local setup.

---

## 🚀 Features

### 🔐 Passwordless Authentication

- Email-based passwordless sign in
- Secure session creation
- Trusted device login flow
- Password-free authentication

### 📱 Trusted Device Verification

- Trusted device recognition
- Device validation workflow
- Secure session establishment

### ⚡ Adaptive Risk Authentication

- Context-aware authentication flow
- Device trust evaluation
- Enterprise-oriented authentication design

### 👥 Enterprise Approval Workflow

- Approval request simulation
- Waiting room authentication
- Multi-step login experience

### 📊 Security Dashboard

- Security overview
- Active sessions
- Trusted devices
- Login activity
- Risk insights

### 📜 Audit & Governance

- Audit logs
- Session monitoring
- Recovery management
- Security settings

---

# 🏗️ System Architecture

```text
                ┌────────────────────────┐
                │      React Frontend     │
                │  (Lovable + Vite + TS)  │
                └────────────┬────────────┘
                             │
                        Fetch API
                             │
                ┌────────────▼────────────┐
                │       Xano Backend       │
                │    REST APIs & Logic     │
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
- Lucide React

## Backend

- Xano
- REST APIs

## Database

- Xano Database

## Deployment

- Vercel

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
Enter Registered Email
      │
      ▼
Xano Login API
      │
      ▼
User Validation
      │
      ▼
Session Creation
      │
      ▼
Trusted Device Verification
      │
      ▼
Approval Workflow
      │
      ▼
Security Dashboard
```

---

# 📡 Backend APIs

Implemented REST APIs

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

# 🗄️ Database

Tables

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

- ✅ Passwordless Authentication
- ✅ Xano Backend Integration
- ✅ REST API Communication
- ✅ Session Management
- ✅ Trusted Device Verification
- ✅ Enterprise Approval Workflow
- ✅ Security Dashboard
- ✅ Audit & Recovery Modules
- ✅ Public Deployment on Vercel

---

# 📈 Planned Enhancements

- WebAuthn / Passkeys
- Face ID / Touch ID Authentication
- Windows Hello Support
- Real Device Fingerprinting
- Push Notification Approval
- AI-based Risk Scoring
- Geolocation Intelligence
- OAuth 2.0 & SSO
- SIEM Integration

---

# ⚙️ Local Setup

Clone the repository

```bash
git clone https://github.com/abhi-bhattacharjee/sentinel-identity.git
```

Install dependencies

```bash
npm install
```

Run locally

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

Developed for educational purposes, portfolio demonstration, and hackathon exploration.

---

## ⭐ If you found this project interesting, consider giving it a star!