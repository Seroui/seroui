export function SriLankaFlag({
  className = "h-3.5 w-6",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 30 15"
      className={className}
      role="img"
      aria-label="Flag of Sri Lanka"
    >
      <rect width="30" height="15" fill="#FFC72C" />
      <rect x="1.2" y="1.2" width="4.2" height="12.6" fill="#FF7900" />
      <rect x="6.6" y="1.2" width="4.2" height="12.6" fill="#005641" />
      <rect x="12" y="1.2" width="16.8" height="12.6" fill="#8D153A" />
      <g fill="#FFC72C">
        <path d="M14.6 3.9 15.1 2.6l.5 1.3-.5 1.3z" />
        <path d="M26.2 3.9 26.7 2.6l.5 1.3-.5 1.3z" />
        <path d="M14.6 11.1 15.1 9.8l.5 1.3-.5 1.3z" />
        <path d="M26.2 11.1 26.7 9.8l.5 1.3-.5 1.3z" />
      </g>
      <g fill="#FFC72C">
        <ellipse cx="20.2" cy="9.4" rx="2.6" ry="1.5" />
        <circle cx="22.6" cy="7.6" r="1.2" />
        <path d="M18 10.8c-.9.5-1.6.4-2-.2.7-.1 1-.4 1.1-.9z" />
        <path d="M23.4 6.6 24.6 4.1l.4.2-1.1 2.6z" />
      </g>
    </svg>
  );
}
