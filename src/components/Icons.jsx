export function SearchIcon(props) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <circle cx="8.5" cy="8.5" r="6" />
      <line x1="13.2" y1="13.2" x2="18" y2="18" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({ filled, ...props }) {
  return (
    <svg
      viewBox="0 0 20 18"
      width="18"
      height="18"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.4"
      {...props}
    >
      <path
        d="M10 17S1.5 12.2 1.5 6.4C1.5 3.4 3.8 1.5 6.4 1.5c1.6 0 3 .8 3.6 2 .6-1.2 2-2 3.6-2 2.6 0 4.9 1.9 4.9 4.9C18.5 12.2 10 17 10 17Z"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CartIcon(props) {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M3 4h1.6l1 10.2A2 2 0 0 0 7.6 16h7.8a2 2 0 0 0 2-1.7l1-6.8H5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.2" cy="18.2" r="1.1" />
      <circle cx="15.2" cy="18.2" r="1.1" />
    </svg>
  );
}

export function ChevronDown(props) {
  return (
    <svg viewBox="0 0 12 8" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M1 1.5 6 6.5 11 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ArrowIcon({ direction = "right", ...props }) {
  const rotate = { left: 180, right: 0, up: -90, down: 90 }[direction];
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      style={{ transform: `rotate(${rotate}deg)` }}
      {...props}
    >
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function StarIcon({ filled, ...props }) {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1" {...props}>
      <path d="M10 1.5l2.6 5.5 6 .8-4.3 4.2 1 6-5.3-2.9-5.3 2.9 1-6L1.4 7.8l6-.8Z" strokeLinejoin="round" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M4 4l12 12M16 4 4 16" strokeLinecap="round" />
    </svg>
  );
}

export function PlusIcon(props) {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M7 1v12M1 7h12" strokeLinecap="round" />
    </svg>
  );
}

export function MinusIcon(props) {
  return (
    <svg viewBox="0 0 14 14" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.6" {...props}>
      <path d="M1 7h12" strokeLinecap="round" />
    </svg>
  );
}

export function TopArrowIcon(props) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M10 15V5M4.5 9.5 10 4l5.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ChatIcon(props) {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.4" {...props}>
      <path d="M3 4h14v9H8l-3 3v-3H3z" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
