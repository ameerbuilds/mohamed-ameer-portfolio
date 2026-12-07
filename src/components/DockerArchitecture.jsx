import useAnimationVisibility from "../hooks/useAnimationVisibility.js";
﻿import { motion, useReducedMotion } from "framer-motion";

export default function DockerArchitecture() {
  const { ref: animationRef, running, reduced } = useAnimationVisibility();

  const nodes = [
    { x: 240, y: 38, width: 120, label: "LEARNER" },
    { x: 240, y: 120, width: 160, label: "DOCKER ENGINE" },
    { x: 85, y: 220, width: 125, label: "CONTAINER 01" },
    { x: 240, y: 220, width: 125, label: "CONTAINER 02" },
    { x: 395, y: 220, width: 125, label: "CONTAINER 03" },
  ];

  const paths = [
    "M240 60 V98",
    "M240 142 V175 H85 V198",
    "M240 142 V198",
    "M240 142 V175 H395 V198",
  ];

  return (
    <div className="relative w-full overflow-hidden bg-ink p-4 sm:p-8">
      <div className="absolute inset-0 grid-overlay opacity-60" />

      <div className="relative flex items-center justify-between gap-3 font-mono text-xs">
        <span className="text-acid">DWA / INFRASTRUCTURE</span>
        <span className="text-muted">DEMO MODE</span>
      </div>

      <svg ref={animationRef}
        viewBox="0 0 480 280"
        className="relative mx-auto w-full max-w-xl"
        role="img"
        aria-label="Illustrative Docker container architecture"
      >
        {paths.map((path, index) => (
          <motion.path
            key={path}
            d={path}
            fill="none"
            stroke="#45F5B6"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            initial={{ strokeDashoffset: 0 }} animate={!running ? {} : { strokeDashoffset: [24, 0] }}
            transition={{
              duration: 1.5,
              repeat: running ? Infinity : 0,
              ease: "linear",
              delay: index * 0.15,
            }}
          />
        ))}

        {nodes.map((node, index) => (
          <motion.g
            key={node.label}
            initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.12 }}
          >
            <rect
              x={node.x - node.width / 2}
              y={node.y - 22}
              width={node.width}
              height="44"
              rx="8"
              fill="#141E28"
              stroke="#45F5B6"
              strokeOpacity=".65"
            />

            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill="#F1F5F9"
              fontSize="11"
              fontFamily="monospace"
            >
              {node.label}
            </text>

            <motion.circle
              cx={node.x}
              cy={node.y + 34}
              r="3"
              fill="#45F5B6"
              initial={{ opacity: 1 }} animate={!running ? {} : { opacity: [1, 0.25, 1] }}
              transition={{
                duration: 2,
                repeat: running ? Infinity : 0,
                delay: index * 0.2,
              }}
            />
          </motion.g>
        ))}
      </svg>

      <div className="relative flex justify-between gap-2 border-t border-line pt-4 font-mono text-xs text-muted">
        <span>CONTAINER NETWORK</span>
        <span className="text-acid">SIMULATION</span>
      </div>
    </div>
  );
}
