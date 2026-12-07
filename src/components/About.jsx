import { useEffect, useRef, useState } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
  animate,
} from "framer-motion";

import {
  Cpu,
  Layers,
  Network,
  GraduationCap,
  MapPin,
  Terminal,
  Cloud,
  Workflow,
  Container,
  ArrowUpRight,
  ScanLine,
  Search,
  Hammer,
  RefreshCw,
  Fingerprint,
} from "lucide-react";

import { profile } from "../data/profile.js";
import { projects } from "../data/projects.js";
import { skillGroups, totalSkills } from "../data/skills.js";
import SectionHeading from "./SectionHeading.jsx";

const statistics = [
  {
    label: "Engineering Projects",
    value: projects.length,
    icon: Layers,
    href: "#projects",
    color: "#45F5B6",
  },
  {
    label: "Technical Skills",
    value: totalSkills,
    icon: Cpu,
    href: "#skills",
    color: "#38BDF8",
  },
  {
    label: "Technical Domains",
    value: skillGroups.length,
    icon: Network,
    href: "#skills",
    color: "#C084FC",
  },
  {
    label: "Engineering CGPA",
    value: 7.40,
    decimals: 2,
    icon: GraduationCap,
    href: "#experience",
    color: "#FFB454",
  },
];

const focusAreas = [
  {
    title: "System Reliability",
    description:
      "Linux administration, troubleshooting, monitoring and service recovery.",
    icon: Terminal,
    color: "#45F5B6",
  },
  {
    title: "Cloud Infrastructure",
    description:
      "AWS services, networking, cloud resources and application deployment.",
    icon: Cloud,
    color: "#FFB454",
  },
  {
    title: "Automation First",
    description:
      "CI/CD workflows, infrastructure automation and repeatable operations.",
    icon: Workflow,
    color: "#38BDF8",
  },
  {
    title: "Containerization",
    description:
      "Docker environments and practical container-based DevOps learning.",
    icon: Container,
    color: "#C084FC",
  },
];

const workflow = [
  { title: "Analyze", icon: Search },
  { title: "Build", icon: Hammer },
  { title: "Automate", icon: Workflow },
  { title: "Improve", icon: RefreshCw },
];

function StatCard({ item, index }) {
  const ref = useRef(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();

  const [value, setValue] = useState(
    reduced ? item.value : 0
  );

  const Icon = item.icon;

  useEffect(() => {
    if (reduced) {
      setValue(item.value);
      return;
    }

    if (!visible) return;

    const controls = animate(0, item.value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: setValue,
    });

    return () => controls.stop();
  }, [visible, reduced, item.value]);

  const display = item.decimals
    ? value.toFixed(item.decimals)
    : String(Math.round(value)).padStart(2, "0");

  return (
    <motion.a
      ref={ref}
      href={item.href}
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduced ? 0 : .5,
        delay: reduced ? 0 : index * .08,
      }}
      whileHover={reduced ? {} : { y: -4 }}
      className="identity-stat group relative min-w-0 overflow-hidden rounded-2xl border border-line bg-panel p-5 sm:p-6"
      style={{ "--identity-accent": item.color }}
    >
      <div className="flex items-center justify-between">
        <Icon size={23} style={{ color: item.color }} />

        <ArrowUpRight
          size={15}
          className="text-muted transition-colors group-hover:text-acid"
        />
      </div>

      <div
        className="mt-5 font-mono text-3xl font-bold tabular-nums sm:text-4xl"
        style={{ color: item.color }}
        aria-hidden="true"
      >
        {display}
      </div>

      <span className="sr-only">{item.value}</span>

      <p className="mt-2 text-xs font-medium text-muted sm:text-sm">
        {item.label}
      </p>
    </motion.a>
  );
}

function EngineeringWorkflow({ running }) {
  return (
    <div className="rounded-2xl border border-line bg-panel/70 p-5 sm:p-7">

      <div className="mb-6 flex items-center gap-3">
        <Workflow size={20} className="text-coral" />

        <div>
          <p className="font-mono text-[10px] tracking-widest text-acid">
            ENGINEERING MINDSET
          </p>

          <h3 className="mt-1 font-semibold text-bone">
            My Approach to Problem Solving
          </h3>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">

        {workflow.map((step, index) => {
          const Icon = step.icon;

          return (
            <div
              key={step.title}
              className={`identity-workflow-node relative rounded-xl border border-line bg-ink p-4 text-center ${
                running ? "identity-flow-running" : ""
              }`}
              style={{ "--flow-delay": `${index * .6}s` }}
            >
              <span className="identity-flow-light mx-auto mb-3 block h-1.5 w-1.5 rounded-full bg-acid" />

              <Icon
                size={23}
                className="mx-auto mb-3 text-acid"
              />

              <p className="font-mono text-[10px] uppercase tracking-wider text-muted">
                STEP 0{index + 1}
              </p>

              <p className="mt-1 text-sm font-semibold text-bone">
                {step.title}
              </p>
            </div>
          );
        })}

      </div>

    </div>
  );
}

export default function About() {
  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);
  const reduced = useReducedMotion();
  const running = visible && !reduced;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-6 py-24 md:py-28"
    >
      <SectionHeading
        eyebrow="ABOUT / ENGINEER IDENTITY"
        title="Built to Solve. Driven to Automate."
        subtitle="My engineering background, technical interests and approach to building reliable systems."
      />

      <div className="grid items-stretch gap-5 lg:grid-cols-2">

        <motion.article
          initial={reduced ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : .6 }}
          className="identity-card relative overflow-hidden rounded-3xl border border-line bg-panel p-6 sm:p-8"
        >
          <div className="pointer-events-none absolute inset-0 grid-overlay opacity-40" />

          {running && (
            <div
              className="identity-scanline"
              aria-hidden="true"
            />
          )}

          <div className="relative">

            <div className="mb-8 flex items-center justify-between gap-3">
              <span className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-acid">
                <Fingerprint size={17} />
                ENGINEER IDENTITY
              </span>

              <ScanLine size={19} className="text-muted" />
            </div>

            <div className="flex flex-wrap items-center gap-5">

              <div className="identity-monogram flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-acid/40 bg-ink">
                <span className="font-mono text-3xl font-black text-acid">
                  MA
                </span>
              </div>

              <div className="min-w-0">
                <h3 className="text-2xl font-bold text-bone">
                  {profile.name}
                </h3>

                <p className="mt-1 font-mono text-xs text-acid">
                  ASPIRING DEVOPS ENGINEER
                </p>

                <p className="mt-2 flex items-center gap-2 text-xs text-muted">
                  <MapPin size={13} />
                  {profile.location}
                </p>
              </div>

            </div>

            <div className="mt-7 space-y-4 border-t border-line pt-6">

              <p className="text-sm leading-7 text-muted">
                Information Science and Engineering graduate with
                practical training in Linux system administration,
                AWS cloud infrastructure and DevOps tools.
              </p>

              <p className="text-sm leading-7 text-muted">
                My projects focus on server health monitoring,
                automated service recovery, Linux migration and
                hands-on Docker learning. I aim to build reliable
                systems and improve operational workflows through
                automation.
              </p>

            </div>

            <div className="mt-7 flex items-center gap-3 rounded-xl border border-acid/20 bg-acid/5 p-4">

              <span className="h-2 w-2 shrink-0 rounded-full bg-acid motion-safe:animate-pulse" />

              <span className="text-xs font-semibold text-acid">
                Open to Full-Time Opportunities
              </span>

            </div>

          </div>
        </motion.article>

        <div className="grid grid-cols-2 gap-4">

          {statistics.map((item, index) => (
            <StatCard
              key={item.label}
              item={item}
              index={index}
            />
          ))}

        </div>

      </div>

      <div className="mt-5">
        <EngineeringWorkflow running={running} />
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

        {focusAreas.map((area, index) => {
          const Icon = area.icon;

          return (
            <motion.article
              key={area.title}
              initial={reduced ? false : {
                opacity: 0,
                y: 20,
              }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduced ? 0 : .5,
                delay: reduced ? 0 : index * .08,
              }}
              whileHover={reduced ? {} : { y: -5 }}
              className="identity-focus rounded-2xl border border-line bg-panel/80 p-5"
              style={{ "--identity-accent": area.color }}
            >

              <div
                className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{
                  color: area.color,
                  backgroundColor: `${area.color}15`,
                }}
              >
                <Icon size={22} />
              </div>

              <h3 className="font-bold text-bone">
                {area.title}
              </h3>

              <p className="mt-3 text-xs leading-6 text-muted">
                {area.description}
              </p>

            </motion.article>
          );
        })}

      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/60 p-5">

        <div>
          <p className="font-mono text-[10px] tracking-widest text-acid">
            CURRENT FOCUS
          </p>

          <p className="mt-2 text-sm text-muted">
            Linux Administration / AWS Cloud / DevOps Engineering
          </p>
        </div>

        <a
          href="#projects"
          className="btn-outline inline-flex items-center gap-2 text-xs"
        >
          Explore My Projects
          <ArrowUpRight size={15} />
        </a>

      </div>

    </section>
  );
}
