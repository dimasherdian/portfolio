import { useState, useEffect } from "react";
import { ArrowUpRight, ArrowRight, Github, Linkedin, Twitter, Menu, X } from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ImageWithFallback } from "./ImageWithFallback";

/* ─── Shared input class ─────────────────────────────────── */
const INPUT_CLASS =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-5 py-4 outline-none transition-all duration-200 " +
  "placeholder:text-[var(--slate)] text-[var(--ink)] " +
  "focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10";

/* ─── Featured project data ──────────────────────────────── */
const featuredProjects = [
  {
    id: "atlas",
    index: "01",
    title: "Atlas: Distributed Payments Ledger",
    summary:
      "A fault-tolerant, event-sourced ledger processing 40k transactions per second with exactly-once settlement guarantees.",
    year: "2025",
    tags: ["Go", "Kafka", "PostgreSQL"],
    image:
      "https://images.unsplash.com/photo-1696838163915-3649669f300f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
  {
    id: "prism",
    index: "02",
    title: "Prism: Realtime Analytics Console",
    summary:
      "An observability workspace that turns raw telemetry into live, explorable dashboards for engineering teams.",
    year: "2024",
    tags: ["React", "TypeScript", "WebSockets"],
    image:
      "https://images.unsplash.com/photo-1688494963827-9f9dc1c51bd0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
  },
];

/* ─── Value props ────────────────────────────────────────── */
const values = [
  {
    number: "01",
    title: "Systems Thinking",
    body: "Every product is a system. I trace flows from the first byte to the last pixel before writing a single line.",
  },
  {
    number: "02",
    title: "Design Craft",
    body: "Interfaces are contracts. Clarity, hierarchy, and tactile feedback are engineering problems, not decoration.",
  },
  {
    number: "03",
    title: "Engineering Depth",
    body: "I go as deep as the problem demands — kernel tuning, query plans, rendering pipelines, whatever it takes.",
  },
];

function Tag({ children }: { children: string }) {
  return (
    <span
      className="rounded-full px-3 py-1"
      style={{
        backgroundColor: "var(--paper)",
        color: "var(--slate)",
        fontSize: "0.75rem",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      {children}
    </span>
  );
}

export function HomePage() {
  const [sent, setSent] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ── Scroll-linked transforms ─────────────────────────── */
  const { scrollY } = useScroll();

  /* Hero title: scales down, rises, and fades as user scrolls */
  const heroScale   = useTransform(scrollY, [0, 420], [1, 0.64]);
  const heroOpacity = useTransform(scrollY, [0, 380], [1, 0]);
  const heroY       = useTransform(scrollY, [0, 420], [0, -150]);

  /* Hero label fades out slightly ahead of the title */
  const labelOpacity = useTransform(scrollY, [0, 220], [1, 0]);

  return (
    <>

      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-24 pt-24 md:px-10 md:pb-36 md:pt-28">
        {/* Top of page Massive Logo + Nav (Fades and scales on scroll) */}
        <motion.div 
          className="mb-16 hidden items-center justify-between md:flex origin-top"
          style={{
            scale: heroScale,
            y: heroY,
            opacity: heroOpacity,
          }}
        >
          <a href="/" style={{ textDecoration: "none", display: "block" }}>
            <motion.div
              className="text-7xl font-bold tracking-tighter md:text-9xl"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--ink)",
                lineHeight: 1,
              }}
            >
              Dimas<span style={{ color: "var(--klein)" }}>.</span>
            </motion.div>
          </a>

          <motion.nav className="hidden items-center gap-9 md:flex" style={{ opacity: labelOpacity }}>
            <motion.a whileHover={{ y: -2, color: "var(--ink)" }} href="/Project" style={{ color: "var(--slate)", fontSize: "1.1rem", textDecoration: "none", transition: "color 150ms" }}>Project</motion.a>
            <motion.a whileHover={{ y: -2, color: "var(--ink)" }} href="/CV" style={{ color: "var(--slate)", fontSize: "1.1rem", textDecoration: "none", transition: "color 150ms" }}>CV</motion.a>
          </motion.nav>
        </motion.div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-8">

          {/* Left col — animated display headline */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="md:col-span-9"
          >
            <h2
              className="text-4xl md:text-5xl"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                letterSpacing: "-0.045em",
                lineHeight: 0.98,
              }}
            >
              Building scalable systems with Design&nbsp;Thinking.
            </h2>
          </motion.div>

          {/* Right col — supporting copy (static) */}
          <div className="md:col-span-3 md:pt-4">
            <p style={{ color: "var(--slate)", fontSize: "1.05rem", lineHeight: 1.6 }}>
              I design and engineer resilient products end-to-end, from database schema
              to the last pixel, with a bias for clarity and craft.
            </p>
          </div>
        </div>
        {/* No CTA buttons — editorial macro-whitespace */}
      </section>

      {/* ── Value Proposition ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32">
        <div className="mb-12 border-t border-black/[0.07] pt-12">
          <p
            className="mb-10 uppercase"
            style={{ color: "var(--slate)", letterSpacing: "0.22em", fontSize: "0.75rem" }}
          >
            What I bring
          </p>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: i * 0.15 }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-display)",
                    color: "var(--klein)",
                    fontSize: "0.8rem",
                    letterSpacing: "0.1em",
                  }}
                >
                  {v.number}
                </span>
                <h3
                  className="mt-3"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    fontSize: "1.35rem",
                    lineHeight: 1.15,
                  }}
                >
                  {v.title}
                </h3>
                <p className="mt-3" style={{ color: "var(--slate)", lineHeight: 1.65, fontSize: "0.97rem" }}>
                  {v.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Projects ────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 pb-24 md:px-10 md:pb-32">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.5 }}
          className="mb-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
        >
          <h2
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              letterSpacing: "-0.035em",
              lineHeight: 1,
              fontSize: "clamp(2.25rem, 6vw, 4.5rem)",
            }}
          >
            Featured Projects
          </h2>
          <motion.a
            whileHover={{ x: 4 }}
            href="/Project"
            className="inline-flex items-center gap-1.5 transition-opacity hover:opacity-70"
            style={{ color: "var(--klein)", fontWeight: 500, textDecoration: "none" }}
          >
            View all work <ArrowUpRight size={17} />
          </motion.a>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {featuredProjects.map((project) => (
            <a
              key={project.id}
              href={`/Project/${project.id}`}
              className="group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
              style={{ backgroundColor: "var(--surface)", boxShadow: "var(--shadow-soft)", textDecoration: "none" }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <ImageWithFallback
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <div className="mb-4 flex items-center justify-between">
                  <span style={{ color: "var(--slate)", fontFamily: "var(--font-display)", fontSize: "0.85rem" }}>
                    {project.index}
                  </span>
                  <span style={{ color: "var(--slate)", fontSize: "0.85rem" }}>{project.year}</span>
                </div>
                <h3
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    lineHeight: 1.1,
                    fontSize: "1.4rem",
                  }}
                >
                  {project.title}
                </h3>
                <p className="mt-4" style={{ color: "var(--slate)", lineHeight: 1.6 }}>
                  {project.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tags.map((t) => (
                    <Tag key={t}>{t}</Tag>
                  ))}
                </div>
                <div
                  className="mt-8 inline-flex items-center gap-1.5 opacity-60 transition-opacity group-hover:opacity-100"
                  style={{ color: "var(--klein)", fontWeight: 500 }}
                >
                  Read case study <ArrowUpRight size={17} />
                </div>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* ── Contact ──────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-32">
        <div
          className="rounded-2xl p-8 md:p-16"
          style={{ backgroundColor: "var(--surface)", boxShadow: "var(--shadow-soft-lg)" }}
        >
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:gap-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="md:col-span-5"
            >
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  fontSize: "clamp(2.25rem, 5vw, 4rem)",
                }}
              >
                Let's build something.
              </h2>
              <p className="mt-6 max-w-sm" style={{ color: "var(--slate)", lineHeight: 1.6 }}>
                Available for select engineering engagements and collaborations.
                Drop a note and I'll reply within a day.
              </p>
              <div className="mt-8 flex gap-3">
                {[
                  { icon: Github, label: "GitHub" },
                  { icon: Linkedin, label: "LinkedIn" },
                  { icon: Twitter, label: "Twitter" },
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="grid h-12 w-12 place-items-center rounded-full transition-transform hover:-translate-y-0.5"
                    style={{ backgroundColor: "var(--paper)", boxShadow: "var(--shadow-soft)" }}
                  >
                    <Icon size={19} color="var(--ink)" />
                  </a>
                ))}
              </div>
            </motion.div>

            <div className="md:col-span-7">
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <input
                    required
                    placeholder="Your name"
                    className={INPUT_CLASS}
                  />
                  <input
                    required
                    type="email"
                    placeholder="Email address"
                    className={INPUT_CLASS}
                  />
                </div>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell me about your project…"
                  className={`${INPUT_CLASS} resize-none`}
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 self-start rounded-xl px-8 py-4 text-white transition-transform hover:-translate-y-0.5"
                  style={{ backgroundColor: "var(--klein)", boxShadow: "var(--shadow-soft)", fontWeight: 500 }}
                >
                  {sent ? "Message sent ✓" : "Send message"}
                  {!sent && <ArrowRight size={18} />}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}


