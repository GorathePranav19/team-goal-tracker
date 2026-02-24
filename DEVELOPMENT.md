# TeamPulse Development Guide

## Quick Start

```bash
# Install dependencies
npm install

# Setup environment
cp .env.example .env
# Edit .env with your configuration

# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# Seed demo data (optional)
npm run db:seed

# Start development server
npm run dev
```

## Development Workflow

### 1. Database Changes

When modifying the Prisma schema:

```bash
# Generate Prisma client
npm run db:generate

# Push changes to DB (development)
npm run db:push

# Create migration (production)
npm run db:migrate
```

### 2. Adding New Features

1. Define data model in `prisma/schema.prisma`
2. Create validation schemas in `src/lib/validations.ts`
3. Add API routes in `src/app/api/v1/[feature]/`
4. Create UI components in `src/components/[feature]/`
5. Add pages in `src/app/[feature]/`

### 3. Code Organization

```
Feature-based organization:

src/
  app/
    (dashboard)/
      goals/                 # Goals pages
        page.tsx            # List view
        [id]/
          page.tsx          # Detail view
  
  components/
    goals/                  # Goal components
      goal-card.tsx
      goal-form.tsx
      goal-list.tsx
  
  lib/
    api/
      goals.ts              # API client functions
```

## Authentication

### Protected Routes

Use the middleware to protect routes:

```typescript
// Already configured in src/middleware.ts
// All routes except /auth/* are protected
```

### Getting Current User

```typescript
// In Server Components
import { auth } from "@/lib/auth";
const session = await auth();

// In Client Components
import { useSession } from "next-auth/react";
const { data: session } = useSession();
```

### Role-Based Access

```typescript
// Check user role
if (session?.user?.role === "ADMIN") {
  // Admin-only functionality
}
```

## API Development

### Creating API Routes

```typescript
// src/app/api/v1/[resource]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const session = await auth();
  
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const data = await prisma.resource.findMany({
    where: { userId: session.user.id },
  });

  return NextResponse.json({ success: true, data });
}
```

### Input Validation

```typescript
import { z } from "zod";

const schema = z.object({
  title: z.string().min(3),
  description: z.string().optional(),
});

const validationResult = schema.safeParse(body);
if (!validationResult.success) {
  return NextResponse.json(
    { error: validationResult.error.errors[0].message },
    { status: 400 }
  );
}
```

## AI Integration

### Using AI Features

```typescript
import { generateWeeklyDigest, suggestKeyResults } from "@/lib/ai";

// Generate digest
const digest = await generateWeeklyDigest({
  goals: [...],
  tasks: [...],
  userName: "John",
});

// Get goal suggestions
const keyResults = await suggestKeyResults(
  "Increase customer satisfaction",
  "Focus on response time and quality"
);
```

### Adding New AI Features

1. Add function to `src/lib/ai.ts`
2. Define system prompt and user prompt
3. Parse AI response (handle errors)
4. Create API endpoint if needed

## UI Components

### Using shadcn/ui Components

```bash
# Install a new component (if needed in future)
npx shadcn-ui@latest add [component-name]
```

### Component Patterns

```typescript
// Client Component with state
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

export function MyComponent() {
  const [state, setState] = useState();
  return <Button onClick={() => setState()}>Click</Button>;
}

// Server Component with data fetching
import { prisma } from "@/lib/prisma";

export default async function MyPage() {
  const data = await prisma.items.findMany();
  return <div>{data.map(...)}</div>;
}
```

## Testing

### Unit Tests (To be implemented)

```bash
npm test
```

### Manual Testing with Demo Data

```bash
# Seed database
npm run db:seed

# Login credentials:
# admin@teampulse.demo / Admin123!
# member@teampulse.demo / Member123!
```

## Debugging

### Prisma Studio

View and edit database directly:

```bash
npm run db:studio
```

### API Debugging

Use Thunder Client, Postman, or curl:

```bash
# Get current user
curl http://localhost:3000/api/v1/auth/me \
  -H "Cookie: next-auth.session-token=..."

# Create goal
curl -X POST http://localhost:3000/api/v1/goals \
  -H "Content-Type: application/json" \
  -H "Cookie: next-auth.session-token=..." \
  -d '{"title":"Test Goal",...}'
```

### React Query Devtools

Automatically available in development at the bottom-left corner.

## Performance

### Database Optimization

- Add indexes in Prisma schema with `@@index([field])`
- Use `select` to fetch only needed fields
- Implement pagination for large lists
- Use Redis caching for frequently accessed data

### Next.js Optimization

- Use Server Components by default
- Use Client Components only when needed (interactivity, hooks)
- Implement ISR (Incremental Static Regeneration) for static content
- Use `next/image` for optimized images

## Deployment Checklist

- [ ] Set all environment variables
- [ ] Run database migrations
- [ ] Test OAuth providers
- [ ] Configure CORS if needed
- [ ] Set up error monitoring (Sentry)
- [ ] Configure analytics (PostHog)
- [ ] Test email delivery
- [ ] Verify AI API limits
- [ ] Set up backup strategy
- [ ] Configure CDN for static assets

## Common Issues

### Prisma Client Issues

```bash
# Clear Prisma client cache
rm -rf node_modules/.prisma
npm run db:generate
```

### NextAuth Issues

- Verify `NEXTAUTH_URL` matches your deployment URL
- Check `NEXTAUTH_SECRET` is set
- Ensure OAuth callback URLs are configured

### Build Errors

```bash
# Clear Next.js cache
rm -rf .next
npm run build
```

## Resources

- [Next.js Docs](https://nextjs.org/docs)
- [Prisma Docs](https://www.prisma.io/docs)
- [NextAuth.js Docs](https://next-auth.js.org/)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [Anthropic API Docs](https://docs.anthropic.com/)
- [React Query Docs](https://tanstack.com/query/latest)

## Getting Help

- Check existing issues on GitHub
- Read the PRD in the root directory
- Review API documentation
- Ask in team Slack channel
- Open a new issue with reproduction steps
