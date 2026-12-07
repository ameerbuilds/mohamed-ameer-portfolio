import { useState, useRef } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import {
  FileText,
  Download,
  Eye,
  ArrowUpRight,
  CheckCircle2,
  ScanLine,
  X,
} from "lucide-react";

import { profile } from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

const highlights = [
  "Technical Skills",
  "Professional Experience",
  "Engineering Projects",
  "Education & Training",
];

function ResumeVisual({ running }) {
  return (
    <div className="resume-visual relative flex min-h-[320px] items-center justify-center overflow-hidden rounded-2xl border border-line bg-ink">

      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-50" />

      <svg
        viewBox="0 0 320 280"
        className="relative w-full max-w-[340px]"
        aria-hidden="true"
      >

        <rect
          x="83"
          y="20"
          width="154"
          height="240"
          rx="10"
          fill="#141E28"
          stroke="#45F5B6"
          strokeOpacity=".6"
        />

        <path
          d="M68 45 V8 H105 M215 8 H252 V45 M68 235 V272 H105 M215 272 H252 V235"
          fill="none"
          stroke="#45F5B6"
          strokeWidth="2"
        />

        <rect
          x="98"
          y="36"
          width="40"
          height="40"
          rx="7"
          fill="#090E14"
          stroke="#45F5B6"
        />

        <text
          x="118"
          y="61"
          textAnchor="middle"
          fill="#45F5B6"
          fontSize="16"
          fontWeight="bold"
        >
          MA
        </text>

        <rect
          x="149"
          y="44"
          width="72"
          height="7"
          rx="3"
          fill="#45F5B6"
        />

        <rect
          x="149"
          y="59"
          width="53"
          height="4"
          rx="2"
          fill="#A8B8C7"
        />

        {[95, 146, 197].map(y => (
          <g key={y}>

            <rect
              x="98"
              y={y}
              width="48"
              height="5"
              rx="2"
              fill="#38BDF8"
            />

            {[13, 22, 31].map((offset, index) => (
              <rect
                key={offset}
                x="98"
                y={y + offset}
                width={index === 2 ? 83 : 123}
                height="3"
                rx="1"
                fill="#A8B8C7"
                opacity=".35"
              />
            ))}

          </g>
        ))}

        {running && (
          <rect
            x="83"
            y="20"
            width="154"
            height="2"
            fill="#45F5B6"
            className="resume-svg-scan"
          />
        )}

      </svg>

      <span className="absolute bottom-4 left-4 font-mono text-[9px] tracking-widest text-muted">
        DOCUMENT VISUALIZATION
      </span>

      <ScanLine
        size={18}
        className="absolute right-4 top-4 text-acid"
      />

    </div>
  );
}

export default function Resume() {
  const [preview, setPreview] = useState(false);

  const sectionRef = useRef(null);
  const visible = useInView(sectionRef);
  const reduced = useReducedMotion();

  const resumePath = profile.resume;

  return (
    <section
      id="resume"
      ref={sectionRef}
      className="mx-auto max-w-7xl px-6 py-24 md:py-28"
    >

      <SectionHeading
        eyebrow="PROFESSIONAL PROFILE / RESUME"
        title="My Experience. In One Document."
        subtitle="Explore my professional background, technical skills, education and engineering projects."
      />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : .6 }}
        className="resume-panel grid items-center gap-8 rounded-3xl border border-line bg-panel p-6 sm:p-9 lg:grid-cols-2"
      >

        <div>

          <div className="mb-6 flex flex-wrap items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-acid/30 bg-ink text-acid">
              <FileText size={32} />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-bone">
                {profile.name}
              </h3>

              <p className="mt-1 font-mono text-xs tracking-wider text-acid">
                PROFESSIONAL RESUME
              </p>

              <p className="mt-2 text-xs text-muted">
                PDF Document
              </p>
            </div>

          </div>

          <p className="text-sm leading-7 text-muted">
            A consolidated overview of my engineering education,
            Linux administration, AWS cloud training, DevOps skills,
            professional experience and practical projects.
          </p>

          <div className="my-7 grid gap-3 sm:grid-cols-2">

            {highlights.map(item => (
              <div
                key={item}
                className="flex items-center gap-3 rounded-xl border border-line bg-ink/60 p-3"
              >
                <CheckCircle2
                  size={17}
                  className="shrink-0 text-acid"
                />

                <span className="text-xs text-muted">
                  {item}
                </span>
              </div>
            ))}

          </div>

          <div className="flex flex-wrap gap-3">

            <a
              href={resumePath}
              download="Mohamed_Ameer_Resume.pdf"
              className="btn-primary inline-flex items-center gap-2"
            >
              <Download size={18} />
              Download Resume
            </a>

            <button
              type="button"
              onClick={() => setPreview(value => !value)}
              aria-expanded={preview}
              aria-controls="resume-preview"
              className="btn-outline inline-flex items-center gap-2"
            >
              {preview ? <X size={18} /> : <Eye size={18} />}

              {preview ? "Close Preview" : "Preview Resume"}
            </button>

          </div>

          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 text-xs text-acid hover:underline"
          >
            Open PDF in New Tab
            <ArrowUpRight size={14} />
          </a>

        </div>

        <ResumeVisual running={visible && !reduced} />

      </motion.div>

      <div id="resume-preview">

        {preview && (
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : .4 }}
            className="mt-6 overflow-hidden rounded-2xl border border-line bg-panel"
          >

            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">

              <div className="flex items-center gap-3">
                <FileText size={20} className="text-acid" />

                <span className="font-semibold text-bone">
                  Resume Preview
                </span>
              </div>

              <button
                type="button"
                onClick={() => setPreview(false)}
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-acid"
              >
                <X size={18} />
                Close
              </button>

            </div>

            <iframe
              src={`${resumePath}#toolbar=1&view=FitH`}
              title="Mohamed Ameer Professional Resume"
              loading="lazy"
              className="resume-pdf block w-full border-0 bg-white"
            />

            <div className="p-4 text-center text-xs text-muted">

              Preview not displaying?{" "}

              <a
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="text-acid hover:underline"
              >
                Open the original PDF.
              </a>

            </div>

          </motion.div>
        )}

      </div>

    </section>
  );
}
