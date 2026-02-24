interface StatCardProps {
    title: string;
    value: number | string;
    icon: string;
    color: string;
    subtitle?: string;
}

export function StatCard({ title, value, icon, color, subtitle }: StatCardProps) {
    return (
        <div
            style={{
                background: "linear-gradient(135deg, #1a1d2e 0%, #1e2235 100%)",
                border: `1px solid ${color}22`,
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                alignItems: "flex-start",
                gap: "16px",
                transition: "transform 0.2s, box-shadow 0.2s",
                cursor: "default",
            }}
            className="stat-card"
        >
            <div
                style={{
                    width: "52px",
                    height: "52px",
                    borderRadius: "14px",
                    background: `${color}18`,
                    border: `1px solid ${color}33`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                    flexShrink: 0,
                }}
            >
                {icon}
            </div>
            <div>
                <div style={{ color: "#64748b", fontSize: "13px", fontWeight: 500, marginBottom: "4px" }}>
                    {title}
                </div>
                <div style={{ color: "#e2e8f0", fontSize: "28px", fontWeight: 700, lineHeight: 1 }}>
                    {value.toLocaleString()}
                </div>
                {subtitle && (
                    <div style={{ color: "#475569", fontSize: "12px", marginTop: "4px" }}>{subtitle}</div>
                )}
            </div>

            <style>{`
        .stat-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.2);
        }
      `}</style>
        </div>
    );
}
