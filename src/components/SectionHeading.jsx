import {
  motion,
  useReducedMotion,
} from "framer-motion";

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
}) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      initial={reduced ? false : {
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: reduced ? 0 : .5 }}
      className="mb-10 md:mb-14"
    >

      <div className="mb-4 flex items-center gap-2.5 font-mono text-xs uppercase tracking-[2px] text-coral">

        <span className="h-px w-6 bg-coral" />

        {eyebrow}

      </div>

      <h2 className="mb-3 font-display text-[clamp(28px,4vw,42px)] font-semibold tracking-tight text-bone">
        {title}
      </h2>

      {subtitle && (
        <p className="max-w-2xl text-[15px] leading-7 text-muted">
          {subtitle}
        </p>
      )}

    </motion.div>
  );
}
