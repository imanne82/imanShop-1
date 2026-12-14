/**
 * Minimal inline SVG icon set (stroke based, currentColor).
 * Replaces the 6 MB icofont font used by the legacy site.
 */
const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.35-4.35" /></>,
  cart: (
    <>
      <path d="M3 4h2l2.6 12.2a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L21 8H6" />
      <circle cx="9.5" cy="20" r="1.4" />
      <circle cx="17" cy="20" r="1.4" />
    </>
  ),
  heart: (
    <path d="M12 21s-7.5-4.7-9.4-9A5.35 5.35 0 0 1 12 6.6 5.35 5.35 0 0 1 21.4 12c-1.9 4.3-9.4 9-9.4 9z" />
  ),
  user: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20.5c.8-3.7 3.9-5.8 7.5-5.8s6.7 2.1 7.5 5.8" />
    </>
  ),
  menu: <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>,
  close: <><path d="M6 6l12 12" /><path d="M18 6L6 18" /></>,
  chevronLeft: <path d="M15 5l-7 7 7 7" />,
  chevronRight: <path d="M9 5l7 7-7 7" />,
  chevronDown: <path d="M5 9l7 7 7-7" />,
  arrowLeft: <><path d="M19 12H5" /><path d="M11 5l-6 7 6 7" /></>,
  plus: <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9 7V4.5h6V7" />
      <path d="M6.5 7l1 13h9l1-13" />
    </>
  ),
  phone: (
    <path d="M5 3.8h3.2l1.6 4-2 1.4a12.5 12.5 0 0 0 5.9 5.9l1.4-2 4 1.6V20c0 .7-.6 1.3-1.3 1.2C9.9 20.4 3.6 14.1 3.1 5.1 3 4.4 3.6 3.8 4.3 3.8z" />
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7l8.5 6 8.5-6" />
    </>
  ),
  location: (
    <>
      <path d="M12 21s-6.8-5.6-6.8-10.4A6.8 6.8 0 0 1 12 3.8a6.8 6.8 0 0 1 6.8 6.8C18.8 15.4 12 21 12 21z" />
      <circle cx="12" cy="10.4" r="2.4" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </>
  ),
  telegram: <path d="M21.7 4.3 2.9 11.5c-1 .4-1 1.8.1 2.1l4.7 1.5 1.8 5.5c.3.8 1.3 1 1.9.4l2.5-2.4 4.8 3.5c.7.5 1.7.1 1.9-.7l3.3-15.6c.2-1-.8-1.9-1.9-1.5z" />,
  whatsapp: (
    <path d="M12 3.8a8.2 8.2 0 0 0-7 12.5L3.8 20.2l4-1.1A8.2 8.2 0 1 0 12 3.8zm0 14.6c-1.3 0-2.6-.4-3.7-1l-.3-.2-2.4.6.6-2.3-.2-.3A6.4 6.4 0 1 1 12 18.4zm3.6-4.8c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1a5.3 5.3 0 0 1-2.6-2.2c-.2-.3 0-.4.1-.6l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.2-.4-.4-.3-.5-.3h-.5c-.2 0-.5.1-.7.3-.9.9-1.1 2.1-.2 3.4a9.4 9.4 0 0 0 3.5 3.4c1.4.7 2 .8 2.7.6.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1 0-.1-.2-.2-.4-.3z" />
  ),
  home: <><path d="M4 11l8-7 8 7" /><path d="M6.5 9.5V20h11V9.5" /></>,
  grid: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
    </>
  ),
  check: <path d="M4.5 12.5l5 5 10-11" />,
  truck: (
    <>
      <rect x="2.5" y="6.5" width="12" height="10" rx="1.5" />
      <path d="M14.5 10h3.6l3.4 3.4v3.1h-7" />
      <circle cx="7" cy="18" r="1.8" />
      <circle cx="17.5" cy="18" r="1.8" />
    </>
  ),
  shield: <path d="M12 3.5l7 2.6v5.4c0 4.3-2.9 7.6-7 9-4.1-1.4-7-4.7-7-9V6.1z" />,
  headset: (
    <>
      <path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2" />
      <rect x="3" y="13.5" width="3.6" height="5.5" rx="1.6" />
      <rect x="17.4" y="13.5" width="3.6" height="5.5" rx="1.6" />
    </>
  ),
  card: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 10h18" />
    </>
  ),
  logout: (
    <>
      <path d="M14 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5H14" />
      <path d="M10.5 12H21" />
      <path d="M17.5 8.5L21 12l-3.5 3.5" />
    </>
  ),
  package: (
    <>
      <path d="M12 3.5l8 4v9l-8 4-8-4v-9z" />
      <path d="M4 7.5l8 4 8-4" />
      <path d="M12 11.5v9" />
    </>
  ),
}

export default function Icon({ name, size = 22, filled = false, className = '' }) {
  const d = PATHS[name]
  if (!d) return null
  return (
    <svg
      className={`icon ${className}`}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {d}
    </svg>
  )
}
