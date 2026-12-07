import { motion, useReducedMotion } from "framer-motion";
import { skillGroups } from "../data/skills.js";

export default function TechnicalUniverse({ active, onSelect, running }) {
  const reduced = useReducedMotion();
  const animate = running && !reduced;

  const cx = 260;
  const cy = 260;
  const radius = 178;

  const nodes = skillGroups.map((group, index) => {
    const angle = (index * Math.PI * 2) / skillGroups.length - Math.PI / 2;

    return {
      ...group,
      x: cx + radius * Math.cos(angle),
      y: cy + radius * Math.sin(angle),
    };
  });

  return (
    <div className="relative overflow-hidden rounded-3xl border border-line bg-ink p-3 sm:p-6">

      <div className="absolute inset-0 grid-overlay opacity-50" />

      <div className="relative flex flex-wrap items-center justify-between gap-3 font-mono text-[10px]">
        <span className="tracking-widest text-acid">
          AMEER / SKILL ECOSYSTEM
        </span>

        <span className="flex items-center gap-2 text-muted">
          <span className="h-2 w-2 rounded-full bg-acid motion-safe:animate-pulse" />
          INTERACTIVE MAP
        </span>
      </div>

      <svg
        viewBox="0 0 520 520"
        className="relative mx-auto w-full max-w-[560px]"
        role="group"
        aria-label="Interactive technical skills universe"
      >
        <defs>
          <radialGradient id="universeGlow">
            <stop offset="0%" stopColor="#45F5B6" stopOpacity=".18" />
            <stop offset="100%" stopColor="#45F5B6" stopOpacity="0" />
          </radialGradient>
        </defs>

        <circle
          cx={cx}
          cy={cy}
          r="220"
          fill="url(#universeGlow)"
        />

        {[78, 115, 150, 178, 215].map((r, index) => (
          <motion.circle
            key={r}
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke="#45F5B6"
            strokeOpacity=".15"
            strokeDasharray={`${3 + index * 2} 10`}
            initial={{ strokeDashoffset: 0 }} animate={animate ? { strokeDashoffset: [0, 80] } : { strokeDashoffset: 0 }}
            transition={{
              duration: 12 + index * 4,
              repeat: animate ? Infinity : 0,
              ease: "linear",
            }}
          />
        ))}

        {[0, 1, 2].map((orbit) => (
          <motion.g
            key={orbit}
            style={{
              transformOrigin: "260px 260px",
            }}
            animate={animate ? { rotate: orbit % 2 ? -360 : 360 } : { rotate: 0 }}
            transition={{
              duration: 15 + orbit * 8,
              repeat: animate ? Infinity : 0,
              ease: "linear",
            }}
          >
            <circle
              cx={cx + 78 + orbit * 37}
              cy={cy}
              r="4"
              fill={orbit === 1 ? "#38BDF8" : "#45F5B6"}
            />

            <circle
              cx={cx - 78 - orbit * 37}
              cy={cy}
              r="2.5"
              fill="#45F5B6"
              opacity=".5"
            />
          </motion.g>
        ))}

        {nodes.map((node, index) => (
          <g key={node.category}>
            <path
              d={`M${cx} ${cy} L${node.x} ${node.y}`}
              fill="none"
              stroke={node.color}
              strokeWidth="2"
              strokeOpacity={active === index ? .7 : .18}
            />

            <motion.path
              d={`M${cx} ${cy} L${node.x} ${node.y}`}
              fill="none"
              stroke={node.color}
              strokeWidth="2"
              strokeDasharray="5 15"
              strokeOpacity={active === index ? 1 : .4}
              initial={{ strokeDashoffset: 0 }} animate={animate ? { strokeDashoffset: [40, 0] } : { strokeDashoffset: 0 }}
              transition={{
                duration: 1.8,
                repeat: animate ? Infinity : 0,
                ease: "linear",
              }}
            />
          </g>
        ))}

        <motion.circle
          cx={cx}
          cy={cy}
          r={61} initial={{ r: 61, opacity: 0.5 }}
          fill="none"
          stroke="#45F5B6"
          animate={animate ? {
            r: [61, 76, 61],
            opacity: [.7, .1, .7],
          } : { r: 61, opacity: .5 }}
          transition={{
            duration: 3,
            repeat: animate ? Infinity : 0,
          }}
        />

        <rect
          x="211"
          y="211"
          width="98"
          height="98"
          rx="24"
          fill="#141E28"
          stroke="#45F5B6"
          strokeWidth="2"
        />

        <text
          x="260"
          y="257"
          textAnchor="middle"
          fill="#45F5B6"
          fontSize="32"
          fontWeight="bold"
        >
          MA
        </text>

        <text
          x="260"
          y="279"
          textAnchor="middle"
          fill="#A8B8C7"
          fontSize="10"
          fontFamily="monospace"
        >
          SKILL CORE
        </text>

        {nodes.map((node, index) => (
          <motion.g
            key={node.category}
            role="button"
            tabIndex={0}
            aria-label={node.category}
            aria-pressed={active === index}
            onClick={() => onSelect(index)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(index);
              }
            }}
            whileHover={reduced ? {} : { scale: 1.08 }}
            className="cursor-pointer"
          >
            <rect
              x={node.x - 61}
              y={node.y - 30}
              width="122"
              height="60"
              rx="13"
              fill={active === index ? "#20352F" : "#141E28"}
              stroke={node.color}
              strokeWidth={active === index ? 2 : 1}
            />

            <circle
              cx={node.x + 48}
              cy={node.y - 19}
              r="3"
              fill={node.color}
            />

            <text
              x={node.x}
              y={node.y - 3}
              textAnchor="middle"
              fill={node.color}
              fontSize="13"
              fontWeight="bold"
              fontFamily="monospace"
            >
              {node.short}
            </text>

            <text
              x={node.x}
              y={node.y + 16}
              textAnchor="middle"
              fill="#A8B8C7"
              fontSize="11"
            >
              {node.skills.length} SKILLS
            </text>
          </motion.g>
        ))}
      </svg>

      <div className="relative border-t border-line pt-4 font-mono text-xs">
        <span className="text-acid">
          SELECTED / {skillGroups[active].short}
        </span>

        <p className="mt-2 text-muted">
          Select any technical domain to explore its skills.
        </p>
      </div>
    </div>
  );
}

