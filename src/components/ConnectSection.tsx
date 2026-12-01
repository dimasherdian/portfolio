import { useEffect, useState, type SyntheticEvent } from "react";
import { ArrowRight, ArrowUp, Check, Copy, Mail, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { PROFILE } from "../data/portfolioData";
import { SkillIcon } from "./SkillIcons";

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

const INPUT_STYLE = {
  backgroundColor: "var(--paper)",
  borderColor: "color-mix(in srgb, var(--line) 80%, transparent)",
  color: "var(--ink)",
};

export function ConnectSection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [lastSubmitAt, setLastSubmitAt] = useState(0);
  const [messageCopied, setMessageCopied] = useState(false);

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modalOpen]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const buildFormattedBody = () => {
    return `Hi Dimas,\n\n${message.trim()}\n\n--\nFrom: ${name.trim()} (${senderEmail.trim()})`;
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");

    // Honeypot anti-spam trap
    if (honeypot.trim().length > 0) {
      setSubmitted(true);
      return;
    }

    const now = Date.now();
    if (now - lastSubmitAt < 10_000) {
      setErrorMsg("Please wait a few seconds before sending another message.");
      return;
    }

    if (!name.trim() || !senderEmail.trim() || !subject.trim() || !message.trim()) {
      setErrorMsg("Please fill out all required fields.");
      return;
    }

    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(buildFormattedBody())}`;

    setLastSubmitAt(now);
    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${PROFILE.email}\nSubject: ${subject.trim()}\n\n${buildFormattedBody()}`
      );
      setMessageCopied(true);
      window.setTimeout(() => setMessageCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  const resetForm = () => {
    setName("");
    setSenderEmail("");
    setSubject("");
    setMessage("");
    setHoneypot("");
    setErrorMsg("");
    setSubmitted(false);
  };

  return (
    <>
      <motion.section
        id="connect"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="scroll-mt-24 border-t py-16"
        style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
      >
        {/* Top row: Let's connect + Contact -> */}
        <div className="flex items-baseline justify-between gap-4">
          <h2
            className="text-3xl sm:text-[2.15rem]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "0.01em",
              lineHeight: 1.15,
              color: "var(--ink)",
            }}
          >
            Let&apos;s connect
          </h2>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-1.5 text-sm transition-colors hover:underline"
            style={{ color: "var(--brand)", fontWeight: 500 }}
          >
            Contact <ArrowRight size={14} />
          </button>
        </div>

        {/* Email row with Copy button */}
        <div className="mt-7 flex flex-wrap items-center gap-2.5 text-[0.98rem]">
          <Mail size={16} style={{ color: "var(--ink-muted)" }} aria-hidden="true" />
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setModalOpen(true);
            }}
            className="break-all text-left underline underline-offset-4 transition-colors"
            style={{ color: "var(--ink)" }}
          >
            {PROFILE.email}
          </button>
          <button
            type="button"
            onClick={handleCopyEmail}
            aria-label="Copy email address"
            title={emailCopied ? "Copied!" : "Copy email"}
            className="inline-flex h-7 w-7 items-center justify-center rounded-sm border transition-colors"
            style={{
              borderColor: "color-mix(in srgb, var(--line) 65%, transparent)",
              color: emailCopied ? "var(--brand)" : "var(--ink-muted)",
              backgroundColor: "var(--paper-light)",
            }}
          >
            {emailCopied ? <Check size={13} /> : <Copy size={13} />}
          </button>
        </div>

        {/* Social links row */}
        <div className="mt-5 flex flex-wrap items-center gap-6 text-sm">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 no-underline hover:underline"
            style={{ color: "var(--ink-muted)" }}
          >
            <SkillIcon name="GitHub" />
            <span>{PROFILE.githubHandle}</span>
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 no-underline hover:underline"
            style={{ color: "var(--ink-muted)" }}
          >
            <LinkedInIcon />
            <span>{PROFILE.linkedinHandle}</span>
          </a>
        </div>

        {/* Bottom colophon footer */}
        <footer
          className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t pt-6 text-xs"
          style={{
            borderColor: "color-mix(in srgb, var(--line) 45%, transparent)",
            color: "var(--ink-muted)",
          }}
        >
          <p>© {new Date().getFullYear()} {PROFILE.fullName}</p>
          <div className="flex items-center gap-5 uppercase tracking-[0.12em]">
            <a href="/Project" className="no-underline hover:underline" style={{ color: "var(--ink-muted)" }}>
              Projects
            </a>
            <a href="/CV" className="no-underline hover:underline" style={{ color: "var(--ink-muted)" }}>
              CV
            </a>
            <a
              href="#hero"
              className="inline-flex items-center gap-1 no-underline hover:underline"
              style={{ color: "var(--ink-muted)" }}
            >
              Top <ArrowUp size={12} />
            </a>
          </div>
        </footer>
      </motion.section>

      {/* Contact Pop-up Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(20, 18, 15, 0.58)", backdropFilter: "blur(3px)" }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setModalOpen(false);
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="relative w-full max-w-lg rounded-md border p-6 sm:p-8"
              style={{
                backgroundColor: "var(--paper-light)",
                borderColor: "var(--line)",
                boxShadow: "var(--paper-shadow)",
                color: "var(--ink)",
              }}
            >
              {/* Modal header */}
              <div className="mb-5 flex items-start justify-between gap-4">
                <div>
                  <h3
                    id="contact-modal-title"
                    className="text-2xl sm:text-[1.75rem]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--ink)" }}
                  >
                    Send a Message
                  </h3>
                  <p className="mt-1 text-sm" style={{ color: "var(--ink-muted)" }}>
                    Drop a note directly to my inbox.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  aria-label="Close contact form"
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-colors"
                  style={{
                    borderColor: "color-mix(in srgb, var(--line) 75%, transparent)",
                    color: "var(--ink-muted)",
                    backgroundColor: "var(--paper)",
                  }}
                >
                  <X size={16} />
                </button>
              </div>

              {submitted ? (
                <div className="space-y-4 py-4">
                  <div
                    className="rounded-sm border p-4 text-sm leading-relaxed"
                    style={{
                      backgroundColor: "var(--paper)",
                      borderColor: "color-mix(in srgb, var(--brand) 40%, var(--line))",
                      color: "var(--ink)",
                    }}
                  >
                    <p className="font-semibold" style={{ color: "var(--brand)" }}>
                      Mail client opened for {PROFILE.email}
                    </p>
                    <p className="mt-1" style={{ color: "var(--ink-muted)" }}>
                      If your email app did not open automatically, you can copy the formatted message below and send it directly.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="inline-flex items-center gap-2 rounded-sm border px-4 py-2 text-sm font-medium transition-colors"
                      style={{
                        backgroundColor: "var(--paper)",
                        borderColor: "var(--line)",
                        color: "var(--ink)",
                      }}
                    >
                      {messageCopied ? <Check size={14} /> : <Copy size={14} />}
                      {messageCopied ? "Copied!" : "Copy message"}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="rounded-sm px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                      style={{ backgroundColor: "var(--brand)", color: "var(--paper-light)" }}
                    >
                      Write another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Recipient (Read-only) */}
                  <div>
                    <label
                      htmlFor="contact-to"
                      className="mb-1 block text-xs uppercase tracking-[0.14em]"
                      style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)", fontWeight: 600 }}
                    >
                      To
                    </label>
                    <input
                      id="contact-to"
                      type="text"
                      readOnly
                      value={`${PROFILE.fullName} <${PROFILE.email}>`}
                      className="w-full rounded-sm border px-3.5 py-2 text-sm opacity-85 outline-none"
                      style={INPUT_STYLE}
                    />
                  </div>

                  {/* Honeypot field (hidden from humans) */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input
                      id="contact-website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1 block text-xs uppercase tracking-[0.14em]"
                        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)", fontWeight: 600 }}
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        maxLength={100}
                        placeholder="Jane Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full rounded-sm border px-3.5 py-2 text-sm outline-none focus:border-[var(--brand)]"
                        style={INPUT_STYLE}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1 block text-xs uppercase tracking-[0.14em]"
                        style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)", fontWeight: 600 }}
                      >
                        Your Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        maxLength={150}
                        placeholder="jane@example.com"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        className="w-full rounded-sm border px-3.5 py-2 text-sm outline-none focus:border-[var(--brand)]"
                        style={INPUT_STYLE}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1 block text-xs uppercase tracking-[0.14em]"
                      style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)", fontWeight: 600 }}
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      maxLength={150}
                      placeholder="Project inquiry or collaboration"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full rounded-sm border px-3.5 py-2 text-sm outline-none focus:border-[var(--brand)]"
                      style={INPUT_STYLE}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1 block text-xs uppercase tracking-[0.14em]"
                      style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)", fontWeight: 600 }}
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      maxLength={2000}
                      placeholder="Write your message here..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full resize-none rounded-sm border px-3.5 py-2 text-sm outline-none focus:border-[var(--brand)]"
                      style={INPUT_STYLE}
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-xs" style={{ color: "var(--accent-2)" }}>
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-1">
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="rounded-sm border px-4 py-2 text-sm transition-colors"
                      style={{
                        borderColor: "var(--line)",
                        color: "var(--ink-muted)",
                        backgroundColor: "transparent",
                      }}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-sm px-5 py-2 text-sm font-medium transition-opacity hover:opacity-90"
                      style={{
                        backgroundColor: "var(--brand)",
                        color: "var(--paper-light)",
                      }}
                    >
                      <Send size={14} />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

