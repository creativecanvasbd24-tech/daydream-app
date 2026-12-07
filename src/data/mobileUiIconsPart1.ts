import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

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

function starPath(cx: number, cy: number, rOuter: number, rInner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = Math.round((cx + r * Math.cos(a)) * 10) / 10;
    const y = Math.round((cy + r * Math.sin(a)) * 10) / 10;
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

export const MOBILE_UI_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'navigation-menu',
    index: 1,
    name: 'Navigation Menu',
    category: 'Navigation & Layout',
    keywords: ['hamburger', 'drawer', 'bars', 'menu', 'nav'],
    fixSummary: 'Aligned three uniform rounded horizontal menu bars centered on 64x64 canvas.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 17, width: 38, height: 5, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 29.5, width: 38, height: 5, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 42, width: 38, height: 5, rx: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'home-screen',
    index: 2,
    name: 'Home Screen',
    category: 'Navigation & Layout',
    keywords: ['mobile', 'smartphone', 'dashboard', 'home', 'launcher'],
    fixSummary: 'Centered home house emblem inside crisp smartphone viewport bezel.',
    primitives: [
      { tag: 'rect', attrs: { x: 19, y: 9, width: 26, height: 46, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21.5, y: 14, width: 21, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 11.5, x2: 35, y2: 11.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 51.5, r: 1.3 }, role: 'solid' },
      // House emblem
      { tag: 'polygon', attrs: { points: '32,22 23,30 25,30 25,39 39,39 39,30 41,30' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 32.5, width: 5, height: 6.5, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'user-profile',
    index: 3,
    name: 'User Profile',
    category: 'Account & System',
    keywords: ['avatar', 'account', 'person', 'member', 'circle'],
    fixSummary: 'Centered user head and shoulder bust precisely inside outer circular profile badge.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 22 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 7.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17.5 48.5 C19.5 39 44.5 39 46.5 48.5 A22 22 0 0 1 17.5 48.5 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'search-field',
    index: 4,
    name: 'Search Field',
    category: 'Controls & Forms',
    keywords: ['search bar', 'input', 'find', 'magnifying glass', 'pill'],
    fixSummary: 'Symmetrized pill search input field with aligned left magnifying glass icon.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 22, width: 44, height: 20, rx: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 31, r: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24.3, y1: 34.3, x2: 28, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'notification-bell',
    index: 5,
    name: 'Notification Bell',
    category: 'Status & Feedback',
    keywords: ['alerts', 'ringing', 'push', 'bell', 'reminder'],
    fixSummary: 'Symmetrized bell silhouette, bottom clapper, and dual vibration wave arcs.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 13.5, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 35 V28 A12 12 0 0 1 44 28 V35 L48 43 H16 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27.5 43 A4.5 4.5 0 0 0 36.5 43' }, role: 'surface' },
      // Left & right sound arcs
      { tag: 'path', attrs: { d: 'M15 22 A15 15 0 0 0 15 35' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10.5 18.5 A20 20 0 0 0 10.5 38.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 22 A15 15 0 0 1 49 35' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M53.5 18.5 A20 20 0 0 1 53.5 38.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'settings-panel',
    index: 6,
    name: 'Settings Panel',
    category: 'Account & System',
    keywords: ['preferences', 'config', 'gear', 'options', 'window'],
    fixSummary: 'Constructed symmetrical cogwheel via gearPath beside aligned configuration lines inside panel.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 38, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 7.5, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 16.75, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 16.75, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 16.75, r: 1.2 }, role: 'surface' },
      // Gear left
      { tag: 'path', attrs: { d: gearPath(22.5, 35.5, 8.5, 5.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 35.5, r: 2.8 }, role: 'surface' },
      // Setting bars right
      { tag: 'line', attrs: { x1: 35, y1: 29, x2: 49, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 35.5, x2: 49, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 45, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'toggle-switch',
    index: 7,
    name: 'Toggle Switch',
    category: 'Controls & Forms',
    keywords: ['switch', 'boolean', 'on off', 'control', 'pill'],
    fixSummary: 'Centered pill switch track with crisp active thumb knob aligned on the right.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 20, width: 44, height: 24, rx: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 32, r: 8.5 }, role: 'accent' },
    ],
  },
  {
    id: 'dropdown-menu',
    index: 8,
    name: 'Dropdown Menu',
    category: 'Navigation & Layout',
    keywords: ['select', 'combobox', 'picker', 'caret', 'chevron'],
    fixSummary: 'Aligned rounded select box with crisp right-aligned downward chevron caret.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 22, width: 44, height: 20, rx: 3 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '42,29.5 46,34 50,29.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'filter-control',
    index: 9,
    name: 'Filter Control',
    category: 'Controls & Forms',
    keywords: ['funnel', 'sliders', 'sort', 'refine', 'query'],
    fixSummary: 'Aligned conical filter funnel beside twin vertical equalizer sliders.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,15 39,15 28,31 28,48 22,52 22,31' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 25, cy: 15, rx: 14, ry: 3 }, role: 'surface' },
      // Twin vertical sliders right
      { tag: 'line', attrs: { x1: 44, y1: 23, x2: 44, y2: 49 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 40, r: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 52, y1: 23, x2: 52, y2: 49 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 52, cy: 31, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'slider-control',
    index: 10,
    name: 'Slider Control',
    category: 'Controls & Forms',
    keywords: ['range', 'adjust', 'eq', 'settings', 'tracks'],
    fixSummary: 'Evenly spaced three horizontal slider tracks with staggered circular control knobs.',
    primitives: [
      { tag: 'line', attrs: { x1: 10, y1: 18, x2: 54, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 22, cy: 18, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 32, x2: 54, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 42, cy: 32, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 46, x2: 54, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 46, r: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'checkbox',
    index: 11,
    name: 'Checkbox',
    category: 'Controls & Forms',
    keywords: ['check', 'tick', 'selected', 'form', 'confirm'],
    fixSummary: 'Centered rounded checkbox square housing bold symmetrical checkmark stroke.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '21,32.5 28.5,40 43.5,24.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'radio-button',
    index: 12,
    name: 'Radio Button',
    category: 'Controls & Forms',
    keywords: ['option', 'selected', 'circle', 'choice', 'input'],
    fixSummary: 'Centered concentric outer ring and solid-filled accent inner radio dot.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 11.5 }, role: 'accent' },
    ],
  },
  {
    id: 'calendar-picker',
    index: 13,
    name: 'Calendar Picker',
    category: 'Controls & Forms',
    keywords: ['date picker', 'calendar', 'select day', 'hand', 'schedule'],
    fixSummary: 'Aligned ring-bound calendar date grid under pointing cursor hand at bottom-right.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 36, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 14, width: 36, height: 8, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 10, x2: 20, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 10, x2: 38, y2: 16 }, role: 'stroke' },
      // Grid cells
      { tag: 'rect', attrs: { x: 15.5, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.5, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36.5, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15.5, y: 33, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.5, y: 33, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 33, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15.5, y: 40, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.5, y: 40, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      // Touch pointer hand
      { tag: 'path', attrs: { d: 'M38 41 V31 A2 2 0 0 1 42 31 V38 L49 39.5 A2.5 2.5 0 0 1 51 42 V48 A5.5 5.5 0 0 1 45.5 53.5 H40 A5.5 5.5 0 0 1 35 50.5 L31.5 44.5 A1.8 1.8 0 0 1 34 42 L38 45 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'date-selector',
    index: 14,
    name: 'Date Selector',
    category: 'Controls & Forms',
    keywords: ['date input', 'mm/dd', 'form field', 'format', 'calendar'],
    fixSummary: 'Converted font-dependent MM/DD placeholder text into crisp vector segment bars with slash divider.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 21, width: 44, height: 22, rx: 4 }, role: 'surface' },
      // Pure-vector MM / DD field skeleton (zero <text>)
      { tag: 'rect', attrs: { x: 15, y: 29, width: 11, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 38, x2: 34, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 38, y: 29, width: 11, height: 6, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'upload-file',
    index: 15,
    name: 'Upload File',
    category: 'Actions & Files',
    keywords: ['upload', 'document', 'import', 'arrow up', 'attachment'],
    fixSummary: 'Centered bold upward arrow inside clean folded-corner document sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 11 H39 L47 19 V53 H17 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 11 V19 H47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,25 24,34 29,34 29,44 35,44 35,34 40,34' }, role: 'accent' },
    ],
  },
  {
    id: 'download-file',
    index: 16,
    name: 'Download File',
    category: 'Actions & Files',
    keywords: ['download', 'export', 'document', 'arrow down', 'save'],
    fixSummary: 'Centered bold downward arrow inside clean folded-corner document sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 11 H39 L47 19 V53 H17 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 11 V19 H47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,25 35,25 35,35 40,35 32,44 24,35 29,35' }, role: 'accent' },
    ],
  },
  {
    id: 'share-action',
    index: 17,
    name: 'Share Action',
    category: 'Actions & Files',
    keywords: ['share', 'social', 'network', 'forward', 'nodes'],
    fixSummary: 'Symmetrized 3-node share graph links with uniform circular node weights.',
    primitives: [
      { tag: 'line', attrs: { x1: 18, y1: 32, x2: 45, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 32, x2: 45, y2: 48 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 16, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 48, r: 6.5 }, role: 'accent' },
    ],
  },
  {
    id: 'bookmark',
    index: 18,
    name: 'Bookmark',
    category: 'Actions & Files',
    keywords: ['save', 'bookmark', 'ribbon', 'reading list', 'tag'],
    fixSummary: 'Symmetrized bookmark ribbon tag with clean bottom chevron cutout.',
    primitives: [
      { tag: 'path', attrs: { d: 'M19 11 H45 A2 2 0 0 1 47 13 V53 L32 42 L17 53 V13 A2 2 0 0 1 19 11 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'favorite',
    index: 19,
    name: 'Favorite',
    category: 'Actions & Files',
    keywords: ['award', 'star', 'badge', 'rosette', 'featured'],
    fixSummary: 'Computed exact 10-lobe rosette seal and 5-point star above symmetrical bottom ribbon tails.',
    primitives: [
      { tag: 'polygon', attrs: { points: '23,38 19,53 26,49 29,54 31,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,38 45,53 38,49 35,54 33,40' }, role: 'accent' },
      { tag: 'path', attrs: { d: rosettePath(32, 26, 16, 12.5, 10) }, role: 'accent' },
      { tag: 'path', attrs: { d: starPath(32, 26, 8.5, 3.8) }, role: 'surface' },
    ],
  },
  {
    id: 'message-inbox',
    index: 20,
    name: 'Message Inbox',
    category: 'Status & Feedback',
    keywords: ['inbox', 'tray', 'mail', 'messages', 'archive'],
    fixSummary: 'Symmetrized perspective inbox tray with smooth front U-slot cutout.',
    primitives: [
      { tag: 'polygon', attrs: { points: '19,16 45,16 53,34 11,34' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 34 H24 A8 8 0 0 0 40 34 H53 V47 A3 3 0 0 1 50 50 H14 A3 3 0 0 1 11 47 Z' }, role: 'accent' },
    ],
  },
];
