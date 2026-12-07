import { motion, useReducedMotion } from "framer-motion";

const nodes = [
  { x: 65, y: 40, label: "LINUX", color: "#45F5B6" },
  { x: 65, y: 160, label: "AWS", color: "#FFB454" },
  { x: 435, y: 40, label: "DOCKER", color: "#38BDF8" },
  { x: 435, y: 160, label: "CI/CD", color: "#C084FC" },
];

export default function FooterNetwork({ running }) {
  const reduced = useReducedMotion();
  const enabled = running && !reduced;

  return (
    <svg
      viewBox="0 0 500 200"
      className="mx-auto w-full max-w-lg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="footerNetworkGlow">
          <stop offset="0%" stopColor="#45F5B6" stopOpacity=".15" />
          <stop offset="100%" stopColor="#45F5B6" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle
        cx="250"
        cy="100"
        r="100"
        fill="url(#footerNetworkGlow)"
      />

      {[58, 76, 94].map(radius => (
        <circle
          key={radius}
          cx="250"
          cy="100"
          r={radius}
          fill="none"
          stroke="#45F5B6"
          strokeOpacity=".12"
          strokeDasharray="4 8"
        />
      ))}

      {nodes.map((node, index) => {
        const middle = index < 2 ? 155 : 345;

        const path = `M250 100 H${middle} V${node.y} H${node.x}`;

        return (
          <g key={node.label}>

            <path
              d={path}
              fill="none"
              stroke="#253541"
              strokeWidth="2"
            />

            <motion.path
              d={path}
              fill="none"
              stroke={node.color}
              strokeWidth="2"
              strokeDasharray="5 12"
              initial={{ strokeDashoffset: 0 }}
              animate={{
                strokeDashoffset: enabled ? [34, 0] : 0,
              }}
              transition={{
                duration: 2.5,
                repeat: enabled ? Infinity : 0,
                ease: "linear",
              }}
            />

            <rect
              x={node.x - 44}
              y={node.y - 18}
              width="88"
              height="36"
              rx="9"
              fill="#141E28"
              stroke={node.color}
              strokeOpacity=".65"
            />

            <text
              x={node.x}
              y={node.y + 4}
              textAnchor="middle"
              fill={node.color}
              fontSize="12"
              fontWeight="bold"
              fontFamily="monospace"
            >
              {node.label}
            </text>

          </g>
        );
      })}

      <rect
        x="209"
        y="59"
        width="82"
        height="82"
        rx="20"
        fill="#141E28"
        stroke="#45F5B6"
        strokeWidth="2"
      />

      <text
        x="250"
        y="108"
        textAnchor="middle"
        fill="#45F5B6"
        fontSize="34"
        fontWeight="bold"
      >
        MA
      </text>

      <text
        x="250"
        y="126"
        textAnchor="middle"
        fill="#A8B8C7"
        fontSize="8"
        fontFamily="monospace"
      >
        CORE SYSTEM
      </text>

    </svg>
  );
}
