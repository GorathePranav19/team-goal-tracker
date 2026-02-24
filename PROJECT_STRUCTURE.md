# TeamPulse Project Structure

This document provides an overview of the project's file and directory structure.

## Root Directory

```
teampulse/
├── .github/              # GitHub-specific files
├── prisma/               # Database schema and migrations
├── public/               # Static assets
├── src/                  # Source code
├── .env.example          # Environment variables template
├── .eslintrc.json        # ESLint configuration
├── .gitignore            # Git ignore rules
├── .prettierrc           # Prettier configuration
├── components.json       # shadcn/ui configuration
├── docker-compose.yml    # Docker setup for local development
├── Dockerfile            # Production Docker image
├── DEVELOPMENT.md        # Development guide
├── LICENSE               # MIT License
├── next.config.js        # Next.js configuration
├── package.json          # NPM dependencies and scripts
├── postcss.config.js     # PostCSS configuration
├── README.md             # Project documentation
├── setup.ps1             # Setup script for Windows
├── tailwind.config.ts    # Tailwind CSS configuration
└── tsconfig.json         # TypeScript configuration
```

## Source Directory (`src/`)

```
src/
├── app/                  # Next.js App Router
│   ├── (auth)/           # Auth route group (layout without nav)
│   │   └── auth/
│   │       ├── layout.tsx
│   │       ├── signin/
│   │       │   └── page.tsx
│   │       └── signup/
│   │           └── page.tsx
│   ├── api/              # API routes
│   │   ├── auth/
│   │   │   ├── [...nextauth]/
│   │   │   │   └── route.ts
│   │   │   └── signup/
│   │   │       └── route.ts
│   │   └── v1/           # API version 1
│   │       └── auth/
│   │           └── me/
│   │               └── route.ts
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
│
├── components/           # React components
│   ├── ui/               # shadcn/ui components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   └── sonner.tsx
│   └── providers.tsx     # App providers (Session, Query, etc.)
│
├── hooks/                # Custom React hooks (to be added)
│
├── lib/                  # Utility functions and configurations
│   ├── ai.ts             # AI integration (Anthropic Claude)
│   ├── api-routes.ts     # API route constants
│   ├── auth.ts           # NextAuth configuration
│   ├── auth-utils.ts     # Auth helper functions
│   ├── email.ts          # Email templates and sending
│   ├── prisma.ts         # Prisma client instance
│   ├── utils.ts          # General utility functions
│   └── validations.ts    # Zod validation schemas
│
├── styles/               # Additional styles (if needed)
│
├── types/                # TypeScript type definitions
│   ├── index.ts          # Main type exports
│   └── next-auth.d.ts    # NextAuth type extensions
│
└── middleware.ts         # Next.js middleware (auth protection)
```

## Database (`prisma/`)

```
prisma/
├── schema.prisma         # Database schema definition
└── seed.ts              # Database seeding script
```

### Database Models

The schema includes the following main models:

- **User** - User accounts and profiles
- **Account** - OAuth account linking
- **Session** - User sessions
- **Workspace** - Top-level organization
- **WorkspaceMembership** - User-workspace relationships with roles
- **Team** - Sub-groups within workspaces
- **QuarterlyGoal** - Quarterly OKRs and goals
- **KeyResult** - Measurable outcomes for OKRs
- **MonthlyPlan** - Monthly execution plans
- **Task** - Individual work items
- **TaskDependency** - Task blocking relationships
- **TaskAttachment** - File attachments
- **CheckIn** - Progress updates
- **Comment** - Discussion threads
- **Notification** - User notifications
- **AIDigest** - AI-generated summaries

## API Structure

API routes are organized under `/api/v1/`:

```
/api/
  auth/
    signup          (POST) - Create account
    [...nextauth]   - NextAuth handlers
  v1/
    auth/
      me            (GET) - Get current user
    workspaces/     (To be implemented)
    teams/          (To be implemented)
    goals/          (To be implemented)
    plans/          (To be implemented)
    tasks/          (To be implemented)
    ai/             (To be implemented)
    reports/        (To be implemented)
    notifications/  (To be implemented)
```

## Key Configuration Files

### `package.json`
- Dependencies for Next.js, Prisma, NextAuth, AI, etc.
- Scripts for development, building, database operations

### `tsconfig.json`
- TypeScript compiler configuration
- Path aliases (`@/` maps to `src/`)

### `tailwind.config.ts`
- Tailwind CSS configuration
- Custom color scheme (shadcn/ui colors)
- Plugins (tailwindcss-animate)

### `next.config.js`
- Next.js configuration
- Image domains
- Webpack externals for Socket.io

### `.env.example`
- Template for environment variables
- Database, Redis, Auth, AI, Email configuration

## Development Workflow

1. **Pages** are created in `src/app/`
2. **API routes** go in `src/app/api/v1/`
3. **Components** are organized in `src/components/`
4. **Business logic** and utilities in `src/lib/`
5. **Types** are defined in `src/types/`
6. **Database schema** is in `prisma/schema.prisma`

## Adding New Features

To add a new feature (e.g., "Reports"):

1. Define models in `prisma/schema.prisma`
2. Create validation schemas in `src/lib/validations.ts`
3. Add API routes in `src/app/api/v1/reports/`
4. Create components in `src/components/reports/`
5. Add pages in `src/app/(dashboard)/reports/`
6. Update types in `src/types/index.ts`

## Notes

- Server Components are the default in Next.js 14 App Router
- Use `"use client"` directive only when needed (state, effects, browser APIs)
- All API routes require authentication via middleware
- Database queries use Prisma for type safety
- UI components use shadcn/ui + Radix UI primitives
