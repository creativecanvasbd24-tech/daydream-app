import { IconDefinition } from '../types/icon';

export const PLUMBING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'pipe-wrench',
    index: 1,
    name: 'Pipe Wrench',
    category: 'Tools & Testing',
    keywords: ['stillson wrench', 'plumber wrench', 'grip', 'jaw', 'pipe tool'],
    fixSummary: 'Removed outer tile border and aligned diagonal I-beam handle, knurled adjusting nut, and serrated upper hook jaw.',
    primitives: [
      // Main diagonal I-beam handle (rotated 45 deg around center)
      {
        tag: 'rect',
        attrs: { x: 10, y: 29, width: 34, height: 6, rx: 2.5, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      // Inner handle recess
      {
        tag: 'line',
        attrs: { x1: 18.5, y1: 45.5, x2: 33.5, y2: 30.5, 'stroke-width': 1.5 },
        role: 'stroke',
      },
      // Hanging hole bottom-left
      { tag: 'circle', attrs: { cx: 14.5, cy: 49.5, r: 1.5 }, role: 'surface' },
      // Housing collar & knurled nut top-right
      {
        tag: 'rect',
        attrs: { x: 34, y: 25, width: 9, height: 11, rx: 1.5, transform: 'rotate(-45 38.5 30.5)' },
        role: 'surface',
      },
      {
        tag: 'rect',
        attrs: { x: 35.5, y: 22.5, width: 6, height: 4, rx: 1, transform: 'rotate(-45 38.5 24.5)' },
        role: 'accent',
      },
      // Hooked L-jaw top-right
      {
        tag: 'path',
        attrs: { d: 'M36 22 L45 13 C48 10 52 12 52 16 L47 22 L43 18 L39 22 Z' },
        role: 'accent',
      },
      // Jaw bite teeth notch
      { tag: 'line', attrs: { x1: 42, y1: 24, x2: 46, y2: 20 }, role: 'stroke' },
    ],
  },
  {
    id: 'basin-wrench',
    index: 2,
    name: 'Basin Wrench',
    category: 'Tools & Testing',
    keywords: ['faucet wrench', 'sink nut', 't-handle', 'under-sink', 'jaw'],
    fixSummary: 'Unified framing cleanly on 64x64 canvas with diagonal sliding T-bar, long shaft, and pivoted spring jaw.',
    primitives: [
      // Sliding T-bar cross handle bottom-left
      { tag: 'line', attrs: { x1: 11, y1: 42, x2: 22, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 11, cy: 42, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 53, r: 1.8 }, role: 'accent' },
      // Diagonal long shaft
      {
        tag: 'rect',
        attrs: { x: 14, y: 30, width: 32, height: 4, rx: 1.5, transform: 'rotate(-45 30 32)' },
        role: 'surface',
      },
      // Pivot head & hinged hook jaw top-right
      { tag: 'path', attrs: { d: 'M37 21 L43 15 C47 13 51 16 51 21 L48 25 L43 21 L39 25 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 23.5, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'pipe-cutter',
    index: 3,
    name: 'Pipe Cutter',
    category: 'Tools & Testing',
    keywords: ['tubing cutter', 'copper cutter', 'wheel', 'c-frame', 'knob'],
    fixSummary: 'Cleaned feed screw threads, guide rollers, cutting wheel, and diagonal C-frame body.',
    primitives: [
      // Knurled tension knob top-right
      {
        tag: 'rect',
        attrs: { x: 43, y: 12.5, width: 7, height: 9, rx: 1.5, transform: 'rotate(-45 46.5 17)' },
        role: 'accent',
      },
      // Threaded feed screw shaft
      { tag: 'line', attrs: { x1: 31, y1: 33, x2: 44, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 27, x2: 37, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 24, x2: 40, y2: 27 }, role: 'stroke' },
      // C-frame body curving around bottom-left
      {
        tag: 'path',
        attrs: { d: 'M31 20 L25 14 L15 24 C10 29 10 38 15 43 C20 48 29 48 34 43 L44 33 L39 28 L30 37 C27 40 22 40 19 37 C16 34 16 29 19 26 L26 19 Z' },
        role: 'accent',
      },
      // Guide rollers & cutting disc
      { tag: 'circle', attrs: { cx: 21, cy: 27, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 34, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 25, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'tube-bender',
    index: 4,
    name: 'Tube Bender',
    category: 'Tools & Testing',
    keywords: ['pipe bender', 'copper bender', 'manual bender', 'lever', 'shoe'],
    fixSummary: 'Deduplicated duplicate #03 lever bender cell and standardized crisp dual-handle shoe tube bender geometry.',
    primitives: [
      // Long upper handle top-left to pivot
      {
        tag: 'rect',
        attrs: { x: 10, y: 24, width: 34, height: 4, rx: 1.5, transform: 'rotate(38 27 26)' },
        role: 'surface',
      },
      // Lower lever handle left to pivot
      {
        tag: 'rect',
        attrs: { x: 11, y: 39, width: 29, height: 4, rx: 1.5, transform: 'rotate(12 25 41)' },
        role: 'accent',
      },
      // Grooved circular bending former wheel & guide hook bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 47 L49 52' }, role: 'stroke' },
    ],
  },
  {
    id: 'threading-machine',
    index: 5,
    name: 'Threading Machine',
    category: 'Tools & Testing',
    keywords: ['pipe threader', 'die head', 'chuck', 'power tool', 'threads'],
    fixSummary: 'Replaced fuzzy die threads with clean uniform vector ribs and aligned horizontal chuck & trough bed.',
    primitives: [
      // Lower oil pan & base
      { tag: 'rect', attrs: { x: 12, y: 38, width: 34, height: 9, rx: 2 }, role: 'accent' },
      // Left gearbox headstock
      { tag: 'rect', attrs: { x: 12, y: 21, width: 12, height: 17, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 25, width: 6, height: 4, rx: 0.8 }, role: 'accent' },
      // Die carriage & threaded guide rails
      { tag: 'rect', attrs: { x: 24, y: 22, width: 20, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 24, width: 9, height: 8, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 24, x2: 33, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 24, x2: 36, y2: 32 }, role: 'stroke' },
      // Pipe chuck spindle right
      { tag: 'rect', attrs: { x: 44, y: 26, width: 8, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'flaring-tool',
    index: 6,
    name: 'Flaring Tool',
    category: 'Tools & Testing',
    keywords: ['flare yoke', 'copper tubing', 'cone', 'clamp bar', 'hvac'],
    fixSummary: 'Symmetrized top T-handle, central feed screw cone, arched yoke legs, and split clamp bar with wing nuts.',
    primitives: [
      // Top T-handle & center feed screw
      { tag: 'line', attrs: { x1: 15, y1: 14, x2: 49, y2: 14 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 14, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 14, r: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 14, width: 4, height: 22 }, role: 'surface' },
      // Flaring cone tip
      { tag: 'polygon', attrs: { points: '28,36 36,36 32,42' }, role: 'accent' },
      // Symmetrical arched yoke frame
      { tag: 'path', attrs: { d: 'M32 21 C23 21 20 28 20 39 V46 H24 V39 C24 31 26 25 32 25 C38 25 40 31 40 39 V46 H44 V39 C44 28 41 21 32 21 Z' }, role: 'accent' },
      // Bottom split clamp block & wing bolts
      { tag: 'rect', attrs: { x: 17, y: 41, width: 30, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 39, width: 4, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 39, width: 4, height: 10, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'compression-fitting',
    index: 7,
    name: 'Compression Fitting',
    category: 'Fittings & Joints',
    keywords: ['coupling', 'brass union', 'ferrule', 'nut', 'connector'],
    fixSummary: 'Normalized stray tan/brass tint to the unified duotone palette and symmetrized dual hex nuts and collar.',
    primitives: [
      // Pipe stubs left & right
      { tag: 'rect', attrs: { x: 11, y: 24, width: 42, height: 16, rx: 1.5 }, role: 'surface' },
      // Left hex nut
      { tag: 'rect', attrs: { x: 16, y: 20, width: 10, height: 24, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 26, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 37, x2: 26, y2: 37 }, role: 'stroke' },
      // Center barrel sleeve
      { tag: 'rect', attrs: { x: 26, y: 22, width: 12, height: 20, rx: 1 }, role: 'surface' },
      // Right hex nut
      { tag: 'rect', attrs: { x: 38, y: 20, width: 10, height: 24, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 38, y1: 27, x2: 48, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 37, x2: 48, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'elbow-joint',
    index: 8,
    name: 'Elbow Joint',
    category: 'Fittings & Joints',
    keywords: ['90 degree elbow', 'bend', 'pipe fitting', 'socket', 'corner'],
    fixSummary: 'Deduplicated near-identical twin #08 Elbow Joint cells into one crisp 90-degree socketed elbow.',
    primitives: [
      // Smooth 90-degree elbow sweep
      {
        tag: 'path',
        attrs: { d: 'M18 46 V32 C18 21 25 16 36 16 H46 V30 H37 C33 30 32 32 32 35 V46 Z' },
        role: 'accent',
      },
      // Bottom & right socket collars
      { tag: 'rect', attrs: { x: 15, y: 45, width: 20, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 13, width: 6, height: 20, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 't-junction',
    index: 9,
    name: 'T-Junction',
    category: 'Fittings & Joints',
    keywords: ['tee fitting', '3-way branch', 'pipe tee', 'manifold', 'coupling'],
    fixSummary: 'Removed outer frame and symmetrized 3-way horizontal run and vertical branch collars.',
    primitives: [
      // Core T body
      {
        tag: 'path',
        attrs: { d: 'M17 31 H25 V19 H39 V31 H47 V45 H17 Z' },
        role: 'accent',
      },
      // Three socket collars (top, left, right)
      { tag: 'rect', attrs: { x: 23, y: 14, width: 18, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 29, width: 5, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 29, width: 5, height: 18, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'union-coupling',
    index: 10,
    name: 'Union Coupling',
    category: 'Fittings & Joints',
    keywords: ['pipe union', 'hex nut', 'detachable joint', 'threaded', 'collar'],
    fixSummary: 'Aligned threaded pipe ends, shoulder collars, and centered octagonal union nut.',
    primitives: [
      // Pipe stubs left & right
      { tag: 'rect', attrs: { x: 11, y: 23, width: 42, height: 18, rx: 1.5 }, role: 'surface' },
      // Inner collar flanges
      { tag: 'rect', attrs: { x: 17, y: 19, width: 9, height: 26, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 19, width: 9, height: 26, rx: 1 }, role: 'accent' },
      // Central large hex nut
      { tag: 'rect', attrs: { x: 26, y: 15, width: 12, height: 34, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 24, x2: 38, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 40, x2: 38, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'pipe-reducer',
    index: 11,
    name: 'Pipe Reducer',
    category: 'Fittings & Joints',
    keywords: ['concentric reducer', 'bell reducer', 'transition', 'bushing', 'diameter'],
    fixSummary: 'Deduplicated twin #11 Pipe Reducer cells into one smooth concentric bell transition fitting.',
    primitives: [
      // Left wide flange & bell transition to small hub right
      {
        tag: 'path',
        attrs: { d: 'M17 17 H26 C34 17 37 24 46 24 H48 V40 H46 C37 40 34 47 26 47 H17 Z' },
        role: 'accent',
      },
      // End socket collars
      { tag: 'rect', attrs: { x: 12, y: 14, width: 5, height: 36, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48, y: 21, width: 4, height: 22, rx: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'check-valve',
    index: 12,
    name: 'Check Valve',
    category: 'Valves & Metering',
    keywords: ['non-return valve', 'one-way', 'backwater', 'flow arrow', 'inline'],
    fixSummary: 'Centered directional flow arrow on the inline check valve body with crisp bonnet cap and end hubs.',
    primitives: [
      // Top bonnet cap
      { tag: 'rect', attrs: { x: 24, y: 16, width: 16, height: 6, rx: 1.5 }, role: 'surface' },
      // Main boxy valve body
      { tag: 'rect', attrs: { x: 17, y: 22, width: 30, height: 22, rx: 2 }, role: 'accent' },
      // Left & right hubs
      { tag: 'rect', attrs: { x: 12, y: 24, width: 5, height: 18, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 24, width: 5, height: 18, rx: 1.2 }, role: 'surface' },
      // Crisp directional flow arrow ->
      { tag: 'polygon', attrs: { points: '23,30 33,30 33,27 41,33 33,39 33,36 23,36' }, role: 'surface' },
    ],
  },
  {
    id: 'gate-valve',
    index: 13,
    name: 'Gate Valve',
    category: 'Valves & Metering',
    keywords: ['shutoff valve', 'handwheel', 'isolation', 'rising stem', 'water main'],
    fixSummary: 'Symmetrized top oval handwheel, bonnet neck, and inline flanged valve body.',
    primitives: [
      // Handwheel & stem top
      { tag: 'rect', attrs: { x: 19, y: 14, width: 26, height: 4, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 24 }, role: 'stroke' },
      // Bonnet neck collar
      { tag: 'rect', attrs: { x: 24, y: 23, width: 16, height: 5, rx: 1 }, role: 'surface' },
      // Lower valve body
      { tag: 'path', attrs: { d: 'M17 31 H25 V28 H39 V31 H47 V45 H39 C36 47 28 47 25 45 H17 Z' }, role: 'accent' },
      // Side port flanges
      { tag: 'rect', attrs: { x: 12, y: 29, width: 5, height: 18, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 29, width: 5, height: 18, rx: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'ball-valve',
    index: 14,
    name: 'Ball Valve',
    category: 'Valves & Metering',
    keywords: ['quarter-turn', 'lever valve', 'shutoff', 'pvc valve', 'brass valve'],
    fixSummary: 'Aligned quarter-turn lever handle, stem packing nut, and ribbed inline ball housing.',
    primitives: [
      // Quarter-turn lever handle top
      { tag: 'path', attrs: { d: 'M30 22 V16 H50 C52 16 52 20 49 20 H34 V22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 22, width: 10, height: 4, rx: 1 }, role: 'surface' },
      // Valve body & end collars
      { tag: 'rect', attrs: { x: 17, y: 26, width: 30, height: 19, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 26, width: 14, height: 19 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 28, width: 5, height: 15, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 28, width: 5, height: 15, rx: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'pressure-regulator',
    index: 15,
    name: 'Pressure Regulator',
    category: 'Valves & Metering',
    keywords: ['prv', 'pressure reducing valve', 'gauge', 'psi', 'water line'],
    fixSummary: 'Centered circular PSI gauge atop cross-shaped regulator valve body and bottom spring bell.',
    primitives: [
      // Top circular pressure gauge
      { tag: 'circle', attrs: { cx: 32, cy: 18, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 18, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 34.5, y2: 15.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 18, r: 1 }, role: 'solid' },
      // Valve stem & body
      { tag: 'rect', attrs: { x: 29, y: 25, width: 6, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 31, width: 30, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 33, width: 5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 33, width: 5, height: 9, rx: 1 }, role: 'surface' },
      // Bottom spring adjusting cap
      { tag: 'rect', attrs: { x: 25, y: 44, width: 14, height: 7, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'water-meter',
    index: 16,
    name: 'Water Meter',
    category: 'Valves & Metering',
    keywords: ['flow meter', 'utility meter', 'dial', 'odometer', 'consumption'],
    fixSummary: 'Deduplicated twin #16 Water Meter cells into one clean analog-and-odometer dial meter.',
    primitives: [
      // Side inline pipe unions
      { tag: 'rect', attrs: { x: 11, y: 26, width: 42, height: 12, rx: 1.5 }, role: 'accent' },
      // Circular meter register housing
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 10 }, role: 'surface' },
      // Upper digital/odometer counter strip (pure geometric ticks)
      { tag: 'rect', attrs: { x: 25, y: 25, width: 14, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28.5, y1: 25, x2: 28.5, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.5, y1: 25, x2: 35.5, y2: 30 }, role: 'stroke' },
      // Lower flow impeller dial needle
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 32, y1: 36, x2: 36, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'backflow-preventer',
    index: 17,
    name: 'Backflow Preventer',
    category: 'Valves & Metering',
    keywords: ['rpz', 'double check', 'relief valve', 'cross connection', 'isolation'],
    fixSummary: 'Cleaned compact RPZ backflow assembly with angled shutoff levers, dual check caps, and bottom relief port.',
    primitives: [
      // Horizontal main line
      { tag: 'rect', attrs: { x: 11, y: 29, width: 42, height: 8, rx: 1 }, role: 'accent' },
      // Left & right angled isolation levers
      { tag: 'line', attrs: { x1: 16, y1: 29, x2: 12, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 29, x2: 52, y2: 23 }, role: 'stroke' },
      // Twin slanted check valve bonnets
      { tag: 'rect', attrs: { x: 20, y: 23, width: 9, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 23, width: 9, height: 11, rx: 1.5 }, role: 'surface' },
      // Bottom differential relief dump chamber
      { tag: 'path', attrs: { d: 'M27 37 H37 V43 L34 47 H30 L27 43 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'expansion-tank',
    index: 18,
    name: 'Expansion Tank',
    category: 'Pumps & Tanks',
    keywords: ['thermal expansion', 'bladder tank', 'hydronic', 'boiler', 'legs'],
    fixSummary: 'Removed mislabeled cross-fitting duplicate #18 cell and retained the vertical tripod expansion tank.',
    primitives: [
      // Top pipe stub
      { tag: 'rect', attrs: { x: 29, y: 11, width: 6, height: 4 }, role: 'surface' },
      // Pill cylindrical tank body
      { tag: 'rect', attrs: { x: 19, y: 15, width: 26, height: 31, rx: 11 }, role: 'accent' },
      // Bladder center seam & front spec plate
      { tag: 'line', attrs: { x1: 19, y1: 31, x2: 45, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28, y: 21, width: 8, height: 5, rx: 0.8 }, role: 'surface' },
      // Bottom tripod legs
      { tag: 'line', attrs: { x1: 23, y1: 45, x2: 21, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 45, x2: 43, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'circulation-pump',
    index: 19,
    name: 'Circulation Pump',
    category: 'Pumps & Tanks',
    keywords: ['circulator', 'booster pump', 'hydronic', 'finned motor', 'inline'],
    fixSummary: 'Aligned flanged left volute housing, impeller nose, and ribbed electric motor barrel.',
    primitives: [
      // Left flanged volute pump head & nose
      { tag: 'rect', attrs: { x: 12, y: 27, width: 5, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 21, width: 9, height: 22, rx: 2 }, role: 'accent' },
      // Coupling neck & finned motor barrel right
      { tag: 'rect', attrs: { x: 26, y: 25, width: 4, height: 14 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 23, width: 22, height: 18, rx: 5 }, role: 'accent' },
      // Cooling fins
      { tag: 'line', attrs: { x1: 34, y1: 27, x2: 47, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 32, x2: 47, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 37, x2: 47, y2: 37 }, role: 'stroke' },
      // Terminal box bottom-left of barrel
      { tag: 'rect', attrs: { x: 21, y: 18, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'sump-pump',
    index: 20,
    name: 'Sump Pump',
    category: 'Pumps & Tanks',
    keywords: ['submersible pump', 'basement drain', 'volute', 'discharge', 'float'],
    fixSummary: 'Aligned vertical submersible sump motor cylinder, top rod antenna/float, wide base, and side discharge elbow.',
    primitives: [
      // Top float/handle rod
      { tag: 'line', attrs: { x1: 26, y1: 12, x2: 26, y2: 21 }, role: 'stroke' },
      // Vertical motor cylinder
      { tag: 'rect', attrs: { x: 18, y: 21, width: 16, height: 21, rx: 2 }, role: 'accent' },
      // Bottom volute base
      { tag: 'rect', attrs: { x: 14, y: 42, width: 25, height: 8, rx: 3 }, role: 'surface' },
      // Side discharge elbow right
      { tag: 'path', attrs: { d: 'M38 44 H45 C48 44 49 41 49 38 V34 H43 V38 H38 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 31, width: 8, height: 3, rx: 1 }, role: 'surface' },
    ],
  },
];
