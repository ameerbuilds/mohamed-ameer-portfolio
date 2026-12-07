import { useState, useEffect, useRef } from "react";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Award,
  ArrowUpRight,
  Code2,
  BarChart3,
  Brain,
  ShieldCheck,
  GraduationCap,
  FileText,
  X,
  Download,
} from "lucide-react";

import { certifications } from "../data/certifications.js";
import SectionHeading from "./SectionHeading.jsx";

const appearances = [
  { icon: Code2, color: "#45F5B6", category: "FULL STACK" },
  { icon: BarChart3, color: "#FFB454", category: "DATA ANALYTICS" },
  { icon: Brain, color: "#38BDF8", category: "ARTIFICIAL INTELLIGENCE" },
  { icon: ShieldCheck, color: "#C084FC", category: "CYBERSECURITY" },
  { icon: GraduationCap, color: "#F472B6", category: "TECHNICAL DEVELOPMENT" },
];

function CertificateCard({ certificate, index, onPreview }) {
  const reduced = useReducedMotion();

  const appearance = appearances[index % appearances.length];
  const Icon = appearance.icon;

  function handlePointer(event) {
    if (reduced || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--cert-x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--cert-y",
      `${event.clientY - rect.top}px`
    );
  }

  return (
    <motion.article
      initial={reduced ? false : { opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduced ? 0 : .5,
        delay: reduced ? 0 : index * .08,
      }}
      whileHover={reduced ? {} : { y: -5 }}
      onPointerMove={handlePointer}
      className="credential-card relative flex min-w-0 flex-col overflow-hidden rounded-2xl border border-line bg-panel p-6"
      style={{ "--cert-accent": appearance.color }}
    >

      <div className="credential-spotlight" />

      <div className="relative flex flex-1 flex-col">

        <div className="flex items-center justify-between">

          <div
            className="credential-icon flex h-14 w-14 items-center justify-center rounded-xl"
            style={{
              color: appearance.color,
              backgroundColor: `${appearance.color}12`,
            }}
          >
            <Icon size={27} />
          </div>

          <span className="font-mono text-xs text-muted">
            CREDENTIAL / {String(index + 1).padStart(2, "0")}
          </span>

        </div>

        <p
          className="mt-6 font-mono text-[10px] tracking-widest"
          style={{ color: appearance.color }}
        >
          {appearance.category}
        </p>

        <h3 className="mt-3 text-xl font-bold leading-snug text-bone">
          {certificate.name}
        </h3>

        <p className="mt-2 flex items-center gap-2 text-xs text-muted">
          <Award size={15} style={{ color: appearance.color }} />
          {certificate.issuer}
        </p>

        <p className="mt-5 text-sm leading-7 text-muted">
          {certificate.description}
        </p>

        <div className="mb-6 mt-5 flex flex-wrap gap-2">

          {certificate.skills?.map(skill => (
            <span
              key={skill}
              className="rounded-md border border-line bg-ink px-2.5 py-1.5 font-mono text-[10px] text-muted"
            >
              {skill}
            </span>
          ))}

        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">

          <button
            type="button"
            onClick={() => onPreview(certificate)}
            className="btn-outline inline-flex items-center gap-2 text-xs"
          >
            <FileText size={15} />
            View Certificate
          </button>

          <a
            href={certificate.link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${certificate.name} in a new tab`}
            data-magnetic
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line text-acid hover:border-acid"
          >
            <ArrowUpRight size={17} />
          </a>

        </div>

      </div>

    </motion.article>
  );
}

function CertificatePreview({ certificate, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog.open) dialog.showModal();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      if (dialog.open) dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      onCancel={event => {
        event.preventDefault();
        onClose();
      }}
      aria-labelledby="certificate-preview-title"
      className="credential-dialog"
    >

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line p-5">

        <div>
          <p className="font-mono text-[10px] tracking-widest text-acid">
            CREDENTIAL VIEWER
          </p>

          <h3
            id="certificate-preview-title"
            className="mt-2 text-lg font-bold text-bone"
          >
            {certificate.name}
          </h3>

          <p className="mt-1 text-xs text-muted">
            {certificate.issuer}
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close certificate preview"
          className="rounded-lg border border-line p-2 text-muted hover:text-acid"
        >
          <X size={22} />
        </button>

      </div>

      <iframe
        src={certificate.link}
        title={`${certificate.name} certificate`}
        className="credential-pdf w-full border-0 bg-white"
      />

      <div className="flex flex-wrap justify-end gap-3 border-t border-line p-4">

        <a
          href={certificate.link}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline inline-flex items-center gap-2 text-xs"
        >
          Open PDF
          <ArrowUpRight size={15} />
        </a>

        <a
          href={certificate.link}
          download
          className="btn-primary inline-flex items-center gap-2 text-xs"
        >
          Download
          <Download size={15} />
        </a>

      </div>

    </dialog>
  );
}

export default function Certifications() {
  const [selected, setSelected] = useState(null);

  return (
    <section
      id="certifications"
      className="mx-auto max-w-7xl px-6 py-24 md:py-28"
    >

      <SectionHeading
        eyebrow="PROFESSIONAL CREDENTIALS"
        title="Knowledge. Validated."
        subtitle="Professional certifications and continuous technical learning."
      />

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-line bg-panel/60 p-4">

        <div className="flex items-center gap-3">
          <Award size={22} className="text-acid" />

          <span className="text-sm font-semibold text-bone">
            Credential Collection
          </span>
        </div>

        <span className="font-mono text-xs text-acid">
          {String(certifications.length).padStart(2, "0")} CERTIFICATES
        </span>

      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

        {certifications.map((certificate, index) => (
          <CertificateCard
            key={certificate.name}
            certificate={certificate}
            index={index}
            onPreview={setSelected}
          />
        ))}

      </div>

      {selected && (
        <CertificatePreview
          certificate={selected}
          onClose={() => setSelected(null)}
        />
      )}

    </section>
  );
}
