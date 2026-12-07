import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";

import {
  motion,
  useReducedMotion,
} from "framer-motion";

import {
  Mail,
  ArrowUpRight,
  Send,
  Terminal,
  MapPin,
  Radio,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Copy,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
  FaWhatsapp,
} from "react-icons/fa";

import { profile } from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const emptyForm = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const MESSAGE_LIMIT = 2000;

function ContactCard({ item, index }) {
  const reduced = useReducedMotion();
  const Icon = item.icon;

  function handlePointer(event) {
    if (reduced || event.pointerType !== "mouse") return;

    const rect = event.currentTarget.getBoundingClientRect();

    event.currentTarget.style.setProperty(
      "--contact-x",
      `${event.clientX - rect.left}px`
    );

    event.currentTarget.style.setProperty(
      "--contact-y",
      `${event.clientY - rect.top}px`
    );
  }

  return (
    <motion.a
      href={item.href}
      target="_blank"
      rel="noopener noreferrer"
      initial={reduced ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: reduced ? 0 : .5,
        delay: reduced ? 0 : index * .08,
      }}
      whileHover={reduced ? {} : { y: -4 }}
      onPointerMove={handlePointer}
      className="communication-card relative min-w-0 overflow-hidden rounded-2xl border border-line bg-panel p-5"
      style={{ "--contact-accent": item.color }}
    >

      <div className="communication-spotlight" />

      <div className="relative">

        <div className="flex items-center justify-between">

          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl"
            style={{
              color: item.color,
              backgroundColor: `${item.color}15`,
            }}
          >
            <Icon size={23} />
          </div>

          <ArrowUpRight
            size={16}
            style={{ color: item.color }}
          />

        </div>

        <h3 className="mt-5 font-bold text-bone">
          {item.label}
        </h3>

        <p className="mt-2 break-words text-xs leading-6 text-muted">
          {item.description}
        </p>

      </div>

    </motion.a>
  );
}

export default function Contact() {
  const reduced = useReducedMotion();

  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const submitting = useRef(false);
  const formRef = useRef(null);

  const phone = String(profile.whatsapp || "").replace(/\D/g, "");

  const contacts = [
    {
      label: "Email",
      description: profile.email,
      icon: Mail,
      color: "#45F5B6",
      href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`,
    },
    {
      label: "LinkedIn",
      description: "Professional networking",
      icon: FaLinkedin,
      color: "#38BDF8",
      href: profile.linkedin,
    },
    {
      label: "GitHub",
      description: "Explore my engineering work",
      icon: FaGithub,
      color: "#C084FC",
      href: profile.github,
    },
    {
      label: "WhatsApp",
      description: "Start a conversation",
      icon: FaWhatsapp,
      color: "#45F5B6",
      href: `https://wa.me/${phone}`,
    },
  ];

  function update(field) {
    return event => {
      setForm(previous => ({
        ...previous,
        [field]: event.target.value,
      }));

      setErrors(previous => ({
        ...previous,
        [field]: "",
      }));

      setStatus("");
    };
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("Email address copied.");
    } catch {
      setCopyStatus("Unable to copy. Select the email address manually.");
    }
  }

  async function sendEmail(event) {
    event.preventDefault();

    if (submitting.current) return;

    setStatus("");

    const next = {};

    if (!form.name.trim()) {
      next.name = "Please enter your name.";
    }

    if (!EMAIL_RE.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }

    if (!form.subject.trim()) {
      next.subject = "Please enter a subject.";
    }

    if (form.message.trim().length < 10) {
      next.message = "Please enter at least 10 characters.";
    }

    if (form.message.length > MESSAGE_LIMIT) {
      next.message = "Your message is too long.";
    }

    setErrors(next);

    if (Object.keys(next).length > 0) {
      const first = Object.keys(next)[0];

      formRef.current?.querySelector(
        `[name="${first}"]`
      )?.focus();

      return;
    }

    if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY) {
      setStatus("error");
      return;
    }

    submitting.current = true;
    setLoading(true);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          from_name: form.name.trim(),
          from_email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          reply_to: form.email.trim(),
        },
        {
          publicKey: PUBLIC_KEY,
        }
      );

      setForm(emptyForm);
      setErrors({});
      setStatus("success");

    } catch {
      setStatus("error");

    } finally {
      submitting.current = false;
      setLoading(false);
    }
  }

  function openWhatsApp() {
    if (!phone) {
      setStatus("whatsapp-error");
      return;
    }

    const message = [
      "Hello Mohamed,",
      "",
      "I am contacting you through your portfolio.",
      "",
      `Name: ${form.name.trim() || "Not provided"}`,
      `Email: ${form.email.trim() || "Not provided"}`,
      `Subject: ${form.subject.trim() || "Not provided"}`,
      "",
      "Message:",
      form.message.trim() || "Hello!",
    ].join("\n");

    window.open(
      `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const fields = [
    {
      name: "name",
      label: "Your Name",
      placeholder: "Enter your name",
      type: "text",
      autoComplete: "name",
      maxLength: 100,
    },
    {
      name: "email",
      label: "Email Address",
      placeholder: "Enter your email address",
      type: "email",
      autoComplete: "email",
      maxLength: 254,
    },
    {
      name: "subject",
      label: "Subject",
      placeholder: "Job opportunity, collaboration...",
      type: "text",
      autoComplete: "off",
      maxLength: 150,
    },
  ];

  return (
    <section
      id="contact"
      className="mx-auto max-w-7xl px-6 py-24 md:py-28"
    >

      <SectionHeading
        eyebrow="COMMUNICATION / ESTABLISH CONNECTION"
        title="Let's Build Something Together."
        subtitle="Open to professional opportunities, technical discussions and meaningful collaborations."
      />

      <div className="grid items-start gap-6 lg:grid-cols-2">

        <div className="space-y-5">

          <div className="communication-status rounded-2xl border border-acid/20 bg-panel p-6">

            <div className="flex items-center gap-3">

              <Radio size={23} className="text-acid" />

              <span className="font-mono text-[10px] tracking-widest text-acid">
                CONNECTION AVAILABLE
              </span>

              <span className="ml-auto h-2 w-2 rounded-full bg-acid motion-safe:animate-pulse" />

            </div>

            <h3 className="mt-5 text-xl font-bold text-bone">
              Open to Full-Time Opportunities
            </h3>

            <p className="mt-3 text-sm leading-7 text-muted">
              Interested in Linux administration, cloud
              infrastructure and DevOps engineering roles.
            </p>

            <div className="mt-5 flex items-center gap-2 border-t border-line pt-4 text-xs text-muted">

              <MapPin size={16} className="text-acid" />

              {profile.location}

            </div>

          </div>

          <div className="grid grid-cols-2 gap-4">

            {contacts.map((item, index) => (
              <ContactCard
                key={item.label}
                item={item}
                index={index}
              />
            ))}

          </div>

          <div className="rounded-xl border border-line bg-panel/60 p-4">

            <button
              type="button"
              onClick={copyEmail}
              className="flex w-full items-center justify-between gap-3 text-sm text-muted hover:text-acid"
            >
              <span>Copy Email Address</span>
              <Copy size={17} />
            </button>

            <p
              role="status"
              className="mt-1 text-xs text-acid"
            >
              {copyStatus}
            </p>

          </div>

        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: reduced ? 0 : .6 }}
          className="overflow-hidden rounded-3xl border border-line bg-panel"
        >

          <div className="flex items-center justify-between border-b border-line bg-ink/60 p-5">

            <div className="flex items-center gap-3">

              <Terminal size={20} className="text-acid" />

              <span className="font-mono text-xs tracking-wider text-acid">
                MESSAGE TERMINAL
              </span>

            </div>

            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-400" />
              <span className="h-2 w-2 rounded-full bg-yellow-400" />
              <span className="h-2 w-2 rounded-full bg-acid" />
            </div>

          </div>

          <form
            ref={formRef}
            onSubmit={sendEmail}
            noValidate
            aria-busy={loading}
            className="space-y-5 p-5 sm:p-7"
          >

            {fields.map(field => (
              <div key={field.name}>

                <label
                  htmlFor={`contact-${field.name}`}
                  className="mb-2 block text-xs font-semibold text-bone"
                >
                  {field.label}
                </label>

                <input
                  id={`contact-${field.name}`}
                  name={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  maxLength={field.maxLength}
                  placeholder={field.placeholder}
                  value={form[field.name]}
                  onChange={update(field.name)}
                  disabled={loading}
                  required
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={
                    errors[field.name]
                      ? `error-${field.name}`
                      : undefined
                  }
                  className="communication-input"
                />

                {errors[field.name] && (
                  <p
                    id={`error-${field.name}`}
                    className="mt-2 text-xs text-red-400"
                  >
                    {errors[field.name]}
                  </p>
                )}

              </div>
            ))}

            <div>

              <label
                htmlFor="contact-message"
                className="mb-2 block text-xs font-semibold text-bone"
              >
                Your Message
              </label>

              <textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={MESSAGE_LIMIT}
                placeholder="Tell me about your opportunity..."
                value={form.message}
                onChange={update("message")}
                disabled={loading}
                required
                aria-invalid={!!errors.message}
                aria-describedby={
                  errors.message ? "error-message" : "message-count"
                }
                className="communication-input resize-y"
              />

              <div className="mt-2 flex justify-between gap-3">

                <p
                  id="error-message"
                  className="text-xs text-red-400"
                >
                  {errors.message}
                </p>

                <span
                  id="message-count"
                  className="font-mono text-[10px] text-muted"
                >
                  {form.message.length}/{MESSAGE_LIMIT}
                </span>

              </div>

            </div>

            {status && (
              <div
                role={status === "success" ? "status" : "alert"}
                className={`flex items-start gap-3 rounded-xl border p-4 text-sm ${
                  status === "success"
                    ? "border-acid/30 bg-acid/5 text-acid"
                    : "border-red-400/30 bg-red-400/5 text-red-400"
                }`}
              >

                {status === "success" ? (
                  <CheckCircle2 size={20} className="shrink-0" />
                ) : (
                  <AlertCircle size={20} className="shrink-0" />
                )}

                <span>
                  {status === "success"
                    ? "Message sent successfully. Thank you for reaching out!"
                    : status === "whatsapp-error"
                    ? "WhatsApp is currently unavailable. Please use email."
                    : "Unable to send your message. Please try again or contact me directly through email."}
                </span>

              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="btn-primary flex w-full items-center justify-center gap-3 disabled:cursor-not-allowed disabled:opacity-60"
            >

              {loading ? (
                <Loader2 size={18} className="motion-safe:animate-spin" />
              ) : (
                <Send size={18} />
              )}

              {loading ? "Sending Message..." : "Transmit Message"}

            </button>

            <button
              type="button"
              onClick={openWhatsApp}
              disabled={loading}
              className="btn-outline flex w-full items-center justify-center gap-3 disabled:opacity-60"
            >
              <FaWhatsapp size={19} />
              Continue via WhatsApp
            </button>

            <p className="text-center text-[11px] leading-5 text-muted">
              Your contact details are used to respond to your message.
              Email delivery is handled through EmailJS.
            </p>

          </form>

        </motion.div>

      </div>

    </section>
  );
}
