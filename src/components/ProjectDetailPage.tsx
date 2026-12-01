import { ArrowLeft } from "lucide-react";
import { SkillIcon } from "./SkillIcons";
import { ImageWithFallback } from "./ImageWithFallback";
import { allProjects } from "./projectData";

function Tag({ children }: { children: string }) {
  return (
    <span
      className="rounded-full px-3.5 py-1.5"
      style={{
        backgroundColor: "var(--surface)",
        color: "var(--slate)",
        fontSize: "0.8rem",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      {children}
    </span>
  );
}

function MetaItem({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span
        className="mb-1 block uppercase"
        style={{ fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--slate)" }}
      >
        {label}
      </span>
      <span style={{ color: "var(--ink)", fontWeight: 500, fontSize: "0.95rem" }}>{value}</span>
    </div>
  );
}

export function ProjectDetailPage({ id }: { id?: string }) {
  const project = allProjects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-28 md:px-10">
        <p style={{ color: "var(--slate)" }}>Project not found.</p>
        <a
          href="/Project"
          className="mt-6 inline-flex items-center gap-2"
          style={{ color: "var(--klein)", textDecoration: "none" }}
        >
          <ArrowLeft size={16} /> Back to Projects
        </a>
      </div>
    );
  }

  const paragraphs = project.description.split("\n\n");

  return (
    /* Wide outer container — image spans full width */
    <article className="mx-auto max-w-5xl px-4 py-20 md:px-10 md:py-28">

      {/* ── Back link ───────────────────────────────────── */}
      <a
        href="/Project"
        className="mb-12 inline-flex items-center gap-2 transition-opacity hover:opacity-60"
        style={{ color: "var(--slate)", fontSize: "0.875rem", textDecoration: "none" }}
      >
        <ArrowLeft size={15} /> All projects
      </a>

      {/* ── Massive display title ────────────────────────── */}
      <h1
        className="mb-10"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          letterSpacing: "-0.04em",
          lineHeight: 1.02,
          fontSize: "clamp(2.5rem, 6vw, 5rem)",
        }}
      >
        {project.title}
      </h1>

      {/* ── Meta row ────────────────────────────────────── */}
      <div className="mb-8 flex flex-wrap items-start gap-x-10 gap-y-5">
        <MetaItem label="Role" value={project.role} />
        <MetaItem label="Timeline" value={project.timeline} />
        <MetaItem label="Year" value={project.year} />
      </div>

      {/* ── GitHub icon link ─────────────────────────────── */}
      <div className="mb-8">
        <a
          href={project.repoUrl}
          aria-label="View on GitHub"
          className="flex w-fit items-center gap-2 rounded-lg border border-slate-300 px-4 py-2 transition-colors hover:bg-slate-50"
          style={{ color: "var(--ink)", textDecoration: "none" }}
          target="_blank"
          rel="noopener noreferrer"
        >
          <SkillIcon name="GitHub" /> <span className="text-sm font-medium">View Repository</span>
        </a>
      </div>

      {/* ── Tech tags ────────────────────────────────────── */}
      <div className="mb-14">
        <span className="mb-3 block text-sm text-slate-500">Tech Stack:</span>
        <div className="flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>

      {/* ── Cover image — full width of max-w-5xl container ── */}
      <div
        className="mb-16 overflow-hidden rounded-2xl"
        style={{ boxShadow: "var(--shadow-soft-lg)" }}
      >
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="w-full object-cover"
          style={{ aspectRatio: "16/7", display: "block" }}
        />
      </div>

      {/* ── Narrow reading column below the image ────────── */}
      <div className="mx-auto max-w-2xl">

        <hr className="mb-12 border-t border-black/[0.07]" />

        {/* Overview */}
        <section className="mb-14">
          <p
            className="mb-6 uppercase"
            style={{ color: "var(--slate)", letterSpacing: "0.18em", fontSize: "0.7rem" }}
          >
            Overview
          </p>
          <div className="space-y-6">
            {paragraphs.map((para, i) => (
              <p key={i} style={{ fontSize: "1.06rem", lineHeight: 1.82, color: "var(--ink)" }}>
                {para}
              </p>
            ))}
          </div>
        </section>

        <hr className="mb-12 border-t border-black/[0.07]" />

        {/* Key achievements */}
        <section className="mb-14">
          <p
            className="mb-8 uppercase"
            style={{ color: "var(--slate)", letterSpacing: "0.18em", fontSize: "0.7rem" }}
          >
            Key Achievements & Contributions
          </p>
          <ul className="space-y-5">
            {project.achievements.map((item, i) => (
              <li key={i} className="flex gap-4">
                <span
                  className="mt-1.5 shrink-0"
                  style={{ color: "var(--klein)", fontSize: "0.5rem" }}
                >
                  ◆
                </span>
                <p style={{ fontSize: "1rem", lineHeight: 1.75, color: "var(--ink)" }}>{item}</p>
              </li>
            ))}
          </ul>
        </section>

        <hr className="mb-10 border-t border-black/[0.07]" />

        <a
          href="/Project"
          className="inline-flex items-center gap-2 transition-opacity hover:opacity-60"
          style={{ color: "var(--slate)", fontSize: "0.875rem", textDecoration: "none" }}
        >
          <ArrowLeft size={15} /> Back to all projects
        </a>
      </div>
    </article>
  );
}



