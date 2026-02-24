# ⚡ Quick Start Guide - TeamPulse

Get TeamPulse running in 5 minutes!

## Prerequisites
- Node.js 18+ ([download](https://nodejs.org/))
- PostgreSQL 15+ ([download](https://www.postgresql.org/download/))
- Git

## Option 1: Quick Setup (Recommended)

### 1️⃣ Install Dependencies
```bash
npm install
```

### 2️⃣ Configure Environment
```bash
# Windows PowerShell
Copy-Item .env.example .env

# Linux/Mac
cp .env.example .env
```

**Edit `.env` - Minimum required:**
```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/teampulse"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="run-this-command-to-generate: openssl rand -base64 32"
ANTHROPIC_API_KEY="your-api-key-from-anthropic-console"
```

### 3️⃣ Setup Database
```bash
npm run db:generate
npm run db:push
npm run db:seed
```

### 4️⃣ Start Development
```bash
npm run dev
```

**🎉 Open http://localhost:3000**

### 5️⃣ Login with Demo Account
```
Email: admin@teampulse.demo
Password: Admin123!
```

---

## Option 2: Docker (Easiest)

### 1️⃣ Create `.env` file
```bash
cp .env.example .env
```

Edit `.env`:
```env
DATABASE_URL="postgresql://postgres:postgres@db:5432/teampulse"
REDIS_URL="redis://redis:6379"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-here"
ANTHROPIC_API_KEY="your-api-key"
```

### 2️⃣ Start Everything
```bash
docker-compose up --build
```

**🎉 Open http://localhost:3000**

Services included:
- ✅ TeamPulse app (port 3000)
- ✅ PostgreSQL (port 5432)
- ✅ Redis (port 6379)

To seed database:
```bash
docker-compose exec app npm run db:seed
```

---

## Getting API Keys

### Anthropic API Key (Required for AI features)
1. Visit https://console.anthropic.com/
2. Sign up / Log in
3. Go to API Keys
4. Create new key
5. Copy to `ANTHROPIC_API_KEY` in `.env`

### Google OAuth (Optional)
1. Visit https://console.cloud.google.com/
2. Create a project
3. Enable Google+ API
4. Create OAuth credentials
5. Add `http://localhost:3000/api/auth/callback/google` as redirect URI
6. Copy Client ID and Secret to `.env`

### Resend API Key (Optional for emails)
1. Visit https://resend.com/
2. Sign up
3. Create API key
4. Copy to `RESEND_API_KEY` in `.env`

---

## 🧪 Test the Setup

### 1. Check Homepage
Visit http://localhost:3000 - should see TeamPulse landing page

### 2. Test Sign Up
1. Click "Get Started"
2. Click "Sign up"
3. Create an account
4. Should redirect to dashboard

### 3. Test Database
```bash
npm run db:studio
```
Opens Prisma Studio at http://localhost:5555

### 4. Check API
```bash
# Windows PowerShell
Invoke-WebRequest -Uri "http://localhost:3000/api/v1/auth/me" -UseBasicParsing

# Linux/Mac
curl http://localhost:3000/api/v1/auth/me
```

---

## 📁 Project Structure (Quick Reference)

```
teampulse/
├── src/
│   ├── app/              # Pages & API routes
│   │   ├── auth/         # Sign in/up pages
│   │   ├── api/          # API endpoints
│   │   └── page.tsx      # Home page
│   ├── components/       # React components
│   ├── lib/              # Utilities
│   └── types/            # TypeScript types
├── prisma/
│   └── schema.prisma     # Database schema
├── .env                  # Your configuration (create this!)
└── package.json          # Dependencies
```

---

## 🎯 What to Build First

Now that setup is complete, try building:

### 1. Dashboard Page
Create: `src/app/(dashboard)/dashboard/page.tsx`
- Show user's goals and tasks
- Display AI digest

### 2. Goals List
Create: `src/app/(dashboard)/goals/page.tsx`
- List all goals
- Create new goal button
- Filter by status

### 3. Goal Detail
Create: `src/app/(dashboard)/goals/[id]/page.tsx`
- Show goal details
- Key results progress
- Linked plans

---

## 🔧 Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build            # Build for production
npm run start            # Run production build

# Database
npm run db:generate      # Generate Prisma client
npm run db:push          # Update database schema
npm run db:studio        # Open database GUI
npm run db:seed          # Add demo data

# Code Quality
npm run lint             # Check for errors
npm run type-check       # TypeScript validation
npm run format           # Format code
```

---

## 🆘 Common Issues & Fixes

### "Error: P1001: Can't reach database server"
**Fix:** Ensure PostgreSQL is running
```bash
# Check if running
# Windows: Services app → PostgreSQL
# Mac: brew services list
# Linux: systemctl status postgresql
```

### "Module not found: Can't resolve '@/lib/prisma'"
**Fix:** Generate Prisma client
```bash
npm run db:generate
```

### "Invalid `prisma.user.findUnique()` invocation"
**Fix:** Run database migrations
```bash
npm run db:push
```

### Port 3000 already in use
**Fix:** Kill the process or use different port
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

---

## 📚 Next Steps

1. ✅ Review [README.md](README.md) for complete documentation
2. ✅ Read [DEVELOPMENT.md](DEVELOPMENT.md) for development guide
3. ✅ Check [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture
4. ✅ Review the PRD document for feature requirements
5. ✅ Start building features!

---

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Prisma Documentation](https://www.prisma.io/docs)
- [NextAuth.js Guide](https://next-auth.js.org/)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/)
- [Anthropic API Docs](https://docs.anthropic.com/)

---

## ✨ You're All Set!

TeamPulse is ready for development. Time to build something amazing! 🚀

Questions? Check the docs or open an issue on GitHub.

**Happy coding!** 💻
