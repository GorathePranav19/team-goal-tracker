import { prisma } from "@/lib/prisma";

async function getWorkspaces() {
    return prisma.workspace.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            _count: { select: { members: true, teams: true } },
        },
    });
}

const PLAN_COLORS: Record<string, string> = {
    free: "#64748b",
    pro: "#6366f1",
    enterprise: "#f59e0b",
};

export default async function AdminWorkspacesPage() {
    const workspaces = await getWorkspaces();

    return (
        <div>
            <div style={{ marginBottom: "32px" }}>
                <h1 style={{ color: "#e2e8f0", fontSize: "28px", fontWeight: 700, margin: 0 }}>Workspaces</h1>
                <p style={{ color: "#64748b", marginTop: "6px", fontSize: "14px" }}>
                    {workspaces.length} total workspace{workspaces.length !== 1 ? "s" : ""}
                </p>
            </div>

            <div
                style={{
                    background: "linear-gradient(135deg, #1a1d2e, #1e2235)",
                    border: "1px solid rgba(99,102,241,0.15)",
                    borderRadius: "16px",
                    overflow: "hidden",
                }}
            >
                {/* Table Header */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "2fr 1.5fr 1fr 80px 80px 1fr",
                        padding: "14px 20px",
                        borderBottom: "1px solid rgba(99,102,241,0.1)",
                        color: "#64748b",
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                    }}
                >
                    <span>Name</span>
                    <span>Slug</span>
                    <span>Plan</span>
                    <span>Members</span>
                    <span>Teams</span>
                    <span>Created</span>
                </div>

                {workspaces.length === 0 ? (
                    <div style={{ padding: "48px", textAlign: "center", color: "#475569" }}>
                        No workspaces yet
                    </div>
                ) : (
                    workspaces.map((ws, i) => (
                        <div
                            key={ws.id}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "2fr 1.5fr 1fr 80px 80px 1fr",
                                padding: "16px 20px",
                                borderBottom:
                                    i < workspaces.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                alignItems: "center",
                            }}
                        >
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                <div
                                    style={{
                                        width: "36px",
                                        height: "36px",
                                        borderRadius: "10px",
                                        background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        color: "#fff",
                                        fontSize: "14px",
                                        fontWeight: 700,
                                        flexShrink: 0,
                                    }}
                                >
                                    {ws.name[0].toUpperCase()}
                                </div>
                                <div>
                                    <div style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: 500 }}>{ws.name}</div>
                                    {ws.description && (
                                        <div
                                            style={{
                                                color: "#64748b",
                                                fontSize: "12px",
                                                marginTop: "2px",
                                                maxWidth: "200px",
                                                overflow: "hidden",
                                                textOverflow: "ellipsis",
                                                whiteSpace: "nowrap",
                                            }}
                                        >
                                            {ws.description}
                                        </div>
                                    )}
                                </div>
                            </div>

                            <span style={{ color: "#64748b", fontSize: "13px", fontFamily: "monospace" }}>
                                {ws.slug}
                            </span>

                            <span
                                style={{
                                    color: PLAN_COLORS[ws.plan] ?? "#64748b",
                                    fontSize: "12px",
                                    fontWeight: 600,
                                    background: `${PLAN_COLORS[ws.plan] ?? "#64748b"}18`,
                                    border: `1px solid ${PLAN_COLORS[ws.plan] ?? "#64748b"}33`,
                                    borderRadius: "6px",
                                    padding: "3px 8px",
                                    display: "inline-block",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.05em",
                                }}
                            >
                                {ws.plan}
                            </span>

                            <span style={{ color: "#94a3b8", fontSize: "14px", fontWeight: 600 }}>
                                {ws._count.members}
                            </span>

                            <span style={{ color: "#94a3b8", fontSize: "14px", fontWeight: 600 }}>
                                {ws._count.teams}
                            </span>

                            <span style={{ color: "#475569", fontSize: "13px" }}>
                                {new Date(ws.createdAt).toLocaleDateString()}
                            </span>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
