# Cherry AI Classroom — Decoupled Source Package (v2.9.0)

Is package me full source code ko **3 independent, runnable folders** me cleanly separate kiya gaya hai:

```text
AI-Classroom-Modular-v2.9.0/
├── VERSION                 # v2.9.0
├── student-app/            # Standalone Student Classroom App (Vite + React, port 5173)
├── admin-dashboard/        # Standalone Admin & Operations Portal (Vite + React, port 5174)
└── backend/                # Standalone Express + WebSocket + Gemini AI Server (port 3000)
```

## Local Development Setup (All 3 Terminals)

1. **Terminal 1 — Backend Server (`port 3000`)**
   ```bash
   cd backend
   pnpm install
   cp .env.example .env   # Add GEMINI_API_KEY
   pnpm dev
   ```

2. **Terminal 2 — Student App (`port 5173`)**
   ```bash
   cd student-app
   pnpm install
   cp .env.example .env
   pnpm dev
   ```

3. **Terminal 3 — Admin Dashboard (`port 5174`)**
   ```bash
   cd admin-dashboard
   pnpm install
   cp .env.example .env
   pnpm dev
   ```

> **Note**: `.env` files with live secrets have been excluded for security; configure `.env` from `.env.example` in each folder.
