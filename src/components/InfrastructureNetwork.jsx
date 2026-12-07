import useAnimationVisibility from "../hooks/useAnimationVisibility.js";
﻿import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { name: "LINUX", x: 90, y: 65, detail: "System administration and troubleshooting" },
  { name: "AWS", x: 410, y: 65, detail: "Cloud infrastructure and deployment" },
  { name: "DOCKER", x: 65, y: 175, detail: "Containers and practical Docker labs" },
  { name: "CI/CD", x: 435, y: 175, detail: "Build and deployment automation" },
  { name: "GIT", x: 90, y: 285, detail: "Version control and collaboration" },
  { name: "REACT", x: 410, y: 285, detail: "Interactive web applications" },
];

export default function InfrastructureNetwork() {
  const { ref: animationRef, running, reduced } = useAnimationVisibility();
  const [active, setActive] = useState(null);

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-ink/80 p-5">
      <div className="absolute inset-0 grid-overlay opacity-50" />

      <div className="relative flex items-center justify-between gap-3 font-mono text-[10px]">
        <span className="tracking-widest text-acid">
          AMEER / INFRASTRUCTURE
        </span>
        <span className="flex items-center gap-2 text-muted">
          <span className="h-2 w-2 rounded-full bg-acid motion-safe:animate-pulse" />
          INTERACTIVE DEMO
        </span>
      </div>

      <svg ref={animationRef}
        viewBox="0 0 500 350"
        className="relative mx-auto w-full max-w-lg"
        role="group"
        aria-label="Interactive technical skills network"
      >
        <defs>
          <radialGradient id="coreGlow">
            <stop offset="0%" stopColor="#45F5B6" stopOpacity=".18" />
            <stop offset="100%" stopColor="#45F5B6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle cx="250" cy="175" r="145" fill="url(#coreGlow)" />

        {[65, 100, 135].map((radius) => (
          <circle
            key={radius}
            cx="250"
            cy="175"
            r={radius}
            fill="none"
            stroke="#45F5B6"
            strokeOpacity=".12"
            strokeDasharray="3 8"
          />
        ))}

        {nodes.map((node, index) => (
          <g key={node.name}>
            <path
              d={`M250 175 L${node.x} ${node.y}`}
              stroke="#253541"
              strokeWidth="2"
              fill="none"
            />

            <motion.path
              d={`M250 175 L${node.x} ${node.y}`}
              stroke={active === node.name ? "#38BDF8" : "#45F5B6"}
              strokeWidth="1.5"
              strokeDasharray="6 12"
              fill="none"
              initial={{ strokeDashoffset: 0 }} animate={!running ? {} : { strokeDashoffset: [36, 0] }}
              transition={{
                duration: 1.8,
                repeat: running ? Infinity : 0,
                ease: "linear",
                delay: index * .15,
              }}
            />
          </g>
        ))}

        <motion.circle
          cx="250"
          cy="175"
          r={53} initial={{ r: 53, opacity: 0.7 }}
          fill="none"
          stroke="#45F5B6"
          animate={!running ? {} : {
            r: [53, 65, 53],
            opacity: [.7, .15, .7]
          }}
          transition={{
            duration: 3,
            repeat: running ? Infinity : 0
          }}
        />

        <rect
          x="207"
          y="132"
          width="86"
          height="86"
          rx="18"
          fill="#141E28"
          stroke="#45F5B6"
          strokeWidth="1.5"
        />

        <text
          x="250"
          y="175"
          textAnchor="middle"
          fill="#45F5B6"
          fontSize="27"
          fontWeight="bold"
        >
          MA
        </text>

        <text
          x="250"
          y="193"
          textAnchor="middle"
          fill="#A8B8C7"
          fontSize="9"
          fontFamily="monospace"
        >
          CORE SYSTEM
        </text>

        {nodes.map((node) => (
          <motion.g
            key={node.name}
            role="button"
            tabIndex={0}
            aria-label={node.name}
            aria-pressed={active === node.name}
            onClick={() => setActive(node.name)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setActive(node.name);
              }
            }}
            whileHover={reduced ? {} : { scale: 1.08 }}
            className="cursor-pointer"
          >
            <rect
              x={node.x - 48}
              y={node.y - 22}
              width="96"
              height="44"
              rx="10"
              fill={active === node.name ? "#173B32" : "#141E28"}
              stroke={active === node.name ? "#38BDF8" : "#45F5B6"}
              strokeOpacity=".8"
            />

            <circle
              cx={node.x + 35}
              cy={node.y - 12}
              r="3"
              fill="#45F5B6"
            />

            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="#F1F5F9"
              fontSize="11"
              fontFamily="monospace"
            >
              {node.name}
            </text>
          </motion.g>
        ))}
      </svg>

      <div className="relative min-h-[60px] border-t border-line pt-4 font-mono text-xs" aria-live="polite">
        <span className="text-acid">
          {active ? `SELECTED: ${active}` : "NETWORK READY"}
        </span>

        <p className="mt-2 text-muted">
          {nodes.find(node => node.name === active)?.detail ||
            "Select a technology node to explore my skills."}
        </p>
      </div>
    </div>
  );
}
