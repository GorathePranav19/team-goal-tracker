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

    const workspaces = await prisma.workspace.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            _count: { select: { members: true, teams: true } },
        },
    });

    return NextResponse.json({ workspaces });
}
