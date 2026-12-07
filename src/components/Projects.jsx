import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { projects } from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import DockerArchitecture from "./DockerArchitecture.jsx";

function ProjectCard({ project, index }) {
  const reduced = useReducedMotion();

  function handlePointer(event) {
    if (reduced || event.pointerType === "touch") return;

    const rect = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--mouse-x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--mouse-y",
      `${event.clientY - rect.top}px`
    );
  }

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: reduced ? 0 : 0.6, delay: reduced ? 0 : index * 0.08 }}
      onPointerMove={handlePointer}
      className={`project-spotlight group relative overflow-hidden rounded-3xl border border-line bg-panel/90 backdrop-blur-xl transition-colors hover:border-acid/60 ${
        project.featured ? "lg:col-span-2" : ""
      }`}
    >
      <div className="relative z-10">

        {project.featured ? (
          <div className="grid items-center lg:grid-cols-2">
            <DockerArchitecture />

            <div className="p-7 sm:p-10">
              <span className="mb-5 inline-flex rounded-full border border-acid/30 bg-acid/10 px-4 py-2 font-mono text-xs text-acid">
                FEATURED PROJECT
              </span>

              <p className="mb-3 font-mono text-xs tracking-widest text-coral">
                {project.category}
              </p>

              <h3 className="mb-5 text-3xl font-bold sm:text-4xl">
                {project.name}
              </h3>

              <p className="mb-7 leading-7 text-muted">
                {project.description}
              </p>

              <TechStack stack={project.stack} />

              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-8 inline-flex items-center gap-3"
              >
                Explore Live Project
                <ArrowUpRight size={19} />
              </a>
            </div>
          </div>
        ) : (
          <>
            <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-line bg-ink/70">
              <div className="absolute inset-0 grid-overlay" />

              <motion.span
                whileHover={reduced ? {} : { scale: 1.15, rotate: -5 }}
                className="relative text-6xl"
              >
                {project.icon}
              </motion.span>

              <span className="absolute left-5 top-5 font-mono text-xs text-acid">
                PROJECT / {String(index + 1).padStart(2, "0")}
              </span>

              <Layers
                size={18}
                className="absolute right-5 top-5 text-faint"
              />
            </div>

            <div className="p-7">
              <h3 className="mb-4 text-2xl font-bold">
                {project.name}
              </h3>

              <p className="mb-6 leading-7 text-muted">
                {project.description}
              </p>

              <TechStack stack={project.stack} />
            </div>
          </>
        )}
      </div>
    </motion.article>
  );
}

function TechStack({ stack }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-acid/15 bg-acid/5 px-3 py-2 font-mono text-xs text-acid transition-colors hover:border-acid/60"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="mx-auto max-w-7xl px-6 py-28"
    >
      <SectionHeading
        eyebrow="PROJECTS / 01"
        title="Engineering in Action"
        subtitle="Practical projects across containerization, Linux administration, infrastructure, deployment, and application development."
      />

      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
