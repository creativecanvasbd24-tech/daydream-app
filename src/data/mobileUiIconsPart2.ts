import { IconDefinition } from '../types/icon';

function rosettePath(cx: number, cy: number, rOuter: number, rInner: number, lobes: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / lobes;
  for (let i = 0; i < lobes; i++) {
    const aMid = -Math.PI / 2 + i * step;
    const aNext = -Math.PI / 2 + (i + 0.5) * step;
    const aEnd = -Math.PI / 2 + (i + 1) * step;
    const xOut = Math.round((cx + rOuter * Math.cos(aNext)) * 10) / 10;
    const yOut = Math.round((cy + rOuter * Math.sin(aNext)) * 10) / 10;
    const xIn1 = Math.round((cx + rInner * Math.cos(aMid)) * 10) / 10;
    const yIn1 = Math.round((cy + rInner * Math.sin(aMid)) * 10) / 10;
    const xIn2 = Math.round((cx + rInner * Math.cos(aEnd)) * 10) / 10;
    const yIn2 = Math.round((cy + rInner * Math.sin(aEnd)) * 10) / 10;
    if (i === 0) pts.push(`M${xIn1} ${yIn1}`);
    pts.push(`Q${xOut} ${yOut} ${xIn2} ${yIn2}`);
  }
  return `${pts.join(' ')} Z`;
}

function spinnerDots(cx: number, cy: number, radius: number, count: number) {
  const dots: Array<{ cx: number; cy: number; r: number; role: 'solid' | 'accent' }> = [];
  for (let i = 0; i < count; i++) {
    const a = (-90 + (360 / count) * i) * (Math.PI / 180);
    const x = Math.round((cx + radius * Math.cos(a)) * 10) / 10;
    const y = Math.round((cy + radius * Math.sin(a)) * 10) / 10;
    const r = Math.round((3.4 - i * 0.2) * 10) / 10;
    dots.push({ cx: x, cy: y, r, role: i < 4 ? 'solid' : 'accent' });
  }
  return dots;
}

const loadingDots = spinnerDots(32, 32, 18, 10);

export const MOBILE_UI_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'chat-bubble',
    index: 21,
    name: 'Chat Bubble',
    category: 'Status & Feedback',
    keywords: ['comment', 'messaging', 'typing', 'ellipsis', 'speech'],
    fixSummary: 'Smoothed rounded speech bubble tail with centered three-dot typing indicator.',
    primitives: [
      { tag: 'path', attrs: { d: 'M32 14 C20 14 11 21.5 11 31 C11 36.2 13.8 40.8 18.2 44 L15.5 52 L24.5 47.2 C26.8 47.7 29.3 48 32 48 C44 48 53 40.5 53 31 C53 21.5 44 14 32 14 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 31, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 31, r: 2.3 }, role: 'accent' },
    ],
  },
  {
    id: 'video-player',
    index: 22,
    name: 'Video Player',
    category: 'Actions & Files',
    keywords: ['media', 'play', 'stream', 'player', 'scrubber'],
    fixSummary: 'Aligned widescreen video player frame with centered play button and timeline scrubber.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 44, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27,23 27,36 39,29.5' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 42.5, x2: 49, y2: 42.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 42.5, r: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'audio-control',
    index: 23,
    name: 'Audio Control',
    category: 'Actions & Files',
    keywords: ['volume', 'speaker', 'sound', 'mute', 'waves'],
    fixSummary: 'Symmetrized speaker cone and three concentric right-facing sound arcs.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 26, width: 7, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '18,26 30,17 30,47 18,38' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 27 A7 7 0 0 1 36 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M41 22.5 A12.5 12.5 0 0 1 41 41.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 18 A18 18 0 0 1 46 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'location-pin',
    index: 24,
    name: 'Location Pin',
    category: 'Account & System',
    keywords: ['map marker', 'gps', 'place', 'pin', 'coordinates'],
    fixSummary: 'Constructed symmetrical teardrop map marker around centered circular cutout.',
    primitives: [
      { tag: 'path', attrs: { d: 'M32 10 C22.5 10 15 17.5 15 27 C15 39 32 54 32 54 C32 54 49 39 49 27 C49 17.5 41.5 10 32 10 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 26.5, r: 6.5 }, role: 'surface' },
    ],
  },
  {
    id: 'map-navigation',
    index: 25,
    name: 'Map Navigation',
    category: 'Account & System',
    keywords: ['folded map', 'directions', 'route', 'pin', 'waypoints'],
    fixSummary: 'Aligned 3-panel folded map creases with dashed route path terminating at map pin.',
    primitives: [
      { tag: 'polygon', attrs: { points: '10,16 24,11 24,47 10,52' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,11 39,16 39,52 24,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,16 53,11 53,47 39,52' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 42 Q23 20 31 32 T43 40', 'stroke-dasharray': '3 2.5' }, role: 'stroke' },
      // Destination pin right
      { tag: 'path', attrs: { d: 'M46 27 C41.5 27 38 30.5 38 35 C38 41 46 49 46 49 C46 49 54 41 54 35 C54 30.5 50.5 27 46 27 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 34.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'payment-screen',
    index: 26,
    name: 'Payment Screen',
    category: 'Account & System',
    keywords: ['credit card', 'checkout', 'billing', 'wallet', 'card'],
    fixSummary: 'Aligned payment card bezel, top magnetic stripe band, and bottom-right card network emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 16, width: 44, height: 32, rx: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 22, width: 44, height: 6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 28, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 23, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41, cy: 39.5, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45.5, cy: 39.5, r: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'login-form',
    index: 27,
    name: 'Login Form',
    category: 'Controls & Forms',
    keywords: ['sign in', 'credentials', 'auth', 'password', 'lock'],
    fixSummary: 'Replaced raster ID and ***** font text inside input fields with crisp vector bars, dots, and lock.',
    primitives: [
      // Username field
      { tag: 'rect', attrs: { x: 11, y: 13, width: 39, height: 13, rx: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 17.5, r: 2.1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M14 23 C14.5 20.5 20.5 20.5 21 23' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 19.5, x2: 39, y2: 19.5 }, role: 'stroke' },
      // Password field
      { tag: 'rect', attrs: { x: 11, y: 31, width: 39, height: 13, rx: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 37.5, r: 2.3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18.8, y1: 37.5, x2: 22.5, y2: 37.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 37.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 30, cy: 37.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 34, cy: 37.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38, cy: 37.5, r: 1.3 }, role: 'solid' },
      // Lock overlapping bottom-right
      { tag: 'path', attrs: { d: 'M43 39 V35 A3.5 3.5 0 0 1 50 35 V39' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 39, width: 13, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 44, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46.5, y1: 45.5, x2: 46.5, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'password-visibility',
    index: 28,
    name: 'Password Visibility',
    category: 'Controls & Forms',
    keywords: ['show password', 'eye', 'reveal', 'dots', 'mask'],
    fixSummary: 'Symmetrized eye iris centered above 5 evenly spaced password dots inside rounded pill.',
    primitives: [
      // Eye top
      { tag: 'path', attrs: { d: 'M15 24 Q32 11 49 24 Q32 37 15 24 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 2.2 }, role: 'solid' },
      // Password pill bottom
      { tag: 'rect', attrs: { x: 14, y: 39, width: 36, height: 11, rx: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 44.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 27, cy: 44.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 44.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 37, cy: 44.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42, cy: 44.5, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'progress-indicator',
    index: 29,
    name: 'Progress Indicator',
    category: 'Status & Feedback',
    keywords: ['progress bar', 'loading', 'completion', 'meter', 'percentage'],
    fixSummary: 'Centered capsule progress track filled cleanly with rounded internal progress bar.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 26, width: 46, height: 12, rx: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 28, width: 28, height: 8, rx: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'loading-state',
    index: 30,
    name: 'Loading State',
    category: 'Status & Feedback',
    keywords: ['spinner', 'busy', 'activity indicator', 'wait', 'dots'],
    fixSummary: 'Computed exact 10-dot 36-degree radial spinner circle with smooth progressive dot sizing.',
    primitives: loadingDots.map((d) => ({
      tag: 'circle',
      attrs: { cx: d.cx, cy: d.cy, r: d.r },
      role: d.role,
    })),
  },
  {
    id: 'error-message',
    index: 31,
    name: 'Error Message',
    category: 'Status & Feedback',
    keywords: ['warning', 'alert', 'triangle', 'exclamation', 'error'],
    fixSummary: 'Symmetrized rounded warning triangle around centered exclamation stem and dot.',
    primitives: [
      { tag: 'path', attrs: { d: 'M29.4 13.5 C30.6 11.4 33.4 11.4 34.6 13.5 L51.5 44 C52.7 46.1 51.2 49 48.8 49 H15.2 C12.8 49 11.3 46.1 12.5 44 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30.2, y: 23, width: 3.6, height: 13, rx: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 41.5, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'success-notification',
    index: 32,
    name: 'Success Notification',
    category: 'Status & Feedback',
    keywords: ['verified', 'done', 'badge', 'checkmark', 'complete'],
    fixSummary: 'Computed exact 10-lobe scalloped success rosette centering bold confirmation checkmark.',
    primitives: [
      { tag: 'path', attrs: { d: rosettePath(32, 32, 22, 18, 10) }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '23.5,32.5 29.5,38.5 41.5,25.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'accessibility',
    index: 33,
    name: 'Accessibility',
    category: 'Account & System',
    keywords: ['a11y', 'wheelchair', 'inclusive', 'universal', 'support'],
    fixSummary: 'Symmetrized concentric accessibility emblem ring with balanced seated figure geometry.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 22 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 18 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 15 }, role: 'surface' },
      // Seated figure
      { tag: 'circle', attrs: { cx: 31, cy: 22.5, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 27 V35 H38.5 L41 42' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 30.5, x2: 36, y2: 30.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34.5 39 A6.5 6.5 0 1 1 26.5 32.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'app-widget',
    index: 34,
    name: 'App Widget',
    category: 'Navigation & Layout',
    keywords: ['bento grid', 'cards', 'tiles', 'modular', 'home widget'],
    fixSummary: 'Aligned bento-style widget tiles inside clean rounded app container frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 38, rx: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 17, width: 22, height: 17, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 37, width: 10, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 37, width: 10, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 17, width: 11, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 28, width: 11, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 39, width: 11, height: 8, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'dashboard-tile',
    index: 35,
    name: 'Dashboard Tile',
    category: 'Navigation & Layout',
    keywords: ['analytics card', 'bar chart', 'pie', 'stats', 'widget'],
    fixSummary: 'Balanced bar chart and pie chart widgets cleanly inside rounded dashboard card.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 38, rx: 3.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 20, x2: 29, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 24, x2: 24, y2: 24 }, role: 'stroke' },
      // 3 Bars bottom-left
      { tag: 'rect', attrs: { x: 15, y: 36, width: 4.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 32, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 27, width: 4.5, height: 18 }, role: 'accent' },
      // Pie chart right
      { tag: 'circle', attrs: { cx: 43, cy: 33, r: 8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 33 V25 A8 8 0 0 1 51 33 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'tab-navigation',
    index: 36,
    name: 'Tab Navigation',
    category: 'Navigation & Layout',
    keywords: ['bottom tabs', 'tab bar', 'mobile nav', 'app shell', 'home'],
    fixSummary: 'Aligned open mobile viewport U-frame with bottom tab bar highlighting active home tab.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 13 V48 A3 3 0 0 0 15 51 H49 A3 3 0 0 0 52 48 V13' }, role: 'stroke' },
      // Bottom tab bar
      { tag: 'rect', attrs: { x: 23.5, y: 36, width: 28.5, height: 15, rx: 2 }, role: 'accent' },
      // Home tab icon left
      { tag: 'polygon', attrs: { points: '19,38 14,43 16,43 16,48 22,48 22,43 24,43' }, role: 'accent' },
      // Center app tab icon
      { tag: 'rect', attrs: { x: 30, y: 40.5, width: 6, height: 6, rx: 1.5 }, role: 'solid' },
      // Right profile tab icon
      { tag: 'circle', attrs: { cx: 44.5, cy: 41.5, r: 2 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M41.5 47 C42 44.5 47 44.5 47.5 47 Z' }, role: 'solid' },
    ],
  },
  {
    id: 'pagination',
    index: 37,
    name: 'Pagination',
    category: 'Navigation & Layout',
    keywords: ['carousel dots', 'pager', 'prev next', 'steps', 'slider'],
    fixSummary: 'Evenly spaced three page dots framed by symmetrical left and right chevron arrows.',
    primitives: [
      { tag: 'polyline', attrs: { points: '16,27 11,32 16,37' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 32, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 32, r: 2.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '48,27 53,32 48,37' }, role: 'stroke' },
    ],
  },
  {
    id: 'refresh-action',
    index: 38,
    name: 'Refresh Action',
    category: 'Actions & Files',
    keywords: ['reload', 'sync', 'update', 'rotate', 'retry'],
    fixSummary: 'Symmetrized dual 180-degree curved refresh arrows with clean triangular arrowheads.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 31 A15 15 0 0 1 43 21.5 L46 18 V27 H37 L40 24 A11 11 0 0 0 21 31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M47 33 A15 15 0 0 1 21 42.5 L18 46 V37 H27 L24 40 A11 11 0 0 0 43 33 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'external-link',
    index: 39,
    name: 'External Link',
    category: 'Navigation & Layout',
    keywords: ['open new tab', 'outbound', 'launch', 'redirect', 'arrow'],
    fixSummary: 'Balanced open-corner square container with bold 45-degree outbound arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M30 19 H17 A3 3 0 0 0 14 22 V47 A3 3 0 0 0 17 50 H42 A3 3 0 0 0 45 47 V34' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '35,14 50,14 50,29 45.5,24.5 32,38 28,34 41.5,20.5' }, role: 'accent' },
    ],
  },
  {
    id: 'mobile-gesture',
    index: 40,
    name: 'Mobile Gesture',
    category: 'Actions & Files',
    keywords: ['touch', 'tap', 'swipe', 'finger', 'interaction'],
    fixSummary: 'Centered concentric tap ripples under index finger gesture with crisp left-swipe arrow.',
    primitives: [
      // Left swipe arrow
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 11, y2: 21 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,17.5 11,21 14.5,24.5' }, role: 'stroke' },
      // Touch ripples
      { tag: 'path', attrs: { d: 'M24.5 24 A9 9 0 1 1 40.5 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27.5 23 A5.5 5.5 0 1 1 37.5 23' }, role: 'stroke' },
      // Pointing hand
      { tag: 'path', attrs: { d: 'M30 39 V22 A2.5 2.5 0 0 1 35 22 V33 L44.5 35 A3 3 0 0 1 47 38 V46 A7 7 0 0 1 40 53 H32.5 A7 7 0 0 1 26.5 49.5 L22 42 A2 2 0 0 1 25.2 39.5 L30 43 Z' }, role: 'surface' },
    ],
  },
];
