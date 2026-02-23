# OpenClaw UI

Modern web UI for OpenClaw — multi-agent orchestration made visible.

![OpenClaw UI](https://img.shields.io/badge/OpenClaw-UI-blue)
![React](https://img.shields.io/badge/React-19-61dafb)
![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## Features

- **Dashboard** — At-a-glance status of all agents and recent activity
- **Agent Management** — View and configure agents, their models, and workspaces
- **Chat Interface** — Modern chat UI with tool call visualization
- **Config Editor** — Visual editing of openclaw.json
- **Cron Manager** — View and manage scheduled jobs

## Tech Stack

- React 19 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui components
- Zustand for state management
- React Router for routing
- SWR + ky for data fetching

## Getting Started

### Prerequisites

- Node.js 20+
- OpenClaw Gateway running on localhost:18789

### Installation

```bash
# Clone the repository
git clone https://github.com/openclaw/openclaw-ui.git
cd openclaw-ui/app

# Install dependencies
npm install

# Start development server
npm run dev
```

The UI will be available at http://localhost:5173

### Configuration

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Edit `.env`:
```
VITE_GATEWAY_URL=http://localhost:18789
VITE_GATEWAY_TOKEN=your-token-here
```

### Build for Production

```bash
npm run build
```

The built files will be in `dist/`.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/              # shadcn/ui components
│   └── layout/          # Layout components
├── features/            # Feature modules
│   ├── dashboard/
│   ├── agents/
│   ├── chat/
│   ├── config/
│   └── cron/
├── hooks/               # Custom React hooks
├── lib/                 # Utilities, API client
├── stores/              # Zustand stores
├── types/               # TypeScript types
├── App.tsx
├── main.tsx
└── index.css
```

## API Integration

The UI connects to the OpenClaw Gateway API. Key endpoints:

| Endpoint | Purpose |
|----------|---------|
| `/api/status` | Gateway health and version |
| `/api/sessions/list` | List active sessions |
| `/api/config/get` | Read current config |
| `/api/cron/list` | List scheduled jobs |

## Development

```bash
# Run development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

## Contributing

Contributions are welcome! Please read our contributing guidelines.

## License

MIT License — see LICENSE file for details.

---

Built with 🖥️ by the OpenClaw team
