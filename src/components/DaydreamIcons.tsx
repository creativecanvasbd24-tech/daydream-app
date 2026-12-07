import React from 'react';

export interface IconProps {
  className?: string;
}

const baseProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true as const,
};

/* ---------- Bottom Navigation Signature Icons (Fashion Atelier Duotone) ---------- */

export const Home: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M4.2 10.6 11.2 4.8a1.3 1.3 0 0 1 1.6 0l7 5.8a1.4 1.4 0 0 1 .5 1.1v6.2a2.1 2.1 0 0 1-2.1 2.1H5.8a2.1 2.1 0 0 1-2.1-2.1v-6.2a1.4 1.4 0 0 1 .5-1.1Z"
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path
      d="M9.6 20v-4.6a2.4 2.4 0 0 1 4.8 0V20"
      stroke="currentColor"
      strokeOpacity={0.44}
      strokeWidth="1.85"
    />
  </svg>
);

export const Compass: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8.4" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.85" />
    <path
      d="M15.7 8.3 13.6 13.6l-5.3 2.1 2.1-5.3 5.3-2.1Z"
      fill="currentColor"
      fillOpacity={0.14}
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
  </svg>
);

export const StylistPulseIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M10.5 3.6c.75 4.2 2.7 6.15 6.9 6.9-4.2.75-6.15 2.7-6.9 6.9-.75-4.2-2.7-6.15-6.9-6.9 4.2-.75 6.15-2.7 6.9-6.9Z"
      fill="currentColor"
      fillOpacity={0.13}
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path
      d="M17.8 14.8c.32 1.65 1.05 2.38 2.7 2.7-1.65.32-2.38 1.05-2.7 2.7-.32-1.65-1.05-2.38-2.7-2.7 1.65-.32 2.38-1.05 2.7-2.7Z"
      stroke="currentColor"
      strokeOpacity={0.48}
      strokeWidth="1.7"
    />
  </svg>
);

export const WardrobeCubeIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M10.2 6.8a2 2 0 1 1 3.7 1c-.45.72-1.9 1.15-1.9 2.2v.4"
      stroke="currentColor"
      strokeOpacity={0.48}
      strokeWidth="1.85"
    />
    <path
      d="M12 10.4 4.2 15.6a1.45 1.45 0 0 0 .82 2.65h13.96a1.45 1.45 0 0 0 .82-2.65L12 10.4Z"
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path
      d="M7.8 15.4h8.4"
      stroke="currentColor"
      strokeOpacity={0.38}
      strokeWidth="1.7"
    />
  </svg>
);

export const User: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <circle
      cx="12"
      cy="8.1"
      r="3.45"
      fill="currentColor"
      fillOpacity={0.12}
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path
      d="M5.2 19.3c.9-3.3 3.55-5 6.8-5s5.9 1.7 6.8 5"
      stroke="currentColor"
      strokeOpacity={0.46}
      strokeWidth="1.85"
    />
  </svg>
);

/* ---------- Navigation & Directional Arrows ---------- */

export const ArrowLeft: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M18.5 12H6.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M11 6.5 5.5 12 11 17.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ArrowRight: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5.5 12h12" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M13 6.5 18.5 12 13 17.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ArrowUpRight: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M7 17 17 7" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M9.5 7H17v7.5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const ChevronLeft: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M14.5 6.5 9 12l5.5 5.5" stroke="currentColor" strokeWidth="2" />
    <path d="M17.5 9.5 15 12l2.5 2.5" stroke="currentColor" strokeOpacity={0.4} strokeWidth="1.75" />
  </svg>
);

export const ChevronRight: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M9.5 6.5 15 12l-5.5 5.5" stroke="currentColor" strokeWidth="2" />
    <path d="M6.5 9.5 9 12l-2.5 2.5" stroke="currentColor" strokeOpacity={0.4} strokeWidth="1.75" />
  </svg>
);

export const ChevronsRight: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M6.5 7 11.5 12l-5 5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M12.5 7l5 5-5 5" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/* ---------- Core Commerce, Discovery & Header Icons ---------- */

export const Search: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="10.8" cy="10.8" r="5.8" stroke="currentColor" strokeWidth="1.95" />
    <path d="M15.3 15.3 19.5 19.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="2.1" />
  </svg>
);

export const Bell: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M6.5 15.5V10.5a5.5 5.5 0 0 1 11 0v5l1.5 2H5l1.5-2Z"
      stroke="currentColor"
      strokeWidth="1.9"
    />
    <path d="M10 19.5a2.2 2.2 0 0 0 4 0" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
  </svg>
);

export const ShoppingBag: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="5" y="8" width="14" height="12" rx="2.6" stroke="currentColor" strokeWidth="1.9" />
    <path d="M8.8 8V6.8a3.2 3.2 0 0 1 6.4 0V8" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const Heart: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const isFilled = className.includes('fill-');
  return (
    <svg {...baseProps} className={className}>
      <path
        d="M12 19.5s-6.8-4.2-6.8-9.2A3.8 3.8 0 0 1 12 7.7a3.8 3.8 0 0 1 6.8 2.6c0 5-6.8 9.2-6.8 9.2Z"
        fill={isFilled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.9"
      />
      {!isFilled && (
        <path d="M8.3 9.2c.4-.9 1.2-1.4 2.1-1.4" stroke="currentColor" strokeOpacity={0.4} strokeWidth="1.8" />
      )}
    </svg>
  );
};

export const Bookmark: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const isFilled = className.includes('fill-');
  return (
    <svg {...baseProps} className={className}>
      <path
        d="M6.8 4.8h10.4a1.2 1.2 0 0 1 1.2 1.2v13.5L12 15.6l-6.4 3.9V6a1.2 1.2 0 0 1 1.2-1.2Z"
        fill={isFilled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.9"
      />
      {!isFilled && (
        <path d="M9.5 8.5h5" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.8" />
      )}
    </svg>
  );
};

export const Check: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5.5 12.5 10 17 18.8 7.2" stroke="currentColor" strokeWidth="2.15" />
  </svg>
);

export const CheckCircle2: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.9" />
    <path d="M8.5 12.2 11 14.7l4.8-5.2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const Plus: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 5.5v13" stroke="currentColor" strokeWidth="2" />
    <path d="M5.5 12h13" stroke="currentColor" strokeOpacity={0.44} strokeWidth="2" />
  </svg>
);

export const Minus: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M6 12h12" stroke="currentColor" strokeWidth="2" />
  </svg>
);

/* ---------- Atelier, AI Stylist & Wardrobe Icons ---------- */

export const Sparkles: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M11 4.2 12.6 8.4l4.2 1.6-4.2 1.6-1.6 4.2-1.6-4.2-4.2-1.6 4.2-1.6Z"
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path d="M18 14.5v4M16 16.5h4" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const Wand2: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5.5 18.5 16 8" stroke="currentColor" strokeWidth="2" />
    <path d="M17.5 4.5v3M16 6h3M9 4.5v2M8 5.5h2" stroke="currentColor" strokeOpacity={0.46} strokeWidth="1.85" />
  </svg>
);

export const Shirt: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg {...baseProps} className={className}>
    <path
      d="M9.2 5 6 6.8 3.8 10.4l2.8 1.6 1.2-1.8V19h8.4v-8.8l1.2 1.8 2.8-1.6L18 6.8 14.8 5"
      stroke="currentColor"
      strokeWidth="1.85"
    />
    <path d="M9.4 5a2.6 2.6 0 0 0 5.2 0" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const SlidersHorizontal: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M4.5 7.5h15M4.5 16.5h15" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.9" />
    <circle cx="9.5" cy="7.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.95" />
    <circle cx="14.5" cy="16.5" r="2.2" fill="none" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

export const Sliders: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M7 5v14M17 5v14" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.9" />
    <circle cx="7" cy="9.5" r="2.1" stroke="currentColor" strokeWidth="1.95" />
    <circle cx="17" cy="14.5" r="2.1" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

export const Star: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => {
  const isFilled = className.includes('fill-');
  return (
    <svg {...baseProps} className={className}>
      <path
        d="M12 4.3 14.3 9l5.2.7-3.8 3.6.9 5.2-4.6-2.4-4.6 2.4.9-5.2L4.5 9.7 9.7 9Z"
        fill={isFilled ? 'currentColor' : 'none'}
        stroke="currentColor"
        strokeWidth="1.8"
      />
    </svg>
  );
};

export const Send: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M19.5 4.8 4.8 11.2l5.7 2.3 2.3 5.7 6.7-14.4Z" stroke="currentColor" strokeWidth="1.9" />
    <path d="M10.5 13.5 15 9" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const FileText: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="5.5" y="4" width="13" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
    <path d="M9 9.2h6M9 13h6M9 16.5h3.8" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const RefreshCw: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M18.5 9.5A6.8 6.8 0 0 0 6.8 7.4" stroke="currentColor" strokeWidth="1.95" />
    <path d="M5.5 14.5a6.8 6.8 0 0 0 11.7 2.1" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M18.5 5.5v4h-4" stroke="currentColor" strokeWidth="1.95" />
    <path d="M5.5 18.5v-4h4" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
  </svg>
);

export const RotateCcw: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5.8 9.2A6.8 6.8 0 1 1 6.2 15.5" stroke="currentColor" strokeWidth="1.95" />
    <path d="M5 5.5v4h4" stroke="currentColor" strokeOpacity={0.5} strokeWidth="1.95" />
  </svg>
);

export const Trash2: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5 7h14" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
    <path d="M7.2 7l.8 11.2a1.8 1.8 0 0 0 1.8 1.6h4.4a1.8 1.8 0 0 0 1.8-1.6L16.8 7" stroke="currentColor" strokeWidth="1.9" />
    <path d="M9.8 4.2h4.4" stroke="currentColor" strokeWidth="1.9" />
  </svg>
);

/* ---------- Planner, Calendar & Location Icons ---------- */

export const Calendar: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="4.5" y="6" width="15" height="13.5" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
    <path d="M8.5 4v3.2M15.5 4v3.2M5 10.5h14" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const Clock: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M12 8v4.2l2.8 1.8" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const MapPin: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 20s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="12" cy="10" r="2.2" stroke="currentColor" strokeOpacity={0.46} strokeWidth="1.9" />
  </svg>
);

export const Sun: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.95" />
    <path d="M12 4.2v2M12 17.8v2M4.2 12h2M17.8 12h2M6.5 6.5l1.4 1.4M16.1 16.1l1.4 1.4" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const MessageSquare: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5 6.5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9.5L5.8 19.5v-3A2 2 0 0 1 5 14.5v-8Z" stroke="currentColor" strokeWidth="1.9" />
    <path d="M8.8 9.5h6.4M8.8 12.5h4.2" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.8" />
  </svg>
);

/* ---------- Virtual Try-On Icons ---------- */

export const Camera: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M4.5 9a2 2 0 0 1 2-2h2l1.2-2h4.6l1.2 2h2a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2V9Z" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="12" cy="13" r="3" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
  </svg>
);

export const Upload: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 15.5V5.5M8.2 9.2 12 5.4l3.8 3.8" stroke="currentColor" strokeWidth="1.95" />
    <path d="M5.5 16.5v1.5a1.5 1.5 0 0 0 1.5 1.5h10a1.5 1.5 0 0 0 1.5-1.5v-1.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
  </svg>
);

export const Columns2: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="4.5" y="5" width="15" height="14" rx="2.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M12 5v14" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const History: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M5.5 12a6.5 6.5 0 1 0 2-4.7" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M12 8.5v3.8l2.5 1.5M5 5.2v3.5h3.5" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

/* ---------- Checkout, Security, Auth & Agent Icons ---------- */

export const CreditCard: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="4" y="6" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
    <path d="M4.5 10.2h15M8 14.5h3.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const Package: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 4 19 7.8v8.4L12 20l-7-3.8V7.8Z" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5.5 8 12 11.6 18.5 8M12 11.6V19.6" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const Truck: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="3.5" y="6.5" width="10.5" height="9" rx="1.8" stroke="currentColor" strokeWidth="1.9" />
    <path d="M14 9.5h3.5l2.5 2.8V15.5h-6" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <circle cx="7.8" cy="17.2" r="1.8" stroke="currentColor" strokeWidth="1.85" />
    <circle cx="16.8" cy="17.2" r="1.8" stroke="currentColor" strokeWidth="1.85" />
  </svg>
);

export const Shield: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 4.2 18.5 6.8v4.9c0 4.1-2.8 7.1-6.5 8.3-3.7-1.2-6.5-4.2-6.5-8.3V6.8Z" stroke="currentColor" strokeWidth="1.9" />
    <path d="M12 7.8v7.6" stroke="currentColor" strokeOpacity={0.4} strokeWidth="1.8" />
  </svg>
);

export const ShieldCheck: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 4.2 18.5 6.8v4.9c0 4.1-2.8 7.1-6.5 8.3-3.7-1.2-6.5-4.2-6.5-8.3V6.8Z" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M9.2 12.1 11.2 14l3.8-4.2" stroke="currentColor" strokeWidth="2" />
  </svg>
);

export const Lock: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="5.5" y="10.5" width="13" height="9" rx="2.4" stroke="currentColor" strokeWidth="1.9" />
    <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const Mail: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <rect x="4" y="6" width="16" height="12" rx="2.5" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5.2 7.5 12 12.6l6.8-5.1" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
  </svg>
);

export const Eye: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M3.5 12s3.2-5.5 8.5-5.5 8.5 5.5 8.5 5.5-3.2 5.5-8.5 5.5S3.5 12 3.5 12Z" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <circle cx="12" cy="12" r="2.4" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

export const EyeOff: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M4.2 12s3-4.8 7.8-4.8c4.8 0 7.8 4.8 7.8 4.8" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M5 19 19 5" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

export const Settings: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.95" />
    <circle cx="12" cy="12" r="7.2" stroke="currentColor" strokeOpacity={0.42} strokeDasharray="3.2 3.2" strokeWidth="2.1" />
  </svg>
);

export const HelpCircle: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeOpacity={0.42} strokeWidth="1.9" />
    <path d="M9.8 9.5a2.3 2.3 0 1 1 3.6 1.9c-.8.5-1.4 1.1-1.4 2.1M12 16.5v.3" stroke="currentColor" strokeWidth="1.95" />
  </svg>
);

export const TrendingDown: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M4.5 7.5 10 13l3.5-3.2 6 6.2" stroke="currentColor" strokeWidth="1.95" />
    <path d="M15.2 16H19.5v-4.3" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.95" />
  </svg>
);

export const AlertCircle: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8.2" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.9" />
    <path d="M12 8.2v4.5M12 16v.3" stroke="currentColor" strokeWidth="2.1" />
  </svg>
);

export const Layers: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <path d="M12 4.5 19 8.5 12 12.5 5 8.5Z" stroke="currentColor" strokeWidth="1.9" />
    <path d="M5 12.8 12 16.8l7-4M5 16.5 12 20.2l7-3.7" stroke="currentColor" strokeOpacity={0.44} strokeWidth="1.85" />
  </svg>
);

export const Palette: React.FC<IconProps> = ({ className = 'w-4 h-4' }) => (
  <svg {...baseProps} className={className}>
    <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.9" />
    <circle cx="9.2" cy="10" r="1.2" stroke="currentColor" strokeOpacity={0.46} strokeWidth="1.8" />
    <circle cx="14.5" cy="9.5" r="1.2" stroke="currentColor" strokeOpacity={0.46} strokeWidth="1.8" />
    <circle cx="13.5" cy="14.5" r="1.5" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);
