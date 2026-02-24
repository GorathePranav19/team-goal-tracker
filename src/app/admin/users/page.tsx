"use client";

import { useEffect, useState } from "react";

interface User {
    id: string;
    name: string | null;
    email: string;
    avatarUrl: string | null;
    createdAt: string;
    workspaceMemberships: Array<{
        role: string;
        workspaceId: string;
        workspace: { name: string };
    }>;
}

const ROLES = ["ADMIN", "TEAM_LEAD", "MEMBER", "VIEWER"];

const ROLE_COLORS: Record<string, string> = {
    ADMIN: "#ef4444",
    TEAM_LEAD: "#f59e0b",
    MEMBER: "#6366f1",
    VIEWER: "#64748b",
};

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [total, setTotal] = useState(0);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [deletingId, setDeletingId] = useState<string | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

    const fetchUsers = async () => {
        setLoading(true);
        const res = await fetch(`/api/admin/users?page=${page}&limit=15&search=${encodeURIComponent(search)}`);
        const data = await res.json();
        setUsers(data.users ?? []);
        setTotal(data.total ?? 0);
        setLoading(false);
    };

    useEffect(() => { fetchUsers(); }, [page, search]);

    const handleRoleChange = async (userId: string, workspaceId: string, role: string) => {
        await fetch(`/api/admin/users/${userId}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ role, workspaceId }),
        });
        fetchUsers();
    };

    const handleDelete = async (userId: string) => {
        setDeletingId(userId);
        await fetch(`/api/admin/users/${userId}`, { method: "DELETE" });
        setDeletingId(null);
        setConfirmDeleteId(null);
        fetchUsers();
    };

    return (
        <div>
            <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                    <h1 style={{ color: "#e2e8f0", fontSize: "28px", fontWeight: 700, margin: 0 }}>Users</h1>
                    <p style={{ color: "#64748b", marginTop: "6px", fontSize: "14px" }}>{total} total users</p>
                </div>
                <input
                    type="text"
                    placeholder="Search by name or email..."
                    value={search}
                    onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                    style={{
                        padding: "10px 16px",
                        borderRadius: "10px",
                        border: "1px solid rgba(99,102,241,0.2)",
                        background: "#1a1d2e",
                        color: "#e2e8f0",
                        fontSize: "14px",
                        width: "280px",
                        outline: "none",
                    }}
                />
            </div>

            {/* Table */}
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
                        gridTemplateColumns: "2fr 2fr 1.5fr 1fr 80px",
                        padding: "14px 20px",
                        borderBottom: "1px solid rgba(99,102,241,0.1)",
                        color: "#64748b",
                        fontSize: "12px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                    }}
                >
                    <span>User</span>
                    <span>Email</span>
                    <span>Workspace / Role</span>
                    <span>Joined</span>
                    <span>Actions</span>
                </div>

                {loading ? (
                    <div style={{ padding: "48px", textAlign: "center", color: "#475569" }}>Loading users...</div>
                ) : users.length === 0 ? (
                    <div style={{ padding: "48px", textAlign: "center", color: "#475569" }}>No users found</div>
                ) : (
                    users.map((user, i) => (
                        <div
                            key={user.id}
                            style={{
                                display: "grid",
                                gridTemplateColumns: "2fr 2fr 1.5fr 1fr 80px",
                                padding: "14px 20px",
                                borderBottom: i < users.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                                alignItems: "center",
                            }}
                        >
                            {/* Name */}
                            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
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
                                <span style={{ color: "#e2e8f0", fontSize: "14px", fontWeight: 500 }}>
                                    {user.name ?? "—"}
                                </span>
                            </div>

                            {/* Email */}
                            <span style={{ color: "#94a3b8", fontSize: "13px" }}>{user.email}</span>

                            {/* Role */}
                            <div>
                                {user.workspaceMemberships.length === 0 ? (
                                    <span style={{ color: "#475569", fontSize: "13px" }}>No workspace</span>
                                ) : (
                                    user.workspaceMemberships.slice(0, 1).map((m) => (
                                        <div key={m.workspaceId} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                                            <span style={{ color: "#64748b", fontSize: "12px" }}>{m.workspace.name}:</span>
                                            <select
                                                value={m.role}
                                                onChange={(e) => handleRoleChange(user.id, m.workspaceId, e.target.value)}
                                                style={{
                                                    background: `${ROLE_COLORS[m.role] ?? "#64748b"}18`,
                                                    border: `1px solid ${ROLE_COLORS[m.role] ?? "#64748b"}44`,
                                                    borderRadius: "6px",
                                                    color: ROLE_COLORS[m.role] ?? "#64748b",
                                                    padding: "2px 6px",
                                                    fontSize: "12px",
                                                    fontWeight: 500,
                                                    cursor: "pointer",
                                                }}
                                            >
                                                {ROLES.map((r) => (
                                                    <option key={r} value={r} style={{ background: "#1a1d2e", color: "#e2e8f0" }}>
                                                        {r}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    ))
                                )}
                            </div>

                            {/* Date */}
                            <span style={{ color: "#475569", fontSize: "13px" }}>
                                {new Date(user.createdAt).toLocaleDateString()}
                            </span>

                            {/* Delete */}
                            <div>
                                {confirmDeleteId === user.id ? (
                                    <div style={{ display: "flex", gap: "4px" }}>
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            disabled={deletingId === user.id}
                                            style={{
                                                padding: "4px 8px",
                                                borderRadius: "6px",
                                                background: "#ef4444",
                                                color: "#fff",
                                                border: "none",
                                                cursor: "pointer",
                                                fontSize: "11px",
                                                fontWeight: 600,
                                            }}
                                        >
                                            {deletingId === user.id ? "..." : "Yes"}
                                        </button>
                                        <button
                                            onClick={() => setConfirmDeleteId(null)}
                                            style={{
                                                padding: "4px 8px",
                                                borderRadius: "6px",
                                                background: "rgba(255,255,255,0.05)",
                                                color: "#94a3b8",
                                                border: "none",
                                                cursor: "pointer",
                                                fontSize: "11px",
                                            }}
                                        >
                                            No
                                        </button>
                                    </div>
                                ) : (
                                    <button
                                        onClick={() => setConfirmDeleteId(user.id)}
                                        style={{
                                            padding: "6px 10px",
                                            borderRadius: "6px",
                                            background: "rgba(239,68,68,0.1)",
                                            color: "#ef4444",
                                            border: "1px solid rgba(239,68,68,0.2)",
                                            cursor: "pointer",
                                            fontSize: "12px",
                                            fontWeight: 500,
                                        }}
                                    >
                                        Delete
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>

            {/* Pagination */}
            {total > 15 && (
                <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "20px" }}>
                    <button
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        disabled={page === 1}
                        style={{
                            padding: "8px 16px",
                            borderRadius: "8px",
                            background: "rgba(99,102,241,0.1)",
                            color: "#6366f1",
                            border: "1px solid rgba(99,102,241,0.2)",
                            cursor: page === 1 ? "not-allowed" : "pointer",
                            opacity: page === 1 ? 0.4 : 1,
                            fontSize: "13px",
                        }}
                    >
                        ← Prev
                    </button>
                    <span style={{ color: "#64748b", fontSize: "13px", alignSelf: "center" }}>
                        Page {page} of {Math.ceil(total / 15)}
                    </span>
                    <button
                        onClick={() => setPage((p) => p + 1)}
                        disabled={page >= Math.ceil(total / 15)}
                        style={{
                            padding: "8px 16px",
                            borderRadius: "8px",
                            background: "rgba(99,102,241,0.1)",
                            color: "#6366f1",
                            border: "1px solid rgba(99,102,241,0.2)",
                            cursor: page >= Math.ceil(total / 15) ? "not-allowed" : "pointer",
                            opacity: page >= Math.ceil(total / 15) ? 0.4 : 1,
                            fontSize: "13px",
                        }}
                    >
                        Next →
                    </button>
                </div>
            )}
        </div>
    );
}
