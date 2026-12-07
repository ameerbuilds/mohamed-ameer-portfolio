import { useRef } from "react";

import {
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaWhatsapp,
} from "react-icons/fa";

import {
  ArrowUp,
  ArrowUpRight,
} from "lucide-react";

import { profile } from "../data/profile.js";
import FooterNetwork from "./FooterNetwork.jsx";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const footerRef = useRef(null);
  const visible = useInView(footerRef);
  const reduced = useReducedMotion();

  const socials = [
    {
      label: "GitHub",
      icon: FaGithub,
      href: profile.github,
    },
    {
      label: "LinkedIn",
      icon: FaLinkedin,
      href: profile.linkedin,
    },
    {
      label: "Email",
      icon: FaEnvelope,
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
    },
    {
      label: "WhatsApp",
      icon: FaWhatsapp,
      href: `https://wa.me/${profile.whatsapp}`,
    },
  ];

  function scrollToTop(event) {
    event.preventDefault();

    window.scrollTo({
      top: 0,
      behavior: reduced ? "instant" : "smooth",
    });
  }

  return (
    <footer
      ref={footerRef}
      className="infrastructure-footer relative overflow-hidden border-t border-line bg-ink"
    >

      <div className="pointer-events-none absolute inset-0 grid-overlay opacity-30" />

      <div className="footer-ambient-glow" />

      <div className="relative mx-auto max-w-7xl px-6 pb-6 pt-10">

        <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-[10px] tracking-widest">

          <span className="text-acid">
            AMEER / INFRASTRUCTURE
          </span>

          <span className="flex items-center gap-2 text-acid">
            <span className="h-2 w-2 rounded-full bg-acid motion-safe:animate-pulse" />
            OPEN TO WORK
          </span>

        </div>

        <motion.div
          initial={reduced ? false : {
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: reduced ? 0 : .6,
          }}
          className="py-8 text-center"
        >

          <FooterNetwork running={visible} />

          <h2 className="mt-2 text-3xl font-black tracking-tight text-bone sm:text-4xl">
            Mohamed <span className="text-acid">Ameer</span>
          </h2>

          <p className="mt-3 font-mono text-xs tracking-wider text-muted sm:text-sm">
            LINUX / CLOUD / DEVOPS / AUTOMATION
          </p>

          <p className="mt-4 text-sm font-semibold text-acid">
            Build. Automate. Improve.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">

            {socials.map(social => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  title={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-magnetic
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-panel text-muted transition-colors hover:border-acid hover:text-acid"
                >
                  <Icon size={19} />
                </a>
              );
            })}

          </div>

          <a
            href="#contact"
            className="btn-outline mt-7 inline-flex items-center gap-2"
          >
            Let's Connect
            <ArrowUpRight size={16} />
          </a>

        </motion.div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-center gap-x-7 gap-y-4 border-y border-line py-6"
        >

          {navigation.map(link => (
            <a
              key={link.label}
              href={link.href}
              onClick={link.label === "Home" ? scrollToTop : undefined}
              className="footer-nav-link font-mono text-xs text-muted transition-colors hover:text-acid"
            >
              {link.label}
            </a>
          ))}

        </nav>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-6">

          <div>
            <p className="text-xs text-muted">
              &copy; {new Date().getFullYear()} Mohamed Ameer.
              All rights reserved.
            </p>

            <p className="mt-2 font-mono text-[9px] tracking-wider text-muted">
              ENGINEERED WITH REACT / VITE / FRAMER MOTION
            </p>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            data-magnetic
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-panel text-acid hover:border-acid"
          >
            <ArrowUp size={18} />
          </button>

        </div>

      </div>

    </footer>
  );
}


