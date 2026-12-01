import { useEffect, useMemo, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { PROFILE } from "../data/portfolioData";

interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
}

interface ContributionApiResponse {
  total?: Record<string, number>;
  contributions?: ContributionDay[];
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function buildFallbackDays(): ContributionDay[] {
  const days: ContributionDay[] = [];
  const today = new Date();
  for (let i = 363; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push({
      date: d.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    });
  }
  return days;
}

function getLevelColor(level: 0 | 1 | 2 | 3 | 4): string {
  switch (level) {
    case 0:
      return "color-mix(in srgb, var(--line) 28%, var(--paper))";
    case 1:
      return "color-mix(in srgb, var(--brand) 28%, var(--paper))";
    case 2:
      return "color-mix(in srgb, var(--brand) 52%, var(--paper))";
    case 3:
      return "color-mix(in srgb, var(--brand) 78%, var(--paper))";
    case 4:
      return "var(--brand)";
  }
}

function formatReadableDate(iso: string): string {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function GitHubContributions() {
  const [days, setDays] = useState<ContributionDay[]>(() => buildFallbackDays());
  const [total, setTotal] = useState<number | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "fallback">("loading");

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${PROFILE.githubHandle}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as ContributionApiResponse;
        if (!Array.isArray(data.contributions) || data.contributions.length === 0) {
          throw new Error("Empty contribution payload");
        }
        const cleaned: ContributionDay[] = data.contributions.map((item) => ({
          date: String(item.date),
          count: Number(item.count) || 0,
          level: Math.min(4, Math.max(0, Number(item.level) || 0)) as 0 | 1 | 2 | 3 | 4,
        }));
        setDays(cleaned);
        const computedTotal =
          typeof data.total?.lastYear === "number"
            ? data.total.lastYear
            : cleaned.reduce((sum, d) => sum + d.count, 0);
        setTotal(computedTotal);
        setStatus("ready");
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setStatus("fallback");
        }
      }
    }

    loadContributions();
    return () => controller.abort();
  }, []);

  const { weeks, monthLabels } = useMemo(() => {
    if (days.length === 0) return { weeks: [] as (ContributionDay | null)[][], monthLabels: [] as { col: number; label: string }[] };

    const firstDate = new Date(`${days[0].date}T00:00:00`);
    const leadingEmpty = Number.isNaN(firstDate.getTime()) ? 0 : firstDate.getDay();

    const padded: (ContributionDay | null)[] = [
      ...Array.from({ length: leadingEmpty }, () => null),
      ...days,
    ];

    const groupedWeeks: (ContributionDay | null)[][] = [];
    for (let i = 0; i < padded.length; i += 7) {
      const slice = padded.slice(i, i + 7);
      while (slice.length < 7) slice.push(null);
      groupedWeeks.push(slice);
    }

    const labels: { col: number; label: string }[] = [];
    let lastMonth = -1;
    groupedWeeks.forEach((week, colIndex) => {
      const firstReal = week.find((d): d is ContributionDay => d !== null);
      if (!firstReal) return;
      const month = new Date(`${firstReal.date}T00:00:00`).getMonth();
      if (!Number.isNaN(month) && month !== lastMonth) {
        if (labels.length === 0 || colIndex - labels[labels.length - 1].col >= 3) {
          labels.push({ col: colIndex, label: MONTH_NAMES[month] });
          lastMonth = month;
        }
      }
    });

    return { weeks: groupedWeeks, monthLabels: labels };
  }, [days]);

  return (
    <motion.section
      id="github"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="scroll-mt-24 border-t py-16"
      style={{ borderColor: "color-mix(in srgb, var(--line) 55%, transparent)" }}
    >
      {/* Header row */}
      <div className="mb-6 flex items-baseline justify-between gap-4">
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
          Contributions
        </h2>
        <a
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm no-underline hover:underline"
          style={{ color: "var(--ink-muted)" }}
        >
          GitHub <ArrowUpRight size={14} />
        </a>
      </div>

      {/* Outer dotted frame */}
      <div
        className="rounded-lg border p-3 sm:p-5"
        style={{
          borderColor: "color-mix(in srgb, var(--line) 65%, transparent)",
          backgroundColor: "color-mix(in srgb, var(--paper-light) 55%, transparent)",
          backgroundImage:
            "radial-gradient(color-mix(in srgb, var(--line) 45%, transparent) 1px, transparent 1px)",
          backgroundSize: "16px 16px",
        }}
      >
        {/* Inner graph card */}
        <div
          className="rounded-md border p-4 sm:p-5"
          style={{
            backgroundColor: "var(--paper-light)",
            borderColor: "color-mix(in srgb, var(--line) 65%, transparent)",
          }}
        >
          <div className="overflow-x-auto pb-2">
            <div className="inline-block min-w-full">
              {/* Month labels */}
              <div
                className="relative mb-2 h-4 text-[0.7rem]"
                style={{
                  color: "var(--ink-muted)",
                  width: `${weeks.length * 13}px`,
                }}
              >
                {monthLabels.map((m) => (
                  <span
                    key={`${m.col}-${m.label}`}
                    className="absolute top-0"
                    style={{ left: `${m.col * 13}px` }}
                  >
                    {m.label}
                  </span>
                ))}
              </div>

              {/* 52-week contribution matrix */}
              <div className="flex gap-[3px]" role="img" aria-label={`GitHub contributions graph for ${PROFILE.githubHandle}`}>
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="flex flex-col gap-[3px]">
                    {week.map((day, dIdx) =>
                      day ? (
                        <button
                          key={day.date}
                          type="button"
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onFocus={() => setHoveredDay(day)}
                          onBlur={() => setHoveredDay(null)}
                          aria-label={`${day.count} contributions on ${formatReadableDate(day.date)}`}
                          className="h-[10px] w-[10px] rounded-[2px] transition-transform hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[var(--brand)]"
                          style={{ backgroundColor: getLevelColor(day.level) }}
                        />
                      ) : (
                        <span key={`empty-${wIdx}-${dIdx}`} className="h-[10px] w-[10px]" aria-hidden="true" />
                      )
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Graph footer: count / hover detail + legend */}
          <div
            className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs"
            style={{ color: "var(--ink-muted)" }}
          >
            <p className="min-h-[1.25rem]">
              {hoveredDay ? (
                <span>
                  <strong style={{ color: "var(--ink)" }}>
                    {hoveredDay.count} {hoveredDay.count === 1 ? "contribution" : "contributions"}
                  </strong>{" "}
                  on {formatReadableDate(hoveredDay.date)}
                </span>
              ) : status === "ready" && total !== null ? (
                <span>
                  <strong style={{ color: "var(--ink)" }}>{total}</strong> contributions in the last year
                </span>
              ) : status === "loading" ? (
                <span>Loading GitHub activity...</span>
              ) : (
                <span>Live GitHub activity unavailable offline</span>
              )}
            </p>

            <div className="flex items-center gap-1.5">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  className="inline-block h-[10px] w-[10px] rounded-[2px]"
                  style={{ backgroundColor: getLevelColor(lvl) }}
                  aria-hidden="true"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </div>

      {/* Caption below graph */}
      <div className="mt-5">
        <h3
          className="text-lg"
          style={{ fontFamily: "var(--font-display)", fontWeight: 600, color: "var(--ink)" }}
        >
          Contribution Graph
        </h3>
        <p className="mt-1 text-[0.94rem]" style={{ color: "var(--ink-muted)" }}>
          Every commit, pull request and review on{" "}
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            @{PROFILE.githubHandle}
          </a>{" "}
          over the last twelve months. Hover a square to see the day.
        </p>
      </div>
    </motion.section>
  );
}

