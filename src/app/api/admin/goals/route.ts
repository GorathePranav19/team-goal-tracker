import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function isAdmin() {
    const session = await auth();
    if (!session?.user) return false;
    return session.user.role === "ADMIN";
}

export async function GET(req: NextRequest) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get("page") ?? "1");
    const limit = parseInt(searchParams.get("limit") ?? "20");
    const status = searchParams.get("status");
    const skip = (page - 1) * limit;

    const where = status ? { status: status as any } : {};

    const [goals, total] = await Promise.all([
        prisma.quarterlyGoal.findMany({
            where,
            skip,
            take: limit,
            orderBy: { createdAt: "desc" },
            include: {
                team: { select: { name: true, workspace: { select: { name: true } } } },
                owner: { select: { name: true, email: true } },
                _count: { select: { keyResults: true, monthlyPlans: true } },
            },
        }),
        prisma.quarterlyGoal.count({ where }),
    ]);

    return NextResponse.json({ goals, total, page, limit, pages: Math.ceil(total / limit) });
}
