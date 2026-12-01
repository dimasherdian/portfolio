import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Navbar({ alwaysSticky = false }: { alwaysSticky?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(alwaysSticky);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (alwaysSticky) return;
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [alwaysSticky]);

  return (
    <>
      {/* ── Sticky Navbar ── */}
      <AnimatePresence>
        {(isScrolled || alwaysSticky || (typeof window !== "undefined" && window.innerWidth < 768)) && (
          <motion.header
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={`fixed left-0 right-0 top-0 z-50 backdrop-blur-md ${!isScrolled && !alwaysSticky ? "md:hidden" : ""}`}
            style={{ backgroundColor: "rgba(255,255,255,0.72)", borderBottom: "1px solid rgba(0,0,0,0.04)" }}
          >
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-10">
              <div className="flex w-full items-center justify-between">
                {/* Logo */}
                <div className="flex items-center">
                  <a href="/" style={{ textDecoration: "none", display: "block" }}>
                    <motion.div
                      className="font-bold tracking-tighter"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontWeight: 700,
                        fontSize: "1.25rem",
                        letterSpacing: "-0.03em",
                        color: "var(--ink)",
                      }}
                    >
                      Dimas<span style={{ color: "var(--klein)" }}>.</span>
                    </motion.div>
                  </a>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden items-center gap-9 md:flex">
                  <a
                    href="/Project"
                    style={{ color: "var(--slate)", fontSize: "0.95rem", textDecoration: "none", transition: "color 150ms" }}
                  >
                    Project
                  </a>
                  <a
                    href="/CV"
                    style={{ color: "var(--slate)", fontSize: "0.95rem", textDecoration: "none", transition: "color 150ms" }}
                  >
                    CV
                  </a>
                </nav>

                {/* Mobile hamburger */}
                <button
                  className="grid h-11 w-11 place-items-center rounded-full md:hidden"
                  style={{ backgroundColor: "var(--surface)", boxShadow: "var(--shadow-soft)" }}
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label="Toggle menu"
                >
                  {mobileMenuOpen ? <X size={20} color="var(--ink)" /> : <Menu size={20} color="var(--ink)" />}
                </button>
              </div>
            </div>

            {/* Mobile drawer */}
            {mobileMenuOpen && (
              <div className="border-t border-black/5 px-6 pb-6 md:hidden">
                <nav className="flex flex-col gap-1 pt-2">
                  <a href="/Project" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-3" style={{ color: "var(--ink)", fontSize: "1.1rem", textDecoration: "none" }}>Project</a>
                  <a href="/CV" onClick={() => setMobileMenuOpen(false)} className="rounded-xl px-3 py-3" style={{ color: "var(--ink)", fontSize: "1.1rem", textDecoration: "none" }}>CV</a>
                </nav>
              </div>
            )}
          </motion.header>
        )}
      </AnimatePresence>
    </>
  );
}

