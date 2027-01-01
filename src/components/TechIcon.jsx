export function TechIcon({ id }) {
  const icons = {
    html: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#E34F26" fillOpacity="0.92" />
        <path d="M12 4.8v14.3l5.1-1.5L18.2 4.8H12z" fill="#EF652A" />
        <path d="M7.6 8.2h8.8l-.3 2.1H9.9l.2 2h5.8l-.5 4.4L12 17.7l-3.4-1-.2-2.4h2.1l.1 1 1.4.4 1.4-.4.2-1.2H8.2l-.6-5.9z" fill="#fff" />
      </svg>
    ),
    css: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M4 3h16l-1.5 16L12 21l-6.5-2L4 3z" fill="#1572B6" fillOpacity="0.94" />
        <path d="M12 4.8v14.3l5.1-1.5L18.2 4.8H12z" fill="#33A9DC" />
        <path d="M7.6 8.2h8.8l-.3 2.1h-4l3.8 1.6-.4 4.8L12 17.7l-3.4-1-.2-2.4h2.1l.1 1 1.4.4 1.4-.4.2-1.3H8.3l-.2-2 4.2-1.7H7.8l-.2-2.1z" fill="#fff" />
      </svg>
    ),
    js: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#F7DF1E" />
        <text x="12.5" y="17.5" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="9.8" fontWeight="800" fill="#18181B">JS</text>
      </svg>
    ),
    react: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
        <ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
      </svg>
    ),
    vite: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M20.5 4.8L12.5 19.3a.6.6 0 0 1-1 0L3.5 4.8a.6.6 0 0 1 .6-.9l7.9 1.4 7.9-1.4a.6.6 0 0 1 .6.9z" fill="#646CFF" />
        <path d="M15.6 3.5l-5.3 1 .9 5.5 2-.5-.8 4.4 4.1-6.5-2.1.4 1.2-4.3z" fill="#FFD62E" />
      </svg>
    ),
    redux: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="2" fill="#9A72E8" />
        <path d="M12 4.4c4 0 6.8 2.6 6.8 5.2 0 1.4-.7 2.5-1.7 3.2M18.1 14.9c-2 3.3-5.8 4.5-8.1 3.2-1.2-.7-1.9-1.9-2-3.2M5.8 14.7C3.9 11.4 4.9 7.6 7.3 6.2c1.2-.7 2.6-.7 3.8-.1" stroke="#9A72E8" strokeWidth="1.55" strokeLinecap="round" />
        <circle cx="16.4" cy="13.2" r="1.4" fill="#9A72E8" />
        <circle cx="7.8" cy="14.9" r="1.4" fill="#9A72E8" />
        <circle cx="11.2" cy="6.1" r="1.4" fill="#9A72E8" />
      </svg>
    ),
    tailwind: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5zM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.65 9.47 12.5 7 12.5z" fill="#38BDF8" />
      </svg>
    ),
    gsap: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" fill="#182B19" stroke="#88CE02" strokeWidth="1.5" />
        <path d="M13.2 6.8L8.5 13h3.2l-.9 4.2 4.7-6.2h-3.2l.9-4.2z" fill="#88CE02" />
      </svg>
    ),
    node: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4L12 2.8z" fill="#3C873A" fillOpacity="0.9" />
        <text x="12" y="15.2" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="7.4" fontWeight="800" fill="#F4FBF4">JS</text>
      </svg>
    ),
    express: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#232329" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
        <text x="12" y="15.8" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.2" fontWeight="600" fill="#F5F5F7">ex</text>
      </svg>
    ),
    mongodb: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M12 2.6C12 2.6 7 7.6 7 13.2c0 3.4 2.2 6.1 4.4 7.1l.6 1.5.6-1.5c2.2-1 4.4-3.7 4.4-7.1C17 7.6 12 2.6 12 2.6z" fill="#47A248" />
        <path d="M12 4.5v15.4" stroke="#B7E4B6" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    mysql: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="6.6" rx="7" ry="2.8" fill="#00758F" />
        <path d="M5 6.6v5.2c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.6" stroke="#F29111" strokeWidth="1.4" />
        <path d="M5 11.8v5.4c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8v-5.4" stroke="#00A8C6" strokeWidth="1.4" />
      </svg>
    ),
    java: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M6.5 11.5h9v3.6a4.5 4.5 0 0 1-9 0v-3.6z" fill="#E76F00" />
        <path d="M15.5 12.2h1.4a2 2 0 0 1 0 4h-1.4" stroke="#E76F00" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M9.2 8.8c0-1.2 1.2-1.6 1.2-2.8M12.6 8.8c0-1.2 1.2-1.6 1.2-2.8" stroke="#5382A1" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M5.8 19.8h10.8" stroke="#5382A1" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
    python: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M12 3.2c-3.4 0-3.2 1.5-3.2 1.5v2.2h6.4v.8H7.2S4 7.3 4 11.2s2.8 3.7 2.8 3.7h1.6v-2.1s-.1-2.8 2.8-2.8h4.5s2.6.1 2.6-2.5V5.7S18.7 3.2 12 3.2zm-1.9 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z" fill="#3776AB" />
        <path d="M12 20.8c3.4 0 3.2-1.5 3.2-1.5v-2.2H8.8v-.8h8s3.2.4 3.2-3.5-2.8-3.7-2.8-3.7h-1.6v2.1s.1 2.8-2.8 2.8H8.3s-2.6-.1-2.6 2.5v1.8S5.3 20.8 12 20.8zm1.9-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z" fill="#FFD43B" />
      </svg>
    ),
    cpp: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4L12 2.8z" fill="#00599C" />
        <text x="12" y="14.9" textAnchor="middle" fontFamily="Plus Jakarta Sans, sans-serif" fontSize="6.7" fontWeight="800" fill="#FFFFFF">C++</text>
      </svg>
    ),
    git: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
        <circle cx="10.2" cy="8.8" r="1.4" fill="#fff" />
        <circle cx="10.2" cy="14.8" r="1.4" fill="#fff" />
        <circle cx="14.8" cy="12" r="1.4" fill="#fff" />
        <path d="M10.2 10.2v3.2M10.8 9.8l3 1.7" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    ),
  };

  return icons[id] || null;
}
