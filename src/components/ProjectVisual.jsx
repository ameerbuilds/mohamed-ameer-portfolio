import useAnimationVisibility from "../hooks/useAnimationVisibility.js";
﻿import { motion, useReducedMotion } from "framer-motion";

export default function ProjectVisual({ name }) {
  const { ref: animationRef, running, reduced } = useAnimationVisibility();

  const flow = {
    duration: 2,
    repeat: running ? Infinity : 0,
    ease: "linear",
  };

  const isHealth = name.includes("Health Monitoring");
  const isMigration = name.includes("Migration");
  const isPortfolio = name.includes("Portfolio");

  return (
    <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink p-5">

      <div className="absolute inset-0 grid-overlay opacity-50" />

      <svg ref={animationRef}
        viewBox="0 0 320 180"
        className="relative w-full max-w-md"
        aria-hidden="true"
      >

        {isHealth ? (
          <>
            <rect x="15" y="15" width="290" height="150" rx="12"
              fill="#090E14" stroke="#253541" />

            <text x="30" y="38" fill="#45F5B6"
              fontSize="10" fontFamily="monospace">
              SERVER HEALTH MONITOR
            </text>

            {[60, 85, 110, 135].map(y => (
              <path key={y} d={`M30 ${y} H290`}
                stroke="#253541" />
            ))}

            <motion.path
              d="M30 105 L65 105 L80 78 L95 135 L115 55 L135 105 L165 105 L185 80 L200 125 L220 90 L240 105 L290 105"
              fill="none"
              stroke="#45F5B6"
              strokeWidth="2.5"
              initial={false}
              animate={reduced ? { pathLength: 1 } : {
                pathLength: [0, 1, 1],
              }}
              transition={{
                duration: 4,
                repeat: running ? Infinity : 0,
              }}
            />

            <text x="30" y="153" fill="#A8B8C7" fontSize="9">
              MONITOR / LOG / RECOVER
            </text>
          </>
        ) : isMigration ? (
          <>
            {[
              { x: 15, label: "RHEL 8", color: "#F87171" },
              { x: 205, label: "RHEL 9", color: "#45F5B6" },
            ].map(node => (
              <g key={node.label}>
                <rect x={node.x} y="45" width="100" height="80"
                  rx="12" fill="#141E28" stroke={node.color} />

                <text x={node.x + 50} y="90"
                  textAnchor="middle" fill={node.color}
                  fontSize="16" fontWeight="bold">
                  {node.label}
                </text>
              </g>
            ))}

            <motion.path
              d="M115 85 H205"
              stroke="#45F5B6"
              strokeWidth="2"
              strokeDasharray="6 8"
              initial={{ strokeDashoffset: 0 }} animate={!running ? {} : { strokeDashoffset: [28, 0] }}
              transition={flow}
            />

            <text x="160" y="145" textAnchor="middle"
              fill="#A8B8C7" fontSize="10">
              PRE-CHECK / MIGRATE / VERIFY
            </text>
          </>
        ) : isPortfolio ? (
          <>
            <rect x="20" y="15" width="280" height="150"
              rx="12" fill="#090E14" stroke="#38BDF8" />

            <path d="M20 40 H300" stroke="#253541" />

            {[35, 47, 59].map(x => (
              <circle key={x} cx={x} cy="28" r="3"
                fill="#45F5B6" />
            ))}

            <rect x="38" y="60" width="115" height="12"
              rx="3" fill="#45F5B6" />

            {[85, 98, 111].map(y => (
              <rect key={y} x="38" y={y} width="100"
                height="4" rx="2" fill="#7B8D9E" />
            ))}

            <rect x="185" y="57" width="90" height="80"
              rx="9" fill="#141E28" stroke="#45F5B6" />

            <path d="M202 78 L218 92 L202 106 M227 107 H250"
              fill="none" stroke="#45F5B6" strokeWidth="2" />

            <motion.rect
              x="251" y="99" width="4" height="12"
              fill="#45F5B6"
              initial={{ opacity: 1 }} animate={!running ? {} : { opacity: [1, 0, 1] }}
              transition={{
                duration: 1,
                repeat: running ? Infinity : 0,
              }}
            />
          </>
        ) : (
          <>
            {["MENU", "ORDER", "SAVE"].map((label, index) => (
              <g key={label}>
                <rect x={10 + index * 105} y="60"
                  width="90" height="60" rx="9"
                  fill="#141E28" stroke="#FFB454" />

                <text x={55 + index * 105} y="94"
                  fill="#FFB454" fontSize="12"
                  textAnchor="middle">
                  {label}
                </text>
              </g>
            ))}

            <motion.path
              d="M100 90 H115 M205 90 H220"
              stroke="#45F5B6"
              strokeWidth="2"
              strokeDasharray="4 4"
              initial={{ strokeDashoffset: 0 }} animate={!running ? {} : { strokeDashoffset: [16, 0] }}
              transition={flow}
            />

            <text x="160" y="145" textAnchor="middle"
              fill="#A8B8C7" fontSize="10">
              INPUT / PROCESS / STORAGE
            </text>
          </>
        )}

      </svg>

      <span className="absolute bottom-3 right-4 font-mono text-[9px] tracking-widest text-muted">
        CONCEPT VISUALIZATION
      </span>
    </div>
  );
}
