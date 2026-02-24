import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/auth-utils";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting database seed...");

  // Create demo workspace
  const workspace = await prisma.workspace.upsert({
    where: { slug: "demo-workspace" },
    update: {},
    create: {
      name: "Demo Workspace",
      slug: "demo-workspace",
      description: "A demo workspace for TeamPulse",
      plan: "pro",
    },
  });

  console.log("✅ Created workspace:", workspace.name);

  // Create demo users
  const adminPassword = await hashPassword("Admin123!");
  const admin = await prisma.user.upsert({
    where: { email: "admin@teampulse.demo" },
    update: {},
    create: {
      email: "admin@teampulse.demo",
      name: "Admin User",
      password: adminPassword,
      timezone: "UTC",
    },
  });

  const memberPassword = await hashPassword("Member123!");
  const member = await prisma.user.upsert({
    where: { email: "member@teampulse.demo" },
    update: {},
    create: {
      email: "member@teampulse.demo",
      name: "Team Member",
      password: memberPassword,
      timezone: "UTC",
    },
  });

  console.log("✅ Created users");

  // Create workspace memberships
  await prisma.workspaceMembership.upsert({
    where: {
      userId_workspaceId: {
        userId: admin.id,
        workspaceId: workspace.id,
      },
    },
    update: {},
    create: {
      userId: admin.id,
      workspaceId: workspace.id,
      role: "ADMIN",
    },
  });

  await prisma.workspaceMembership.upsert({
    where: {
      userId_workspaceId: {
        userId: member.id,
        workspaceId: workspace.id,
      },
    },
    update: {},
    create: {
      userId: member.id,
      workspaceId: workspace.id,
      role: "MEMBER",
    },
  });

  console.log("✅ Created workspace memberships");

  // Create demo team
  const team = await prisma.team.upsert({
    where: { id: "demo-team-id" },
    update: {},
    create: {
      id: "demo-team-id",
      workspaceId: workspace.id,
      name: "Engineering Team",
      description: "Core product engineering team",
      leadUserId: admin.id,
    },
  });

  console.log("✅ Created team:", team.name);

  // Create demo quarterly goal
  const currentYear = new Date().getFullYear();
  const currentQuarter = Math.floor(new Date().getMonth() / 3) + 1;

  const goal = await prisma.quarterlyGoal.create({
    data: {
      teamId: team.id,
      ownerId: admin.id,
      createdById: admin.id,
      title: "Launch MVP by End of Quarter",
      description: "Deploy the first version of TeamPulse with core features",
      type: "OKR",
      status: "IN_PROGRESS",
      progress: 60,
      quarter: currentQuarter,
      year: currentYear,
      startDate: new Date(currentYear, (currentQuarter - 1) * 3, 1),
      endDate: new Date(currentYear, currentQuarter * 3, 0),
      visibility: "TEAM_ONLY",
      tags: ["mvp", "product-launch"],
    },
  });

  console.log("✅ Created quarterly goal:", goal.title);

  // Create key results
  await prisma.keyResult.createMany({
    data: [
      {
        goalId: goal.id,
        title: "Complete all MVP features",
        targetValue: 100,
        currentValue: 75,
        unit: "%",
        order: 1,
      },
      {
        goalId: goal.id,
        title: "Onboard 50 beta users",
        targetValue: 50,
        currentValue: 32,
        unit: "users",
        order: 2,
      },
      {
        goalId: goal.id,
        title: "Achieve 90% test coverage",
        targetValue: 90,
        currentValue: 65,
        unit: "%",
        order: 3,
      },
    ],
  });

  console.log("✅ Created key results");

  // Create demo monthly plan
  const currentMonth = new Date().getMonth() + 1;

  const plan = await prisma.monthlyPlan.create({
    data: {
      goalId: goal.id,
      ownerId: member.id,
      title: "Complete Authentication & User Management",
      description: "Implement full auth flow with OAuth and proper security",
      status: "IN_PROGRESS",
      progress: 80,
      month: currentMonth,
      year: currentYear,
    },
  });

  console.log("✅ Created monthly plan:", plan.title);

  // Create demo tasks
  await prisma.task.createMany({
    data: [
      {
        planId: plan.id,
        assigneeId: member.id,
        title: "Set up NextAuth.js with OAuth providers",
        description: "Configure Google and Microsoft OAuth",
        status: "DONE",
        priority: "HIGH",
        dueDate: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
        estimatedHours: 4,
        actualHours: 5,
        order: 1,
      },
      {
        planId: plan.id,
        assigneeId: member.id,
        title: "Implement password reset flow",
        description: "Email-based password reset with expiring tokens",
        status: "IN_PROGRESS",
        priority: "MEDIUM",
        dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000), // Tomorrow
        estimatedHours: 3,
        order: 2,
      },
      {
        planId: plan.id,
        assigneeId: member.id,
        title: "Add role-based access control",
        description: "Implement RBAC with Admin, Team Lead, Member, Viewer roles",
        status: "TODO",
        priority: "HIGH",
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        estimatedHours: 6,
        order: 3,
      },
    ],
  });

  console.log("✅ Created demo tasks");

  console.log("🎉 Database seeded successfully!");
  console.log("\n📧 Demo credentials:");
  console.log("   Admin: admin@teampulse.demo / Admin123!");
  console.log("   Member: member@teampulse.demo / Member123!");
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
