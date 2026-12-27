const paths = {
  wheat: (
    <path d="M12 22V3M12 12c-5 0-8-3-8-7 5 0 8 3 8 7ZM12 18c-5 0-8-3-8-7 5 0 8 3 8 7ZM12 9c5 0 8-3 8-7-5 0-8 3-8 7ZM12 15c5 0 8-3 8-7-5 0-8 3-8 7Z" />
  ),

  dashboard: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.3" />
      <rect x="14" y="3" width="7" height="7" rx="1.3" />
      <rect x="3" y="14" width="7" height="7" rx="1.3" />
      <rect x="14" y="14" width="7" height="7" rx="1.3" />
    </>
  ),

  crops: (
    <path d="M12 22v-8M4 3c0 8 3 11 8 11V8C12 5 8 3 4 3ZM20 7c-5 0-8 3-8 7 5 0 8-3 8-7Z" />
  ),

  chart: (
    <>
      <path d="M3 3v18h18M7 14l4-4 4 3 6-7" />
      <path d="M17 6h4v4" />
    </>
  ),

  star: (
    <path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-3-5.6 3 1.1-6.2L3 9.6l6.2-.9L12 3Z" />
  ),

  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 4 4" />
    </>
  ),

  refresh: (
    <path d="M20 7v5h-5M4 17v-5h5M5.6 8a7 7 0 0 1 12-3L20 8M4 16l2.4 3a7 7 0 0 0 12-3" />
  ),

  arrowRight: <path d="M4 12h16m-6-6 6 6-6 6" />,

  arrowLeft: <path d="M20 12H4m6 6-6-6 6-6" />,

  external: (
    <>
      <path d="M13 5h6v6M19 5l-9 9" />
      <path d="M19 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
    </>
  ),

  location: (
    <>
      <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
      <circle cx="12" cy="10" r="2" />
    </>
  ),

  list: <path d="M8 6h13M8 12h13M8 18h13M3 6h1M3 12h1M3 18h1" />,

  rupee: <path d="M6 4h12M6 9h12M6 4c9 0 9 10 0 10l10 7" />,

  up: <path d="M4 17 16 5M9 5h7v7" />,

  down: <path d="m4 7 12 12M9 19h7v-7" />,

  rain: (
    <path d="M4 15a4 4 0 1 1 1-8 6 6 0 0 1 11-1 4.5 4.5 0 1 1 3 9H4ZM8 18l-1 3M13 18l-1 3M18 18l-1 3" />
  ),

  box: <path d="m12 3 9 5-9 5-9-5 9-5ZM3 8v9l9 5 9-5V8M12 13v9M7 5.8l9 5" />,

  truck: (
    <>
      <path d="M3 5h12v12H3zM15 9h3l3 4v4h-6" />
      <circle cx="7" cy="18" r="2" fill="currentColor" />
      <circle cx="18" cy="18" r="2" fill="currentColor" />
    </>
  ),

  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 7.5h.01" />
    </>
  ),

  alert: <path d="M12 3 2.5 20h19L12 3ZM12 9v4M12 16.5h.01" />,

  close: <path d="m6 6 12 12M6 18 18 6" />,

  calendar: (
    <>
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M3 10h18M8 3v4M16 3v4" />
    </>
  ),
};

export default function Icon({ name, size = 20, className = "" }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
