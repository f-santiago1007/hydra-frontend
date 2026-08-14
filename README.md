# Hidra

Frontend control plane for **Hidra**, a serverless distributed load-testing platform on AWS. SREs use it to configure, launch, and monitor high-throughput load tests (API and headless browser simulation) against target systems in real time.

The name reflects the architecture: you trigger a single test (one head), and the backend spins up hundreds of concurrent AWS Lambdas (multiple heads) to attack the target.

## Tech Stack

- **React 18+ / TypeScript** via Vite
- **Tailwind CSS** — dark-mode-by-default, SRE/hacker aesthetic (neon green accent, red for destructive actions)
- **Recharts** for real-time telemetry charts
- **Zustand** for state management
- **React Router v6** for routing
- **Axios** as the HTTP client (wired up for the future AWS backend)

## Getting Started

```bash
npm install
npm run dev
```

Open http://localhost:5173.

Other scripts:

```bash
npm run build     # type-check + production build
npm run preview   # preview the production build
npm run lint       # oxlint
```

## Pages

- **New Test** (`/setup`) — the "Strike Configurator": target URL, method, headers, JSON body, load type (API/Browser), VUs, duration.
- **Active Test** (`/dashboard`) — real-time dashboard with a kill switch, status badge, golden signals (TPS, P90/P99 latency, error rate), TPS/latency charts, a status-code donut, and a live log stream.
- **History** (`/history`) — table of past executions with expandable detail rows.

## Mock Backend

Until the AWS backend is live, `src/api/mockApi.ts` simulates the full API contract in-memory (`setTimeout`/`setInterval`), including a `PENDING -> RUNNING -> COMPLETED` state machine over a 30-second window with fluctuating telemetry. `src/api/httpClient.ts` holds a pre-configured Axios instance ready to swap in once real endpoints exist.
