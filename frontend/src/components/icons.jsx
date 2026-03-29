/** Inline outline icons (replaces lucide-react so the app runs without extra installs). */

function IconSvg({ className, children, ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      {children}
    </svg>
  )
}

export function ListTodo(props) {
  return (
    <IconSvg {...props}>
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
      <path d="M9 12h6" />
      <path d="M9 16h6" />
      <path d="M9 8h6" />
    </IconSvg>
  )
}

export function ClipboardList(props) {
  return (
    <IconSvg {...props}>
      <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
      <path d="M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2" />
      <path d="M9 12h.01" />
      <path d="M13 12h2" />
      <path d="M9 16h.01" />
      <path d="M13 16h2" />
      <path d="M9 8h.01" />
      <path d="M13 8h2" />
    </IconSvg>
  )
}

export function Plus(props) {
  return (
    <IconSvg {...props}>
      <path d="M5 12h14" />
      <path d="M12 5v14" />
    </IconSvg>
  )
}

export function Save(props) {
  return (
    <IconSvg {...props}>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <path d="M17 21v-8H7v8" />
      <path d="M7 3v5h8" />
    </IconSvg>
  )
}

export function X(props) {
  return (
    <IconSvg {...props}>
      <path d="M18 6 6 18" />
      <path d="m6 6 12 12" />
    </IconSvg>
  )
}

export function CalendarDays(props) {
  return (
    <IconSvg {...props}>
      <path d="M8 2v4" />
      <path d="M16 2v4" />
      <rect width="18" height="18" x="3" y="4" rx="2" />
      <path d="M3 10h18" />
      <path d="M8 14h.01" />
      <path d="M12 14h.01" />
      <path d="M16 14h.01" />
      <path d="M8 18h.01" />
      <path d="M12 18h.01" />
      <path d="M16 18h.01" />
    </IconSvg>
  )
}

export function CheckCircle2(props) {
  return (
    <IconSvg {...props}>
      <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" />
      <path d="m9 12 2 2 4-4" />
    </IconSvg>
  )
}

export function CircleDashed(props) {
  return (
    <IconSvg {...props}>
      <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
      <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
      <path d="M19.79 7.093a10 10 0 0 1 2.222 3.592" />
      <path d="M2.208 13.315a10 10 0 0 1 2.222-3.592" />
      <path d="M21.818 13.9a10 10 0 0 1 0 3.8" />
      <path d="M2.182 10.1a10 10 0 0 1 0-3.8" />
      <path d="M16.907 4.21a10 10 0 0 1 3.592 2.222" />
      <path d="M4.21 19.79a10 10 0 0 1-3.592-2.222" />
    </IconSvg>
  )
}

export function Loader2(props) {
  return (
    <IconSvg {...props}>
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </IconSvg>
  )
}

export function GripVertical(props) {
  return (
    <IconSvg {...props}>
      <circle cx="9" cy="12" r="1" />
      <circle cx="9" cy="5" r="1" />
      <circle cx="9" cy="19" r="1" />
      <circle cx="15" cy="12" r="1" />
      <circle cx="15" cy="5" r="1" />
      <circle cx="15" cy="19" r="1" />
    </IconSvg>
  )
}

export function Pencil(props) {
  return (
    <IconSvg {...props}>
      <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
      <path d="m15 5 4 4" />
    </IconSvg>
  )
}

export function Trash2(props) {
  return (
    <IconSvg {...props}>
      <path d="M3 6h18" />
      <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
      <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
      <line x1="10" x2="10" y1="11" y2="17" />
      <line x1="14" x2="14" y1="11" y2="17" />
    </IconSvg>
  )
}

export function Search(props) {
  return (
    <IconSvg {...props}>
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </IconSvg>
  )
}

export function SlidersHorizontal(props) {
  return (
    <IconSvg {...props}>
      <path d="M21 4H14" />
      <path d="M10 4H3" />
      <path d="M21 12H12" />
      <path d="M8 12H3" />
      <path d="M21 20H16" />
      <path d="M12 20H3" />
      <path d="M14 2v4" />
      <path d="M8 10v4" />
      <path d="M16 18v4" />
    </IconSvg>
  )
}

export function LogIn(props) {
  return (
    <IconSvg {...props}>
      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
      <path d="m10 17 5-5-5-5" />
      <path d="M15 12H3" />
    </IconSvg>
  )
}

export function LogOut(props) {
  return (
    <IconSvg {...props}>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </IconSvg>
  )
}

export function Sparkles(props) {
  return (
    <IconSvg {...props}>
      <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3Z" />
    </IconSvg>
  )
}

export function XCircle(props) {
  return (
    <IconSvg {...props}>
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6" />
      <path d="m9 9 6 6" />
    </IconSvg>
  )
}

export function Sun(props) {
  return (
    <IconSvg {...props}>
      <path d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z" />
    </IconSvg>
  )
}

export function Moon(props) {
  return (
    <IconSvg {...props}>
      <path d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z" />
    </IconSvg>
  )
}
