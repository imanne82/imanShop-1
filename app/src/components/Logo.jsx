/** imoon wordmark + crescent moon logo (inline SVG, no image asset needed). */
export default function Logo({ size = 34, withText = true }) {
  return (
    <span className="logo" aria-label="imoon">
      <svg
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <mask id="logo-crescent">
          <rect width="32" height="32" fill="white" />
          <circle cx="19.5" cy="12.5" r="10.5" fill="black" />
        </mask>
        <circle cx="14" cy="17" r="11" fill="#A6231F" mask="url(#logo-crescent)" />
        <path
          d="M23.5 6.2l1.3 2.8 3 .4-2.2 2.1.6 3-2.7-1.5-2.7 1.5.6-3-2.2-2.1 3-.4z"
          fill="#E8B923"
        />
      </svg>
      {withText && (
        <span className="logo-text">
          imoon
          <small>دنیای اصلی محصولات ترکیه</small>
        </span>
      )}
    </span>
  )
}
