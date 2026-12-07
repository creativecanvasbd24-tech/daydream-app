import { IconDefinition } from '../types/icon';

export const AUTOMOTIVE_WORKSHOP_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'scanner',
    index: 1,
    name: 'Scanner',
    category: 'Diagnostics & Testers',
    keywords: ['obd2', 'diagnostic tool', 'code reader', 'ecu', 'automotive'],
    fixSummary: 'Removed rounded-square frame and aligned handheld OBD-II scanner housing, backlit screen, directional pad, and 16-pin DLC plug.',
    primitives: [
      // Handheld OBD-II unit left
      { tag: 'rect', attrs: { x: 14, y: 12, width: 22, height: 34, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 16, width: 14, height: 11, rx: 1.5 }, role: 'surface' },
      // Directional buttons & enter key
      { tag: 'circle', attrs: { cx: 25, cy: 33, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 40, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 40, r: 1.4 }, role: 'surface' },
      // Coiled OBD-II cable & 16-pin connector right
      { tag: 'path', attrs: { d: 'M25 46 V50 C25 53 45 53 45 45 V33' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 41, y: 21, width: 8, height: 12, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 18, x2: 43, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 18, x2: 47, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'compression-tester',
    index: 2,
    name: 'Compression Tester',
    category: 'Diagnostics & Testers',
    keywords: ['cylinder pressure', 'psi gauge', 'engine test', 'spark plug adapter', 'hose'],
    fixSummary: 'Removed circular outer frame and aligned dial gauge bezel, pressure needle, flexible hose loop, and threaded adapter wand.',
    primitives: [
      // Dial pressure gauge top-left
      { tag: 'circle', attrs: { cx: 26, cy: 23, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 23, r: 7.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 23, x2: 30.5, y2: 18.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 23, r: 1.4 }, role: 'solid' },
      // Curved test hose bottom & threaded adapter right
      { tag: 'path', attrs: { d: 'M26 34 V43 C26 51 45 51 45 43 V31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42, y: 21, width: 6, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43.5, y: 17, width: 3, height: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'spark-plug-socket',
    index: 3,
    name: 'Spark Plug Socket',
    category: 'Pullers & Press Tools',
    keywords: ['deep socket', 'chrome drive', 'ignition', 'wrench bit', 'mechanic'],
    fixSummary: 'Symmetrized deep cylindrical socket sleeve, chamfered hex bore opening, and ribbed knurled grip band.',
    primitives: [
      // Top cylindrical bore bevel
      { tag: 'ellipse', attrs: { cx: 32, cy: 17, rx: 10, ry: 4.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 17, rx: 5.5, ry: 2.5 }, role: 'solid' },
      // Deep barrel body & recessed knurling groove
      { tag: 'path', attrs: { d: 'M22 17 V46 C22 50 42 50 42 46 V17' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 33 C22 36 42 36 42 33' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 38 C22 41 42 41 42 38' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 39, x2: 32, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'coil-puller',
    index: 4,
    name: 'Coil Puller',
    category: 'Pullers & Press Tools',
    keywords: ['gear puller', 'ignition coil', 'two-jaw', 'forcing screw', 'extractor'],
    fixSummary: 'Removed circular outer border and symmetrized T-bar forcing screw, cross yoke, and opposing curved puller claws.',
    primitives: [
      // Top T-handle & center forcing screw
      { tag: 'line', attrs: { x1: 20, y1: 14, x2: 44, y2: 14 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 16.5, width: 4, height: 32, rx: 1 }, role: 'surface' },
      // Pivot yoke collar
      { tag: 'rect', attrs: { x: 22, y: 21, width: 20, height: 5, rx: 1.5 }, role: 'accent' },
      // Left & right curved extractor jaws
      { tag: 'path', attrs: { d: 'M24 26 C20 33 19 41 23 48 L27 46 C24 41 25 33 28 26 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 26 C44 33 45 41 41 48 L37 46 C40 41 39 33 36 26 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'filter-extractor',
    index: 5,
    name: 'Filter Extractor',
    category: 'Pullers & Press Tools',
    keywords: ['oil filter wrench', 'strap wrench', 'canister', 'maintenance', 'service'],
    fixSummary: 'Removed outer tile border and aligned vertical spin-on oil filter canister clasped by pivoted band wrench handle.',
    primitives: [
      // Oil filter canister body
      { tag: 'rect', attrs: { x: 20, y: 19, width: 22, height: 29, rx: 4 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 31, cy: 19, rx: 11, ry: 3 }, role: 'surface' },
      // Wrapping steel band strap & clamp lever top-right
      { tag: 'path', attrs: { d: 'M18 24 C16 14 26 12 37 14 L50 14 V19 H38 C28 18 20 20 20 26' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 26, width: 26, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'caliper-tool',
    index: 6,
    name: 'Caliper Tool',
    category: 'Pullers & Press Tools',
    keywords: ['brake piston', 'spreader', 'pad press', 'brake service', 'screw press'],
    fixSummary: 'Removed circular outer border that clipped tips and centered opposed piston spreader plates with drive screw.',
    primitives: [
      // Dual parallel spreading lever jaws
      { tag: 'path', attrs: { d: 'M14 25 H36 L47 20 V29 H14 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M14 39 H36 L47 44 V35 H14 Z' }, role: 'accent' },
      // Center vertical threaded spreader screw & knurled ball pivot
      { tag: 'rect', attrs: { x: 19, y: 17, width: 5, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 32, r: 4 }, role: 'surface' },
      // Side guide pins
      { tag: 'rect', attrs: { x: 11, y: 29, width: 7, height: 6, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'brake-lathe',
    index: 7,
    name: 'Brake Lathe',
    category: 'Wheels & Alignment',
    keywords: ['rotor resurfacing', 'drum lathe', 'machining', 'headstock', 'bench lathe'],
    fixSummary: 'Aligned horizontal cast lathe bed, left geared headstock, handwheel, toolpost cross-slide, and spindle shaft.',
    primitives: [
      // Left headstock pedestal & gearbox
      { tag: 'rect', attrs: { x: 12, y: 17, width: 15, height: 31, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 22, width: 9, height: 8, rx: 1 }, role: 'surface' },
      // Horizontal lathe bed & right leg
      { tag: 'rect', attrs: { x: 27, y: 31, width: 24, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 38, width: 8, height: 10, rx: 1 }, role: 'accent' },
      // Center arbor spindle & cutting carriage saddle
      { tag: 'rect', attrs: { x: 27, y: 22, width: 14, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 17, width: 8, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 19, width: 5, height: 12, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'alignment-machine',
    index: 8,
    name: 'Alignment Machine',
    category: 'Wheels & Alignment',
    keywords: ['wheel alignment', '3d targets', 'camera tower', 'camber', 'caster'],
    fixSummary: 'Removed circular outer border and replaced noisy checkered targets with crisp dual camera pods and target boards.',
    primitives: [
      // Center vertical alignment tower & cabinet base
      { tag: 'rect', attrs: { x: 25, y: 36, width: 14, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 13, width: 4, height: 23 }, role: 'surface' },
      // Overhead optical camera beam top
      { tag: 'rect', attrs: { x: 16, y: 15, width: 32, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 17.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 17.5, r: 1.5 }, role: 'surface' },
      // Left & right wheel calibration target plates
      { tag: 'rect', attrs: { x: 13, y: 24, width: 10, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 24, width: 10, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 29, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 29, r: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'tire-changer',
    index: 9,
    name: 'Tire Changer',
    category: 'Wheels & Alignment',
    keywords: ['rim clamp', 'bead breaker', 'mount demount', 'turntable', 'tire shop'],
    fixSummary: 'Cleaned upright mounting column, swing duck-head arm, rotary turntable chuck, and pneumatic cabinet base.',
    primitives: [
      // Base cabinet & foot pedals
      { tag: 'rect', attrs: { x: 15, y: 34, width: 26, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 39, width: 11, height: 7, rx: 1 }, role: 'surface' },
      // Rotary turntable plate & rim clamp jaws
      { tag: 'rect', attrs: { x: 12, y: 28, width: 22, height: 5, rx: 1 }, role: 'surface' },
      // Upright column & horizontal bead-head arm right
      { tag: 'rect', attrs: { x: 35, y: 13, width: 7, height: 37, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 16, width: 19, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 21, width: 3.5, height: 7 }, role: 'accent' },
      // Side bead breaker shovel right
      { tag: 'rect', attrs: { x: 42, y: 40, width: 9, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'wheel-balancer',
    index: 10,
    name: 'Wheel Balancer',
    category: 'Wheels & Alignment',
    keywords: ['spin balancer', 'rim weight', 'hood guard', 'cone spindle', 'tire'],
    fixSummary: 'Removed circular outer border and aligned console cabinet, weight tray, spin shaft, and lifted wheel safety hood.',
    primitives: [
      // Balancer console & control screen left
      { tag: 'rect', attrs: { x: 15, y: 27, width: 18, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 17, width: 12, height: 9, rx: 1.5 }, role: 'surface' },
      // Horizontal balancing spindle shaft
      { tag: 'rect', attrs: { x: 33, y: 33, width: 7, height: 4, rx: 0.8 }, role: 'surface' },
      // Hinged protective wheel hood right
      { tag: 'path', attrs: { d: 'M34 27 L41 13 C47 13 50 17 48 25 L41 37 Z' }, role: 'accent' },
      // Bottom base step
      { tag: 'rect', attrs: { x: 13, y: 49, width: 28, height: 3, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'vehicle-lift',
    index: 11,
    name: 'Vehicle Lift',
    category: 'Lifts & Shop Eqpt',
    keywords: ['two-post lift', 'hydraulic hoist', 'car lift', 'service bay', 'arms'],
    fixSummary: 'Symmetrized twin upright hydraulic H-columns, base anchor plates, and opposing adjustable lifting arms.',
    primitives: [
      // Left & right base anchor feet
      { tag: 'rect', attrs: { x: 13, y: 46, width: 12, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 46, width: 12, height: 4, rx: 1 }, role: 'accent' },
      // Twin vertical lift columns
      { tag: 'rect', attrs: { x: 16, y: 14, width: 6, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 14, width: 6, height: 32, rx: 1 }, role: 'surface' },
      // Opposing carriage sleeves & swing lifting pads center
      { tag: 'rect', attrs: { x: 15, y: 29, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 29, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 32, width: 7, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 32, width: 7, height: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'engine-hoist',
    index: 12,
    name: 'Engine Hoist',
    category: 'Lifts & Shop Eqpt',
    keywords: ['cherry picker', 'shop crane', 'hydraulic ram', 'motor puller', 'hook'],
    fixSummary: 'Removed circular outer border and aligned outrigger wheeled frame, hydraulic cylinder strut, jib boom, and hook.',
    primitives: [
      // Wheeled outrigger base leg bottom
      { tag: 'rect', attrs: { x: 14, y: 42, width: 34, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 48, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 48, r: 2.5 }, role: 'surface' },
      // Vertical upright mast & diagonal brace
      { tag: 'rect', attrs: { x: 18, y: 22, width: 4, height: 20 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 29, x2: 33, y2: 42 }, role: 'stroke' },
      // Tilted crane boom & hydraulic lifting cylinder
      { tag: 'polygon', attrs: { points: '17,22 45,14 46,19 18,27' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 35, x2: 34, y2: 21 }, role: 'stroke' },
      // Chain & hook right
      { tag: 'line', attrs: { x1: 44, y1: 19, x2: 44, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44 28 C42 28 42 32 45 32' }, role: 'stroke' },
    ],
  },
  {
    id: 'trans-jack',
    index: 13,
    name: 'Trans Jack',
    category: 'Lifts & Shop Eqpt',
    keywords: ['transmission jack', 'floor jack', 'saddle cradle', 'hydraulic', 'garage'],
    fixSummary: 'Aligned low-profile wheeled chassis, angled pump handle lever, central telescoping ram, and top gear saddle.',
    primitives: [
      // Top tilting transmission saddle cradle
      { tag: 'polygon', attrs: { points: '23,14 39,14 37,20 25,20' }, role: 'surface' },
      // Telescoping hydraulic piston post
      { tag: 'rect', attrs: { x: 29, y: 20, width: 4, height: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 30, width: 8, height: 11, rx: 1 }, role: 'accent' },
      // Angled pump handle lever right
      { tag: 'path', attrs: { d: 'M37 41 L46 31 H51' }, role: 'stroke' },
      // Horizontal floor chassis & front/rear caster wheels
      { tag: 'rect', attrs: { x: 13, y: 41, width: 34, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 48, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 48, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'creeper',
    index: 14,
    name: 'Creeper',
    category: 'Lifts & Shop Eqpt',
    keywords: ['mechanic board', 'under-car', 'rolling creeper', 'headrest', 'casters'],
    fixSummary: 'Removed tight rounded-square box and aligned contoured creeper tray, cushioned headrest, carry cutout, and wheels.',
    primitives: [
      // Contoured blow-molded creeper body
      { tag: 'rect', attrs: { x: 11, y: 22, width: 42, height: 20, rx: 4 }, role: 'accent' },
      // Padded ergonomic headrest pillow left
      { tag: 'rect', attrs: { x: 14, y: 25, width: 7, height: 14, rx: 2 }, role: 'surface' },
      // Recessed spine grooves & carry slot
      { tag: 'line', attrs: { x1: 26, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 37, x2: 46, y2: 37 }, role: 'stroke' },
      // Bottom caster wheels
      { tag: 'circle', attrs: { cx: 17, cy: 43, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 43, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'tool-chest',
    index: 15,
    name: 'Tool Chest',
    category: 'Lifts & Shop Eqpt',
    keywords: ['rolling cabinet', 'tool drawer', 'workshop storage', 'casters', 'steel'],
    fixSummary: 'Symmetrized 5-drawer rolling tool cabinet face, drawer pull bars, top rail handle, and bottom casters.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 32, rx: 2 }, role: 'accent' },
      // 5 cleanly spaced full-width tool drawers
      { tag: 'rect', attrs: { x: 18, y: 17, width: 28, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 22.5, width: 28, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 33.5, width: 28, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 39, width: 28, height: 4.5, rx: 0.6 }, role: 'surface' },
      // Swivel caster wheels
      { tag: 'circle', attrs: { cx: 20, cy: 49, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 49, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'impact-wrench',
    index: 16,
    name: 'Impact Wrench',
    category: 'Pullers & Press Tools',
    keywords: ['air gun', 'lug nut', 'pneumatic wrench', 'anvil', 'torque'],
    fixSummary: 'Aligned pneumatic twin-hammer housing, 1/2-inch square drive anvil left, trigger handle, and air nipple.',
    primitives: [
      // Front 1/2" anvil nose & stepped clutch collar left
      { tag: 'rect', attrs: { x: 12, y: 22, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 20, width: 7, height: 10, rx: 1 }, role: 'surface' },
      // Heavy motor barrel housing
      { tag: 'rect', attrs: { x: 25, y: 18, width: 24, height: 14, rx: 3 }, role: 'accent' },
      // Angled pistol grip handle bottom & trigger
      { tag: 'polygon', attrs: { points: '35,32 45,32 48,50 39,50' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M35 34 H31 C31 38 33 40 36 40' }, role: 'stroke' },
      // Bottom quick-disconnect air inlet stub
      { tag: 'rect', attrs: { x: 42, y: 50, width: 4, height: 3, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'angle-gauge',
    index: 17,
    name: 'Angle Gauge',
    category: 'Pullers & Press Tools',
    keywords: ['torque angle', 'protractor wrench', 'degree dial', 'head bolts', 'gauge'],
    fixSummary: 'Removed circular outer border and centered 360-degree torque protractor dial with clean tick marks and open-end wrench arm.',
    primitives: [
      // Diagonal open-end wrench stem bottom-left
      { tag: 'line', attrs: { x1: 15, y1: 49, x2: 27, y2: 37, 'stroke-width': 4 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 49, r: 4.5 }, role: 'surface' },
      // Circular degree gauge dial top-right
      { tag: 'circle', attrs: { cx: 36, cy: 26, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 26, r: 10 }, role: 'surface' },
      // Protractor pointer needle & cardinal ticks
      { tag: 'line', attrs: { x1: 36, y1: 26, x2: 41.5, y2: 20.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 26, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 36, y1: 16, x2: 36, y2: 18.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 26, x2: 43.5, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 26, x2: 28.5, y2: 26 }, role: 'stroke' },
    ],
  },
  {
    id: 'coolant-tester',
    index: 18,
    name: 'Coolant Tester',
    category: 'Diagnostics & Testers',
    keywords: ['radiator pressure', 'cooling system', 'pump tester', 'gauge', 'leak check'],
    fixSummary: 'Removed circular outer border and aligned hand pump barrel, circular gauge top, and side radiator adapter valve.',
    primitives: [
      // Circular pressure gauge top
      { tag: 'circle', attrs: { cx: 30, cy: 18, r: 6.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 18, x2: 33, y2: 15 }, role: 'stroke' },
      // T-collar manifold & vertical hand pump cylinder
      { tag: 'rect', attrs: { x: 20, y: 27, width: 26, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 32, width: 12, height: 17, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 49, width: 6, height: 3, rx: 0.8 }, role: 'surface' },
      // Side bayonet cap adapter right
      { tag: 'rect', attrs: { x: 40, y: 29, width: 8, height: 7, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'flush-machine',
    index: 19,
    name: 'Flush Machine',
    category: 'Lifts & Shop Eqpt',
    keywords: ['atf exchanger', 'coolant flush', 'fluid service', 'rolling cart', 'hoses'],
    fixSummary: 'Aligned slanted digital fluid-exchanger cart cabinet, side hanging service hoses, twin doors, and swivel wheels.',
    primitives: [
      // Side supply & return hoses hanging left & right
      { tag: 'path', attrs: { d: 'M19 25 C12 27 12 43 19 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 25 C52 27 52 43 45 45' }, role: 'stroke' },
      // Slanted top console & rolling cabinet body
      { tag: 'polygon', attrs: { points: '19,14 41,14 45,23 19,23' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 17, width: 15, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 23, width: 26, height: 24, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 47 }, role: 'stroke' },
      // Bottom wheels
      { tag: 'circle', attrs: { cx: 23, cy: 50, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 50, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'fuel-tester',
    index: 20,
    name: 'Fuel Tester',
    category: 'Diagnostics & Testers',
    keywords: ['fuel pressure gauge', 'efi rail', 'schrader', 'manifold', 'hoses'],
    fixSummary: 'Removed circular outer border and aligned PSI gauge dial, brass manifold tee, and twin quick-connect fuel hoses.',
    primitives: [
      // Fuel pressure dial gauge top-left
      { tag: 'circle', attrs: { cx: 24, cy: 22, r: 10 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 22, r: 6.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 22, x2: 28, y2: 18 }, role: 'stroke' },
      // Manifold block & twin curved hoses to adapters right
      { tag: 'rect', attrs: { x: 21, y: 32, width: 6, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 39 C24 50 42 50 42 40 V31' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 36 C32 45 48 45 48 36 V29' }, role: 'stroke' },
      // Quick-connect fittings right
      { tag: 'rect', attrs: { x: 40, y: 25, width: 4, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 24, width: 4, height: 7, rx: 0.8 }, role: 'accent' },
    ],
  },
];
