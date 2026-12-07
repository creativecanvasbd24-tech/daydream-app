import { IconDefinition } from '../types/icon';

export const AUTOMOTIVE_WORKSHOP_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'injector-cleaner',
    index: 21,
    name: 'Injector Cleaner',
    category: 'Lifts & Shop Eqpt',
    keywords: ['ultrasonic cleaner', 'fuel injector', 'flow bench', 'cylinders', 'cabinet'],
    fixSummary: 'Cleaned 3 vertical graduated glass flow cylinders, 3 middle dials, and base ultrasonic cabinet.',
    primitives: [
      // Main vertical test bench housing
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 39, rx: 2 }, role: 'accent' },
      // 3 transparent test tubes in upper bay
      { tag: 'rect', attrs: { x: 19, y: 15, width: 6, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 15, width: 6, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 15, width: 6, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 22, x2: 24, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 24, x2: 34, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      // 3 control dials middle & lower doors
      { tag: 'circle', attrs: { cx: 22, cy: 34, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 34, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 39, x2: 48, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 39, x2: 32, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'exhaust-analyzer',
    index: 22,
    name: 'Exhaust Analyzer',
    category: 'Diagnostics & Testers',
    keywords: ['emissions tester', '5-gas', 'o2 probe', 'tailpipe', 'diagnostics'],
    fixSummary: 'Aligned emissions analyzer console, backlit display, keypad, moisture filter cord, and stainless tailpipe probe.',
    primitives: [
      // Analyzer console unit top-left
      { tag: 'rect', attrs: { x: 13, y: 15, width: 29, height: 22, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 18, width: 14, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 19, width: 6, height: 8, rx: 1 }, role: 'surface' },
      // Parked tailpipe gas sampling probe right & loop hose
      { tag: 'rect', attrs: { x: 46, y: 18, width: 4, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 37 V43 C34 50 48 50 48 42 V32' }, role: 'stroke' },
      // Secondary sensor tip bottom-left
      { tag: 'path', attrs: { d: 'M24 37 L15 47' }, role: 'stroke' },
    ],
  },
  {
    id: 'smoke-detector',
    index: 23,
    name: 'Smoke Detector',
    category: 'Diagnostics & Testers',
    keywords: ['evap machine', 'vacuum leak', 'smoke tester', 'intake check', 'plume'],
    fixSummary: 'Removed circular border clipping smoke cloud and aligned portable EVAP smoke box, hose, and output plume.',
    primitives: [
      // Billowing smoke plume top-left
      { tag: 'path', attrs: { d: 'M21 26 C15 24 14 16 20 14 C23 11 29 14 27 20 C27 22 25 25 22 26' }, role: 'surface' },
      // Portable EVAP smoke generator unit
      { tag: 'rect', attrs: { x: 16, y: 26, width: 25, height: 22, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 31, width: 12, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M23 26 V22 H34 V26' }, role: 'stroke' },
      // Delivery hose & cone nozzle right
      { tag: 'path', attrs: { d: 'M41 42 H48 V29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 45, y: 21, width: 6, height: 8, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'battery-tester',
    index: 24,
    name: 'Battery Tester',
    category: 'Diagnostics & Testers',
    keywords: ['load tester', '12v battery', 'cca analyzer', 'alligator clamp', 'meter'],
    fixSummary: 'Removed circular outer border and aligned digital battery analyzer box, vent louvers, and heavy alligator clamp.',
    primitives: [
      // Tester box left
      { tag: 'rect', attrs: { x: 14, y: 16, width: 22, height: 28, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 19, width: 16, height: 8, rx: 1 }, role: 'surface' },
      // Status LEDs & louvers
      { tag: 'circle', attrs: { cx: 20, cy: 31, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 31, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 32, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 40, x2: 32, y2: 40 }, role: 'stroke' },
      // Lead wires & alligator jaw clamp right
      { tag: 'path', attrs: { d: 'M25 44 C25 51 45 51 45 43 V36' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '42,20 45,20 49,36 41,36' }, role: 'surface' },
    ],
  },
  {
    id: 'alternator-tester',
    index: 25,
    name: 'Alternator Tester',
    category: 'Diagnostics & Testers',
    keywords: ['charging analyzer', 'ripple scope', 'regulator tester', 'bench', 'leads'],
    fixSummary: 'Removed circular border and aligned ripple oscilloscope screen, control dial, and dual probe test wands.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 18, width: 26, height: 25, rx: 2 }, role: 'accent' },
      // Ripple oscilloscope display top
      { tag: 'rect', attrs: { x: 17, y: 21, width: 18, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '19,29 22,29 25,24 27,29 33,29' }, role: 'stroke' },
      // Dial & pushbuttons bottom
      { tag: 'circle', attrs: { cx: 22, cy: 37, r: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 35, width: 7, height: 4, rx: 0.8 }, role: 'surface' },
      // Dual test probes right & connecting leads
      { tag: 'rect', attrs: { x: 43, y: 24, width: 3.5, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48.5, y: 24, width: 3.5, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44.7, y1: 18, x2: 44.7, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50.2, y1: 18, x2: 50.2, y2: 24 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 43 V49 H48 V36' }, role: 'stroke' },
    ],
  },
  {
    id: 'spring-compressor',
    index: 26,
    name: 'Spring Compressor',
    category: 'Pullers & Press Tools',
    keywords: ['macpherson strut', 'coil spring', 'suspension', 'threaded rods', 'clamp'],
    fixSummary: 'Removed circular outer border and symmetrized 4 helical coil spring turns compressed between twin threaded rods.',
    primitives: [
      // Left & right threaded tension bars
      { tag: 'rect', attrs: { x: 18, y: 13, width: 4, height: 38, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 13, width: 4, height: 38, rx: 1 }, role: 'surface' },
      // Top & bottom twin clamping hook jaws
      { tag: 'rect', attrs: { x: 16, y: 17, width: 32, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 42.5, width: 32, height: 4.5, rx: 1 }, role: 'accent' },
      // Central helical coil spring bands (4 crisp slanted coils)
      { tag: 'rect', attrs: { x: 25, y: 22, width: 14, height: 3.5, rx: 1.5, transform: 'rotate(-8 32 23.7)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 27.5, width: 14, height: 3.5, rx: 1.5, transform: 'rotate(-8 32 29.2)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 33, width: 14, height: 3.5, rx: 1.5, transform: 'rotate(-8 32 34.7)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 38.5, width: 14, height: 3.5, rx: 1.5, transform: 'rotate(-8 32 40.2)' }, role: 'accent' },
    ],
  },
  {
    id: 'joint-separator',
    index: 27,
    name: 'Joint Separator',
    category: 'Pullers & Press Tools',
    keywords: ['ball joint', 'pickle fork', 'scissor puller', 'suspension', 'tie rod'],
    fixSummary: 'Removed circular border clipping ends and aligned pivoted scissor jaws with horizontal forcing bolt.',
    primitives: [
      // Upper angled jaw arm
      { tag: 'polygon', attrs: { points: '15,25 32,16 35,20 19,29' }, role: 'surface' },
      // Lower fixed jaw arm
      { tag: 'polygon', attrs: { points: '15,39 34,29 37,33 19,43' }, role: 'surface' },
      // Heavy hinged central C-arm & screw housing right
      { tag: 'path', attrs: { d: 'M30 23 L42 29 V36 L30 42 L26 37 L34 32 L26 28 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 30, width: 9, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 27, width: 3, height: 10, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'tie-rod-puller',
    index: 28,
    name: 'Tie Rod Puller',
    category: 'Pullers & Press Tools',
    keywords: ['pitman arm', 'steering linkage', '2-jaw', 'yoke puller', 'screw'],
    fixSummary: 'Removed circular outer border and symmetrized center forcing bolt, top bridge block, and twin hooked claws.',
    primitives: [
      // Center vertical forcing screw & hex bolt head top
      { tag: 'rect', attrs: { x: 28, y: 12, width: 8, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 16, width: 4, height: 34, rx: 1 }, role: 'surface' },
      // Bridge collar bar
      { tag: 'rect', attrs: { x: 21, y: 22, width: 22, height: 6, rx: 1.5 }, role: 'accent' },
      // Twin left & right curved hooks
      { tag: 'path', attrs: { d: 'M23 28 L18 39 C17 44 21 47 26 47 V43 C23 43 22 41 23 38 L27 28 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M41 28 L46 39 C47 44 43 47 38 47 V43 C41 43 42 41 41 38 L37 28 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'bearing-press',
    index: 29,
    name: 'Bearing Press',
    category: 'Pullers & Press Tools',
    keywords: ['hydraulic shop press', 'h-frame', 'bushing press', 'arbor', 'ram'],
    fixSummary: 'Symmetrized H-frame vertical posts, overhead hydraulic ram beam, pressing ram block, and perforated bolster bed.',
    primitives: [
      // Top crosshead & bottom anchor feet
      { tag: 'rect', attrs: { x: 16, y: 13, width: 32, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 47, width: 34, height: 4, rx: 1 }, role: 'accent' },
      // Vertical side H-columns
      { tag: 'rect', attrs: { x: 18, y: 19, width: 4, height: 28 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 19, width: 4, height: 28 }, role: 'surface' },
      // Central hydraulic cylinder & ram plate
      { tag: 'rect', attrs: { x: 29, y: 19, width: 6, height: 10 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 29, width: 10, height: 4, rx: 0.8 }, role: 'surface' },
      // Adjustable bolster table bed middle
      { tag: 'rect', attrs: { x: 17, y: 36, width: 30, height: 6, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'slide-hammer',
    index: 30,
    name: 'Slide Hammer',
    category: 'Body & Paint',
    keywords: ['dent hammer', 'hub puller', 'impact weight', 'axle puller', 'bodywork'],
    fixSummary: 'Removed circular outer border and aligned diagonal impact slide rod, heavy hammer weight sleeve, and T-handle.',
    primitives: [
      // Diagonal long steel shaft bottom-left to top-right
      { tag: 'line', attrs: { x1: 14, y1: 50, x2: 49, y2: 15, 'stroke-width': 3 }, role: 'stroke' },
      // Heavy cylindrical sliding weight middle
      {
        tag: 'rect',
        attrs: { x: 23, y: 27, width: 14, height: 9, rx: 1.5, transform: 'rotate(-45 30 31.5)' },
        role: 'accent',
      },
      // Top T-stop anvil plate & bottom hook jaw
      { tag: 'line', attrs: { x1: 45, y1: 11, x2: 53, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 50, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'beating-dolly',
    index: 31,
    name: 'Beating Dolly',
    category: 'Body & Paint',
    keywords: ['body anvil', 'panel beating', 'fender forming', 'metalworking', 'dolly'],
    fixSummary: 'Aligned flat-top bodyworker forming anvil, curved forming horn left, heel right, and flared pedestal base.',
    primitives: [
      // Flat top anvil face & tapered horn left + squared heel right
      { tag: 'polygon', attrs: { points: '12,24 46,24 51,29 44,33 21,33 12,28' }, role: 'accent' },
      // Central waist & wide pedestal base
      { tag: 'polygon', attrs: { points: '24,33 41,33 45,44 19,44' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 44, width: 30, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'dent-puller',
    index: 32,
    name: 'Dent Puller',
    category: 'Body & Paint',
    keywords: ['panel bridge', 'pdr puller', 'suction feet', 'paintless repair', 't-bar'],
    fixSummary: 'Removed circular outer border and symmetrized bridge crossbeam, top T-screw knob, and twin swivel suction feet.',
    primitives: [
      // Top T-handle pulling spindle
      { tag: 'line', attrs: { x1: 26, y1: 18, x2: 38, y2: 18 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 30, y: 18, width: 4, height: 22, rx: 1 }, role: 'surface' },
      // Arched pulling bridge bar
      { tag: 'rect', attrs: { x: 16, y: 27, width: 32, height: 5, rx: 1.5 }, role: 'accent' },
      // Left & right swivel base suction pads & center pull tab
      { tag: 'ellipse', attrs: { cx: 18, cy: 43, rx: 6, ry: 3 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 46, cy: 43, rx: 6, ry: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 32, x2: 18, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 32, x2: 46, y2: 40 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28, y: 40, width: 8, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'spray-gun',
    index: 33,
    name: 'Spray Gun',
    category: 'Body & Paint',
    keywords: ['hvlp gun', 'paint gun', 'gravity feed', 'auto refinishing', 'nozzle'],
    fixSummary: 'Aligned tilted top gravity paint cup, atomizing spray barrel, ergonomic trigger, and handle air inlet.',
    primitives: [
      // Gravity paint cup angled top-right
      {
        tag: 'polygon',
        attrs: { points: '30,13 42,16 37,30 29,28' },
        role: 'surface',
      },
      // Spray barrel & front fluid air cap left
      { tag: 'rect', attrs: { x: 17, y: 29, width: 22, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 30, width: 4, height: 5, rx: 1 }, role: 'surface' },
      // Pistol grip handle & curved trigger bottom
      { tag: 'polygon', attrs: { points: '29,36 37,36 35,51 28,51' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 36 V44 L29 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'thickness-gauge',
    index: 34,
    name: 'Thickness Gauge',
    category: 'Body & Paint',
    keywords: ['paint meter', 'coating depth', 'ultrasonic', 'body inspection', 'probe'],
    fixSummary: 'Removed circular outer border and aligned vertical paint-depth tester body, LCD screen, probe tip, and lanyard cord.',
    primitives: [
      // Handheld paint thickness meter body
      { tag: 'rect', attrs: { x: 24, y: 14, width: 16, height: 27, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 17, width: 10, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 2.5 }, role: 'surface' },
      // Bottom contact sensor probe cone
      { tag: 'polygon', attrs: { points: '29,41 35,41 34,47 30,47' }, role: 'surface' },
      // Trailing lanyard / sensor cord loop
      { tag: 'path', attrs: { d: 'M32 47 C32 52 44 52 44 45' }, role: 'stroke' },
    ],
  },
  {
    id: 'booth-filter',
    index: 35,
    name: 'Booth Filter',
    category: 'Body & Paint',
    keywords: ['paint booth', 'arrestor filter', 'pleated mesh', 'air intake', 'frame'],
    fixSummary: 'Replaced busy uneven lattice specks with a crisp symmetrical 5x5 grid spray-booth filter frame.',
    primitives: [
      // Outer filter frame & inner pleated pad
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 17, width: 30, height: 30, rx: 1 }, role: 'surface' },
      // Clean 5x5 uniform arresting wire grid lines
      { tag: 'line', attrs: { x1: 23, y1: 17, x2: 23, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 17, x2: 29, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 17, x2: 35, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 17, x2: 41, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 23, x2: 47, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 29, x2: 47, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 47, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 41, x2: 47, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'alignment-tester',
    index: 36,
    name: 'Alignment Tester',
    category: 'Wheels & Alignment',
    keywords: ['headlight aimer', 'optical stand', 'calibration visor', 'rolling base', 'adas'],
    fixSummary: 'Removed circular outer border and symmetrized optical calibration visor, central mast, and wheeled T-base.',
    primitives: [
      // Top optical calibration lens housing
      { tag: 'rect', attrs: { x: 20, y: 14, width: 24, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 17, width: 16, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 2.2 }, role: 'accent' },
      // Vertical height mast & midpoint tray
      { tag: 'rect', attrs: { x: 30, y: 28, width: 4, height: 19 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 34, width: 24, height: 4, rx: 1 }, role: 'accent' },
      // Rolling base bar & casters
      { tag: 'rect', attrs: { x: 19, y: 47, width: 26, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 52, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 52, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'removal-tool',
    index: 37,
    name: 'Removal Tool',
    category: 'Body & Paint',
    keywords: ['trim pry tool', 'clip remover', 'pick hook', 'upholstery', 'panel tool'],
    fixSummary: 'Aligned twin automotive interior trim tools — slim hooked seal pick left and heavy forked clip pry bar right.',
    primitives: [
      // Left hooked seal/o-ring pick tool
      { tag: 'path', attrs: { d: 'M17 17 C17 13 22 13 23 17 L23 32' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20.5, y: 32, width: 5, height: 18, rx: 2 }, role: 'accent' },
      // Right heavy forked trim clip pry tool
      { tag: 'path', attrs: { d: 'M32 13 H43 L45 19 H34 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 40, y1: 19, x2: 40, y2: 33 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 6, height: 18, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'scan-tablet',
    index: 38,
    name: 'Scan Tablet',
    category: 'Diagnostics & Testers',
    keywords: ['diagnostic tablet', 'wireless obd', 'rugged pad', 'touchscreen', 'auto shop'],
    fixSummary: 'Removed circular outer border and aligned rugged bumper grip handles around glass diagnostic tablet display.',
    primitives: [
      // Rugged bumper side handles & tablet body
      { tag: 'rect', attrs: { x: 11, y: 19, width: 42, height: 26, rx: 4 }, role: 'accent' },
      // Center LCD display screen & corner bumpers
      { tag: 'rect', attrs: { x: 17, y: 22, width: 30, height: 20, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 38, x2: 31, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 38, x2: 35, y2: 29 }, role: 'stroke' },
    ],
  },
  {
    id: 'wheel-chock',
    index: 39,
    name: 'Wheel Chock',
    category: 'Wheels & Alignment',
    keywords: ['tire stopper', 'rubber wedge', 'safety block', 'parking chock', 'tread'],
    fixSummary: 'Replaced chaotic pinhole dots with uniform stepped grip ribs across isometric rubber wheel chock wedge.',
    primitives: [
      // Side triangular wedge profile right & top stepped slope left
      { tag: 'polygon', attrs: { points: '13,44 37,16 49,21 29,50 13,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29,50 49,21 49,44 29,50' }, role: 'accent' },
      // Clean stepped traction ribs down incline
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 43, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 30, x2: 38, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 36, x2: 33, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 42, x2: 28, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'service-ramp',
    index: 40,
    name: 'Service Ramp',
    category: 'Wheels & Alignment',
    keywords: ['car ramp', 'drive-on', 'steel incline', 'oil change', 'underbody'],
    fixSummary: 'Removed circular outer border and sharpened isometric steel drive-on incline deck with end wheel stop.',
    primitives: [
      // Flat sloped drive-on incline track
      { tag: 'polygon', attrs: { points: '12,42 36,24 51,26 28,45' }, role: 'surface' },
      // Side steel frame truss under ramp right
      { tag: 'polygon', attrs: { points: '28,45 51,26 51,42 28,45' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 38, y1: 37, x2: 47, y2: 40 }, role: 'stroke' },
      // Top wheel stop lip
      { tag: 'line', attrs: { x1: 36, y1: 24, x2: 51, y2: 26 }, role: 'stroke' },
    ],
  },
];
