import { motion, useReducedMotion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Terminal as TerminalIcon } from "lucide-react";
import { FaGithub, FaLinkedin, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { profile } from "../data/profile.js";
import Terminal from "./Terminal.jsx";
import InfrastructureNetwork from "./InfrastructureNetwork.jsx";

export default function Hero() {
  const reduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [showTerminal, setShowTerminal] = useState(false);

  useEffect(() => {
    if (reduced) return;

    const timer = setInterval(() => {
      setRoleIndex(index => (index + 1) % profile.roles.length);
    }, 3200);

    return () => clearInterval(timer);
  }, [reduced]);

  const techStack = [
    "Red Hat Linux",
    "AWS",
    "Docker",
    "Git & GitHub",
    "CI/CD",
    "React",
    "RHEL Migration",
  ];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-36"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">

        <div className="min-w-0">

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-acid/20 bg-acid/5 px-4 py-2 font-mono text-xs text-acid"
          >
            <span className="h-2 w-2 rounded-full bg-acid motion-safe:animate-pulse" />
            OPEN TO OPPORTUNITIES
          </motion.div>

          <p className="mb-4 font-mono text-xs tracking-[.25em] text-muted">
            HELLO, WORLD. I AM
          </p>

          <h1 className="mb-5 text-[clamp(3rem,6vw,5.4rem)] font-black leading-[1.05] tracking-tight">
            {["Mohamed", "Ameer"].map((word, index) => (
              <span key={word} className="block overflow-hidden pb-2">
                <motion.span
                  initial={reduced ? false : { y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{
                    duration: reduced ? 0 : .85,
                    delay: reduced ? 0 : .15 + index * .18,
                    ease: [.22, 1, .36, 1]
                  }}
                  className={`block ${index === 1 ? "text-gradient" : ""}`}
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="relative mb-5 flex min-h-[72px] items-center overflow-hidden sm:min-h-[48px]">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? {} : { opacity: 0, y: -20 }}
                transition={{ duration: reduced ? 0 : .35 }}
                className="text-xl font-semibold text-acid sm:text-2xl"
              >
                {profile.roles[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="mb-5 font-mono text-sm tracking-wider text-coral">
            BUILD. DEPLOY. AUTOMATE.
          </p>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: reduced ? 0 : .5 }}
            className="max-w-xl leading-8 text-muted"
          >
            Information Science and Engineering graduate with hands-on
            project experience in Linux administration, AWS cloud
            infrastructure, CI/CD workflows, and application deployment.
            Interested in infrastructure reliability, troubleshooting,
            automation, and practical DevOps engineering.
          </motion.p>

          <div className="mt-7 flex flex-wrap gap-2">
            {techStack.map((tech, index) => (
              <motion.span
                key={tech}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduced ? 0 : .6 + index * .06 }}
                whileHover={reduced ? {} : { y: -4 }}
                className="rounded-full border border-line bg-panel px-4 py-2 font-mono text-xs text-muted hover:border-acid hover:text-acid"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary inline-flex items-center gap-2">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline inline-flex items-center gap-2"
            >
              Resume
              <Download size={17} />
            </a>
          </div>

          <div className="mt-8 flex items-center gap-5 text-xl">
            {[
              { href: profile.github, label: "GitHub", Icon: FaGithub },
              { href: profile.linkedin, label: "LinkedIn", Icon: FaLinkedin },
              { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`, label: "Email", Icon: FaEnvelope },
              { href: `https://wa.me/${profile.whatsapp}`, label: "WhatsApp", Icon: FaWhatsapp },
            ].map(({ href, label, Icon }) => (
              <motion.a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={reduced ? {} : { y: -4, scale: 1.15 }}
                className="text-muted hover:text-acid"
              >
                <Icon />
              </motion.a>
            ))}
          </div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, scale: .96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduced ? 0 : .8, delay: reduced ? 0 : .3 }}
          className="min-w-0"
        >
          <div className="mb-4 flex flex-wrap gap-2 rounded-2xl border border-line bg-panel/70 p-2">
            <button
              onClick={() => setShowTerminal(false)}
              aria-pressed={!showTerminal}
              className={`flex-1 rounded-xl px-4 py-3 font-mono text-xs transition-colors ${
                !showTerminal ? "bg-acid text-ink" : "text-muted hover:text-acid"
              }`}
            >
              Infrastructure
            </button>

            <button
              onClick={() => setShowTerminal(true)}
              aria-pressed={showTerminal}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 font-mono text-xs transition-colors ${
                showTerminal ? "bg-acid text-ink" : "text-muted hover:text-acid"
              }`}
            >
              <TerminalIcon size={15} />
              Terminal
            </button>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={showTerminal ? "terminal" : "network"}
              initial={reduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? {} : { opacity: 0, y: -8 }}
              transition={{ duration: reduced ? 0 : .25 }}
            >
              {showTerminal ? <Terminal /> : <InfrastructureNetwork />}
            </motion.div>
          </AnimatePresence>

          <div className="mt-5 flex flex-wrap justify-between gap-3 font-mono text-[10px] tracking-widest text-faint">
            <span>PORTFOLIO / INFRASTRUCTURE</span>
            <span>ENGINEERED WITH REACT</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}


