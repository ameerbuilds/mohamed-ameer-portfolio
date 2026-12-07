import { useState, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
} from "framer-motion";

import {
  Cloud,
  Terminal,
  Container,
  Code,
  Globe,
  Wrench,
  ArrowUpRight,
  Pause,
  Play,
} from "lucide-react";

import {
  skillGroups,
  totalSkills,
} from "../data/skills.js";

import SectionHeading from "./SectionHeading.jsx";
import TechnicalUniverse from "./TechnicalUniverse.jsx";

const icons = {
  Cloud,
  Terminal,
  Container,
  Code,
  Globe,
  Wrench,
};

export default function Skills() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);
  const reduced = useReducedMotion();

  const selected = skillGroups[active];
  const SelectedIcon = icons[selected.icon];

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <SectionHeading
        eyebrow="TECHNICAL SKILLS / ECOSYSTEM"
        title="My Technical Universe"
        subtitle="Explore my technical skills across cloud infrastructure, Linux administration, DevOps, programming, web technologies, and development utilities."
      />

      <div className="mb-8 grid grid-cols-2 gap-4">
        {[
          { value: totalSkills, label: "Technical Skills" },
          { value: skillGroups.length, label: "Technical Domains" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            initial={reduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-line bg-panel/80 p-5 sm:p-7"
          >
            <p className="text-4xl font-black text-acid sm:text-5xl">
              {String(stat.value).padStart(2, "0")}
            </p>

            <p className="mt-2 font-mono text-xs text-muted sm:text-sm">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>

      <div className="mb-4 flex justify-end">
        <button
          type="button"
          onClick={() => setPaused(value => !value)}
          disabled={!!reduced}
          className="inline-flex items-center gap-2 rounded-xl border border-line px-4 py-2 text-xs text-muted hover:border-acid hover:text-acid disabled:opacity-50"
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {reduced ? "Reduced motion enabled" : paused ? "Resume animation" : "Pause animation"}
        </button>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-2">

        <TechnicalUniverse
          active={active}
          onSelect={setActive}
          running={visible && !paused}
        />

        <div className="min-w-0 space-y-5">

          <div className="grid grid-cols-2 gap-3">
            {skillGroups.map((group, index) => {
              const Icon = icons[group.icon];

              return (
                <motion.button
                  key={group.category}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  whileHover={reduced ? {} : { y: -3 }}
                  whileTap={reduced ? {} : { scale: .98 }}
                  style={{
                    borderColor: active === index ? group.color : "#253541",
                  }}
                  className="rounded-2xl border bg-panel/90 p-4 text-left transition-colors"
                >
                  <Icon
                    size={23}
                    style={{ color: group.color }}
                    className="mb-3"
                  />

                  <p className="text-sm font-semibold text-bone">
                    {group.category}
                  </p>

                  <p className="mt-1 font-mono text-xs text-muted">
                    {group.skills.length} skills
                  </p>
                </motion.button>
              );
            })}
          </div>

          <div
            className="min-h-[300px] overflow-hidden rounded-3xl border bg-panel/90 p-5 sm:p-7"
            style={{ borderColor: selected.color + "66" }}
            aria-live="polite"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={selected.category}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, y: -12 }}
                transition={{ duration: reduced ? 0 : .25 }}
              >
                <div className="mb-6 flex items-center gap-4">

                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl"
                    style={{
                      color: selected.color,
                      backgroundColor: selected.color + "15",
                    }}
                  >
                    <SelectedIcon size={25} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-bone">
                      {selected.category}
                    </h3>

                    <p className="font-mono text-xs text-muted">
                      {selected.skills.length} RESUME-LISTED SKILLS
                    </p>
                  </div>

                  <ArrowUpRight
                    className="ml-auto shrink-0"
                    style={{ color: selected.color }}
                    size={20}
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {selected.skills.map((skill, index) => (
                    <motion.span
                      key={skill.name}
                      initial={reduced ? false : { opacity: 0, scale: .94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{
                        duration: reduced ? 0 : .25,
                        delay: reduced ? 0 : index * .035,
                      }}
                      whileHover={reduced ? {} : { y: -3 }}
                      style={{
                        borderColor: selected.color + "35",
                        backgroundColor: selected.color + "08",
                      }}
                      className="max-w-full break-words rounded-xl border px-3 py-2 text-sm text-bone"
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5 font-mono text-[10px] tracking-wider text-muted">
        <span>TECHNICAL KNOWLEDGE / CONTINUOUS LEARNING</span>
        <span className="text-acid">06 CONNECTED DOMAINS</span>
      </div>
    </section>
  );
}
