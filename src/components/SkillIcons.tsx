import type { ReactNode } from "react";

interface SkillIconProps {
  name: string;
}

const ICON_CLASS = "h-4 w-4 shrink-0";

const SKILL_ICON_MAP: Record<string, ReactNode> = {
  JavaScript: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#F7DF1E" />
      <path
        d="M16.4 18.7c.4.7.9 1.2 1.9 1.2.8 0 1.3-.4 1.3-.9 0-.7-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5 1c-.3-.6-.7-.8-1.2-.8-.6 0-.9.4-.9.8 0 .6.4.8 1.2 1.2l.5.2c1.6.7 2.6 1.4 2.6 3.1 0 1.8-1.4 2.7-3.3 2.7-1.8 0-3-.9-3.6-2l1.7-1.1zm-6.7.2c.3.5.6.9 1.2.9.6 0 1-.2 1-1.2v-6.3h1.9v6.3c0 1.9-1.1 2.8-2.8 2.8-1.5 0-2.4-.8-2.8-1.7l1.5-.8z"
        fill="#1F1B16"
      />
    </svg>
  ),
  TypeScript: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <rect width="24" height="24" rx="3" fill="#3178C6" />
      <path
        d="M13.5 13.7H11v7.6H9.1v-7.6H6.6v-1.6h6.9v1.6zm2.1 5.8c.5.3 1.2.5 1.9.5.7 0 1.1-.2 1.1-.7 0-.4-.3-.6-1.2-1l-.5-.2c-1.4-.5-2.1-1.3-2.1-2.5 0-1.4 1.1-2.4 2.8-2.4.9 0 1.6.2 2.1.4l-.4 1.5c-.4-.2-.9-.4-1.6-.4-.6 0-1 .3-1 .7s.3.6 1.2 1l.5.2c1.5.5 2.2 1.3 2.2 2.5 0 1.5-1.1 2.5-3 2.5-1 0-1.9-.2-2.4-.6l.4-1.6z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  Python: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M11.9 2C7.3 2 7.6 4 7.6 4v2.1h4.4v.6H5.8S3 6.4 3 11s2.4 4.4 2.4 4.4h1.4v-2.2s-.1-2.4 2.4-2.4h4.2s2.3 0 2.3-2.2V4.3S16.1 2 11.9 2zM9.6 3.5c.4 0 .8.4.8.8s-.4.8-.8.8-.8-.4-.8-.8.4-.8.8-.8z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.6 0 4.3-2 4.3-2v-2.1H12v-.6h6.2s2.8.3 2.8-4.3-2.4-4.4-2.4-4.4h-1.4v2.2s.1 2.4-2.4 2.4h-4.2s-2.3 0-2.3 2.2v4.3S7.9 22 12.1 22zm2.3-1.5c-.4 0-.8-.4-.8-.8s.4-.8.8-.8.8.4.8.8-.4.8-.8.8z"
        fill="#FFD43B"
      />
    </svg>
  ),
  "HTML5/CSS3": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" fill="#E34F26" />
      <path d="M12 3.6v16.7l6-1.6 1.3-15.1H12z" fill="#EF652A" />
      <path
        d="M12 10.2H8.4l-.2-2.2H12V5.8H6l.6 6.6H12v-2.2zm0 5.7l-2.5-.7-.2-1.8H7.1l.3 3.5L12 18.2v-2.3z"
        fill="#EBEBEB"
      />
      <path
        d="M12 10.2v2.2h2.9l-.3 2.8-2.6.7v2.3l4.6-1.3.6-6.7H12zm0-4.4v2.2h5.7l.2-2.2H12z"
        fill="#FFFFFF"
      />
    </svg>
  ),
  "React.js": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  "React Native": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  ),
  "Astro.js": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M9.1 18.6c-.8-.7-1.1-2-.7-3.1.9.7 2 .9 3.1.9 1.4 0 2.3-.5 3.1-1 .3.9.2 2.2-.6 3-.6.6-1.4 1.2-2 1.9-.2.3-.4.7-.5 1.1-.4-.6-.9-1.7-2.4-2.8z"
        fill="#FF5D01"
      />
      <path
        d="M15.4 3.2c.2.2.3.5.5 1l3.6 10.9c-1.5-.8-3.1-1.3-4.8-1.5l-2.3-7.4c-.1-.3-.4-.3-.5 0l-2.2 7.4c-1.7.2-3.3.7-4.8 1.5L8.5 4.2c.2-.5.3-.8.5-1 .3-.2.7-.3 1.2-.3h4c.5 0 .9.1 1.2.3z"
        fill="currentColor"
      />
    </svg>
  ),
  "Next.js": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path
        d="M16.8 17.5L9.9 8.5H8.4v7h1.3v-5.3l6.1 8c.4-.2.7-.4 1-.7zM14.3 8.5h1.3v5.6h-1.3V8.5z"
        fill="var(--paper)"
      />
    </svg>
  ),
  "Tailwind CSS": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C15.7 7.1 14.6 6 12 6zm-5 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3.9.9 2 2 4.6 2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3C10.7 13.1 9.6 12 7 12z"
        fill="#06B6D4"
      />
    </svg>
  ),
  GraphQL: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <g stroke="#E10098" strokeWidth="1.3" fill="none">
        <polygon points="12,3.5 19.4,7.8 19.4,16.2 12,20.5 4.6,16.2 4.6,7.8" />
        <polygon points="12,3.5 19.4,16.2 4.6,16.2" />
      </g>
      {[
        [12, 3.5],
        [19.4, 7.8],
        [19.4, 16.2],
        [12, 20.5],
        [4.6, 16.2],
        [4.6, 7.8],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" fill="#E10098" />
      ))}
    </svg>
  ),
  "REST APIs": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="6.5" r="2.5" />
      <circle cx="18" cy="17.5" r="2.5" />
      <path d="M8.3 10.9l7.4-3.4M8.3 13.1l7.4 3.4" strokeLinecap="round" />
    </svg>
  ),
  "Strapi (Headless CMS)": (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path d="M9.5 3H21v11.5h-4.8V7.8H9.5V3z" fill="#4945FF" />
      <path d="M9.5 7.8h6.7v6.7H9.5V7.8z" fill="#8E75FF" />
      <path d="M3 7.8h6.5V14.5H3V7.8zM9.5 14.5h6.7V21H9.5v-6.5z" fill="#4945FF" opacity="0.7" />
    </svg>
  ),
  Git: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M21.6 11.2L12.8 2.4c-.5-.5-1.2-.5-1.7 0L9.3 4.2l2.3 2.3c.5-.2 1.2-.1 1.6.3.4.4.5 1.1.3 1.6l2.2 2.2c.5-.2 1.2-.1 1.6.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.4-.4-.5-1.1-.3-1.6l-2.1-2.1v5.4c.1.1.3.2.4.3.6.6.6 1.6 0 2.2-.6.6-1.6.6-2.2 0-.6-.6-.6-1.6 0-2.2.1-.1.3-.2.5-.3V9.3c-.2-.1-.3-.2-.5-.3-.4-.4-.5-1.1-.3-1.6L8.2 5.2 2.4 11c-.5.5-.5 1.2 0 1.7l8.8 8.8c.5.5 1.2.5 1.7 0l8.7-8.7c.5-.4.5-1.2 0-1.6z"
        fill="#F05032"
      />
    </svg>
  ),
  GitHub: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} fill="currentColor" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.48 2 2 6.58 2 12.24c0 4.53 2.87 8.37 6.84 9.72.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.73-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.36 9.36 0 0112 6.96c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.22 10.22 0 0022 12.24C22 6.58 17.52 2 12 2z"
      />
    </svg>
  ),
  Docker: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M13.5 9.2h2.2V7h-2.2v2.2zm-2.8 0h2.2V7h-2.2v2.2zm-2.8 0h2.2V7H7.9v2.2zm-2.8 0h2.2V7H5.1v2.2zm5.6-2.7h2.2V4.3h-2.2v2.2zm2.8 0h2.2V4.3h-2.2v2.2zm-5.6 0h2.2V4.3H7.9v2.2zm-2.8 5.5h2.2V9.8H5.1V12zm2.8 0h2.2V9.8H7.9V12zm2.8 0h2.2V9.8h-2.2V12zm2.8 0h2.2V9.8h-2.2V12zm7.7-1.1c-.5-.3-1.5-.4-2.3-.2-.1-.9-.7-1.7-1.5-2.3l-.3-.2-.2.3c-.4.6-.5 1.4-.4 2.1.1.5.3 1 .6 1.3-.4.2-.9.3-1.5.3H2.8l-.1.4c-.1 1.4.2 2.9 1 4.1 1.1 1.7 2.8 2.6 5.2 2.6 4.7 0 8.5-2.1 10.3-6.4.7 0 2.1 0 2.8-1.4l.1-.2-.8-.4z"
        fill="#2496ED"
      />
    </svg>
  ),
  Figma: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path d="M8.5 2h3.5v6.7H8.5a3.35 3.35 0 010-6.7z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.35 3.35 0 010 6.7H12V2z" fill="#FF7262" />
      <path d="M12 8.7h3.5a3.35 3.35 0 010 6.6H12V8.7z" fill="#1ABCFE" />
      <path d="M8.5 8.7H12v6.6H8.5a3.3 3.3 0 010-6.6z" fill="#A259FF" />
      <path d="M8.5 15.3H12v3.35a3.35 3.35 0 11-3.5-3.35z" fill="#0ACF83" />
    </svg>
  ),
  PostgreSQL: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M17.2 4.3c-1.4-.9-3.1-.7-4.3.1-.4-.2-.9-.3-1.4-.3-1.8 0-3.2 1.1-3.9 2.2-.8 1.2-1.1 2.9-.8 4.6.4 2.3 1.7 4 2.8 4.4.4.1.7-.1.8-.4l.3-1.3c.2-.6-.1-1.3-.6-1.7-.6-.5-.9-1.5-.8-2.4.1-1 .8-1.8 1.7-1.9.8-.1 1.5.4 1.8 1.2l.4 1.3c.2.8.2 1.8-.2 2.9l-.6 1.8c-.3.9-.2 2 .3 2.7.5.7 1.3 1 2.1.8.8-.2 1.4-.9 1.4-1.8v-1c0-.4-.3-.7-.7-.7s-.7.3-.7.7v.9c0 .2-.1.4-.3.4-.2.1-.5 0-.6-.2-.2-.3-.3-.9-.1-1.4l.6-1.8c.5-1.4.6-2.8.3-3.9.9-.4 1.7-.3 2.2.1.6.4.9 1.3.7 2.2-.2.8-.8 1.4-1.4 1.6-.4.1-.6.5-.5.9.1.4.5.6.9.5 1.2-.3 2.1-1.3 2.4-2.7.4-1.6-.1-3.3-1.4-4.2z"
        fill="#4169E1"
      />
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M12.4 2.2l-.4-.7-.4.7C11.1 3 6.5 8.1 6.5 13.5c0 3.7 2.4 6.5 5 7.4l.1 1.6h.8l.1-1.6c2.6-.9 5-3.7 5-7.4 0-5.4-4.6-10.5-5.1-11.3z"
        fill="#47A248"
      />
      <path d="M12 4.5v16.4c2.4-.9 4.5-3.6 4.5-7.1 0-4.4-3.4-8.3-4.5-9.3z" fill="#59B55A" />
    </svg>
  ),
  Vite: (
    <svg viewBox="0 0 24 24" className={ICON_CLASS} aria-hidden="true">
      <path
        d="M21.4 5.2L12.5 21.1c-.2.4-.8.4-1 0L2.6 5.2c-.3-.5.1-1.1.7-1l8.6 1.5c.1 0 .2 0 .3 0l8.5-1.5c.6-.1 1 .5.7 1z"
        fill="#646CFF"
      />
      <path
        d="M16.1 3l-5.7 1.1c-.2 0-.3.2-.3.4l-.4 6c0 .2.2.4.4.3l1.6-.4c.3-.1.6.2.5.5l-.5 2.4c-.1.3.2.6.5.5l1-.3c.3-.1.6.2.5.5l-.8 3.6c-.1.4.4.6.6.3l.1-.2 5-10c.1-.3-.1-.6-.4-.5l-1.6.3c-.3.1-.6-.2-.5-.5l1.1-3.7c.1-.3-.2-.6-.5-.5z"
        fill="#FFEA83"
      />
    </svg>
  ),
};

export function SkillIcon({ name }: SkillIconProps) {
  return SKILL_ICON_MAP[name] ?? null;
}

