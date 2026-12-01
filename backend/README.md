# Cherry AI Backend Server (v2.9.0)

Isolated Express REST API & WebSocket server powering Cherry Ma'am Live AI Tutor, Concierge, Kiara Counselor, Guide Voice, PYQ Engines, Magic Studio, Podcast Generation, and Virtual Lab Presets.

## Quick Start
```bash
pnpm install
cp .env.example .env   # Add your GEMINI_API_KEY
pnpm dev               # Starts API + WS server on http://localhost:3000
```

## Build for Production
```bash
pnpm build
NODE_ENV=production pnpm start
```
