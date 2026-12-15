export default function OpsDeskArchitecture() {
  const nodes = [
    { x: 15, y: 30, w: 100, label: "REACT UI", color: "#38BDF8" },
    { x: 160, y: 30, w: 100, label: "EXPRESS API", color: "#45F5B6" },
    { x: 305, y: 30, w: 100, label: "MONGODB", color: "#45F5B6" },
    { x: 15, y: 130, w: 100, label: "PROMETHEUS", color: "#FFB454" },
    { x: 160, y: 130, w: 100, label: "ALERTMANAGER", color: "#F87171" },
    { x: 305, y: 130, w: 100, label: "INCIDENT", color: "#C084FC" },
  ];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-ink p-5">
      <div className="absolute inset-0 grid-overlay opacity-40" />

      <div className="relative mb-5 font-mono text-xs tracking-widest text-acid">
        OPSDESK / APPLICATION AND LOCAL MONITORING
      </div>

      <svg
        viewBox="0 0 420 225"
        className="relative w-full"
        role="img"
        aria-label="OpsDesk application and monitoring architecture"
      >
        <defs>
          <marker id="opsdesk-arrow" markerWidth="7" markerHeight="7"
            refX="6" refY="3" orient="auto">
            <path d="M0 0 L6 3 L0 6" fill="#45F5B6" />
          </marker>
        </defs>

        {[
          "M115 52 H160",
          "M260 52 H305",
          "M115 152 H160",
          "M260 152 H305",
          "M210 74 V100 H65 V130",
          "M355 130 V100 H240 V74"
        ].map(path => (
          <path
            key={path}
            d={path}
            fill="none"
            stroke="#45F5B6"
            strokeWidth="1.5"
            markerEnd="url(#opsdesk-arrow)"
          />
        ))}

        {nodes.map(node => (
          <g key={node.label}>
            <rect
              x={node.x}
              y={node.y}
              width={node.w}
              height="44"
              rx="8"
              fill="#141E28"
              stroke={node.color}
            />
            <text
              x={node.x + node.w / 2}
              y={node.y + 26}
              textAnchor="middle"
              fontFamily="monospace"
              fontSize="10"
              fill={node.color}
            >
              {node.label}
            </text>
          </g>
        ))}

        <text x="210" y="210" textAnchor="middle"
          fill="#A8B8C7" fontSize="10" fontFamily="monospace">
          MONITOR / ALERT / CREATE INCIDENT / RECOVER
        </text>
      </svg>

      <div className="relative grid grid-cols-3 gap-2">
        {[
          ["63/63", "LIVE ASSERTIONS"],
          ["3/3", "CI JOBS"],
          ["13", "LOCAL GRAFANA PANELS"]
        ].map(([value, label]) => (
          <div key={label} className="rounded-lg border border-line bg-panel p-3 text-center">
            <div className="text-lg font-bold text-acid">{value}</div>
            <div className="font-mono text-[9px] text-muted">{label}</div>
          </div>
        ))}
      </div>

      <p className="relative mt-4 text-center font-mono text-[10px] text-muted">
        VERCEL + ATLAS LIVE / MONITORING LOCAL
      </p>
    </div>
  );
}