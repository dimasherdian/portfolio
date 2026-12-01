import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  List,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import { ImageWithFallback } from "./ImageWithFallback";
import { allProjects, type Project } from "./projectData";

/* ─── shared tokens ─────────────────────────────────────── */
const ROLE_OPTIONS = ["all", "Frontend", "Backend", "Full-Stack", "Mobile"] as const;
const TECH_OPTIONS = ["all", "React", "Flutter", "Go", "Python", "TypeScript", "Rust"] as const;
const SORT_OPTIONS = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
] as const;

/* ─── small helpers ─────────────────────────────────────── */
function Tag({ children }: { children: string }) {
  return (
    <span
      className="rounded-full px-3 py-1"
      style={{
        backgroundColor: "var(--paper)",
        color: "var(--slate)",
        fontSize: "0.75rem",
        boxShadow: "var(--shadow-soft)",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
}

function FilterChip({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="rounded-full px-3 py-1.5 transition-all"
      style={{
        backgroundColor: active ? "var(--klein)" : "#f1f5f9",
        color: active ? "#fff" : "var(--slate)",
        fontSize: "0.8rem",
        fontWeight: active ? 500 : 400,
      }}
    >
      {label === "all" ? "All" : label}
    </button>
  );
}

/* ─── view toggle ────────────────────────────────────────── */
function ViewToggle({
  view,
  onChange,
}: {
  view: "grid" | "list";
  onChange: (v: "grid" | "list") => void;
}) {
  return (
    <div className="flex h-10 shrink-0 items-center rounded-full border border-slate-200 bg-white p-1 shadow-sm">
      {(["grid", "list"] as const).map((v) => (
        <button
          key={v}
          onClick={() => onChange(v)}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-all"
          style={{
            backgroundColor: view === v ? "var(--ink)" : "transparent",
            color: view === v ? "#fff" : "var(--slate)",
          }}
          aria-label={v === "grid" ? "Grid view" : "List view"}
        >
          {v === "grid" ? <LayoutGrid size={14} /> : <List size={14} />}
        </button>
      ))}
    </div>
  );
}

/* ─── grid card ──────────────────────────────────────────── */
function GridCard({ project }: { project: Project }) {
  return (
    <a
      href={`/Project/${project.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1"
      style={{
        backgroundColor: "var(--surface)",
        boxShadow: "var(--shadow-soft)",
        textDecoration: "none",
      }}
    >
      <div className="aspect-[16/10] overflow-hidden">
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <div className="mb-3 flex items-center justify-between">
          <span style={{ color: "var(--slate)", fontFamily: "var(--font-display)", fontSize: "0.82rem" }}>
            {project.index}
          </span>
          <span style={{ color: "var(--slate)", fontSize: "0.82rem" }}>{project.year}</span>
        </div>
        <h3
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 600,
            letterSpacing: "-0.02em",
            lineHeight: 1.1,
            fontSize: "1.25rem",
          }}
        >
          {project.title}
        </h3>
        <p className="mt-3 flex-1" style={{ color: "var(--slate)", lineHeight: 1.6, fontSize: "0.92rem" }}>
          {project.summary}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        <div
          className="mt-6 inline-flex items-center gap-1.5 opacity-60 transition-opacity group-hover:opacity-100"
          style={{ color: "var(--klein)", fontWeight: 500, fontSize: "0.875rem" }}
        >
          Read case study <ArrowUpRight size={15} />
        </div>
      </div>
    </a>
  );
}

/* ─── list row ───────────────────────────────────────────── */
function ListRow({ project }: { project: Project }) {
  return (
    <a
      href={`/Project/${project.id}`}
      className="group flex items-center gap-5 border-t border-black/[0.07] py-6"
      style={{ textDecoration: "none" }}
    >
      <div
        className="hidden shrink-0 overflow-hidden rounded-xl sm:block"
        style={{ width: 92, height: 64 }}
      >
        <ImageWithFallback
          src={project.image}
          alt={project.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.07]"
        />
      </div>
      <div className="flex flex-1 min-w-0 flex-col gap-1">
        <div className="flex items-baseline gap-3">
          <span style={{ color: "var(--slate)", fontFamily: "var(--font-display)", fontSize: "0.78rem" }}>
            {project.index}
          </span>
          <h3
            className="truncate transition-colors group-hover:text-[var(--klein)]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              fontSize: "1.1rem",
              color: "var(--ink)",
            }}
          >
            {project.title}
          </h3>
        </div>
        <p className="hidden truncate md:block" style={{ color: "var(--slate)", fontSize: "0.875rem" }}>
          {project.summary}
        </p>
        <div className="mt-1 flex flex-wrap gap-1.5">
          {project.tags.slice(0, 3).map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-3">
        <span style={{ color: "var(--slate)", fontSize: "0.85rem" }}>{project.year}</span>
        <ArrowUpRight size={18} className="opacity-0 transition-opacity group-hover:opacity-100" color="var(--klein)" />
      </div>
    </a>
  );
}

/* ─── pagination bar ─────────────────────────────────────── */
function PaginationBar({
  page,
  totalPages,
  totalItems,
  rowsPerPage,
  onPageChange,
  onRowsChange,
}: {
  page: number;
  totalPages: number;
  totalItems: number;
  rowsPerPage: number;
  onPageChange: (p: number) => void;
  onRowsChange: (n: number) => void;
}) {
  const rangeStart = totalItems === 0 ? 0 : (page - 1) * rowsPerPage + 1;
  const rangeEnd = Math.min(page * rowsPerPage, totalItems);

  function getPages(): (number | "…")[] {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    if (page <= 3) return [1, 2, 3, "…", totalPages];
    if (page >= totalPages - 2) return [1, "…", totalPages - 2, totalPages - 1, totalPages];
    return [1, "…", page - 1, page, page + 1, "…", totalPages];
  }

  return (
    <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
      {/* rows per page */}
      <div className="flex items-center gap-3">
        <span style={{ color: "var(--slate)", fontSize: "0.875rem", whiteSpace: "nowrap" }}>
          Rows per page
        </span>
        <Select
          value={String(rowsPerPage)}
          onValueChange={(v) => { onRowsChange(Number(v)); onPageChange(1); }}
        >
          <SelectTrigger
            className="h-8 border border-slate-200 bg-white shadow-sm"
            style={{ borderRadius: 8, minWidth: 64, fontSize: "0.875rem", color: "var(--ink)" }}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[6, 9, 12].map((n) => (
              <SelectItem key={n} value={String(n)}>{n}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* range indicator */}
      <span className="hidden sm:block" style={{ color: "var(--slate)", fontSize: "0.875rem" }}>
        {totalItems === 0 ? "0 results" : `${rangeStart}–${rangeEnd} of ${totalItems}`}
      </span>

      {/* page nav */}
      <div className="flex items-center gap-1">
        <button
          onClick={() => onPageChange(Math.max(1, page - 1))}
          disabled={page === 1}
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-30"
          style={{ color: "var(--slate)" }}
        >
          <ChevronLeft size={16} />
        </button>
        {getPages().map((p, i) =>
          p === "…" ? (
            <span key={`e${i}`} className="flex h-8 w-6 items-center justify-center" style={{ color: "var(--slate)", fontSize: "0.875rem" }}>
              …
            </span>
          ) : (
            <button
              key={p}
              onClick={() => onPageChange(p as number)}
              className="flex h-8 w-8 items-center justify-center rounded-lg transition-all"
              style={{
                backgroundColor: page === p ? "var(--klein)" : "transparent",
                color: page === p ? "#fff" : "var(--slate)",
                fontSize: "0.875rem",
                fontWeight: page === p ? 600 : 400,
              }}
            >
              {p}
            </button>
          )
        )}
        <button
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          disabled={page === totalPages || totalPages === 0}
          className="flex h-8 w-8 items-center justify-center rounded-lg transition-colors disabled:opacity-30"
          style={{ color: "var(--slate)" }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}

/* ─── page ───────────────────────────────────────────────── */
export function ProjectsPage() {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [techFilter, setTechFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "oldest">("newest");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(6);

  const activeFilterCount =
    (roleFilter !== "all" ? 1 : 0) +
    (techFilter !== "all" ? 1 : 0) +
    (sortBy !== "newest" ? 1 : 0);

  function resetFilters() {
    setRoleFilter("all");
    setTechFilter("all");
    setSortBy("newest");
    setPage(1);
  }

  function applyFilter(fn: () => void) {
    fn();
    setPage(1);
  }

  const filtered = useMemo(() => {
    const results = allProjects.filter((p) => {
      const matchesRole = roleFilter === "all" || p.roleCategory === roleFilter;
      const matchesTech =
        techFilter === "all" ||
        p.tags.some((t) => t.toLowerCase() === techFilter.toLowerCase());
      const q = query.toLowerCase();
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)) ||
        p.role.toLowerCase().includes(q);
      return matchesRole && matchesTech && matchesQuery;
    });
    return results.sort((a, b) =>
      sortBy === "newest" ? b.yearNum - a.yearNum : a.yearNum - b.yearNum
    );
  }, [query, roleFilter, techFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / rowsPerPage));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * rowsPerPage, safePage * rowsPerPage);

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">

      {/* ── Page header ──────────────────────────────── */}
      <div className="mb-16">
        <p className="mb-4 uppercase" style={{ color: "var(--slate)", letterSpacing: "0.22em", fontSize: "0.75rem" }}>
          Case Studies
        </p>
        <h1
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            fontSize: "clamp(2.5rem, 7vw, 5.5rem)",
          }}
        >
          Selected Projects
        </h1>
      </div>

      {/* ── Unified control bar ───────────────────────── */}
      <div className="mb-16 flex flex-row items-center gap-3 w-full">

        {/* Search — flex-1, rounded-full */}
        <div className="relative flex-1">
          <Search
            size={16}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
            color="var(--slate)"
          />
          <input
            value={query}
            onChange={(e) => applyFilter(() => setQuery(e.target.value))}
            placeholder="Search projects…"
            className="h-10 w-full rounded-full border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition-all duration-200 placeholder:text-[var(--slate)] focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10"
            style={{ color: "var(--ink)" }}
          />
          {query && (
            <button
              onClick={() => applyFilter(() => setQuery(""))}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-xs transition-opacity hover:opacity-60"
              style={{ color: "var(--slate)" }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filters popover button */}
        <Popover>
          <PopoverTrigger asChild>
            <button
              className="relative flex h-10 shrink-0 items-center gap-2 rounded-full border border-slate-200 bg-white px-4 shadow-sm transition-colors hover:border-slate-300"
              style={{ color: "var(--ink)", fontSize: "0.875rem" }}
            >
              <SlidersHorizontal size={14} color="var(--slate)" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span
                  className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full text-white"
                  style={{
                    backgroundColor: "var(--klein)",
                    fontSize: "0.6rem",
                    fontWeight: 700,
                  }}
                >
                  {activeFilterCount}
                </span>
              )}
            </button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            sideOffset={8}
            className="w-80 p-5"
            style={{
              borderRadius: 16,
              border: "1px solid #e2e8f0",
              boxShadow: "0 8px 32px rgba(28,28,26,0.12)",
              backgroundColor: "#fff",
            }}
          >
            {/* Sort */}
            <div className="mb-5">
              <p className="mb-2.5 uppercase" style={{ color: "var(--slate)", fontSize: "0.68rem", letterSpacing: "0.18em" }}>
                Sort
              </p>
              <div className="flex gap-2">
                {SORT_OPTIONS.map((s) => (
                  <FilterChip
                    key={s.value}
                    label={s.label}
                    active={sortBy === s.value}
                    onClick={() => applyFilter(() => setSortBy(s.value))}
                  />
                ))}
              </div>
            </div>

            {/* Role */}
            <div className="mb-5">
              <p className="mb-2.5 uppercase" style={{ color: "var(--slate)", fontSize: "0.68rem", letterSpacing: "0.18em" }}>
                Role
              </p>
              <div className="flex flex-wrap gap-2">
                {ROLE_OPTIONS.map((r) => (
                  <FilterChip
                    key={r}
                    label={r}
                    active={roleFilter === r}
                    onClick={() => applyFilter(() => setRoleFilter(r))}
                  />
                ))}
              </div>
            </div>

            {/* Stack */}
            <div className="mb-5">
              <p className="mb-2.5 uppercase" style={{ color: "var(--slate)", fontSize: "0.68rem", letterSpacing: "0.18em" }}>
                Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {TECH_OPTIONS.map((t) => (
                  <FilterChip
                    key={t}
                    label={t}
                    active={techFilter === t}
                    onClick={() => applyFilter(() => setTechFilter(t))}
                  />
                ))}
              </div>
            </div>

            {/* Reset */}
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
                style={{ color: "var(--slate)" }}
              >
                Reset all filters
              </button>
            )}
          </PopoverContent>
        </Popover>

        {/* View toggle */}
        <ViewToggle view={view} onChange={setView} />
      </div>

      {/* ── Results ───────────────────────────────────── */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p style={{ color: "var(--slate)", fontSize: "1.05rem" }}>No projects match your filters.</p>
          <button
            className="mt-4 text-sm underline underline-offset-4 transition-opacity hover:opacity-70"
            style={{ color: "var(--klein)" }}
            onClick={resetFilters}
          >
            Clear all filters
          </button>
        </div>
      ) : view === "grid" ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 md:gap-8">
          {paginated.map((p) => (
            <GridCard key={p.id} project={p} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col">
          {paginated.map((p) => (
            <ListRow key={p.id} project={p} />
          ))}
          <div className="border-t border-black/[0.07]" />
        </div>
      )}

      {/* ── Pagination ────────────────────────────────── */}
      <PaginationBar
        page={safePage}
        totalPages={totalPages}
        totalItems={filtered.length}
        rowsPerPage={rowsPerPage}
        onPageChange={setPage}
        onRowsChange={setRowsPerPage}
      />
    </section>
  );
}


