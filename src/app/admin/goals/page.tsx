import { prisma } from "@/lib/prisma";

async function getGoals() {
    return prisma.quarterlyGoal.findMany({
        orderBy: { createdAt: "desc" },
        include: {
            team: { select: { name: true, workspace: { select: { name: true } } } },
            owner: { select: { name: true, email: true } },
            _count: { select: { keyResults: true, monthlyPlans: true } },
        },
    });
}

const STATUS_CONFIG: Record<string, { color: string; label: string }> = {
    NOT_STARTED: { color: "#64748b", label: "Not Started" },
    IN_PROGRESS: { color: "#3b82f6", label: "In Progress" },
    AT_RISK: { color: "#f59e0b", label: "At Risk" },
    COMPLETED: { color: "#10b981", label: "Completed" },
    CANCELLED: { color: "#ef4444", label: "Cancelled" },
};

export default async function AdminGoalsPage() {
    const goals = await getGoals();

    return (
        <div>
            <div style={{ marginBottom: "32px" }}>
                <h1 style={{ color: "#e2e8f0", fontSize: "28px", fontWeight: 700, margin: 0 }}>
                    Quarterly Goals
                </h1>
                <p style={{ color: "#64748b", marginTop: "6px", fontSize: "14px" }}>
                    {goals.length} total goal{goals.length !== 1 ? "s" : ""} across all teams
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
                {/* Header */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "3fr 1.5fr 1.5fr 100px 80px 1fr",
                        padding: "14px 20px",
                        borderBottom: "1px solid rgba(99,102,241,0.1)",
                        color: "#64748b",
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                    }}
                >
                    <span>Title</span>
                    <span>Team / Workspace</span>
                    <span>Owner</span>
                    <span>Status</span>
                    <span>Progress</span>
                    <span>Quarter</span>
                </div>

                {goals.length === 0 ? (
                    <div style={{ padding: "48px", textAlign: "center", color: "#475569" }}>No goals yet</div>
                ) : (
                    goals.map((goal, i) => {
                        const status = STATUS_CONFIG[goal.status] ?? { color: "#64748b", label: goal.status };
                        return (
                            <div
                                key={goal.id}
                                style={{
                                    display: "grid",
                                    gridTemplateColumns: "3fr 1.5fr 1.5fr 100px 80px 1fr",
                                    padding: "14px 20px",
                                    borderBottom:
                                        i < goals.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                    alignItems: "center",
                                }}
                            >
                                {/* Title */}
                                <div>
                                    <div style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: 500 }}>
                                        {goal.title}
                                    </div>
                                    <div style={{ color: "#475569", fontSize: "12px", marginTop: "2px" }}>
                                        {goal._count.keyResults} key results · {goal._count.monthlyPlans} plans
                                    </div>
                                </div>

                                {/* Team */}
                                <div>
                                    <div style={{ color: "#94a3b8", fontSize: "13px" }}>{goal.team.name}</div>
                                    <div style={{ color: "#475569", fontSize: "12px" }}>
                                        {goal.team.workspace.name}
                                    </div>
                                </div>

                                {/* Owner */}
                                <div style={{ color: "#94a3b8", fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                                    {goal.owner.name ?? goal.owner.email}
                                </div>

                                {/* Status */}
                                <span
                                    style={{
                                        color: status.color,
                                        fontSize: "11px",
                                        fontWeight: 600,
                                        background: `${status.color}18`,
                                        border: `1px solid ${status.color}33`,
                                        borderRadius: "6px",
                                        padding: "3px 8px",
                                        display: "inline-block",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {status.label}
                                </span>

                                {/* Progress */}
                                <div>
                                    <div style={{ color: "#e2e8f0", fontSize: "13px", fontWeight: 600, marginBottom: "4px" }}>
                                        {goal.progress}%
                                    </div>
                                    <div
                                        style={{
                                            height: "4px",
                                            borderRadius: "2px",
                                            background: "rgba(255,255,255,0.06)",
                                            overflow: "hidden",
                                        }}
                                    >
                                        <div
                                            style={{
                                                height: "100%",
                                                width: `${goal.progress}%`,
                                                background: status.color,
                                                borderRadius: "2px",
                                                transition: "width 0.3s",
                                            }}
                                        />
                                    </div>
                                </div>

                                {/* Quarter */}
                                <span style={{ color: "#64748b", fontSize: "13px" }}>
                                    Q{goal.quarter} {goal.year}
                                </span>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
}
