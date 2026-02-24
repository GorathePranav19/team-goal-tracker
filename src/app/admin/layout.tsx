import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
    const session = await auth();

    if (!session?.user) {
        redirect("/auth/signin");
    }

    if (session.user.role !== "ADMIN") {
        redirect("/");
    }

    const navItems = [
        { href: "/admin", label: "📊 Overview", exact: true },
        { href: "/admin/users", label: "👥 Users" },
        { href: "/admin/workspaces", label: "🏢 Workspaces" },
        { href: "/admin/goals", label: "🎯 Goals" },
    ];

    return (
        <div className="min-h-screen flex" style={{ fontFamily: "Inter, sans-serif", background: "#0f1117" }}>
            {/* Sidebar */}
            <aside
                style={{
                    width: "240px",
                    minHeight: "100vh",
                    background: "linear-gradient(180deg, #1a1d2e 0%, #12151f 100%)",
                    borderRight: "1px solid rgba(99,102,241,0.15)",
                    display: "flex",
                    flexDirection: "column",
                    padding: "0",
                    flexShrink: 0,
                }}
            >
                {/* Logo */}
                <div style={{ padding: "24px 20px", borderBottom: "1px solid rgba(99,102,241,0.1)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                        <div
                            style={{
                                width: "36px",
                                height: "36px",
                                borderRadius: "10px",
                                background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "18px",
                            }}
                        >
                            🛡️
                        </div>
                        <div>
                            <div style={{ color: "#e2e8f0", fontWeight: 700, fontSize: "15px" }}>Admin Panel</div>
                            <div style={{ color: "#6366f1", fontSize: "11px", fontWeight: 500 }}>Team Goal Tracker</div>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav style={{ padding: "16px 12px", flex: 1 }}>
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "10px",
                                padding: "10px 12px",
                                borderRadius: "8px",
                                color: "#94a3b8",
                                textDecoration: "none",
                                fontSize: "14px",
                                fontWeight: 500,
                                marginBottom: "4px",
                                transition: "all 0.2s",
                            }}
                            className="admin-nav-link"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                {/* Footer */}
                <div style={{ padding: "16px", borderTop: "1px solid rgba(99,102,241,0.1)" }}>
                    <div style={{ color: "#475569", fontSize: "12px", textAlign: "center" }}>
                        Logged in as
                    </div>
                    <div style={{ color: "#94a3b8", fontSize: "13px", textAlign: "center", marginTop: "4px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {session.user.email}
                    </div>
                    <Link
                        href="/"
                        style={{
                            display: "block",
                            marginTop: "12px",
                            padding: "8px",
                            textAlign: "center",
                            borderRadius: "8px",
                            background: "rgba(99,102,241,0.1)",
                            color: "#6366f1",
                            textDecoration: "none",
                            fontSize: "13px",
                            fontWeight: 500,
                        }}
                    >
                        ← Back to App
                    </Link>
                </div>
            </aside>

            {/* Main content */}
            <main style={{ flex: 1, padding: "32px", overflowY: "auto", minHeight: "100vh" }}>
                {children}
            </main>

            <style>{`
        .admin-nav-link:hover {
          background: rgba(99,102,241,0.12) !important;
          color: #c7d2fe !important;
        }
      `}</style>
        </div>
    );
}
