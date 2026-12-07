import { IconDefinition } from '../types/icon';
import { chamferRectPath, octagonBadgePath } from './svgGeometry';

export const POPULAR_ESSENTIALS_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'pop-upload-file',
    index: 21,
    name: 'Upload File',
    category: 'Files, Media & Productivity',
    keywords: ['upload', 'import', 'publish', 'arrow', 'tray'],
    fixSummary:
      'Paired a chamfered dock tray with a bold cobalt upward upload arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 36 V47 L16 51 H49 L52 48 V36' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 32, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 32, y2: 14 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '23,22 32,13 41,22' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-calendar-schedule',
    index: 22,
    name: 'Calendar & Schedule',
    category: 'Files, Media & Productivity',
    keywords: ['calendar', 'date', 'schedule', 'event', 'planner'],
    fixSummary:
      'Constructed a chamfered dual-ring calendar featuring an ice-blue header wash and highlighted cobalt event slot.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 42, 38, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 23, x2: 53, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 10, x2: 23, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 10, x2: 41, y2: 18 }, role: 'stroke' },
      // Date grid
      { tag: 'rect', attrs: { x: 17, y: 28, width: 7, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28.5, y: 28, width: 7, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 28, width: 7, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 38, width: 7, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28.5, y: 38, width: 18.5, height: 6, rx: 1.2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pop-clock-time-tracking',
    index: 23,
    name: 'Clock & Time Tracking',
    category: 'Files, Media & Productivity',
    keywords: ['clock', 'time', 'timer', 'duration', 'schedule'],
    fixSummary:
      'Highlighted a crisp 15-minute cobalt duration wedge inside a symmetric clock dial.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M32 32 V17 A15 15 0 0 1 47 32 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '32,19 32,32 42,32' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-checklist-tasks',
    index: 24,
    name: 'Checklist & Tasks',
    category: 'Files, Media & Productivity',
    keywords: ['checklist', 'tasks', 'todo', 'clipboard', 'done'],
    fixSummary:
      'Constructed a chamfered clipboard task sheet with cobalt verified task items.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(14, 14, 36, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 24, y: 10, width: 16, height: 7, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 20, y: 24, width: 6, height: 6, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '21.5,27 23,28.5 25,25.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 30, y1: 27, x2: 44, y2: 27 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 34, width: 6, height: 6, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '21.5,37 23,38.5 25,35.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 30, y1: 37, x2: 44, y2: 37 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 44, width: 6, height: 6, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 47, x2: 40, y2: 47 }, role: 'mutedStroke' },
    ],
  },
  {
    id: 'pop-shopping-cart',
    index: 25,
    name: 'Shopping Cart',
    category: 'Commerce, Finance & Growth',
    keywords: ['cart', 'shopping', 'checkout', 'ecommerce', 'bag'],
    fixSummary:
      'Constructed a balanced checkout shopping cart with an ice-blue chamfered basket and solid cobalt wheels.',
    primitives: [
      { tag: 'polyline', attrs: { points: '10,16 17,16 23,40 49,40' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '18.5,21 53,21 49.5,36 22,36' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 27, y1: 26, x2: 45, y2: 26 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 31, x2: 43, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 48, r: 3.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 46, cy: 48, r: 3.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-credit-card-billing',
    index: 26,
    name: 'Credit Card & Billing',
    category: 'Commerce, Finance & Growth',
    keywords: ['credit card', 'payment', 'billing', 'checkout', 'subscription'],
    fixSummary:
      'Framed a chamfered payment card with a cobalt EMV chip and clean stripe geometry.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 17, 44, 30, 6, 3.5, 2.2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 10, y: 23, width: 44, height: 6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 15, y: 33, width: 9, height: 7, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 28, y1: 36.5, x2: 47, y2: 36.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 41, x2: 40, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'pop-digital-wallet',
    index: 27,
    name: 'Digital Wallet',
    category: 'Commerce, Finance & Growth',
    keywords: ['wallet', 'money', 'balance', 'payout', 'finance'],
    fixSummary:
      'Constructed a chamfered digital wallet body with a cobalt clasp flap and snap pin.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 21 L44 13 L47 21' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(11, 20, 40, 30, 5.5, 3.5, 2.2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 37, y: 29, width: 16, height: 12, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 43, cy: 35, r: 2.2 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 31, y2: 27 }, role: 'mutedStroke' },
    ],
  },
  {
    id: 'pop-invoice-receipt',
    index: 28,
    name: 'Invoice & Receipt',
    category: 'Commerce, Finance & Growth',
    keywords: ['invoice', 'receipt', 'bill', 'statement', 'tax'],
    fixSummary:
      'Framed a crisp serrated receipt slip with cobalt total bar and clean itemized line entries.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M16 11 H43 L48 16 V52 L42.5 48.5 L37.5 52 L32 48.5 L26.5 52 L21.5 48.5 L16 52 Z' },
        role: 'headerWash',
      },
      { tag: 'line', attrs: { x1: 22, y1: 21, x2: 41, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 27, x2: 36, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 33, x2: 39, y2: 33 }, role: 'mutedStroke' },
      { tag: 'rect', attrs: { x: 22, y: 38, width: 20, height: 6, rx: 1.2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pop-analytics-chart',
    index: 29,
    name: 'Analytics Chart',
    category: 'Commerce, Finance & Growth',
    keywords: ['analytics', 'chart', 'growth', 'bars', 'report'],
    fixSummary:
      'Framed rising metric bars and a cobalt growth trend line inside a chamfered 3-dot frame.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 16, y: 38, width: 6, height: 9, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 25, y: 33, width: 6, height: 14, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 34, y: 28, width: 6, height: 19, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 43, y: 24, width: 6, height: 23, rx: 1 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '17,33 28,27 36,24 46,21' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-growth-rocket',
    index: 30,
    name: 'Growth Rocket',
    category: 'Commerce, Finance & Growth',
    keywords: ['rocket', 'launch', 'startup', 'growth', 'boost'],
    fixSummary:
      'Constructed a clean upward rocket with cobalt porthole, swept fins, and thruster flame.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 35 L16 40 L18 46 L26 42' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M40 35 L48 40 L46 46 L38 42' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 10 C25 17 23 27 25 43 H39 C41 27 39 17 32 10 Z' }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M28 45 L32 54 L36 45' }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-target-goals',
    index: 31,
    name: 'Target & Goals',
    category: 'Commerce, Finance & Growth',
    keywords: ['target', 'goal', 'bullseye', 'okr', 'aim'],
    fixSummary:
      'Centered concentric target rings with a cobalt bullseye struck by a crisp diagonal arrow.',
    primitives: [
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 18 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 2.2 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 30, y1: 34, x2: 50, y2: 14 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44,14 50,14 50,20' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-discount-tag',
    index: 32,
    name: 'Discount & Tag',
    category: 'Commerce, Finance & Growth',
    keywords: ['tag', 'price', 'discount', 'offer', 'promo'],
    fixSummary:
      'Constructed a chamfered price tag with cobalt eyelet ring and geometric percentage bars.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M14 14 H31 L51 34 L34 51 L14 31 Z' },
        role: 'headerWash',
      },
      { tag: 'circle', attrs: { cx: 22.5, cy: 22.5, r: 2.8 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 28, y1: 39, x2: 39, y2: 28 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 29, cy: 29, r: 2.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 38, cy: 38, r: 2.2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pop-security-shield',
    index: 33,
    name: 'Security Shield',
    category: 'Security, Location & Media',
    keywords: ['shield', 'security', 'protection', 'trust', 'safety'],
    fixSummary:
      'Constructed a chamfered-wash security shield centering a solid cobalt octagonal checkmark badge.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M32 11 L49 17.5 V32 C49 43 41 49.5 32 53 C23 49.5 15 43 15 32 V17.5 Z' },
        role: 'headerWash',
      },
      { tag: 'path', attrs: { d: octagonBadgePath(32, 31, 9) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '27.5,31 30.5,34 36.5,28' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pop-lock-privacy',
    index: 34,
    name: 'Lock & Privacy',
    category: 'Security, Location & Media',
    keywords: ['lock', 'privacy', 'password', 'secure', 'encrypted'],
    fixSummary:
      'Balanced a symmetric shackle and chamfered padlock body with a cobalt keyhole.',
    primitives: [
      { tag: 'path', attrs: { d: 'M23 27 V20 C23 14.5 27 11.5 32 11.5 C37 11.5 41 14.5 41 20 V27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: chamferRectPath(16, 27, 32, 24, 5, 3.5, 2.2) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 2.8 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 39.8, x2: 32, y2: 44.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-key-access',
    index: 35,
    name: 'Key & Access',
    category: 'Security, Location & Media',
    keywords: ['key', 'access', 'token', 'credentials', 'unlock'],
    fixSummary:
      'Constructed a chamfered-bow access key with clean cobalt keyway teeth.',
    primitives: [
      { tag: 'circle', attrs: { cx: 22, cy: 32, r: 11 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 20, cy: 32, r: 4 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 33, y1: 32, x2: 53, y2: 32 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 44, y1: 32, x2: 44, y2: 39 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 32, x2: 50, y2: 41 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-verified-badge',
    index: 36,
    name: 'Verified Badge',
    category: 'Security, Location & Media',
    keywords: ['verified', 'check', 'approved', 'official', 'seal'],
    fixSummary:
      'Centered a signature solid cobalt octagonal verified seal ringed by a crisp outer halo.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: octagonBadgePath(32, 32, 14) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '25.5,32 30,36.5 39,27.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pop-location-pin',
    index: 37,
    name: 'Location Pin',
    category: 'Security, Location & Media',
    keywords: ['location', 'map', 'pin', 'gps', 'address'],
    fixSummary:
      'Constructed a clean map pin teardrop in headerWash over a subtle shadow ring with cobalt center.',
    primitives: [
      { tag: 'ellipse', attrs: { cx: 32, cy: 50, rx: 12, ry: 3.5 }, role: 'mutedSurface' },
      {
        tag: 'path',
        attrs: { d: 'M32 11 C22.5 11 16 17.8 16 26.8 C16 36.5 32 49.5 32 49.5 C32 49.5 48 36.5 48 26.8 C48 17.8 41.5 11 32 11 Z' },
        role: 'headerWash',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 26.5, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 26.5, r: 2.3 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-camera-photo',
    index: 38,
    name: 'Camera & Photo',
    category: 'Security, Location & Media',
    keywords: ['camera', 'photo', 'capture', 'image', 'media'],
    fixSummary:
      'Constructed a chamfered camera chassis with top viewfinder prism and cobalt aperture lens.',
    primitives: [
      { tag: 'path', attrs: { d: 'M23 19 L26 14 H38 L41 19' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(10, 19, 44, 30, 6, 3.5, 2.2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 46, cy: 25, r: 1.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-music-audio',
    index: 39,
    name: 'Music & Audio',
    category: 'Security, Location & Media',
    keywords: ['music', 'audio', 'sound', 'player', 'media'],
    fixSummary:
      'Paired a crisp beamed audio note with cobalt soundwave bars inside a clean 64×64 canvas.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 41 V17 L46 13 V37' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 23, x2: 46, y2: 19 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 42.5, r: 5.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 38.5, r: 5.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 12, y1: 25, x2: 12, y2: 33 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 52, y1: 21, x2: 52, y2: 29 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-power-lightning',
    index: 40,
    name: 'Power & Lightning',
    category: 'Security, Location & Media',
    keywords: ['lightning', 'bolt', 'energy', 'fast', 'instant'],
    fixSummary:
      'Centered a crisp electric bolt inside a signature cobalt octagonal power badge.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: octagonBadgePath(32, 32, 14) }, role: 'blueSolid' },
      { tag: 'polygon', attrs: { points: '33.5,21 25.5,33 31.5,33 29.5,43 38.5,30.5 32.5,30.5' }, role: 'inverseSolid' },
    ],
  },
];
