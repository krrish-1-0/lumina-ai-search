import React from 'react'

const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
}

export const BrandMark = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.5C13.05 8.15 15.85 10.95 21.5 12C15.85 13.05 13.05 15.85 12 21.5C10.95 15.85 8.15 13.05 2.5 12C8.15 10.95 10.95 8.15 12 2.5Z" />
  </svg>
)

export const ArrowUpIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size} strokeWidth={2}>
    <path d="M12 19V5" />
    <path d="m6 11 6-6 6 6" />
  </svg>
)

export const ArrowRightIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
)

export const ChevronDownIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export const CheckIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size} strokeWidth={2.2}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export const SunIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2" />
    <path d="M12 20v2" />
    <path d="m4.93 4.93 1.41 1.41" />
    <path d="m17.66 17.66 1.41 1.41" />
    <path d="M2 12h2" />
    <path d="M20 12h2" />
    <path d="m6.34 17.66-1.41 1.41" />
    <path d="m19.07 4.93-1.41 1.41" />
  </svg>
)

export const MoonIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
  </svg>
)

export const SettingsIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M20 7h-9" />
    <path d="M14 17H5" />
    <circle cx="17" cy="17" r="3" />
    <circle cx="7" cy="7" r="3" />
  </svg>
)

export const PlusIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size} strokeWidth={1.9}>
    <path d="M12 5v14" />
    <path d="M5 12h14" />
  </svg>
)

export const ClockIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
)

export const ImageIcon = ({ size = 16 }) => (
  <svg {...base} width={size} height={size}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21" />
  </svg>
)

export const CloseIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </svg>
)

export const ShuffleIcon = ({ size = 13 }) => (
  <svg {...base} width={size} height={size}>
    <path d="m18 14 4 4-4 4" />
    <path d="m18 2 4 4-4 4" />
    <path d="M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22" />
    <path d="M2 6h1.972a4 4 0 0 1 3.6 2.2" />
    <path d="M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45" />
  </svg>
)

export const CopyIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
)

export const TrashIcon = ({ size = 13 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
  </svg>
)

export const LockIcon = ({ size = 13 }) => (
  <svg {...base} width={size} height={size}>
    <rect x="4" y="11" width="16" height="10" rx="2" />
    <path d="M8 11V7a4 4 0 0 1 8 0v4" />
  </svg>
)

export const SearchIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </svg>
)

export const GlobeIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18" />
    <path d="M12 3a14 14 0 0 0 0 18" />
  </svg>
)

export const CpuIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <rect x="6" y="6" width="12" height="12" rx="2" />
    <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" />
  </svg>
)

export const AtomIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    <ellipse cx="12" cy="12" rx="9" ry="4" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)" />
  </svg>
)

export const TrendIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="m3 17 6-6 4 4 8-8" />
    <path d="M14 7h7v7" />
  </svg>
)

export const PulseIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M3 12h4l2.5-6 5 12L17 12h4" />
  </svg>
)

export const CompassIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="12" cy="12" r="9" />
    <polygon points="16.2 7.8 14 14 7.8 16.2 10 10 16.2 7.8" />
  </svg>
)

export const CodeIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="m8 8-5 4 5 4" />
    <path d="m16 8 5 4-5 4" />
    <path d="m14 4-4 16" />
  </svg>
)

export const LeafIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
  </svg>
)

export const TrophyIcon = ({ size = 15 }) => (
  <svg {...base} width={size} height={size}>
    <path d="M6 9H4a2 2 0 0 1-2-2V5h4" />
    <path d="M18 9h2a2 2 0 0 0 2-2V5h-4" />
    <path d="M6 5h12v5a6 6 0 0 1-12 0V5Z" />
    <path d="M12 16v4" />
    <path d="M8 20h8" />
  </svg>
)

export const KeyIcon = ({ size = 14 }) => (
  <svg {...base} width={size} height={size}>
    <circle cx="8" cy="15" r="4" />
    <path d="m10.85 12.15 9.15-9.15" />
    <path d="m17 6 3 3" />
  </svg>
)
