import { useState, useEffect, useCallback } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NAV_SECTIONS, PROFILE } from "../data/portfolioData";

interface NavbarProps {
  alwaysSticky?: boolean;
  isHome?: boolean;
}

export function usePaperTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => {
      setIsDark(document.documentElement.getAttribute("data-theme") === "dark");
    };
    sync();
    window.addEventListener("theme-change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("theme-change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  const toggleTheme = useCallback(() => {
    const nextDark = document.documentElement.getAttribute("data-theme") !== "dark";
    if (nextDark) {
      document.documentElement.setAttribute("data-theme", "dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // ignore storage errors
      }
    } else {
      document.documentElement.removeAttribute("data-theme");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // ignore storage errors
      }
    }
    setIsDark(nextDark);
    window.dispatchEvent(new Event("theme-change"));
  }, []);

  return { isDark, toggleTheme };
}

export function Navbar({ alwaysSticky = false, isHome = false }: NavbarProps) {
  const [showBar, setShowBar] = useState(alwaysSticky);
  const [activeId, setActiveId] = useState<string>(NAV_SECTIONS[0].id);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme } = usePaperTheme();

  useEffect(() => {
    if (alwaysSticky) {
      setShowBar(true);
      return;
    }

    const handleScroll = () => {
      const heroEl = document.getElementById("hero");
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        setShowBar(rect.bottom <= 96);
      } else {
        setShowBar(window.scrollY > 360);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [alwaysSticky]);

  useEffect(() => {
    if (!isHome) return;

    const sectionElements = NAV_SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 }
    );

    sectionElements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <AnimatePresence>
      {showBar && (
        <motion.header
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="fixed left-0 right-0 top-0 z-50 border-b backdrop-blur-md"
          style={{
            backgroundColor: "color-mix(in srgb, var(--paper) 90%, transparent)",
            borderColor: "color-mix(in srgb, var(--line) 65%, transparent)",
          }}
        >
          <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
            <a
              href={isHome ? "#hero" : "/"}
              className="shrink-0 no-underline"
              style={{
                fontFamily: "var(--font-display)",
                color: "var(--ink)",
                fontSize: "1.2rem",
                fontWeight: 600,
                letterSpacing: "0.02em",
              }}
            >
              {PROFILE.fullName}
            </a>

            {isHome ? (
              <nav aria-label="Primary sections" className="hidden items-center gap-5 lg:flex">
                {NAV_SECTIONS.map((section) => {
                  const isActive = activeId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className="text-xs uppercase tracking-[0.12em] transition-colors"
                      style={{
                        fontFamily: "var(--font-body)",
                        color: isActive ? "var(--brand)" : "var(--ink-muted)",
                        fontWeight: isActive ? 600 : 400,
                        textDecoration: isActive ? "underline" : "none",
                        textUnderlineOffset: "5px",
                      }}
                    >
                      {section.shortLabel}
                    </a>
                  );
                })}
              </nav>
            ) : (
              <nav aria-label="Site navigation" className="hidden items-center gap-6 md:flex">
                <a
                  href="/"
                  className="text-xs uppercase tracking-[0.14em] no-underline"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Home
                </a>
                <a
                  href="/Project"
                  className="text-xs uppercase tracking-[0.14em] no-underline"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Projects
                </a>
                <a
                  href="/CV"
                  className="text-xs uppercase tracking-[0.14em] no-underline"
                  style={{ color: "var(--ink-muted)" }}
                >
                  CV
                </a>
              </nav>
            )}

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={isDark ? "Switch to light paper theme" : "Switch to dark paper theme"}
                className="grid h-8 w-8 place-items-center rounded-full border transition-colors"
                style={{
                  borderColor: "color-mix(in srgb, var(--line) 75%, transparent)",
                  color: "var(--ink)",
                  backgroundColor: "var(--paper-light)",
                }}
              >
                {isDark ? <Sun size={15} /> : <Moon size={15} />}
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label="Toggle navigation menu"
                aria-expanded={mobileMenuOpen}
                className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                  isHome ? "lg:hidden" : "md:hidden"
                }`}
                style={{
                  borderColor: "color-mix(in srgb, var(--line) 75%, transparent)",
                  color: "var(--ink)",
                  backgroundColor: "var(--paper-light)",
                }}
              >
                {mobileMenuOpen ? <X size={16} /> : <Menu size={16} />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className={`overflow-hidden border-t ${isHome ? "lg:hidden" : "md:hidden"}`}
                style={{
                  borderColor: "color-mix(in srgb, var(--line) 55%, transparent)",
                  backgroundColor: "var(--paper-light)",
                }}
              >
                <nav className="mx-auto flex max-w-4xl flex-col gap-1 px-6 py-4">
                  {isHome ? (
                    NAV_SECTIONS.map((section) => {
                      const isActive = activeId === section.id;
                      return (
                        <a
                          key={section.id}
                          href={`#${section.id}`}
                          onClick={() => setMobileMenuOpen(false)}
                          className="flex items-baseline justify-between py-2 no-underline"
                          style={{
                            color: isActive ? "var(--brand)" : "var(--ink)",
                            fontWeight: isActive ? 600 : 400,
                          }}
                        >
                          <span className="text-xs uppercase tracking-[0.14em]">{section.label}</span>
                          <span
                            className="text-xs"
                            style={{ fontFamily: "var(--font-display)", color: "var(--ink-muted)" }}
                          >
                            {section.roman}
                          </span>
                        </a>
                      );
                    })
                  ) : (
                    <>
                      <a
                        href="/"
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-2 text-xs uppercase tracking-[0.14em] no-underline"
                        style={{ color: "var(--ink)" }}
                      >
                        Home
                      </a>
                      <a
                        href="/Project"
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-2 text-xs uppercase tracking-[0.14em] no-underline"
                        style={{ color: "var(--ink)" }}
                      >
                        Projects
                      </a>
                      <a
                        href="/CV"
                        onClick={() => setMobileMenuOpen(false)}
                        className="py-2 text-xs uppercase tracking-[0.14em] no-underline"
                        style={{ color: "var(--ink)" }}
                      >
                        CV
                      </a>
                    </>
                  )}
                </nav>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
