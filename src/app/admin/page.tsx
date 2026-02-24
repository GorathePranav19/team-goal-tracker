import { prisma } from "@/lib/prisma";
import { StatCard } from "@/components/admin/StatCard";

async function getStats() {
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

    const recentUsers = await prisma.user.findMany({
        take: 6,
        orderBy: { createdAt: "desc" },
        select: { id: true, name: true, email: true, createdAt: true, avatarUrl: true },
    });

    return { users, workspaces, goals, tasks, checkIns, teams, goalsByStatus, recentUsers };
}

const STATUS_COLORS: Record<string, string> = {
    NOT_STARTED: "#64748b",
    IN_PROGRESS: "#3b82f6",
    AT_RISK: "#f59e0b",
    COMPLETED: "#10b981",
    CANCELLED: "#ef4444",
};

export default async function AdminPage() {
    const stats = await getStats();

    return (
        <div>
            {/* Header */}
            <div style={{ marginBottom: "32px" }}>
                <h1 style={{ color: "#e2e8f0", fontSize: "28px", fontWeight: 700, margin: 0 }}>
                    System Overview
                </h1>
                <p style={{ color: "#64748b", marginTop: "6px", fontSize: "14px" }}>
                    Real-time stats across all workspaces
                </p>
            </div>

            {/* Stat Cards Grid */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "16px",
                    marginBottom: "32px",
                }}
            >
                <StatCard title="Total Users" value={stats.users} icon="👤" color="#6366f1" />
                <StatCard title="Workspaces" value={stats.workspaces} icon="🏢" color="#8b5cf6" />
                <StatCard title="Teams" value={stats.teams} icon="👥" color="#ec4899" />
                <StatCard title="Quarterly Goals" value={stats.goals} icon="🎯" color="#f59e0b" />
                <StatCard title="Tasks" value={stats.tasks} icon="✅" color="#10b981" />
                <StatCard title="Check-ins" value={stats.checkIns} icon="📝" color="#3b82f6" />
            </div>

            {/* Bottom Row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px" }}>
                {/* Goal Status Breakdown */}
                <div
                    style={{
                        background: "linear-gradient(135deg, #1a1d2e, #1e2235)",
                        border: "1px solid rgba(99,102,241,0.15)",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <h2 style={{ color: "#e2e8f0", fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
                        🎯 Goals by Status
                    </h2>
                    {stats.goalsByStatus.length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "14px" }}>No goals yet</p>
                    ) : (
                        stats.goalsByStatus.map((g) => (
                            <div key={g.status} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                                <div
                                    style={{
                                        width: "10px",
                                        height: "10px",
                                        borderRadius: "50%",
                                        background: STATUS_COLORS[g.status] ?? "#64748b",
                                        flexShrink: 0,
                                    }}
                                />
                                <div style={{ flex: 1, color: "#94a3b8", fontSize: "14px" }}>
                                    {g.status.replace(/_/g, " ")}
                                </div>
                                <div style={{ color: "#e2e8f0", fontWeight: 600, fontSize: "14px" }}>
                                    {g._count.status}
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Recent Users */}
                <div
                    style={{
                        background: "linear-gradient(135deg, #1a1d2e, #1e2235)",
                        border: "1px solid rgba(99,102,241,0.15)",
                        borderRadius: "16px",
                        padding: "24px",
                    }}
                >
                    <h2 style={{ color: "#e2e8f0", fontSize: "16px", fontWeight: 600, marginBottom: "20px" }}>
                        👤 Recently Joined
                    </h2>
                    {stats.recentUsers.length === 0 ? (
                        <p style={{ color: "#475569", fontSize: "14px" }}>No users yet</p>
                    ) : (
                        stats.recentUsers.map((user) => (
                            <div key={user.id} style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                                <div
                                    style={{
                                        width: "32px",
                                        height: "32px",
                                        borderRadius: "50%",
                                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#fff",
                                        fontSize: "13px",
                                        fontWeight: 700,
                                        flexShrink: 0,
                                    }}
                                >
                                    {(user.name ?? user.email)[0].toUpperCase()}
                                </div>
                                <div style={{ flex: 1, overflow: "hidden" }}>
                                    <div style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 500, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {user.name ?? "Unnamed"}
                                    </div>
                                    <div style={{ color: "#64748b", fontSize: "12px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                                        {user.email}
                                    </div>
                                </div>
                                <div style={{ color: "#475569", fontSize: "12px", flexShrink: 0 }}>
                                    {new Date(user.createdAt).toLocaleDateString()}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
