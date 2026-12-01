import { ExternalLink, Github, Linkedin, Mail, MapPin } from "lucide-react";

export function CVPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:px-10 md:py-20 text-left" style={{ color: "var(--ink)", fontFamily: "var(--font-body)" }}>
      {/* ── Section 1: Header ──────────────────────────────────────── */}
      <header className="mb-8 text-left">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tight mb-3">
          DIMAS HERDIANSYAH
        </h1>
        <p className="text-[0.95rem] mb-1">
          |{" "}
          <a href="https://www.linkedin.com/in/dimasherdiansyah/" target="_blank" rel="noreferrer" className="hover:underline">https://www.linkedin.com/in/dimasherdiansyah/</a> |{" "}
          <a href="https://dimas-herdiansyah-portofolio.lovable.app/" target="_blank" rel="noreferrer" className="hover:underline">https://dimas-herdiansyah-portofolio.lovable.app/</a>
        </p>
        <p className="text-[0.95rem]">
          Kota Depok, Jawa Barat 16425, Indonesia
        </p>
      </header>

      {/* ── Section 2: Summary ──────────────────────────────────────── */}
      <section className="mb-6">
        <p className="text-left text-[0.95rem] leading-relaxed">
          Computer Science undergraduate (GPA: 3.81/4.00) specializing in scalable Front-End architecture and Headless CMS integration. Proficient in bridging modern JavaScript ecosystems (React.js, Astro, TypeScript) with database-driven systems. Passionate about applying First Principles thinking and defensive programming to build fault-tolerant, high-performance web applications.
        </p>
      </section>

      <hr className="border-t-2 border-black my-4" />

      {/* ── Section 3: Education ──────────────────────────────────────── */}
      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase mb-3">Education</h2>
        <div className="mb-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
            <h3 className="font-bold text-[1.05rem]">Cakrawala University - Jakarta, Indonesia</h3>
            <span className="text-[0.95rem] whitespace-nowrap">Sep 2024 - Sep 2028 (Expected)</span>
          </div>
          <p className="italic text-[0.95rem] mt-1">Bachelor, 3.81/4.00</p>
        </div>
      </section>

      <hr className="border-t-2 border-black my-4" />

      {/* ── Section 4: Work Experiences ──────────────────────────────────────── */}
      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase mb-3">Work Experiences</h2>
        <div className="mb-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
            <h3 className="font-bold text-[1.05rem]">Dibimbing - Depok, West Java, Indonesia</h3>
            <span className="text-[0.95rem] whitespace-nowrap">Nov 2025 - Mar 2026</span>
          </div>
          <p className="italic text-[0.95rem] mt-1 mb-2">Frontend Developer Intern</p>
          <ul className="list-disc ml-5 space-y-1 text-[0.95rem]">
            <li>Architected a hybrid rendering solution (Island Architecture) for the Cakrawala University website using Astro.js...</li>
            <li>Integrated Strapi Headless CMS via GraphQL...</li>
            <li>Enforced strict static typing using TypeScript interfaces...</li>
            <li>Empowered non-technical stakeholders to independently manage website content...</li>
            <li>Engineered robust fallback mechanisms and graceful degradation on the client side...</li>
          </ul>
        </div>
      </section>

      <hr className="border-t-2 border-black my-4" />

      {/* ── Section 5: Projects ──────────────────────────────────────── */}
      <section className="mb-6">
        <h2 className="text-lg font-bold uppercase mb-3">Projects</h2>
        <div className="mb-4">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline">
            <h3 className="font-bold text-[1.05rem]">Pilah Praktis (Waste Management Platform) - Jakarta, Indonesia</h3>
            <span className="text-[0.95rem] whitespace-nowrap">Apr 2025 - Jul 2025</span>
          </div>
          <p className="italic text-[0.95rem] mt-1 mb-2">Team Leader & Front-End Developer</p>
          <ul className="list-disc ml-5 space-y-1 text-[0.95rem]">
            <li>Led a cross-functional team of 3 engineering students through the full software development lifecycle...</li>
            <li>Designed and engineered the entire user interface from scratch utilizing Figma, React.js, and Tailwind CSS...</li>
            <li>Implemented core business logic including user registration, dynamic pickup scheduling, and real-time status tracking.</li>
          </ul>
        </div>
      </section>

      <hr className="border-t-2 border-black my-4" />

      {/* ── Section 6: Skills ──────────────────────────────────────── */}
      <section>
        <h2 className="text-lg font-bold uppercase mb-3">Skills</h2>
        <ul className="space-y-1 text-[0.95rem]">
          <li><strong>Languages:</strong> JavaScript, TypeScript, HTML/CSS, Python.</li>
          <li><strong>Frameworks/Libraries:</strong> React.js, Astro.js, Next.js, React Native, Tailwind CSS.</li>
          <li><strong>Data & Architecture:</strong> GraphQL, REST APIs, Strapi (Headless CMS), System Abstraction.</li>
          <li><strong>Tools/Databases:</strong> Git, GitHub, Docker, Figma, PostgreSQL, MongoDB, Vite.</li>
        </ul>
      </section>
    </div>
  );
}

