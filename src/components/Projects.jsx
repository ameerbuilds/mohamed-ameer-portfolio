import { useRef } from "react";

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowUpRight,
  Layers,
  FolderGit2,
} from "lucide-react";

import { projects } from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import DockerArchitecture from "./DockerArchitecture.jsx";
import ProjectVisual from "./ProjectVisual.jsx";
import OpsDeskArchitecture from "./OpsDeskArchitecture.jsx";

function TechStack({ stack }) {
  return (
    <div className="flex flex-wrap gap-2">
      {stack.map(tech => (
        <span
          key={tech}
          className="rounded-lg border border-line bg-acid/5 px-3 py-2 font-mono text-xs text-muted"
        >
          {tech}
        </span>
      ))}
    </div>
  );
}

function ProjectCard({ project, index, total }) {
  const reduced = useReducedMotion();

  const cardRef = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 150,
    damping: 20,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 150,
    damping: 20,
  });

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "start 20%"],
  });

  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [.96, 1]
  );

  function handlePointer(event) {
    if (reduced || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    rotateY.set((x / rect.width - .5) * 4);
    rotateX.set((.5 - y / rect.height) * 4);

    event.currentTarget.style.setProperty("--mouse-x", `${x}px`);
    event.currentTarget.style.setProperty("--mouse-y", `${y}px`);
  }

  function resetPointer() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      ref={cardRef}
      className="cinematic-project-stack"
      style={{
        "--stack-offset": `${index * 12}px`,
        zIndex: index + 1,
      }}
    >

      <motion.article
        style={{
          scale: reduced ? 1 : scale,
          rotateX: reduced ? 0 : smoothX,
          rotateY: reduced ? 0 : smoothY,
          transformPerspective: 1600,
        }}
        onPointerMove={handlePointer}
        onPointerLeave={resetPointer}
        className="cinematic-project-card project-spotlight relative overflow-hidden rounded-3xl border border-line bg-panel shadow-2xl"
      >

        <div className="relative z-10">

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 sm:px-8">

            <div className="flex items-center gap-3">

              <FolderGit2 size={18} className="text-acid" />

              <span className="font-mono text-xs tracking-widest text-acid">
                PROJECT / {String(index + 1).padStart(2, "0")}
              </span>

            </div>

            <span className="font-mono text-xs text-muted">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>

          </div>

          <div className="grid items-center gap-6 p-6 sm:p-8 lg:grid-cols-2 lg:gap-10">

            <div className="min-w-0">

              {project.name.startsWith("OpsDesk") ? (
                <OpsDeskArchitecture />
              ) : project.featured ? (
                <DockerArchitecture />
              ) : (
                <ProjectVisual name={project.name} />
              )}

            </div>

            <div className="min-w-0">

              {project.featured && (
                <span className="mb-4 inline-flex rounded-full border border-acid/30 bg-acid/10 px-4 py-2 font-mono text-xs text-acid">
                  FEATURED PROJECT
                </span>
              )}

              <p className="mb-3 font-mono text-xs tracking-widest text-coral">
                {project.category || "TECHNICAL PROJECT"}
              </p>

              <h3 className="mb-4 text-2xl font-bold leading-tight text-bone sm:text-3xl">
                {project.name}
              </h3>

              <p className="mb-6 leading-7 text-muted">
                {project.description}
              </p>

              <TechStack stack={project.stack} />

              {project.availability && (
                <p className="mt-5 font-mono text-xs text-acid">
                  {project.availability}
                </p>
              )}

              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-7 inline-flex items-center gap-3"
                >
                  Explore Live Project
                  <ArrowUpRight size={18} />
                </a>
              )}

            </div>

          </div>

        </div>

      </motion.article>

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
        eyebrow="PROJECTS / ENGINEERING PORTFOLIO"
        title="Engineering in Action"
        subtitle="Explore my practical projects across containerization, Linux infrastructure, system migration, web development, and programming."
      />

      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-panel/80 p-5">

        <div className="flex items-center gap-3">

          <Layers className="text-acid" size={24} />

          <div>
            <p className="font-mono text-xs tracking-widest text-acid">
              PROJECT ARCHIVE
            </p>

            <p className="mt-1 text-sm text-muted">
              {projects.length} technical projects
            </p>
          </div>

        </div>

        <span className="font-mono text-xs text-muted">
          SCROLL TO EXPLORE
        </span>

      </div>

      <div className="cinematic-project-deck">

        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            total={projects.length}
          />
        ))}

      </div>

      <div className="mt-10 flex items-center justify-center gap-3 font-mono text-xs text-muted">

        <span className="h-2 w-2 rounded-full bg-acid" />

        END OF PROJECT ARCHIVE

      </div>

    </section>
  );
}
