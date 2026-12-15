import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Server,
  Code2,
  Download,
  Eye,
  FileText,
  ShieldCheck,
  X
} from "lucide-react";

import SectionHeading from "./SectionHeading.jsx";

const resumes = [
  {
    id: "devops",
    title: "DevOps & Cloud Engineer",
    label: "DEVOPS / INFRASTRUCTURE",
    description:
      "Linux administration, AWS cloud, Docker, CI/CD, monitoring and infrastructure automation.",
    skills: [
      "Linux", "AWS", "Docker",
      "CI/CD", "Terraform", "Monitoring"
    ],
    icon: Server,
    accent: "#45F5B6",
    pdf: "/resumes/devops.pdf",
    image: "/resumes/devops.png"
  },
  {
    id: "fullstack",
    title: "MERN Full Stack Developer",
    label: "FULL STACK / DEVELOPMENT",
    description:
      "Full stack application development, REST APIs, authentication, databases and deployment.",
    skills: [
      "React", "Node.js", "Express.js",
      "MongoDB", "JavaScript", "REST APIs"
    ],
    icon: Code2,
    accent: "#38BDF8",
    pdf: "/resumes/fullstack.pdf",
    image: "/resumes/fullstack.png"
  }
];

export default function Resume() {
  const [selected, setSelected] = useState(null);
  const [imageError, setImageError] = useState(false);
  const reduced = useReducedMotion();

  const active = resumes.find(item => item.id === selected);

  function togglePreview(id) {
    setImageError(false);
    setSelected(current => current === id ? null : id);
  }

  return (
    <section
      id="resume"
      className="mx-auto max-w-7xl px-6 py-24 md:py-28"
    >
      <SectionHeading
        eyebrow="PROFESSIONAL PROFILE / RESUME"
        title="My Professional Resumes."
        subtitle="Choose the professional profile relevant to your hiring requirements."
      />

      <div className="grid gap-5 lg:grid-cols-2">
        {resumes.map((item, index) => {
          const Icon = item.icon;
          const isActive = selected === item.id;

          return (
            <motion.article
              key={item.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: reduced ? 0 : 0.45,
                delay: reduced ? 0 : index * 0.1
              }}
              className="resume-panel resume-profile-card flex flex-col rounded-3xl border border-line p-6 sm:p-8"
              style={{ "--resume-accent": item.accent }}
            >
              <div className="mb-6 flex items-center justify-between">
                <div
                  className="flex h-14 w-14 items-center justify-center rounded-2xl border bg-ink"
                  style={{
                    color: item.accent,
                    borderColor: `${item.accent}40`
                  }}
                >
                  <Icon size={28} />
                </div>

                <span className="flex items-center gap-2 font-mono text-[10px] text-muted">
                  <FileText size={14} />
                  PDF DOCUMENT
                </span>
              </div>

              <p
                className="font-mono text-[10px] tracking-widest"
                style={{ color: item.accent }}
              >
                {item.label}
              </p>

              <h3 className="mt-3 text-xl font-bold text-bone sm:text-2xl">
                {item.title}
              </h3>

              <p className="mt-4 text-sm leading-7 text-muted">
                {item.description}
              </p>

              <div className="my-6 flex flex-wrap gap-2">
                {item.skills.map(skill => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-ink px-3 py-1.5 font-mono text-[10px] text-muted"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              <div className="mt-auto flex flex-wrap gap-3 border-t border-line pt-6">
                <a
                  href={item.pdf}
                  download="Mohamed_Ameer_Resume.pdf"
                  aria-label={`Download ${item.title} resume`}
                  className="btn-primary inline-flex items-center justify-center gap-2 text-sm"
                >
                  <Download size={17} />
                  Download PDF
                </a>

                <button
                  type="button"
                  onClick={() => togglePreview(item.id)}
                  aria-expanded={isActive}
                  aria-controls="resume-preview"
                  aria-label={`${isActive ? "Close" : "Preview"} ${item.title} resume`}
                  className="btn-outline inline-flex items-center justify-center gap-2 text-sm"
                >
                  {isActive ? <X size={17} /> : <Eye size={17} />}
                  {isActive ? "Close Preview" : "Preview"}
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>

      <div id="resume-preview">
        {active && (
          <motion.div
            key={active.id}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-acid" />
                <span className="text-sm font-semibold text-bone">
                  {active.title} - Resume Preview
                </span>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-acid"
              >
                <X size={17} />
                Close
              </button>
            </div>

            <div className="resume-preview-surface">
              {imageError ? (
                <div className="p-8 text-center text-muted">
                  <p>Preview is temporarily unavailable.</p>
                  <a
                    href={active.pdf}
                    download="Mohamed_Ameer_Resume.pdf"
                    className="mt-4 inline-block text-acid underline"
                  >
                    Download the original PDF
                  </a>
                </div>
              ) : (
                <img
                  src={active.image}
                  alt={`${active.title} resume document`}
                  className="resume-preview-image"
                  onError={() => setImageError(true)}
                  decoding="async"
                />
              )}
            </div>
          </motion.div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs text-muted">
        <ShieldCheck size={16} className="text-acid" />
        Original PDF documents with responsive previews
      </div>
    </section>
  );
}