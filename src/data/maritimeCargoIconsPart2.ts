import { IconDefinition } from '../types/icon';

export const MARITIME_CARGO_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'harbor-radar',
    index: 21,
    name: 'Harbor Radar',
    category: 'Navigation & Telemetry',
    keywords: ['vts radar', 'vessel traffic', 'scanner', 'mast', 'telemetry'],
    fixSummary: 'Symmetrized lattice tower cross-braces, tilted parabolic scanner dish, feed horn, and concentric scan arcs.',
    primitives: [
      // Lattice truss tower & base
      { tag: 'polygon', attrs: { points: '27,32 37,32 40,51 24,51' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 37, x2: 39, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 37, x2: 25, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 51, x2: 45, y2: 51 }, role: 'stroke' },
      // Parabolic radar dish
      { tag: 'path', attrs: { d: 'M24 20 C24 26 29 30 35 30 C37.5 30 39.5 29 41 27 L27 14 C25 15.8 24 17.8 24 20 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 21, x2: 38, y2: 17 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 16.5, r: 1.5 }, role: 'solid', noStroke: true },
      // Outer symmetrical scan arcs
      { tag: 'path', attrs: { d: 'M20 27 C17 23 17 16 21 12' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M16 30 C11.5 24 11.5 15 17 9' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44 27 C47 23 47 16 43 12' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 30 C52.5 24 52.5 15 47 9' }, role: 'stroke' },
    ],
  },
  {
    id: 'tracking-term',
    index: 22,
    name: 'Tracking Term',
    category: 'Navigation & Telemetry',
    keywords: ['ais', 'vessel tracking', 'marine monitor', 'coastline', 'terminal'],
    fixSummary: 'Refined maritime AIS tracking console screen showing coastline mass, dashed vessel track, and telemetry window.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 12, width: 48, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 16, width: 40, height: 24, rx: 1.5 }, role: 'surface' },
      // Coastline silhouette left & tracking route
      { tag: 'path', attrs: { d: 'M12 16 H27 C28 21 24 24 28 28 C31 31 23 36 16 40 H12 V16 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M26 24 C32 24 38 22 44 22', 'stroke-dasharray': '3 2' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '42,20 47,22 42,24' }, role: 'accent' },
      // Telemetry widget lower-right
      { tag: 'rect', attrs: { x: 35, y: 28, width: 14, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 31, x2: 47, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 34, x2: 43, y2: 34 }, role: 'stroke' },
      // Stand & base
      { tag: 'rect', attrs: { x: 28, y: 46, width: 8, height: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 51, x2: 44, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'hatch-cover',
    index: 23,
    name: 'Hatch Cover',
    category: 'Vessels & Marine',
    keywords: ['cargo hatch', 'weather deck', 'folding panel', 'coaming', 'hold'],
    fixSummary: 'Constructed isometric twin folding ship hatch cover leaves resting atop a strengthened cargo hold coaming rim.',
    primitives: [
      // Coaming walls
      { tag: 'polygon', attrs: { points: '10,33 34,46 54,36 54,42 34,52 10,39' }, role: 'accent' },
      // Left & right twin hatch cover panels
      { tag: 'polygon', attrs: { points: '10,27 28,18 40,24 22,33' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,34 42,25 54,31 36,40' }, role: 'surface' },
      // Cleat latches & panel stiffeners
      { tag: 'line', attrs: { x1: 16, y1: 30, x2: 34, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 37, x2: 48, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 39, x2: 17, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 43, x2: 25, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'loading-ramp',
    index: 24,
    name: 'Loading Ramp',
    category: 'Cranes & Handling',
    keywords: ['roro ramp', 'stern ramp', 'roll-on', 'quay apron', 'ferry'],
    fixSummary: 'Aligned stern Ro-Ro ship gate with angled hinged ramp deck landing cleanly onto the quay pier edge.',
    primitives: [
      // Ship stern left
      { tag: 'rect', attrs: { x: 11, y: 20, width: 12, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 14, x2: 17, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 17, x2: 20, y2: 17 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10 30 H32 L26 48 H10 V30 Z' }, role: 'accent' },
      // Quay deck bottom-right
      { tag: 'line', attrs: { x1: 10, y1: 48, x2: 54, y2: 48 }, role: 'stroke' },
      // Ro-Ro ramp connecting hull to quay
      { tag: 'polygon', attrs: { points: '25,33 52,44 52,48 25,38' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 30, x2: 52, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 35.5, x2: 38, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'dock-leveler',
    index: 25,
    name: 'Dock Leveler',
    category: 'Cranes & Handling',
    keywords: ['dock leveler', 'hydraulic ramp', 'loading bay', 'bridge', 'pit'],
    fixSummary: 'Deduplicated the sheet pair into one crisp hydraulic pit dock leveler ramp with articulated front lip and lift cylinder.',
    primitives: [
      // Pit bay frame
      { tag: 'path', attrs: { d: 'M10 26 H18 V48 H54' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 26, width: 8, height: 22 }, role: 'accent' },
      // Hinged ramp deck & front lip
      { tag: 'polygon', attrs: { points: '18,28 50,20 53,24 18,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '50,20 55,25 53,27 48,22' }, role: 'accent' },
      // Hydraulic lift cylinder underneath
      { tag: 'line', attrs: { x1: 24, y1: 48, x2: 39, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 37, width: 8, height: 4, rx: 0.5, transform: 'rotate(-48 30 39)' }, role: 'accent' },
    ],
  },
  {
    id: 'container-seal',
    index: 26,
    name: 'Container Seal',
    category: 'Containers & Securing',
    keywords: ['security seal', 'bolt seal', 'tamper lock', 'padlock', 'customs'],
    fixSummary: 'Replaced raster "2" numeral inside seal body with clean dual tamper-proof lock grooves and heavy shackle.',
    primitives: [
      // Shackle
      { tag: 'path', attrs: { d: 'M23 28 V20 C23 15 27 11 32 11 C37 11 41 15 41 20 V28' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 28 V20 C26 16.7 28.7 14 32 14 C35.3 14 38 16.7 38 20 V28' }, role: 'stroke' },
      // Heavy lock housing
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 23, rx: 3 }, role: 'accent' },
      // Serial grooves & keyhole replacing raster "2"
      { tag: 'rect', attrs: { x: 24, y: 33, width: 16, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 42, x2: 42, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 46, x2: 42, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'lashing-rod',
    index: 27,
    name: 'Lashing Rod',
    category: 'Containers & Securing',
    keywords: ['turnbuckle', 'lashing bar', 'container securing', 'tensioner', 'rod'],
    fixSummary: 'Crisp diagonal tensioning turnbuckle body with threaded rod ends and upper/lower clevis eye hooks.',
    primitives: [
      { tag: 'line', attrs: { x1: 12, y1: 52, x2: 25, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 25, x2: 52, y2: 12 }, role: 'stroke' },
      // Center threaded turnbuckle sleeve
      { tag: 'rect', attrs: { x: 24, y: 28, width: 16, height: 8, rx: 1.5, transform: 'rotate(-45 32 32)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 30, x2: 34, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27, x2: 37, y2: 33 }, role: 'stroke' },
      // Bottom & top hook eyes
      { tag: 'circle', attrs: { cx: 13.5, cy: 50.5, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50.5, cy: 13.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'twist-lock',
    index: 28,
    name: 'Twist Lock',
    category: 'Containers & Securing',
    keywords: ['twistlock', 'corner casting', 'container lock', 'fastener', 'securing'],
    fixSummary: 'Symmetrized top and bottom tapered ISO twistlock cones, center flange collar, and side actuating lever.',
    primitives: [
      // Top lock cone
      { tag: 'polygon', attrs: { points: '25,17 32,11 39,17 36,24 28,24' }, role: 'accent' },
      // Center casting collar & handle lever
      { tag: 'ellipse', attrs: { cx: 32, cy: 28, rx: 14, ry: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 29, width: 22, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 32, x2: 21, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 32, r: 2 }, role: 'surface' },
      // Bottom lock cone
      { tag: 'ellipse', attrs: { cx: 32, cy: 40, rx: 14, ry: 5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27,45 37,45 32,52' }, role: 'accent' },
    ],
  },
  {
    id: 'mooring-rope',
    index: 29,
    name: 'Mooring Rope',
    category: 'Containers & Securing',
    keywords: ['hawser', 'coiled rope', 'mooring line', 'cordage', 'deck'],
    fixSummary: 'Built cleanly layered concentric coiled mooring hawser rings and exiting braided tail end without stroke jitter.',
    primitives: [
      { tag: 'ellipse', attrs: { cx: 32, cy: 31, rx: 20, ry: 14 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 30, rx: 15, ry: 10 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 29, rx: 10, ry: 6.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 28.5, rx: 5, ry: 3 }, role: 'surface' },
      // Tail rope strand bottom right
      { tag: 'path', attrs: { d: 'M30 45 C36 47 45 45 50 40 L48 37' }, role: 'stroke' },
    ],
  },
  {
    id: 'capstan-winch',
    index: 30,
    name: 'Capstan Winch',
    category: 'Containers & Securing',
    keywords: ['capstan', 'warping drum', 'mooring winch', 'deck gear', 'marine'],
    fixSummary: 'Aligned vertical waisted warping drum barrel, top cap plate, bottom mounting flange, and side drive motor.',
    primitives: [
      // Bottom mounting flange
      { tag: 'ellipse', attrs: { cx: 34, cy: 48, rx: 15, ry: 5 }, role: 'accent' },
      // Side gear housing left
      { tag: 'rect', attrs: { x: 15, y: 31, width: 10, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 36.5, r: 3.5 }, role: 'accent' },
      // Waisted vertical capstan barrel
      { tag: 'path', attrs: { d: 'M24 18 H44 C41 26 41 34 45 44 H23 C27 34 27 26 24 18 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 41, y2: 31 }, role: 'stroke' },
      // Top cap plate & center bolt
      { tag: 'ellipse', attrs: { cx: 34, cy: 18, rx: 11, ry: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 18, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'loading-conveyor',
    index: 31,
    name: 'Loading Conveyor',
    category: 'Cranes & Handling',
    keywords: ['belt conveyor', 'bulk loader', 'hopper', 'terminal', 'chute'],
    fixSummary: 'Balanced inclined bulk belt conveyor truss, lower feed hopper, 4 uniform drive rollers, and ground rail.',
    primitives: [
      { tag: 'line', attrs: { x1: 9, y1: 50, x2: 55, y2: 50 }, role: 'stroke' },
      // Lower feed hopper left
      { tag: 'polygon', attrs: { points: '10,33 25,33 21,42 14,42' }, role: 'accent' },
      // Support leg
      { tag: 'line', attrs: { x1: 44, y1: 27, x2: 44, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 38, x2: 34, y2: 50 }, role: 'stroke' },
      // Inclined conveyor frame
      { tag: 'path', attrs: { d: 'M15 44 L47 14 C49 12.5 52 13.5 52 16 C52 17.5 51 19 49 20.5 L19 48 C16.5 49.5 14 46.5 15 44 Z' }, role: 'surface' },
      // 4 Roller idler drums
      { tag: 'circle', attrs: { cx: 21, cy: 43, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 34.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 26, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 17.5, r: 1.8 }, role: 'accent' },
    ],
  },
  {
    id: 'weighbridge',
    index: 32,
    name: 'Weighbridge',
    category: 'Port Gate & Compliance',
    keywords: ['truck scale', 'weighbridge', 'bulk truck', 'port gate', 'weight'],
    fixSummary: 'Consolidated duplicate unlabeled scale cell into one clean side-profile bulk truck perched on a heavy weighbridge deck.',
    primitives: [
      // Weighbridge platform deck & footings
      { tag: 'rect', attrs: { x: 10, y: 45, width: 44, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 49, x2: 15, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 49, x2: 49, y2: 52 }, role: 'stroke' },
      // Heap bulk cargo load & tipper body
      { tag: 'path', attrs: { d: 'M15 26 C19 20 28 19 36 26 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 26, width: 25, height: 11, rx: 1 }, role: 'surface' },
      // Truck cab right
      { tag: 'path', attrs: { d: 'M39 26 H47 L51 31 V37 H39 V26 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      // Chassis & 3 tires on scale deck
      { tag: 'line', attrs: { x1: 12, y1: 39, x2: 51, y2: 39 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 42, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 42, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 42, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'customs-gate',
    index: 33,
    name: 'Customs Gate',
    category: 'Port Gate & Compliance',
    keywords: ['customs', 'checkpoint', 'guardhouse', 'boom barrier', 'port exit'],
    fixSummary: 'Resolved Row 5 label offset by uniting the terminal guard booth and striped checkpoint barrier arm under a clean Customs Gate icon.',
    primitives: [
      { tag: 'line', attrs: { x1: 9, y1: 52, x2: 55, y2: 52 }, role: 'stroke' },
      // Guard booth left
      { tag: 'rect', attrs: { x: 11, y: 18, width: 22, height: 34, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 14, width: 24, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 22, width: 14, height: 11, rx: 1 }, role: 'surface' },
      // Barrier pivot & diagonal striped arm
      { tag: 'rect', attrs: { x: 35, y: 38, width: 6, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 40 L52 24 L54.5 26.5 L39.5 42.5 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 41, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'scanning-portal',
    index: 34,
    name: 'Scanning Portal',
    category: 'Port Gate & Compliance',
    keywords: ['x-ray', 'gantry scanner', 'container scan', 'inspection', 'customs'],
    fixSummary: 'Symmetrized drive-through container X-ray gantry arch, scan beam ticks, and front-facing semi-truck frame.',
    primitives: [
      { tag: 'line', attrs: { x1: 8, y1: 52, x2: 56, y2: 52 }, role: 'stroke' },
      // Overhead X-ray portal arch
      { tag: 'path', attrs: { d: 'M12 52 V14 H52 V52 H47 V20 H17 V52 Z' }, role: 'accent' },
      // Top scan emitter ticks
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 24, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 32, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 20, x2: 40, y2: 24 }, role: 'stroke' },
      // Front container truck inside portal
      { tag: 'rect', attrs: { x: 22, y: 26, width: 20, height: 12, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 38, width: 24, height: 9, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 29, width: 16, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 42.5, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 42.5, r: 1.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 47, width: 4, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 47, width: 4, height: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'control-tower',
    index: 35,
    name: 'Control Tower',
    category: 'Navigation & Telemetry',
    keywords: ['vts tower', 'harbor control', 'port tower', 'radar', 'observation'],
    fixSummary: 'Balanced trapezoidal VTS observation cab windows, roof radar bar, vertical control shaft, and flared pedestal.',
    primitives: [
      // Roof radar scanner
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 13, x2: 38, y2: 11 }, role: 'stroke' },
      // Cantilever observation deck
      { tag: 'polygon', attrs: { points: '14,18 50,18 45,28 19,28' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 21, width: 24, height: 4, rx: 0.5 }, role: 'accent' },
      // Mid deck collar & shaft
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 32, width: 12, height: 15 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 32, y2: 43 }, role: 'stroke' },
      // Base platform
      { tag: 'rect', attrs: { x: 21, y: 47, width: 22, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'dry-dock-gate',
    index: 36,
    name: 'Dry Dock Gate',
    category: 'Port Gate & Compliance',
    keywords: ['dry dock', 'caisson gate', 'floodgate', 'shipyard', 'lock'],
    fixSummary: 'Aligned heavy twin dry dock lock gate leaves, top gantry walkway grille, and symmetric pier abutments.',
    primitives: [
      // Left & right stone dock walls
      { tag: 'rect', attrs: { x: 10, y: 18, width: 7, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 18, width: 7, height: 32, rx: 1 }, role: 'surface' },
      // Top catwalk gantry beam
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 14, x2: 22, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 14, x2: 42, y2: 19 }, role: 'stroke' },
      // Caisson lock gate panels & water level sill
      { tag: 'rect', attrs: { x: 17, y: 22, width: 15, height: 24 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 22, width: 15, height: 24 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 28, x2: 47, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 47, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 41, x2: 47, y2: 41 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 46, width: 30, height: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'maint-platform',
    index: 37,
    name: 'Maint Platform',
    category: 'Port Gate & Compliance',
    keywords: ['drydock scaffold', 'hull maintenance', 'shipyard stage', 'service pier'],
    fixSummary: 'Clarified anchored ship hull in drydock flanked by crisp cross-braced overhead maintenance gantry platform.',
    primitives: [
      // Overhead maintenance walkway deck & railing
      { tag: 'rect', attrs: { x: 18, y: 20, width: 36, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 15, x2: 52, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 15, x2: 22, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 15, x2: 42, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 15, x2: 52, y2: 20 }, role: 'stroke' },
      // Vertical scaffold tower right
      { tag: 'rect', attrs: { x: 42, y: 24, width: 10, height: 24 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 24, x2: 52, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 24, x2: 42, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 36, x2: 52, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 36, x2: 42, y2: 48 }, role: 'stroke' },
      // Ship bow hull left with anchor hawsepipe
      { tag: 'path', attrs: { d: 'M10 30 H40 L34 48 H10 V30 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 36, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33, y1: 38, x2: 33, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 48, x2: 55, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'access-turnstile',
    index: 38,
    name: 'Access Turnstile',
    category: 'Port Gate & Compliance',
    keywords: ['turnstile', 'security gate', 'crew access', 'port badge', 'entry'],
    fixSummary: 'Aligned twin terminal access turnstile pillars, U-shaped barrier arms, and card reader emblem.',
    primitives: [
      // Left post
      { tag: 'rect', attrs: { x: 13, y: 15, width: 6, height: 35, rx: 1.5 }, role: 'accent' },
      // Right card-reader turnstile pillar
      { tag: 'rect', attrs: { x: 39, y: 13, width: 12, height: 37, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 17, width: 6, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 21, r: 1.5 }, role: 'accent' },
      // Barrier rail & U-loop arm
      { tag: 'path', attrs: { d: 'M39 24 H25 C21 24 21 30 25 30 H34 C37 30 37 35 34 35 H25 C21 35 21 41 25 41 H39' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 50, x2: 54, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'tally-counter',
    index: 39,
    name: 'Tally Counter',
    category: 'Port Gate & Compliance',
    keywords: ['tally', 'clicker', 'cargo count', 'checker', 'mechanical counter'],
    fixSummary: 'Deduplicated extra Row 5 counter cell and replaced unreadable tally digits with clean vector counter drum windows and thumb trigger.',
    primitives: [
      // Top thumb actuator ring
      { tag: 'path', attrs: { d: 'M24 17 V13 C24 11.3 25.3 10 27 10 H37 C38.7 10 40 11.3 40 13 V17' }, role: 'surface' },
      // Counter housing
      { tag: 'rect', attrs: { x: 16, y: 17, width: 32, height: 34, rx: 7 }, role: 'accent' },
      // Reset knob right
      { tag: 'rect', attrs: { x: 48, y: 29, width: 4, height: 10, rx: 1 }, role: 'surface' },
      // Four clean vector tally drum cells inside display
      { tag: 'rect', attrs: { x: 21, y: 24, width: 22, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26.5, y1: 24, x2: 26.5, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37.5, y1: 24, x2: 37.5, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.8, y1: 28, x2: 23.8, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.2, y1: 28, x2: 29.2, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.8, y1: 28, x2: 34.8, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.2, y1: 28, x2: 40.2, y2: 31 }, role: 'stroke' },
      // Lower grip arc
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'ship-manifest',
    index: 40,
    name: 'Ship Manifest',
    category: 'Port Gate & Compliance',
    keywords: ['manifest', 'bill of lading', 'customs docs', 'folder', 'anchor'],
    fixSummary: 'Aligned Row 5 label mapping back onto the actual maritime manifest folder with stacked cargo document sheet and stamped anchor crest.',
    primitives: [
      // Back folder tab & stacked document sheet
      { tag: 'path', attrs: { d: 'M12 18 H26 L29 22 H52 V49 C52 50.6 50.6 52 49 52 H15 C13.4 52 12 50.6 12 49 V18 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 16, x2: 40, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 36, y2: 20 }, role: 'stroke' },
      // Front folder flap
      { tag: 'rect', attrs: { x: 12, y: 24, width: 40, height: 28, rx: 2 }, role: 'accent' },
      // Symmetrical nautical anchor emblem centered on cover
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 33, x2: 32, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 36, x2: 37, y2: 36 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 41 C25 44.5 28 46.5 32 46.5 C36 46.5 39 44.5 40 41' }, role: 'stroke' },
    ],
  },
];
