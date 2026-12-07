import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, isoCubeFaces, octagonBadgePath } from './svgGeometry';

export const STARTUP_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'ideation',
    index: 1,
    name: 'Ideation',
    category: 'Strategy & Vision',
    keywords: ['ideation', 'brain', 'lightbulb', 'idea', 'innovation'],
    fixSummary:
      'Redrawn in Chamfered Cobalt Duotone with clean half-brain neural folds, cobalt-tinted bulb dome, crisp vertical split, and geometric spark rays.',
    primitives: [
      // Left half: brain hemisphere
      {
        tag: 'path',
        attrs: {
          d: 'M32 13 C25 13 20 17 20 22 C16.5 23 15 26.5 16.5 30 C14.5 33 16 37.5 20 38.5 C21 42 25.5 43.5 28 42.5 L32 42.5 Z',
        },
        role: 'mutedSurface',
      },
      {
        tag: 'path',
        attrs: { d: 'M24 20 C26 22 25 25 22 26 M21 31 C24 31 26 33 25 36 M28 17 C27 20 29 22 28 25' },
        role: 'stroke',
      },
      // Right half: glowing bulb dome
      {
        tag: 'path',
        attrs: {
          d: 'M32 13 C40.5 13 46.5 19.5 46.5 27.5 C46.5 33 43 36.5 40.5 39.5 C39.5 41 39 42.5 39 44 L32 44 Z',
        },
        role: 'blueAccent',
      },
      { tag: 'path', attrs: { d: 'M36 19 C39.5 20.5 41.5 23.5 41.5 27' }, role: 'blueStroke' },
      // Screw base & bottom contact
      { tag: 'rect', attrs: { x: 26, y: 44, width: 12, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 48, x2: 38, y2: 48 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28.5 52 H35.5 L34 55 H30 Z' }, role: 'blueSolid' },
      // Spark rays right
      { tag: 'line', attrs: { x1: 49, y1: 16, x2: 53, y2: 13 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 51, y1: 26, x2: 56, y2: 26 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 35, x2: 53, y2: 38 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'co-founders',
    index: 2,
    name: 'Co-Founders',
    category: 'Team & Culture',
    keywords: ['co-founders', 'partnership', 'handshake', 'gear', 'founders'],
    fixSummary:
      'Redrawn with an interlocking 8-tooth cobalt gear behind symmetric founder busts and a clean geometric handshake clasp.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 20, 10.5, 7.6, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 3.4 }, role: 'surface' },
      // Left founder
      { tag: 'circle', attrs: { cx: 19, cy: 27, r: 5.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M14 25 C14.5 21 23.5 21 24 25' },
        role: 'stroke',
      },
      {
        tag: 'path',
        attrs: { d: 'M10 51 L10 41 C10 37 13.5 34.5 18 34.5 L21 34.5 C24 34.5 26 36.5 27.5 39 L31 42.5 L27 46 L23 43 L23 51 Z' },
        role: 'surface',
      },
      // Right founder
      { tag: 'circle', attrs: { cx: 45, cy: 27, r: 5.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M39.5 28 C39.5 21 50.5 21 50.5 28 L51.5 32.5 L38.5 32.5 Z' },
        role: 'mutedSurface',
      },
      { tag: 'circle', attrs: { cx: 45, cy: 27.5, r: 4.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M54 51 L54 41 C54 37 50.5 34.5 46 34.5 L43 34.5 C40 34.5 38 36.5 36.5 39 L33 42.5 L37 46 L41 43 L41 51 Z' },
        role: 'mutedSurface',
      },
      // Handshake clasp
      { tag: 'rect', attrs: { x: 27, y: 41, width: 10, height: 6, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 30, y1: 44, x2: 34, y2: 44 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'startup',
    index: 3,
    name: 'Startup',
    category: 'Launch & Operations',
    keywords: ['startup', 'rocket', 'laptop', 'launch', 'product'],
    fixSummary:
      'Framed inside a chamfered laptop screen with soft ice-blue header wash, cobalt rocket fuselage, and clean exhaust plume.',
    primitives: [
      // Laptop screen (chamfered top-right)
      { tag: 'path', attrs: { d: chamferRectPath(12, 16, 40, 29, 5, 0, 2) }, role: 'headerWash' },
      // Laptop base
      { tag: 'path', attrs: { d: 'M8 45 H56 L53 50 H11 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 27, y1: 47.5, x2: 37, y2: 47.5 }, role: 'stroke' },
      // Exhaust cloud inside screen
      {
        tag: 'path',
        attrs: { d: 'M21 44 C21 40.5 24 38.5 27 39.5 C28.5 37 35.5 37 37 39.5 C40 38.5 43 40.5 43 44 Z' },
        role: 'blueAccent',
      },
      // Rocket fins
      { tag: 'path', attrs: { d: 'M26 27 L21 32 L26 33 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 27 L43 32 L38 33 Z' }, role: 'surface' },
      // Rocket body
      {
        tag: 'path',
        attrs: { d: 'M32 9 C37.5 14 38.5 22 36.5 33 H27.5 C25.5 22 26.5 14 32 9 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 2.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M29.5 33 L32 39 L34.5 33' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'biz-plan',
    index: 4,
    name: 'Biz Plan',
    category: 'Strategy & Vision',
    keywords: ['business plan', 'strategy', 'target', 'charts', 'pencil'],
    fixSummary:
      'Built on the signature chamfered document frame with ice-blue top gradient wash, vector target/charts, and vertical pencil.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 10, 34, 44, 7, 4, 2) }, role: 'headerWash' },
      // Target bullseye top-left
      { tag: 'circle', attrs: { cx: 21, cy: 22, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 22, r: 3.2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M21 22 L27 16' }, role: 'blueStroke' },
      // Plan text lines top-right
      { tag: 'line', attrs: { x1: 31, y1: 19, x2: 39, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 24, x2: 39, y2: 24 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 31, y1: 29, x2: 37, y2: 29 }, role: 'stroke' },
      // Mini bar chart bottom-left
      { tag: 'rect', attrs: { x: 15, y: 41, width: 3.5, height: 6, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 20, y: 38, width: 3.5, height: 9, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 25, y: 35, width: 3.5, height: 12, rx: 0.6 }, role: 'surface' },
      // Mini pie bottom-right
      { tag: 'circle', attrs: { cx: 35.5, cy: 42, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M35.5 42 L35.5 37.5 A4.5 4.5 0 0 1 40 42 Z' }, role: 'blueAccent' },
      // Pencil right
      { tag: 'rect', attrs: { x: 48.5, y: 14, width: 5, height: 28, rx: 1 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 48.5, y1: 19, x2: 53.5, y2: 19 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '48.5,42 53.5,42 51,50' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'funding',
    index: 5,
    name: 'Funding',
    category: 'Finance & Capital',
    keywords: ['funding', 'seed', 'investment', 'grant', 'capital'],
    fixSummary:
      'Replaced raster dollar font with pure geometric currency bars inside a cobalt seed coin sprouting from an open cupped hand.',
    primitives: [
      // Seed mound & stem
      { tag: 'path', attrs: { d: 'M24 38 C26.5 34.5 37.5 34.5 40 38 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 36 }, role: 'stroke' },
      // Twin leaves
      { tag: 'path', attrs: { d: 'M32 32 C26 32 22 28.5 22 24.5 C26.5 24.5 30.5 27.5 32 32 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 32 C38 32 42 28.5 42 24.5 C37.5 24.5 33.5 27.5 32 32 Z' }, role: 'blueAccent' },
      // Coin medallion
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 7 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 13 V21 M34 14.8 C33.5 14 30.2 14 30.2 15.6 C30.2 17 34 17 34 18.4 C34 20 30.2 20 29.8 19.2' }, role: 'blueStroke' },
      // Cupped hand
      {
        tag: 'path',
        attrs: { d: 'M12 40 H18 V51 H12 Z' },
        role: 'surface',
      },
      {
        tag: 'path',
        attrs: { d: 'M18 41.5 H29 C31.5 41.5 33.5 43.5 33.5 45.5 L44.5 40.5 C46.5 39.5 49 41.5 47.5 44 L36 51.5 C33.5 53 30 53 27 52 L18 49.5 Z' },
        role: 'mutedSurface',
      },
    ],
  },
  {
    id: 'pitch-deck',
    index: 6,
    name: 'Pitch Deck',
    category: 'Marketing & Growth',
    keywords: ['pitch deck', 'presentation', 'slides', 'investors', 'demo'],
    fixSummary:
      'Constructed a chamfered easel presentation screen with ice-blue top gradient, play triangle, and rising cobalt trend chart.',
    primitives: [
      // Tripod stand legs
      { tag: 'line', attrs: { x1: 32, y1: 42, x2: 32, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 18, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 42, x2: 46, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 10, x2: 34, y2: 10 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 14 }, role: 'stroke' },
      // Chamfered board
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 42, 28, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 9, y: 40, width: 46, height: 3.5, rx: 1.5 }, role: 'mutedSurface' },
      // Play badge top-left
      { tag: 'polygon', attrs: { points: '25,18.5 25,24.5 30.5,21.5' }, role: 'blueAccent' },
      // Bars + rising trend arrow
      { tag: 'rect', attrs: { x: 18, y: 33, width: 4, height: 5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 30.5, width: 4, height: 7.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 28, width: 4, height: 10, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 39, y: 24.5, width: 4, height: 13.5, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '17,31 27,27 33,24 44,19' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '40,18.5 44.5,18.5 44,23' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'target-market',
    index: 7,
    name: 'Target Market',
    category: 'Marketing & Growth',
    keywords: ['target market', 'audience', 'bullseye', 'customers', 'icp'],
    fixSummary:
      'Aligned concentric target rings with subtle crosshair ticks, cobalt center bullseye, hitting arrow, and dual customer profile badges.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 19 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 12.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 2.3 }, role: 'blueSolid' },
      // Crosshair ticks
      { tag: 'line', attrs: { x1: 32, y1: 9, x2: 32, y2: 14 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 10, y1: 31, x2: 15, y2: 31 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 31, x2: 54, y2: 31 }, role: 'mutedStroke' },
      // Arrow hitting center
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 49, y2: 14 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '44,13 50,13 50,19 46.5,16.5' }, role: 'blueAccent' },
      // Customer node left
      { tag: 'circle', attrs: { cx: 20, cy: 46, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 2.3 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15.8 50.5 C16.6 48.2 23.4 48.2 24.2 50.5' }, role: 'stroke' },
      // Customer node right (highlighted)
      { tag: 'circle', attrs: { cx: 44, cy: 46, r: 7 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 2.3 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M39.8 50.5 C40.6 48.2 47.4 48.2 48.2 50.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mvp',
    index: 8,
    name: 'MVP',
    category: 'Product & Tech',
    keywords: ['mvp', 'minimum viable product', 'prototype', 'cube', 'build'],
    fixSummary:
      'Constructed a symmetric isometric MVP block with 3 modular studs, cobalt drop arrow, and solid cobalt octagonal gear badge.',
    primitives: [
      { tag: 'path', attrs: { d: isoCubeFaces(29, 36, 15).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(29, 36, 15).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(29, 36, 15).right }, role: 'mutedSurface' },
      // Modular studs
      { tag: 'ellipse', attrs: { cx: 29, cy: 26, rx: 3.3, ry: 1.8 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 23, cy: 30, rx: 3.3, ry: 1.8 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 35, cy: 30, rx: 3.3, ry: 1.8 }, role: 'surface' },
      // Down arrow
      { tag: 'line', attrs: { x1: 29, y1: 10, x2: 29, y2: 21 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '25,17 29,21 33,17' }, role: 'blueStroke' },
      // Solid cobalt octagonal gear badge
      { tag: 'path', attrs: { d: octagonBadgePath(47, 45, 9) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: gearPath(47, 45, 5.2, 3.6, 6) }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 1.6 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'incubator',
    index: 9,
    name: 'Incubator',
    category: 'Launch & Operations',
    keywords: ['incubator', 'accelerator', 'nurture', 'lightbulb', 'gear'],
    fixSummary:
      'Centered a cobalt-lit bulb inside a symmetric 8-tooth accelerator gear cradled by an open supportive hand.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 24, 15.5, 12.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 9.5 }, role: 'surface' },
      // Inner bulb
      {
        tag: 'path',
        attrs: { d: 'M32 16.5 C36 16.5 38.5 19.3 38.5 22.5 C38.5 25 36.5 26.8 35.2 28.5 L35.2 31 H28.8 L28.8 28.5 C27.5 26.8 25.5 25 25.5 22.5 C25.5 19.3 28 16.5 32 16.5 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 29.5, y1: 33.5, x2: 34.5, y2: 33.5 }, role: 'stroke' },
      // Cupped hand
      { tag: 'rect', attrs: { x: 11, y: 41, width: 6, height: 10.5, rx: 1 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M17 42.5 H28.5 C31 42.5 33 44.5 33 46.5 L44.5 41.5 C46.5 40.5 49 42.5 47.5 45 L35.5 52 C33 53.5 29.5 53.5 26.5 52.5 L17 50 Z' },
        role: 'mutedSurface',
      },
    ],
  },
  {
    id: 'teamwork',
    index: 10,
    name: 'Teamwork',
    category: 'Team & Culture',
    keywords: ['teamwork', 'collaboration', 'puzzle', 'alignment', 'people'],
    fixSummary:
      'Unified three raised-arm founder figures supporting two crisp interlocking puzzle pieces with cobalt accent contrast.',
    primitives: [
      // Left puzzle piece
      {
        tag: 'path',
        attrs: { d: 'M18 11 H32 V15.5 C34.5 15.5 34.5 19.5 32 19.5 V24 H18 V11 Z' },
        role: 'surface',
      },
      // Right puzzle piece
      {
        tag: 'path',
        attrs: { d: 'M32 11 H46 V24 H32 V19.5 C34.5 19.5 34.5 15.5 32 15.5 V11 Z' },
        role: 'blueAccent',
      },
      // Left person
      { tag: 'circle', attrs: { cx: 15, cy: 33, r: 3.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M10 53 V43 C10 40 12 38.5 15 38.5 C17.5 38.5 19.5 36.5 21 26 L23.5 26.5 L21 41 V53' },
        role: 'mutedSurface',
      },
      // Center person
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 3.8 }, role: 'blueAccent' },
      {
        tag: 'path',
        attrs: { d: 'M27 53 V40 L25 25 H28 L29.5 36.5 H34.5 L36 25 H39 L37 40 V53' },
        role: 'surface',
      },
      // Right person
      { tag: 'circle', attrs: { cx: 49, cy: 33, r: 3.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M54 53 V43 C54 40 52 38.5 49 38.5 C46.5 38.5 44.5 36.5 43 26 L40.5 26.5 L43 41 V53' },
        role: 'mutedSurface',
      },
    ],
  },
  {
    id: 'agile',
    index: 11,
    name: 'Agile',
    category: 'Launch & Operations',
    keywords: ['agile', 'sprint', 'scrum', 'iteration', 'checklist'],
    fixSummary:
      'Modeled directly on the inspiration style with split sprint loop arcs, chamfered checklist pad, and cobalt octagonal verified badge.',
    primitives: [
      // Split circular sprint loop (top blue, bottom ink)
      { tag: 'path', attrs: { d: 'M14 34 A18 18 0 0 1 45 18' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '10.5,31 14,35 18,31.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M48 31 A18 18 0 0 1 18 48' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 50, x2: 49, y2: 50 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45,46.5 49.5,50 45,53.5' }, role: 'stroke' },
      // Inner chamfered checklist card
      { tag: 'path', attrs: { d: chamferRectPath(22, 22, 19, 22, 4, 3, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 27, y: 19.5, width: 9, height: 4, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'polyline', attrs: { points: '25.5,29.5 27,31 30,28' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 29.5, x2: 37.5, y2: 29.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '25.5,36.5 27,38 30,35' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 36.5, x2: 37.5, y2: 36.5 }, role: 'stroke' },
      // Solid cobalt octagonal check badge
      { tag: 'path', attrs: { d: octagonBadgePath(48, 16, 7.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '44.5,16.2 47,18.7 51.5,13.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'market-research',
    index: 12,
    name: 'Market Research',
    category: 'Marketing & Growth',
    keywords: ['market research', 'analysis', 'trends', 'magnifying glass', 'bars'],
    fixSummary:
      'Aligned rising market bars and cobalt trendline nodes inside a crisp lens bezel with a chamfered handle.',
    primitives: [
      // Outer lens rim & handle
      { tag: 'line', attrs: { x1: 38, y1: 40, x2: 42, y2: 44 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M41 44 L44 41 L54 51 C55 52 55 53.5 54 54.5 C53 55.5 51.5 55.5 50.5 54.5 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 28, cy: 30, r: 17 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 28, cy: 30, r: 13.5 }, role: 'headerWash' },
      // Bars inside lens
      { tag: 'rect', attrs: { x: 19, y: 33, width: 3.8, height: 7, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.5, y: 29, width: 3.8, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 3.8, height: 9, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35.5, y: 26, width: 3.8, height: 14, rx: 0.6 }, role: 'blueAccent' },
      // Trend line extending right
      { tag: 'polyline', attrs: { points: '17,27 25,21 32,24 51,14' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 21, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 51, cy: 14, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pivot',
    index: 13,
    name: 'Pivot',
    category: 'Strategy & Vision',
    keywords: ['pivot', 'direction', 'strategy', 'rocket', 'branch'],
    fixSummary:
      'Sharpened symmetric left/right pivot divergence arcs flanking a central cobalt-accented rocket trajectory.',
    primitives: [
      // Left branch arrow
      { tag: 'path', attrs: { d: 'M32 53 V41 C32 33 25 29 14 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18.5,24.5 13,29 18.5,33.5' }, role: 'stroke' },
      // Right branch arrow (cobalt pivot)
      { tag: 'path', attrs: { d: 'M32 53 V41 C32 33 39 29 50 29' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '45.5,24.5 51,29 45.5,33.5' }, role: 'blueStroke' },
      // Center stem & rocket
      { tag: 'line', attrs: { x1: 32, y1: 53, x2: 32, y2: 31 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27.5 23 L24 27 L27.5 28 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36.5 23 L40 27 L36.5 28 Z' }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M32 9 C36.2 13 37.2 19.5 35.8 28.5 H28.2 C26.8 19.5 27.8 13 32 9 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'branding',
    index: 14,
    name: 'Branding',
    category: 'Marketing & Growth',
    keywords: ['branding', 'identity', 'design', 'award', 'rosette'],
    fixSummary:
      'Constructed a balanced octagonal-rosette brand seal over crossed nib and drafting pencil with cobalt star center.',
    primitives: [
      // Crossed fountain pen & pencil behind
      { tag: 'path', attrs: { d: 'M12 13 L18 11 L49 42 L45 46 L14 15 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M52 13 L46 11 L15 42 L19 46 L50 15 Z' }, role: 'surface' },
      // Bottom ribbons
      { tag: 'polygon', attrs: { points: '25,40 21,54 27,50.5 31,54 31,40' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '39,40 43,54 37,50.5 33,54 33,40' }, role: 'mutedSurface' },
      // Outer rosette seal & inner medallion
      { tag: 'path', attrs: { d: gearPath(32, 29, 15.5, 13.2, 10) }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 10 }, role: 'blueAccent' },
      // Star
      {
        tag: 'polygon',
        attrs: { points: '32,22.5 34.1,26.8 38.8,27.5 35.4,30.8 36.2,35.4 32,33.2 27.8,35.4 28.6,30.8 25.2,27.5 29.9,26.8' },
        role: 'surface',
      },
    ],
  },
  {
    id: 'ai-co-pilot',
    index: 15,
    name: 'AI Co-Pilot',
    category: 'Product & Tech',
    keywords: ['ai copilot', 'assistant', 'interface', 'robot hand', 'collaboration'],
    fixSummary:
      'Framed inside a chamfered app window with top-left dots, soft blue header wash, highlighted cobalt card, and dual interacting hands.',
    primitives: [
      // Chamfered browser frame
      { tag: 'path', attrs: { d: chamferRectPath(11, 10, 42, 32, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 18, x2: 53, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 14, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 19, cy: 14, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 23, cy: 14, r: 1.1 }, role: 'solid' },
      // Highlighted UI card + lines
      { tag: 'rect', attrs: { x: 16, y: 22, width: 14, height: 11, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 34, y1: 23, x2: 47, y2: 23 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 27.5, x2: 45, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 32, x2: 47, y2: 32 }, role: 'stroke' },
      // Left robotic hand
      {
        tag: 'path',
        attrs: { d: 'M16 53 V43 C16 41 18 40 19.5 41.5 V30.5 C19.5 29 22.5 29 22.5 30.5 V38 H28 C29.5 38 30.5 39 30.5 41 V49 L27.5 53 Z' },
        role: 'mutedSurface',
      },
      { tag: 'rect', attrs: { x: 16, y: 49, width: 12, height: 4, rx: 1 }, role: 'blueAccent' },
      // Right human hand
      {
        tag: 'path',
        attrs: { d: 'M36 53 V41 C36 39.5 38 39 39 40 V31.5 C39 30 42 30 42 31.5 V39 H47 C48.5 39 49.5 40 49.5 42 V53 Z' },
        role: 'surface',
      },
    ],
  },
  {
    id: 'customer-acquisition',
    index: 16,
    name: 'Customer Acquisition',
    category: 'Marketing & Growth',
    keywords: ['customer acquisition', 'magnet', 'leads', 'attraction', 'users'],
    fixSummary:
      'Aligned tilted U-magnet with cobalt pole tips and subtle dashed attraction vectors pulling in three crisp customer nodes.',
    primitives: [
      // Attraction dashed lines
      { tag: 'line', attrs: { x1: 29, y1: 27, x2: 37, y2: 19, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 32, x2: 44, y2: 26, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 36, y1: 38, x2: 44, y2: 36, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      // Magnet U-body
      {
        tag: 'path',
        attrs: { d: 'M24 25 L15 34 C9.5 39.5 9.5 47.5 14.5 52 C19.5 56.5 27.5 56.5 33 51 L41 43 L35.5 37.5 L27.5 45.5 C25 48 21.5 48 19.5 46 C17.5 44 17.5 40.5 20 38 L28 30 Z' },
        role: 'mutedSurface',
      },
      // Cobalt pole tips
      { tag: 'polygon', attrs: { points: '24,25 28,30 32,26 28,21' }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '35.5,37.5 41,43 45,39 39.5,33.5' }, role: 'blueAccent' },
      // Customer nodes
      { tag: 'circle', attrs: { cx: 40, cy: 15, r: 5.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 40, cy: 13.8, r: 1.7 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M37 18.5 C37.6 16.8 42.4 16.8 43 18.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 51, cy: 23, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 51, cy: 21.8, r: 1.7 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 26.5 C48.6 24.8 53.4 24.8 54 26.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 50, cy: 36, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 35, r: 1.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47.3 39 C47.9 37.5 52.1 37.5 52.7 39' }, role: 'stroke' },
    ],
  },
  {
    id: 'disruption',
    index: 17,
    name: 'Disruption',
    category: 'Strategy & Vision',
    keywords: ['disruption', 'breakthrough', 'lightning', 'cube', 'growth'],
    fixSummary:
      'Replaced uneven shattered strokes with a crisp cobalt lightning strike cleaving an isometric cube and driving an upward breakout arrow.',
    primitives: [
      // Isometric cube right
      { tag: 'path', attrs: { d: isoCubeFaces(43, 42, 10.5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(43, 42, 10.5).left }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: isoCubeFaces(43, 42, 10.5).right }, role: 'mutedSurface' },
      // Lightning bolt
      {
        tag: 'polygon',
        attrs: { points: '29,11 20,27 27,27 23,41 36,23 29,23' },
        role: 'blueAccent',
      },
      // Breakout arrow up-right
      { tag: 'polyline', attrs: { points: '35,28 43,20 45,22 52,14' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '46.5,14 52,14 52,19.5' }, role: 'blueStroke' },
      // Clean geometric fragments left
      { tag: 'polygon', attrs: { points: '11,39 17,35 19,42' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '22,47 26,44 27,51' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '14,27 16,22 20,25' }, role: 'stroke' },
    ],
  },
  {
    id: 'scale-up',
    index: 18,
    name: 'Scale Up',
    category: 'Marketing & Growth',
    keywords: ['scale up', 'growth', 'rocket', 'stairs', 'expansion'],
    fixSummary:
      'Constructed clean stepped growth blocks beneath a diagonal cobalt arrow and ascending launch rocket.',
    primitives: [
      // Baseline & 3-step stairs
      { tag: 'line', attrs: { x1: 11, y1: 52, x2: 53, y2: 52 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 52 V44 H25 V37 H35 V30 H45 V52 Z' }, role: 'mutedSurface' },
      // Diagonal scale arrow
      { tag: 'polyline', attrs: { points: '14,38 24,31 34,25 49,16' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '43.5,15.5 49.5,15.5 48.5,21.5' }, role: 'blueStroke' },
      // Ascending tilted rocket
      {
        tag: 'path',
        attrs: { d: 'M33 11 C31 16.5 27 21.5 20.5 25 L17 21.5 C20.5 15 25.5 11.5 33 11 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 25.5, cy: 18, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17.5 23.5 L13.5 27.5 M20 26 L16 30' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'networking',
    index: 19,
    name: 'Networking',
    category: 'Team & Culture',
    keywords: ['networking', 'connections', 'globe', 'community', 'nodes'],
    fixSummary:
      'Symmetrized radial spoke lines in muted gray linking 4 corner founder nodes to a central cobalt-accented globe.',
    primitives: [
      // Muted radial spokes
      { tag: 'line', attrs: { x1: 24, y1: 24, x2: 18, y2: 18 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 24, x2: 46, y2: 18 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 40, x2: 18, y2: 46 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 40, x2: 46, y2: 46 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 22, x2: 15, y2: 42 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 22, x2: 49, y2: 42 }, role: 'mutedStroke' },
      // Central globe
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 10 }, role: 'blueAccent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 4.5, ry: 10 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 42, y2: 32 }, role: 'blueStroke' },
      // 4 outer nodes
      { tag: 'circle', attrs: { cx: 15, cy: 16, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 14.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 19.5 C12.6 17.8 17.4 17.8 18 19.5' }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 49, cy: 16, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 49, cy: 14.5, r: 1.8 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M46 19.5 C46.6 17.8 51.4 17.8 52 19.5' }, role: 'blueStroke' },

      { tag: 'circle', attrs: { cx: 15, cy: 48, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 46.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 51.5 C12.6 49.8 17.4 49.8 18 51.5' }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 49, cy: 48, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 46.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 51.5 C46.6 49.8 51.4 49.8 52 51.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'productivity',
    index: 20,
    name: 'Productivity',
    category: 'Launch & Operations',
    keywords: ['productivity', 'stopwatch', 'timer', 'efficiency', 'gear'],
    fixSummary:
      'Styled after the reference Timer icon with soft slate face, cobalt quarter-pie timing sector, checklist marks, and octagonal gear badge.',
    primitives: [
      // Crown & reset stem
      { tag: 'rect', attrs: { x: 26, y: 9, width: 8, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 12.5, x2: 30, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 17, x2: 46, y2: 14 }, role: 'blueStroke' },
      // Stopwatch body
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 18 }, role: 'mutedSurface' },
      // Quarter-pie cobalt timer sector
      { tag: 'path', attrs: { d: 'M30 34 V21 A13 13 0 0 1 43 34 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 1.8 }, role: 'blueSolid' },
      // Checklist ticks left
      { tag: 'polyline', attrs: { points: '19,29.5 20.5,31 23,28.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 36, x2: 24, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 40, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      // Solid cobalt octagonal gear badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 46, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: gearPath(46, 46, 4.8, 3.3, 6) }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 46, r: 1.4 }, role: 'inverseStroke' },
    ],
  },
];
