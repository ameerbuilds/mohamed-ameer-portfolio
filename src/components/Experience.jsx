import { useRef } from "react";

import {
  motion,
  useScroll,
  useSpring,
  useReducedMotion,
  useInView,
} from "framer-motion";

import {
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Award,
  Cpu,
  ArrowUpRight,
} from "lucide-react";

import {
  careerTimeline,
  technicalTraining,
} from "../data/career.js";

import SectionHeading from "./SectionHeading.jsx";

function CareerCard({ item, index }) {
  const reduced = useReducedMotion();

  const Icon =
    item.type === "experience"
      ? BriefcaseBusiness
      : GraduationCap;

  return (
    <div className="career-row relative grid items-center gap-6 md:grid-cols-2 md:gap-20">

      <div
        className="career-node absolute z-20 flex h-10 w-10 items-center justify-center rounded-xl border bg-ink"
        style={{
          borderColor: item.color,
          color: item.color,
          boxShadow: `0 0 22px ${item.color}30`,
        }}
      >
        <Icon size={18} />
      </div>

      <motion.article
        initial={reduced ? false : {
          opacity: 0,
          x: index % 2 === 0 ? -35 : 35,
          y: 15,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: .2,
        }}
        transition={{
          duration: reduced ? 0 : .65,
          ease: [.22, 1, .36, 1],
        }}
        whileHover={reduced ? {} : { y: -4 }}
        style={{
          "--career-accent": item.color,
        }}
        className={`career-card relative rounded-3xl border border-line bg-panel/90 p-6 sm:p-8 ${
          index % 2 === 0
            ? "md:col-start-1"
            : "md:col-start-2"
        }`}
      >

        <div className="mb-5 flex items-center justify-between gap-3">
          <span
            className="rounded-lg px-3 py-2 font-mono text-xs"
            style={{
              color: item.color,
              backgroundColor: item.color + "12",
            }}
          >
            {item.period}
          </span>

          <ArrowUpRight
            size={19}
            style={{ color: item.color }}
          />
        </div>

        <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-muted">
          {item.type === "experience"
            ? "PROFESSIONAL EXPERIENCE"
            : "EDUCATION"}
        </p>

        <h3 className="text-2xl font-bold text-bone">
          {item.title}
        </h3>

        <p
          className="mt-2 font-semibold"
          style={{ color: item.color }}
        >
          {item.organization}
        </p>

        <p className="mt-3 flex items-center gap-2 text-sm text-muted">
          <MapPin size={14} />
          {item.location}
        </p>

        {item.points.length > 0 && (
          <ul className="mt-6 space-y-3">
            {item.points.map(point => (
              <li
                key={point}
                className="flex items-start gap-3 text-sm leading-7 text-muted"
              >
                <span
                  className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />

                <span>{point}</span>
              </li>
            ))}
          </ul>
        )}

        {item.tags.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-5">
            {item.tags.map(tag => (
              <span
                key={tag}
                className="rounded-lg border border-line px-3 py-2 font-mono text-[10px] text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

              {item.certificate && (
          <a
            href={item.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-6 inline-flex items-center gap-2 text-xs"
          >
            <Award size={16} />
            View Experience Certificate
            <ArrowUpRight size={14} />
          </a>
        )}
</motion.article>

    </div>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);

  const reduced = useReducedMotion();
  const visible = useInView(timelineRef);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 45%"],
  });

  const progress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
  });

  return (
    <section
      id="experience"
      className="mx-auto max-w-7xl px-6 py-28"
    >

      <SectionHeading
        eyebrow="CAREER / PROFESSIONAL JOURNEY"
        title="Engineering My Future"
        subtitle="My professional experience, engineering education, and technical learning journey."
      />

      <div className="mb-12 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-panel/70 p-5">

        <div className="flex items-center gap-3">
          <Cpu className="text-acid" size={24} />

          <div>
            <p className="font-mono text-xs tracking-widest text-acid">
              CAREER CIRCUIT
            </p>

            <p className="mt-1 text-sm text-muted">
              Experience and education milestones
            </p>
          </div>
        </div>

        <span className="rounded-full border border-acid/20 bg-acid/5 px-4 py-2 font-mono text-xs text-acid">
          CONTINUOUS LEARNING
        </span>

      </div>

      <div
        ref={timelineRef}
        className={`career-timeline relative space-y-12 ${
          visible && !reduced ? "career-running" : ""
        }`}
      >

        <div
          className="career-track absolute bottom-0 top-0 w-[2px] overflow-hidden bg-line"
          aria-hidden="true"
        >
          <motion.div
            style={{ scaleY: reduced ? 1 : progress }}
            className="absolute inset-0 origin-top bg-gradient-to-b from-acid to-coral"
          />

          <div className="career-energy" />
        </div>

        {careerTimeline.map((item, index) => (
          <CareerCard
            key={item.id}
            item={item}
            index={index}
          />
        ))}

      </div>

      <div className="mt-24">

        <div className="mb-8 flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-acid/20 bg-acid/10 text-acid">
            <Award size={25} />
          </div>

          <div>
            <p className="font-mono text-xs tracking-widest text-acid">
              KNOWLEDGE EXPANSION
            </p>

            <h3 className="mt-1 text-2xl font-bold text-bone">
              Technical Training
            </h3>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">

          {technicalTraining.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduced ? false : {
                opacity: 0,
                y: 25,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                duration: reduced ? 0 : .5,
                delay: reduced ? 0 : index * .12,
              }}
              whileHover={reduced ? {} : { y: -6 }}
              className="rounded-2xl border border-line bg-panel/90 p-6 transition-colors hover:border-acid"
            >

              <Award
                className="mb-5 text-acid"
                size={28}
              />

              <p className="mb-3 font-mono text-[10px] uppercase tracking-wider text-coral">
                {item.category}
              </p>

              <h4 className="font-bold leading-7 text-bone">
                {item.title}
              </h4>

              <p className="mt-3 text-sm text-muted">
                {item.organization}
              </p>

                    {item.certificate && (
          <a
            href={item.certificate}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline mt-6 inline-flex items-center gap-2 text-xs"
          >
            <Award size={16} />
            View Experience Certificate
            <ArrowUpRight size={14} />
          </a>
        )}
</motion.article>
          ))}

        </div>

      </div>

    </section>
  );
}

