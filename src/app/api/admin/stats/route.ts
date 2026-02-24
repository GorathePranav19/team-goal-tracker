import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function isAdmin() {
    const session = await auth();
    if (!session?.user) return false;
    return session.user.role === "ADMIN";
}

export async function GET() {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const [users, workspaces, goals, tasks, checkIns, teams] = await Promise.all([
        prisma.user.count(),
        prisma.workspace.count(),
        prisma.quarterlyGoal.count(),
        prisma.task.count(),
        prisma.checkIn.count(),
        prisma.team.count(),
    ]);

    const goalsByStatus = await prisma.quarterlyGoal.groupBy({
        by: ["status"],
        _count: { status: true },
    });

    const tasksByStatus = await prisma.task.groupBy({
        by: ["status"],
        _count: { status: true },
    });

    const recentUsers = await prisma.user.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, createdAt: true, avatarUrl: true },
    });

    return NextResponse.json({
        counts: { users, workspaces, goals, tasks, checkIns, teams },
        goalsByStatus: goalsByStatus.map((g) => ({ status: g.status, count: g._count.status })),
        tasksByStatus: tasksByStatus.map((t) => ({ status: t.status, count: t._count.status })),
        recentUsers,
    });
}
