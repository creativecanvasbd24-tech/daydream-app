import { IconDefinition } from '../types/icon';

export const SOLAR_INSTALLATION_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'mono-panel',
    index: 1,
    name: 'Mono Panel',
    category: 'Panels & Mounting',
    keywords: ['monocrystalline', 'pv module', 'solar cell', 'diamond', 'wafer'],
    fixSummary: 'Removed outer tile border and spaced crisp diamond-chamfered monocrystalline wafer gaps symmetrically.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 42, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 14, width: 26, height: 36, rx: 0.8 }, role: 'accent' },
      // Vertical & horizontal cell grid lines
      { tag: 'line', attrs: { x1: 27.7, y1: 14, x2: 27.7, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.3, y1: 14, x2: 36.3, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 23, x2: 45, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 32, x2: 45, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 41, x2: 45, y2: 41 }, role: 'stroke' },
      // Signature mono wafer diamond corners at grid intersections
      { tag: 'polygon', attrs: { points: '27.7,20.5 30.2,23 27.7,25.5 25.2,23' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '36.3,20.5 38.8,23 36.3,25.5 33.8,23' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27.7,29.5 30.2,32 27.7,34.5 25.2,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '36.3,29.5 38.8,32 36.3,34.5 33.8,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27.7,38.5 30.2,41 27.7,43.5 25.2,41' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '36.3,38.5 38.8,41 36.3,43.5 33.8,41' }, role: 'surface' },
    ],
  },
  {
    id: 'poly-panel',
    index: 2,
    name: 'Poly Panel',
    category: 'Panels & Mounting',
    keywords: ['polycrystalline', 'solar panel', 'grid cells', 'rectangular', 'pv'],
    fixSummary: 'Aligned crisp 3x5 uniform polycrystalline rectangular wafer matrix inside chamfered frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 42, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 14, width: 26, height: 36, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27.7, y1: 14, x2: 27.7, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.3, y1: 14, x2: 36.3, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 21.2, x2: 45, y2: 21.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 28.4, x2: 45, y2: 28.4 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 35.6, x2: 45, y2: 35.6 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 42.8, x2: 45, y2: 42.8 }, role: 'stroke' },
    ],
  },
  {
    id: 'bifacial-module',
    index: 3,
    name: 'Bifacial Module',
    category: 'Panels & Mounting',
    keywords: ['double sided', 'albedo', 'solar glass', 'bifacial', 'bidirectional'],
    fixSummary: 'Cleaned overlapping bifacial light reflection arrows and aligned dual-pane glass module perspective.',
    primitives: [
      // Back & front tilted module glass panels
      { tag: 'polygon', attrs: { points: '25,13 46,13 38,44 17,44' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '22,16 43,16 35,47 14,47' }, role: 'accent' },
      // Grid lines on front pane
      { tag: 'line', attrs: { x1: 29, y1: 16, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 16, x2: 28, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 27, x2: 40, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 37, x2: 37.5, y2: 37 }, role: 'stroke' },
      // Top-left & bottom-right dual-sided irradiance arrows
      { tag: 'path', attrs: { d: 'M18 22 L12 16 M12 16 H17 M12 16 V21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 38 L50 45 M50 45 H45 M50 45 V40' }, role: 'stroke' },
    ],
  },
  {
    id: 'rooftop-rail',
    index: 4,
    name: 'Rooftop Rail',
    category: 'Panels & Mounting',
    keywords: ['extruded rail', 'aluminum profile', 't-slot', 'racking', 'channel'],
    fixSummary: 'Aligned isometric extruded aluminum T-slot racking profile and clean side mounting slots.',
    primitives: [
      // Isometric front C-channel profile
      { tag: 'polygon', attrs: { points: '13,34 43,13 51,18 21,39' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '21,39 51,18 51,30 21,51' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,34 21,39 21,51 13,46' }, role: 'surface' },
      // Side T-slot rail grooves
      { tag: 'line', attrs: { x1: 25, y1: 41, x2: 48, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 45, x2: 48, y2: 29 }, role: 'stroke' },
    ],
  },
  {
    id: 'ground-mount',
    index: 5,
    name: 'Ground Mount',
    category: 'Panels & Mounting',
    keywords: ['a-frame', 'solar rack', 'ground array', 'footing', 'truss'],
    fixSummary: 'Deduplicated twin Ground Mount cells into one clean tilted racking truss with concrete base slab.',
    primitives: [
      // Ground slab horizon base
      { tag: 'line', attrs: { x1: 11, y1: 47, x2: 53, y2: 47 }, role: 'stroke' },
      // Inclined purlin rails bottom-left to top-right
      { tag: 'polygon', attrs: { points: '14,34 45,14 48,18 17,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '21,38 50,18 53,22 24,42' }, role: 'surface' },
      // Rear & front vertical/angled support struts to slab
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 25, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 20, x2: 43, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 41, x2: 43, y2: 33 }, role: 'stroke' },
      // Concrete piers
      { tag: 'rect', attrs: { x: 22, y: 45, width: 6, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 45, width: 6, height: 4, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'solar-tracker',
    index: 6,
    name: 'Solar Tracker',
    category: 'Panels & Mounting',
    keywords: ['single axis', 'sun tracking', 'pedestal', 'azimuth', 'actuator'],
    fixSummary: 'Aligned single-axis pedestal mast, tilted solar array, ground pad, and curved tracking motion arrow.',
    primitives: [
      // Pedestal post & ground base
      { tag: 'rect', attrs: { x: 29, y: 31, width: 6, height: 17 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 48, width: 26, height: 4, rx: 1 }, role: 'accent' },
      // Tilted tracking solar panel top
      { tag: 'polygon', attrs: { points: '16,13 42,15 51,33 25,31' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 14, x2: 34, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 14.5, x2: 43, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20.5, y1: 22, x2: 46.5, y2: 24 }, role: 'stroke' },
      // Bidirectional tilt arc arrow left
      { tag: 'path', attrs: { d: 'M14 25 C12 31 14 37 19 41' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '12,26 14.5,22 17,26' }, role: 'solid' },
      { tag: 'polygon', attrs: { points: '16,41 20,42 19,38' }, role: 'solid' },
    ],
  },
  {
    id: 'mounting-clamp',
    index: 7,
    name: 'Mounting Clamp',
    category: 'Panels & Mounting',
    keywords: ['mid clamp', 'end clamp', 't-bolt', 'module bracket', 'aluminum'],
    fixSummary: 'Cleaned isometric U-clamp saddle, hex locknut, and threaded vertical T-bolt shaft.',
    primitives: [
      // Top T-clamp flanged bridge
      { tag: 'polygon', attrs: { points: '16,21 32,14 48,21 48,28 32,35 16,28' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 21, rx: 4, ry: 2 }, role: 'accent' },
      // Recessed vertical saddle legs
      { tag: 'rect', attrs: { x: 20, y: 27, width: 24, height: 10, rx: 1 }, role: 'accent' },
      // Central threaded stud & bottom hex locknut
      { tag: 'rect', attrs: { x: 29, y: 37, width: 6, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 40, width: 14, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'grounding-clip',
    index: 8,
    name: 'Grounding Clip',
    category: 'Panels & Mounting',
    keywords: ['weeb clip', 'bonding lug', 'serrated washer', 'earth symbol', 'rail ground'],
    fixSummary: 'Aligned stainless bonding clamp teeth and paired with a sharp electrical earth symbol.',
    primitives: [
      // Top clamping lever jaw
      { tag: 'path', attrs: { d: 'M14 26 L26 22 C30 21 34 22 39 24 H49 V29 H36 L25 32 H14 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 17, width: 8, height: 5, rx: 1 }, role: 'accent' },
      // Bottom serrated bonding teeth jaw
      { tag: 'polygon', attrs: { points: '15,35 18,32 21,35 24,32 27,35 30,32 33,35 35,32 35,29 15,29' }, role: 'accent' },
      // Standard earth symbol bottom-right
      { tag: 'line', attrs: { x1: 43, y1: 34, x2: 43, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 41, x2: 51, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 45, x2: 48, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 49, x2: 45.5, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'power-control',
    index: 9,
    name: 'Power Control',
    category: 'Inverters & Control',
    keywords: ['power optimizer', 'mlpe', 'rapid shutdown', 'rail module', 'confrol fix'],
    fixSummary: 'Fixed severe "POWER CONFROL" sheet typo to "Power Control" and refined isometric finned module & mounting tab.',
    primitives: [
      // Top finned heatsinked MLPE / power control housing
      { tag: 'polygon', attrs: { points: '18,22 36,13 48,21 48,37 30,46 18,38' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 19, x2: 35, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 16.5, x2: 40, y2: 24.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 14, x2: 45, y2: 22 }, role: 'stroke' },
      // Lower mounting flange eyelet
      { tag: 'rect', attrs: { x: 20, y: 38, width: 12, height: 13, rx: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 46, r: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'string-inverter',
    index: 10,
    name: 'String Inverter',
    category: 'Inverters & Control',
    keywords: ['grid-tie inverter', 'heatsink', 'pv inverter', 'mc4 ports', 'wall mount'],
    fixSummary: 'Symmetrized cooling fin ribs, front LCD telemetry readout, 3 indicator dots, and bottom MC4/AC conduits.',
    primitives: [
      // Outer heatsink finned chassis
      { tag: 'rect', attrs: { x: 15, y: 12, width: 34, height: 35, rx: 3 }, role: 'surface' },
      // Heatsink cooling fins top
      { tag: 'line', attrs: { x1: 21, y1: 12, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 12, x2: 43, y2: 47 }, role: 'stroke' },
      // Central control faceplate
      { tag: 'rect', attrs: { x: 23, y: 20, width: 18, height: 21, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 23, width: 12, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 36, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 36, cy: 36, r: 1.3 }, role: 'solid' },
      // Bottom 4 PV & AC glands
      { tag: 'line', attrs: { x1: 22, y1: 47, x2: 22, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 47, x2: 28, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 47, x2: 36, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 47, x2: 42, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'microinverter',
    index: 11,
    name: 'Microinverter',
    category: 'Inverters & Control',
    keywords: ['mlpe', 'enphase', 'ac module', 'heatsink', 'pigtail'],
    fixSummary: 'Symmetrized top heatsink fins, 4 mounting flange ears, and left/right DC-AC trunk cable leads.',
    primitives: [
      // Top ribbed cooling fins
      { tag: 'rect', attrs: { x: 22, y: 15, width: 20, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 15, x2: 26, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 15, x2: 30, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 15, x2: 34, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 15, x2: 38, y2: 23 }, role: 'stroke' },
      // Sealed cast body
      { tag: 'rect', attrs: { x: 18, y: 23, width: 28, height: 22, rx: 2 }, role: 'accent' },
      // Corner bolt holes
      { tag: 'circle', attrs: { cx: 22, cy: 27, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 27, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 41, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 41, r: 1.3 }, role: 'surface' },
      // Left DC & right AC trunk cable pigtails
      { tag: 'line', attrs: { x1: 11, y1: 29, x2: 18, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 39, x2: 18, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 32, x2: 53, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 37, x2: 53, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'hybrid-inverter',
    index: 12,
    name: 'Hybrid Inverter',
    category: 'Inverters & Control',
    keywords: ['ess inverter', 'battery ready', 'grid-interactive', 'solar storage', 'cabinet'],
    fixSummary: 'Converted font-dependent "HYBRID" label to a clean pure-vector dark mode banner bar and balanced lower conduit stub.',
    primitives: [
      // Vertical hybrid inverter enclosure
      { tag: 'rect', attrs: { x: 17, y: 12, width: 30, height: 36, rx: 2 }, role: 'surface' },
      // Top display window & indicator LEDs
      { tag: 'rect', attrs: { x: 24, y: 16, width: 16, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 29, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 37, cy: 29, r: 1.4 }, role: 'solid' },
      // Pure geometric nameplate badge (replacing font text HYBRID)
      { tag: 'rect', attrs: { x: 22, y: 34, width: 20, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 37.5, x2: 38, y2: 37.5 }, role: 'stroke' },
      // Bottom PV/battery glands
      { tag: 'rect', attrs: { x: 23, y: 48, width: 4, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 48, width: 4, height: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'charge-controller',
    index: 13,
    name: 'Charge Controller',
    category: 'Inverters & Control',
    keywords: ['solar regulator', 'pwm', 'battery charger', 'terminals', 'lcd'],
    fixSummary: 'Aligned LCD screen, status dots, 6 bottom screw terminals, and hanging DC wire leads.',
    primitives: [
      // Side mounting ears & main enclosure
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 29, rx: 2 }, role: 'accent' },
      // LCD readout screen & dual pushbuttons
      { tag: 'rect', attrs: { x: 22, y: 19, width: 18, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 32, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 32, r: 1.3 }, role: 'surface' },
      // Bottom 6 terminal row & DC leads
      { tag: 'rect', attrs: { x: 18, y: 36, width: 28, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 44, x2: 20, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 44, x2: 25, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 44, x2: 32, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 44, x2: 39, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 44, x2: 44, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'mppt-controller',
    index: 14,
    name: 'MPPT Controller',
    category: 'Inverters & Control',
    keywords: ['maximum power point', 'solar tracker', 'dc-dc', 'conduit', 'efficiency'],
    fixSummary: 'Converted font-dependent "MPPT" text to a pure geometric bar badge while preserving concentric tracking arcs and twin DC ports.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 12, width: 30, height: 34, rx: 2.5 }, role: 'surface' },
      // Pure vector top header indicator pill (replaces font text MPPT)
      { tag: 'rect', attrs: { x: 23, y: 17, width: 18, height: 5, rx: 1.5 }, role: 'accent' },
      // Centered concentric wireless/power tracking symbol
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 2.2 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M27 29 C24.5 31.5 24.5 34.5 27 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37 29 C39.5 31.5 39.5 34.5 37 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23.5 26.5 C20 30.5 20 35.5 23.5 39.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40.5 26.5 C44 30.5 44 35.5 40.5 39.5' }, role: 'stroke' },
      // Twin bottom positive/negative conduits
      { tag: 'line', attrs: { x1: 26, y1: 46, x2: 26, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 46, x2: 38, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'dc-isolator',
    index: 15,
    name: 'DC Isolator',
    category: 'Inverters & Control',
    keywords: ['pv disconnect', 'rotary switch', 'lockable', 'safety cutoff', 'enclosure'],
    fixSummary: 'Deduplicated twin DC Isolator cells into one crisp rotary PV disconnect box with turn direction arc.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 40, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 16.5, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 47.5, r: 1.4 }, role: 'solid' },
      // Curved directional indicator arc top
      { tag: 'path', attrs: { d: 'M24 25 A10 10 0 0 1 40 25' }, role: 'stroke' },
      // Rotary isolator switch knob center
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 26, width: 4, height: 14, rx: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'ac-isolator',
    index: 16,
    name: 'AC Isolator',
    category: 'Inverters & Control',
    keywords: ['ac disconnect', 'rocker isolator', 'breaker switch', 'utility cutoff', 'enclosure'],
    fixSummary: 'Removed font-dependent "AC ISOLATOR" text and aligned rectangular enclosure with crisp center vertical toggle switch.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 40, rx: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 16.5, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 47.5, r: 1.4 }, role: 'solid' },
      // Recessed rectangular breaker escutcheon & rocker lever
      { tag: 'rect', attrs: { x: 26, y: 24, width: 12, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 27, width: 8, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'combiner-box',
    index: 17,
    name: 'Combiner Box',
    category: 'Inverters & Control',
    keywords: ['pv combiner', 'string box', 'spd', 'din fuses', 'enclosure'],
    fixSummary: 'Cleaned open PV combiner enclosure interior showing 4 modular string fuse/SPD blocks and copper bus link.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 16, width: 28, height: 32, rx: 1 }, role: 'surface' },
      // Upper din row of 4 fuse holders
      { tag: 'rect', attrs: { x: 20, y: 20, width: 5, height: 14, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26.5, y: 20, width: 5, height: 14, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 20, width: 5, height: 14, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39.5, y: 20, width: 5, height: 14, rx: 0.8 }, role: 'accent' },
      // Bottom collector bar & grommets
      { tag: 'rect', attrs: { x: 21, y: 39, width: 22, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'power-inverter',
    index: 18,
    name: 'Power Inverter',
    category: 'Inverters & Control',
    keywords: ['dc-ac inverter', 'off-grid', 'pourer typo fix', 'wall cabinet', 'screen'],
    fixSummary: 'Fixed severe "POURER INVERTER" sheet typo to "Power Inverter" and aligned bezel display & status indicators.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 13, width: 32, height: 38, rx: 3 }, role: 'accent' },
      // Upper display frame
      { tag: 'rect', attrs: { x: 21, y: 17, width: 22, height: 12, rx: 1.5 }, role: 'surface' },
      // Center 3 menu keys & bottom dual rotary/output ports
      { tag: 'rect', attrs: { x: 23, y: 33, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 33, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 43, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 43, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'pv-fuse',
    index: 19,
    name: 'PV Fuse',
    category: 'Cables & Storage',
    keywords: ['1000v dc fuse', 'gpv link', 'solar fuse', 'overcurrent', 'cartridge'],
    fixSummary: 'Aligned diagonal high-voltage PV inline cartridge fuse link and stepped metallic terminal ferrules.',
    primitives: [
      // Diagonal inner link cylinder
      {
        tag: 'rect',
        attrs: { x: 11, y: 26, width: 42, height: 12, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
      // End caps & center fuse sleeve
      {
        tag: 'rect',
        attrs: { x: 11, y: 26, width: 8, height: 12, rx: 1.5, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 45, y: 26, width: 8, height: 12, rx: 1.5, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 23, y: 27, width: 18, height: 10, rx: 1, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
    ],
  },
  {
    id: 'solar-connector',
    index: 20,
    name: 'Solar Connector',
    category: 'Cables & Storage',
    keywords: ['mc4 connector', 'male female', 'snap lock', 'ip68', 'pv plug'],
    fixSummary: 'Aligned diagonal mated pair of locking MC4 solar connectors with strain relief boots and locking tabs.',
    primitives: [
      // Lower-left female MC4 body
      {
        tag: 'rect',
        attrs: { x: 11, y: 26, width: 17, height: 12, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      // Upper-right male MC4 body + twin locking clips
      {
        tag: 'rect',
        attrs: { x: 35, y: 26, width: 18, height: 12, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      // Center interlocking pin collar
      {
        tag: 'rect',
        attrs: { x: 27, y: 29, width: 9, height: 6, rx: 1, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
    ],
  },
  {
    id: 'dc-cable',
    index: 21,
    name: 'DC Cable',
    category: 'Cables & Storage',
    keywords: ['pv wire', 'xlpe cable', 'copper strands', 'double insulated', 'solar cable'],
    fixSummary: 'Normalized stray reddish copper tip color to unified duotone and aligned diagonal double-insulated PV conductor.',
    primitives: [
      // Diagonal outer sheath & inner insulation sleeve
      {
        tag: 'rect',
        attrs: { x: 10, y: 27, width: 35, height: 10, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 43, y: 29, width: 8, height: 6, rx: 1, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
      // Bare wire tip end circles top-right
      { tag: 'circle', attrs: { cx: 47, cy: 17, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 17, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'junction-box',
    index: 22,
    name: 'Junction Box',
    category: 'Cables & Storage',
    keywords: ['pv junction box', 'bypass diodes', 'module rear', 'ip67', 'terminals'],
    fixSummary: 'Centered rear PV module junction box housing with 4 bypass diode terminal bays and side cable glands.',
    primitives: [
      // Top & bottom strain-relief grommets
      { tag: 'rect', attrs: { x: 20, y: 12, width: 7, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 12, width: 7, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 47, width: 7, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 47, width: 7, height: 5, rx: 1 }, role: 'accent' },
      // Junction box frame & internal 4-way terminal strip
      { tag: 'rect', attrs: { x: 15, y: 17, width: 34, height: 30, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 21, width: 26, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 27, width: 20, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 27, x2: 27, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 32, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 27, x2: 37, y2: 37 }, role: 'stroke' },
    ],
  },
];
