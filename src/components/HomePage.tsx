import { Sun, Moon } from "lucide-react";
import { motion } from "motion/react";
import {
  ACHIEVEMENTS_AND_CERTIFICATIONS,
  EDUCATION,
  NAV_SECTIONS,
  ORGANIZATION_EXPERIENCES,
  PROFILE,
  SKILLS,
  WORK_EXPERIENCES,
  type ExperienceItem,
} from "../data/portfolioData";
import { usePaperTheme } from "./Navbar";
import { SkillIcon } from "./SkillIcons";
import { GitHubContributions } from "./GitHubContributions";
import { ConnectSection } from "./ConnectSection";

const SECTION_REVEAL = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.12 },
  transition: { duration: 0.45, ease: "easeOut" as const },
};

function SectionHeader({ roman, title }: { roman: string; title: string }) {
  return (
    <div className="mb-8">
      <div className="mb-2 flex items-center gap-3">
        <span
          className="text-xs uppercase tracking-[0.22em]"
          style={{ fontFamily: "var(--font-display)", color: "var(--accent)", fontWeight: 400 }}
        >
          {roman}
        </span>
        <span
          className="h-px flex-1"
          style={{ backgroundColor: "color-mix(in srgb, var(--line) 65%, transparent)" }}
          aria-hidden="true"
        />
      </div>
      <h2
        className="text-[1.85rem] sm:text-[2.25rem]"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 400,
          letterSpacing: "0.01em",
          lineHeight: 1.15,
          color: "var(--ink)",
        }}
      >
        {title}
      </h2>
    </div>
  );
}

function ExperienceEntry({ item }: { item: ExperienceItem }) {
  return (
    <article className="space-y-4">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
        <div>
          <h3
            className="text-[1.25rem] sm:text-[1.45rem]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              color: "var(--ink)",
              lineHeight: 1.25,
            }}
          >
            {item.organization}
            {item.subtitle && (
              <span
                className="ml-2 text-base font-normal sm:text-lg"
                style={{ color: "var(--ink-muted)" }}
              >
                ({item.subtitle})
              </span>
            )}
          </h3>
          <p
            className="mt-0.5 text-[0.98rem] italic"
            style={{ color: "var(--accent-2)" }}
          >
            {item.role}
          </p>
        </div>

        <div
          className="text-sm sm:text-right"
          style={{ color: "var(--ink-muted)" }}
        >
          <p className="font-medium" style={{ color: "var(--ink)" }}>
            {item.period}
          </p>
          <p>{item.location}</p>
        </div>
      </div>

      <ul className="space-y-3.5 pl-4" style={{ listStyleType: "disc" }}>
        {item.highlights.map((bullet) => (
          <li
            key={bullet.title}
            className="pl-1 text-[1rem] leading-[1.68]"
            style={{ color: "var(--ink)" }}
          >
            <strong className="font-semibold" style={{ color: "var(--ink)" }}>
              {bullet.title}:
            </strong>{" "}
            <span style={{ color: "color-mix(in srgb, var(--ink) 88%, var(--ink-muted))" }}>
              {bullet.detail}
            </span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function HomePage() {
  const { isDark, toggleTheme } = usePaperTheme();

  return (
    <div className="relative z-[1] w-full overflow-x-hidden px-4 sm:px-6 md:px-10">
      <main className="paper-sheet mx-auto min-h-screen w-full max-w-[780px] px-2 sm:px-10 md:px-14">
        {/* ── Hero (Lynn Fisher book-title & TOC style) ─────────────────── */}
        <section
          id="hero"
          className="page flex min-h-screen flex-col items-center justify-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="flex w-full flex-col items-center"
          >
            <h1
              className="uppercase"
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 400,
                fontSize: "clamp(2rem, 6.8vw, 4.75rem)",
                lineHeight: 0.95,
                letterSpacing: "0.01em",
                color: "var(--ink)",
              }}
            >
              <span className="block whitespace-nowrap">{PROFILE.firstName}</span>
              <span className="block whitespace-nowrap">{PROFILE.lastName}</span>
            </h1>

            <p className="role" style={{ color: "var(--ink)" }}>
              {PROFILE.heroRole}
            </p>

            {/* Book-style Table of Contents */}
            <nav aria-label="Table of contents" className="toc">
              {NAV_SECTIONS.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  <span className="label">{section.label}</span>
                  <span className="num">{section.roman}</span>
                </a>
              ))}
            </nav>

            {/* Edition mark & paper theme toggle (matching reference footer mark) */}
            <div className="mt-14 flex flex-col items-center gap-3">
              <span
                className="text-xs tracking-[0.16em]"
                style={{
                  fontFamily: "var(--font-display)",
                  color: "var(--ink-muted)",
                }}
              >
                {PROFILE.edition}
              </span>
              <motion.button
                type="button"
                whileHover={{ scale: 1.15, rotate: 12 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light paper theme" : "Switch to dark paper theme"}
                title={isDark ? "Switch to light theme" : "Switch to dark theme"}
                className="grid h-9 w-9 place-items-center rounded-full"
                style={{ color: "var(--ink)" }}
              >
                {isDark ? <Sun size={18} strokeWidth={1.6} /> : <Moon size={17} strokeWidth={1.6} />}
              </motion.button>
            </div>
          </motion.div>
        </section>

        {/* ── I. About Me ───────────────────────────────────────────────── */}
        <motion.section
          id="about"
          {...SECTION_REVEAL}
          className="scroll-mt-24 border-t py-16"
          style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
        >
          <SectionHeader roman="I" title="About Me" />

          <p
            className="text-[1.06rem] leading-[1.68]"
            style={{ color: "var(--ink)" }}
          >
            {PROFILE.summary}
          </p>

          {/* Education subsection */}
          <div
            className="mt-10 border-t pt-7"
            style={{ borderColor: "color-mix(in srgb, var(--line) 45%, transparent)" }}
          >
            <p
              className="mb-3 text-xs uppercase tracking-[0.18em]"
              style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}
            >
              Education
            </p>
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <div>
                <h3
                  className="text-[1.25rem] sm:text-[1.45rem]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--ink)" }}
                >
                  {EDUCATION.institution}
                </h3>
                <p className="text-[0.98rem] italic" style={{ color: "var(--accent)" }}>
                  {EDUCATION.degree} · {EDUCATION.gpa}
                </p>
              </div>
              <div className="text-sm sm:text-right" style={{ color: "var(--ink-muted)" }}>
                <p className="font-medium" style={{ color: "var(--ink)" }}>
                  {EDUCATION.period}
                </p>
                <p>{EDUCATION.location}</p>
              </div>
            </div>
            <p
              className="mt-3 text-[1rem] leading-[1.65]"
              style={{ color: "var(--ink-muted)" }}
            >
              {EDUCATION.note}
            </p>
          </div>
        </motion.section>

        {/* ── II. Work Experience ───────────────────────────────────────── */}
        <motion.section
          id="work-experience"
          {...SECTION_REVEAL}
          className="scroll-mt-24 border-t py-16"
          style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
        >
          <SectionHeader roman="II" title="Work Experience" />
          <div className="space-y-10">
            {WORK_EXPERIENCES.map((item) => (
              <ExperienceEntry key={`${item.organization}-${item.period}`} item={item} />
            ))}
          </div>
        </motion.section>

        {/* ── III. Organization Experience ──────────────────────────────── */}
        <motion.section
          id="organization-experience"
          {...SECTION_REVEAL}
          className="scroll-mt-24 border-t py-16"
          style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
        >
          <SectionHeader roman="III" title="Organization Experience" />
          <div className="space-y-10">
            {ORGANIZATION_EXPERIENCES.map((item) => (
              <ExperienceEntry key={`${item.organization}-${item.period}`} item={item} />
            ))}
          </div>
        </motion.section>

        {/* ── IV. Skills ────────────────────────────────────────────────── */}
        <motion.section
          id="skills"
          {...SECTION_REVEAL}
          className="scroll-mt-24 border-t py-16"
          style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
        >
          <SectionHeader roman="IV" title="Skills" />

          <div className="space-y-8">
            <div>
              <h3
                className="mb-3.5 text-sm uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}
              >
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.soft.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex cursor-default items-center rounded-sm border px-3 py-1.5 text-[0.92rem]"
                    style={{
                      backgroundColor: "var(--paper-light)",
                      borderColor: "color-mix(in srgb, var(--line) 70%, transparent)",
                      color: "var(--ink)",
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="mb-3.5 text-sm uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}
              >
                Hard Skills
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.hard.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex cursor-default items-center gap-2 rounded-sm border px-3 py-1.5 text-[0.92rem]"
                    style={{
                      backgroundColor: "var(--paper-light)",
                      borderColor: "color-mix(in srgb, var(--line) 70%, transparent)",
                      color: "var(--ink)",
                    }}
                  >
                    <SkillIcon name={skill} />
                    <span>{skill}</span>
                  </motion.span>
                ))}
              </div>
            </div>

            <div>
              <h3
                className="mb-3.5 text-sm uppercase tracking-[0.16em]"
                style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}
              >
                Tools &amp; Databases
              </h3>
              <div className="flex flex-wrap gap-2">
                {SKILLS.tools.map((tool) => (
                  <motion.span
                    key={tool}
                    whileHover={{ y: -2, scale: 1.03 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex cursor-default items-center gap-2 rounded-sm border px-3 py-1.5 text-[0.92rem]"
                    style={{
                      backgroundColor: "var(--paper-light)",
                      borderColor: "color-mix(in srgb, var(--line) 70%, transparent)",
                      color: "var(--ink)",
                    }}
                  >
                    <SkillIcon name={tool} />
                    <span>{tool}</span>
                  </motion.span>
                ))}
              </div>
            </div>
          </div>
        </motion.section>

        {/* ── V. Achievement & Certification ────────────────────────────── */}
        <motion.section
          id="achievements"
          {...SECTION_REVEAL}
          className="scroll-mt-24 border-t py-16"
          style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
        >
          <SectionHeader roman="V" title="Achievement & Certification" />

          <div className="divide-y" style={{ borderColor: "color-mix(in srgb, var(--line) 45%, transparent)" }}>
            {ACHIEVEMENTS_AND_CERTIFICATIONS.map((item) => (
              <motion.article
                key={item.title}
                whileHover={{ x: 4 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col gap-1 py-5 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between"
                style={{ borderColor: "color-mix(in srgb, var(--line) 45%, transparent)" }}
              >
                <div>
                  <span
                    className="text-xs uppercase tracking-[0.16em]"
                    style={{ fontFamily: "var(--font-display)", color: "var(--accent)" }}
                  >
                    {item.category}
                  </span>
                  <h3
                    className="mt-0.5 text-[1.25rem] sm:text-[1.45rem]"
                    style={{ fontFamily: "var(--font-display)", fontWeight: 400, color: "var(--ink)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[0.95rem]" style={{ color: "var(--ink-muted)" }}>
                    {item.detail}
                  </p>
                </div>
                <span
                  className="shrink-0 text-sm sm:text-right"
                  style={{ color: "var(--ink-muted)" }}
                >
                  {item.period}
                </span>
              </motion.article>
            ))}
          </div>
        </motion.section>

        {/* ── GitHub Contributions ──────────────────────────────────────── */}
        <GitHubContributions />

        {/* ── Let's connect & Contact Modal ─────────────────────────────── */}
        <ConnectSection />
      </main>
    </div>
  );
}
