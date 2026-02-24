# TeamPulse

**AI-Powered Goal & Task Tracker for High-Performance Teams**

TeamPulse is a full-stack web application that helps teams align on strategic direction through a structured hierarchy of quarterly goals, monthly plans, and weekly tasks—with AI-powered insights that proactively surface risks and recommendations.

![TeamPulse Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-MIT-green)
![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Prisma](https://img.shields.io/badge/Prisma-5-2D3748)

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Documentation](#-api-documentation)
- [AI Features](#-ai-features)
- [Development](#-development)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

---

## ✨ Features

### Core Features (MVP - Q3 2026)

- **🎯 Quarterly Goals (OKR + Freeform)**
  - Define objectives with measurable key results
  - Track progress automatically or manually
  - Risk prediction with AI

- **📅 Monthly Plans**
  - Link plans to quarterly goals
  - Progress tracking with check-ins
  - Timeline view across teams

- **✅ Weekly Tasks**
  - Full task management with priorities, deadlines, subtasks
  - Task dependencies and blockers
  - Real-time status updates

- **🤖 AI-Powered Insights**
  - Weekly AI digest (personalized + team-level)
  - Goal–task alignment checker
  - Smart goal suggestions based on patterns
  - Risk prediction and remediation suggestions
  - Task prioritization assistant
  - Natural language goal creation
  - Retrospective insights at quarter-end

- **📊 Dashboards & Reports**
  - Personal and team dashboards
  - Progress heatmaps
  - Goal completion reports
  - Task throughput analytics
  - Alignment score tracking

- **🔐 Authentication & Security**
  - Email/password + OAuth (Google, Microsoft)
  - Role-based access control (Admin, Team Lead, Member, Viewer)
  - JWT sessions with refresh tokens
  - Multi-workspace support

- **🔔 Notifications**
  - In-app + email notifications
  - Weekly AI digest emails
  - Deadline reminders
  - @mentions and status changes

---

## 🛠 Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| **Frontend** | Next.js 14 (App Router) + TypeScript | SSR/SSG, React Server Components |
| **UI** | Tailwind CSS + shadcn/ui + Radix UI | Styled, accessible components |
| **State** | Zustand + React Query (TanStack) | Global state + server state sync |
| **Backend** | Next.js API Routes | Full-stack TypeScript API |
| **Database** | PostgreSQL + Prisma ORM | Relational data with type safety |
| **Cache/Jobs** | Redis + BullMQ | Sessions, caching, background jobs |
| **Auth** | NextAuth.js (Auth.js v5) | OAuth + JWT sessions |
| **AI** | Anthropic Claude (Sonnet 4) | AI insights and analysis |
| **Email** | Resend | Transactional emails |
| **Storage** | AWS S3 / Cloudflare R2 | File attachments |
| **Real-time** | Socket.io | WebSocket notifications |
| **Monitoring** | Sentry + PostHog | Error tracking + analytics |
| **Hosting** | Vercel + Railway/Fly.io | Frontend + backend deployment |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ and npm 9+
- **PostgreSQL** 15+
- **Redis** 7+
- **Anthropic API Key** (for AI features)
- **Resend API Key** (for email, optional)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/your-org/teampulse.git
cd teampulse
```

2. **Install dependencies**

```bash
npm install
```

3. **Set up environment variables**

```bash
cp .env.example .env
```

Edit `.env` with your configuration:

```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/teampulse"

# Redis
REDIS_URL="redis://localhost:6379"

# NextAuth
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"

# OAuth (Optional)
GOOGLE_CLIENT_ID=""
GOOGLE_CLIENT_SECRET=""

# AI
ANTHROPIC_API_KEY="your-anthropic-api-key"

# Email (Optional)
RESEND_API_KEY="your-resend-api-key"
```

4. **Generate Prisma client and run migrations**

```bash
npm run db:generate
npm run db:push
```

5. **Seed the database with demo data (optional)**

```bash
npm run db:seed
```

This creates:
- Demo workspace
- 2 demo users (admin@teampulse.demo / Admin123!, member@teampulse.demo / Member123!)
- Sample goals, plans, and tasks

6. **Start the development server**

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

---

## 📁 Project Structure

```
teampulse/
├── .github/
│   └── workflows/          # GitHub Actions CI/CD
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts            # Database seeding script
├── public/                # Static assets
├── src/
│   ├── app/               # Next.js App Router
│   │   ├── (auth)/        # Auth pages
│   │   ├── (dashboard)/   # Protected dashboard pages
│   │   ├── api/           # API routes
│   │   │   ├── auth/      # Auth endpoints
│   │   │   └── v1/        # API v1 endpoints
│   │   ├── layout.tsx     # Root layout
│   │   └── page.tsx       # Landing page
│   ├── components/        # React components
│   │   ├── ui/            # shadcn/ui components
│   │   └── ...            # Feature components
│   ├── hooks/             # Custom React hooks
│   ├── lib/               # Utilities and configs
│   │   ├── ai.ts          # AI integration
│   │   ├── auth.ts        # NextAuth config
│   │   ├── email.ts       # Email templates
│   │   ├── prisma.ts      # Prisma client
│   │   ├── utils.ts       # Helper functions
│   │   └── validations.ts # Zod schemas
│   ├── styles/            # Global styles
│   └── types/             # TypeScript types
├── .env.example           # Environment template
├── docker-compose.yml     # Docker setup
├── Dockerfile             # Production Docker image
├── next.config.js         # Next.js config
├── package.json           # Dependencies
├── tailwind.config.ts     # Tailwind config
└── tsconfig.json          # TypeScript config
```

---

## 🗄 Database Schema

The database follows a hierarchical structure:

```
Workspace → Team → QuarterlyGoal → MonthlyPlan → Task
```

### Key Entities

- **User**: Authentication, profile, timezone
- **Workspace**: Top-level org container
- **WorkspaceMembership**: User-workspace-role mapping
- **Team**: Sub-group within workspace
- **QuarterlyGoal**: OKR or freeform goals with key results
- **MonthlyPlan**: Monthly milestones linked to goals
- **Task**: Individual work items with priorities, dependencies
- **CheckIn**: Progress updates on goals/plans/tasks
- **Comment**: Discussion threads
- **Notification**: User notifications
- **AIDigest**: Generated weekly summaries

See [prisma/schema.prisma](prisma/schema.prisma) for full schema.

---

## 📡 API Documentation

All API routes are versioned under `/api/v1/`.

### Authentication

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/signup` | POST | Create new account |
| `/api/auth/signin` | POST | Sign in (NextAuth) |
| `/api/v1/auth/me` | GET | Get current user |

### Goals

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/goals` | GET | List goals |
| `/api/v1/goals` | POST | Create goal |
| `/api/v1/goals/:id` | GET | Get goal detail |
| `/api/v1/goals/:id` | PUT | Update goal |
| `/api/v1/goals/:id/checkin` | POST | Post check-in |

### Tasks

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/tasks` | GET | List tasks |
| `/api/v1/tasks/my` | GET | My tasks |
| `/api/v1/tasks` | POST | Create task |
| `/api/v1/tasks/:id` | PUT | Update task |

### AI

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/v1/ai/digest/generate` | POST | Generate weekly digest |
| `/api/v1/ai/suggest-goal` | POST | Suggest key results |
| `/api/v1/ai/risk-check/:goalId` | POST | Check goal risk |
| `/api/v1/ai/prioritize-tasks` | POST | Prioritize tasks |

See [src/lib/api-routes.ts](src/lib/api-routes.ts) for complete route definitions.

---

## 🤖 AI Features

TeamPulse uses **Anthropic Claude Sonnet 4** for AI-powered features. All AI calls use structured prompts and don't use PII for training.

### Available AI Features

1. **Weekly AI Digest** (AI-01)
   - Personalized summary every Monday
   - Goals at risk, upcoming deadlines, wins, recommendations

2. **Goal–Task Alignment Checker** (AI-02)
   - Scans orphaned tasks
   - Suggests goal/plan linkage
   - Alignment score dashboard

3. **Smart Goal Suggestions** (AI-03)
   - Pre-populate key results based on goal title
   - Industry-standard OKR benchmarks

4. **Risk Prediction** (AI-04)
   - Monitors progress velocity
   - Predicts misses with severity levels
   - Suggests remediation

5. **Check-in Summary Generator** (AI-05)
   - Auto-generate structured summaries
   - What's done, blocked, next

6. **Task Prioritization Assistant** (AI-06)
   - Suggests task order based on deadlines, effort, dependencies
   - Re-orderable AI view

7. **Natural Language Goal Creation** (AI-07)
   - Type free-form goal → AI parses to structured format

8. **Retrospective Insights** (AI-08)
   - Quarter-end reports: completion rates, blockers, velocity

See [src/lib/ai.ts](src/lib/ai.ts) for implementation.

---

## 💻 Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run type-check   # TypeScript type checking
npm run format       # Format with Prettier

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to DB (dev)
npm run db:migrate   # Create migration
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database
```

### Code Quality

- **ESLint**: Configured with Next.js recommended rules
- **Prettier**: Auto-formatting with Tailwind plugin
- **TypeScript**: Strict mode enabled
- **Husky**: Pre-commit hooks (optional)

### Testing

```bash
# Unit tests (to be implemented)
npm test

# E2E tests (to be implemented)
npm run test:e2e
```

---

## 🚢 Deployment

### Docker

```bash
# Build and run with Docker Compose
docker-compose up --build

# Access app at http://localhost:3000
```

### Vercel (Recommended for Frontend)

1. Connect your GitHub repository to Vercel
2. Configure environment variables in Vercel dashboard
3. Deploy automatically on push to `main`

### Railway / Fly.io (Backend + Database)

1. Install Railway CLI: `npm i -g railway`
2. Login: `railway login`
3. Initialize: `railway init`
4. Deploy: `railway up`

### Environment Variables

Ensure all required env vars are set in your deployment platform:

- `DATABASE_URL`
- `REDIS_URL`
- `NEXTAUTH_SECRET`
- `NEXTAUTH_URL`
- `ANTHROPIC_API_KEY`
- OAuth credentials (if using)

---

## 📈 Roadmap

### ✅ Phase 0: Foundation (Completed)
- Project setup, database schema, auth

### ✅ Phase 1: Core Modules (Current)
- Goals, plans, tasks, dashboards

### 🔄 Phase 2: AI & Reporting (July 2026)
- AI digest, suggestions, risk prediction, reports

### 📅 Phase 3: Polish & Scale (Sept-Oct 2026)
- Performance, notifications, accessibility

### 🎉 General Availability (Nov 2026)
- Public launch, paid plans

### 🔮 Future Phases
- Integrations (Slack, Jira, GitHub, Notion)
- Mobile apps
- Advanced analytics
- White-labeling

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Style

- Follow existing code formatting (Prettier + ESLint)
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React framework
- [Prisma](https://www.prisma.io/) - Database ORM
- [shadcn/ui](https://ui.shadcn.com/) - UI components
- [Anthropic Claude](https://www.anthropic.com/) - AI capabilities
- [Vercel](https://vercel.com/) - Hosting platform

---

## 📧 Support

For support, email support@teampulse.app or open an issue on GitHub.

---

**Built with ❤️ by the TeamPulse Team**

*Version 1.0 | February 2026 | Status: MVP Development*
