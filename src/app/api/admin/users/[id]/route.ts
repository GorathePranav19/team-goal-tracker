import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

async function isAdmin() {
    const session = await auth();
    if (!session?.user) return false;
    return session.user.role === "ADMIN";
}

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { role, workspaceId } = await req.json();

    if (!role || !workspaceId) {
        return NextResponse.json({ error: "role and workspaceId are required" }, { status: 400 });
    }

    const membership = await prisma.workspaceMembership.updateMany({
        where: { userId: params.id, workspaceId },
        data: { role },
    });

    return NextResponse.json({ updated: membership.count });
}

export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
    if (!(await isAdmin())) {
        return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const session = await auth();
    if (session?.user?.id === params.id) {
        return NextResponse.json({ error: "You cannot delete your own account" }, { status: 400 });
    }

    await prisma.user.delete({ where: { id: params.id } });

    return NextResponse.json({ success: true });
}
