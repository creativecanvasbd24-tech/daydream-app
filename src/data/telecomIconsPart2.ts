import { IconDefinition } from '../types/icon';

export const TELECOM_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'repeater',
    index: 21,
    name: 'Repeater',
    category: 'RF & Signal Gear',
    keywords: ['wifi extender', 'quad antenna', 'range booster', 'signal', 'wireless'],
    fixSummary: 'Symmetrized 4 high-gain pivoting antennas around square wireless repeater housing.',
    primitives: [
      // 4 evenly spaced high-gain antennas top
      { tag: 'rect', attrs: { x: 14, y: 18, width: 3, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 13, width: 3, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 13, width: 3, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 18, width: 3, height: 18, rx: 1.5 }, role: 'accent' },
      // Central desktop repeater box
      { tag: 'rect', attrs: { x: 19, y: 29, width: 26, height: 21, rx: 2.5 }, role: 'surface' },
      // Status LEDs top-left & vent dots bottom-right
      { tag: 'circle', attrs: { cx: 23, cy: 34, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 27, cy: 34, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 31, cy: 34, r: 1.1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 35, y1: 43, x2: 41, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 46, x2: 41, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'telecom-cabinet',
    index: 22,
    name: 'Telecom Cabinet',
    category: 'Cabinets, Power & Field',
    keywords: ['street cabinet', 'outdoor enclosure', 'padlock', 'louvers', 'dslam'],
    fixSummary: 'Aligned outdoor double-door street enclosure, plinth base, intake louver slots, and padlock latch.',
    primitives: [
      // Overhanging weatherproof cap & bottom plinth
      { tag: 'rect', attrs: { x: 14, y: 13, width: 36, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 47, width: 36, height: 5, rx: 1 }, role: 'surface' },
      // Double doors center seam
      { tag: 'rect', attrs: { x: 16, y: 17, width: 32, height: 30 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 17, x2: 32, y2: 47 }, role: 'stroke' },
      // Left louvers & right security padlock
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 28, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 39, x2: 28, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 28, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 31, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38.5 31 V28 A1.5 1.5 0 0 1 41.5 28 V31' }, role: 'stroke' },
    ],
  },
  {
    id: 'cable-ladder',
    index: 23,
    name: 'Cable Ladder',
    category: 'Cabinets, Power & Field',
    keywords: ['runway rack', 'overhead tray', 'trunk bundle', '90 bend', 'telecom rack'],
    fixSummary: 'Removed outer tile border clipping the cable ladder and aligned rung ladder sidebars with curved trunk sweep.',
    primitives: [
      // Vertical & horizontal ladder rails & rungs
      { tag: 'line', attrs: { x1: 14, y1: 12, x2: 14, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 12, x2: 30, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 20, x2: 30, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 46, x2: 30, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 52, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 46, x2: 52, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 32, x2: 43, y2: 46 }, role: 'stroke' },
      // Bundled cables sweeping down & curving 90 deg right
      { tag: 'path', attrs: { d: 'M18 12 V31 C18 39 23 42 32 42 H52' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 12 V30 C22 36 26 38 33 38 H52' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 12 V29 C26 33 29 35 34 35 H52' }, role: 'stroke' },
    ],
  },
  {
    id: 'coax-connector',
    index: 24,
    name: 'Coax Connector',
    category: 'RF & Signal Gear',
    keywords: ['bnc plug', 'rf coax', 'rg6', 'f-connector', 'knurled'],
    fixSummary: 'Removed outer frame clipping diagonal cord and refined concentric center pin, knurled locking collar, and cable boot.',
    primitives: [
      // Diagonal coax cable shaft top-right
      {
        tag: 'rect',
        attrs: { x: 35, y: 17, width: 20, height: 6, rx: 1, transform: 'rotate(-45 45 20)' },
        role: 'accent',
      },
      // Knurled connector coupling barrel center-left
      {
        tag: 'rect',
        attrs: { x: 18, y: 27, width: 18, height: 14, rx: 2, transform: 'rotate(-45 27 34)' },
        role: 'surface',
      },
      // Mating shield cylinder bottom-left & center copper pin
      { tag: 'circle', attrs: { cx: 19.5, cy: 44.5, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 44.5, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 44.5, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'rf-splitter',
    index: 25,
    name: 'RF Splitter',
    category: 'RF & Signal Gear',
    keywords: ['coax splitter', '3-way splitter', 'catv', 'f-ports', 'tap'],
    fixSummary: 'Eliminated the mislabeled coax duplicate copy (3,10) and retained the die-cast 1-to-3 RF coax splitter.',
    primitives: [
      // Top input F-port stub
      { tag: 'rect', attrs: { x: 29, y: 12, width: 6, height: 8, rx: 1 }, role: 'surface' },
      // Die-cast shielded housing + mounting flange ears
      { tag: 'rect', attrs: { x: 11, y: 27, width: 42, height: 10, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 20, width: 32, height: 22, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 32, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 50, cy: 32, r: 1.2 }, role: 'solid' },
      // 3 bottom output F-ports
      { tag: 'rect', attrs: { x: 20, y: 42, width: 5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 42, width: 5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 42, width: 5, height: 9, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'amplifier',
    index: 26,
    name: 'Amplifier',
    category: 'RF & Signal Gear',
    keywords: ['rf amplifier', 'line booster', 'heatsink', 'gain', 'catv'],
    fixSummary: 'Symmetrized top and bottom heatsink fins around central RF booster housing and inline coax terminals.',
    primitives: [
      // Left & right coax RF terminals
      { tag: 'rect', attrs: { x: 11, y: 29, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 29, width: 6, height: 6, rx: 1 }, role: 'surface' },
      // Top & bottom dense heatsink fins
      { tag: 'line', attrs: { x1: 21, y1: 15, x2: 21, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 15, x2: 25.5, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 15, x2: 30, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 15, x2: 34.5, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 15, x2: 39, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 15, x2: 43, y2: 49 }, role: 'stroke' },
      // Die-cast amplifier shell covering center
      { tag: 'rect', attrs: { x: 17, y: 20, width: 30, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 24, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 24, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 40, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'spectrum-analyzer',
    index: 27,
    name: 'Spectrum Analyzer',
    category: 'RF & Signal Gear',
    keywords: ['rf analyzer', 'frequency sweep', 'carrier wave', 'instrument', 'bench'],
    fixSummary: 'Normalized stray yellow spectral peak line to unified duotone and sharpened dual-peak RF spectrum display.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 17, width: 40, height: 30, rx: 2.5 }, role: 'accent' },
      // Spectrum CRT/LCD screen left
      { tag: 'rect', attrs: { x: 16, y: 21, width: 22, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 34, x2: 36, y2: 34 }, role: 'stroke' },
      // Twin crisp RF spectral peaks inside screen
      { tag: 'polyline', attrs: { points: '18,34 21,34 23,25 25,34 29,34 31,27 33,34 36,34' }, role: 'stroke' },
      // Keypad & rotary dial right
      { tag: 'rect', attrs: { x: 41, y: 21, width: 7, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 36, r: 3 }, role: 'surface' },
      // Bottom input BNC ports
      { tag: 'circle', attrs: { cx: 20, cy: 43, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 43, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'antenna-mast',
    index: 28,
    name: 'Antenna Mast',
    category: 'Antennas & Towers',
    keywords: ['guyed pole', 'sector array', 'tripod mast', 'cellular', 'outdoor'],
    fixSummary: 'Deduplicated twin #28 Antenna Mast cells and centered guyed tripod stays & dual top sector antennas.',
    primitives: [
      // Vertical mast pole
      { tag: 'rect', attrs: { x: 30, y: 12, width: 4, height: 40, rx: 1 }, role: 'surface' },
      // Twin top directional sector panels
      { tag: 'rect', attrs: { x: 22, y: 14, width: 6, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 14, width: 6, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 23, x2: 36, y2: 23 }, role: 'stroke' },
      // Collar clamp & angled guyed tripod struts
      { tag: 'rect', attrs: { x: 28, y: 33, width: 8, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 37, x2: 18, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 46, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'transceiver',
    index: 29,
    name: 'Transceiver',
    category: 'Antennas & Towers',
    keywords: ['rrh', 'remote radio head', 'finned enclosure', 'tower unit', 'rf'],
    fixSummary: 'Symmetrized top heatsink fins, weatherproof finned transceiver chassis, and bottom RF/fiber jumpers.',
    primitives: [
      // Top exposed heatsink teeth
      { tag: 'line', attrs: { x1: 21, y1: 12, x2: 21, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 12, x2: 25, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 12, x2: 29, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 12, x2: 33, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 12, x2: 37, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 12, x2: 41, y2: 50 }, role: 'stroke' },
      // Sealed RF transceiver casing
      { tag: 'rect', attrs: { x: 17, y: 17, width: 30, height: 29, rx: 2.5 }, role: 'accent' },
      // Internal faceplate & bottom RF jumper cables
      { tag: 'rect', attrs: { x: 20, y: 20, width: 17, height: 23, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 46, width: 5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 46, width: 5, height: 6, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'base-station',
    index: 30,
    name: 'Base Station',
    category: 'Antennas & Towers',
    keywords: ['bts', 'enodeb', 'outdoor cabinet', 'telecom shelter', 'bbu'],
    fixSummary: 'Aligned open-view base station cabinet displaying power shelf top, vertical rectifier blades, and louver vents.',
    primitives: [
      // Isometric outdoor BTS shelter box
      { tag: 'polygon', attrs: { points: '12,18 22,12 22,52 12,48' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 12, width: 28, height: 40, rx: 1.5 }, role: 'surface' },
      // Top power distribution / rectifier bays
      { tag: 'rect', attrs: { x: 25, y: 15, width: 22, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 27, width: 14, height: 21, rx: 1 }, role: 'accent' },
      // Side battery/control door louvers
      { tag: 'rect', attrs: { x: 41, y: 27, width: 6, height: 21, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 41, x2: 20, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 44, x2: 20, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'small-cell',
    index: 31,
    name: 'Small Cell',
    category: 'Antennas & Towers',
    keywords: ['5g pole node', 'microcell', 'street pole', 'urban wireless', 'lte'],
    fixSummary: 'Aligned vertical utility pole mast, side-strapped compact 5G small-cell shroud, and neat bottom conduit loops.',
    primitives: [
      // Vertical street pole behind node
      { tag: 'rect', attrs: { x: 29, y: 11, width: 5, height: 42, rx: 1 }, role: 'accent' },
      // Pole mounting brackets
      { tag: 'line', attrs: { x1: 27, y1: 20, x2: 38, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 38, x2: 38, y2: 38 }, role: 'stroke' },
      // Sleek compact small-cell cabinet
      { tag: 'rect', attrs: { x: 20, y: 16, width: 15, height: 26, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 20, width: 6, height: 18, rx: 1.5 }, role: 'accent' },
      // Concealed bottom power & fiber conduit loop
      { tag: 'path', attrs: { d: 'M24 42 C24 47 28 48 30 48' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38 38 C38 45 35 48 33 48' }, role: 'stroke' },
    ],
  },
  {
    id: 'battery-bank',
    index: 32,
    name: 'Battery Bank',
    category: 'Cabinets, Power & Field',
    keywords: ['dc backup', 'vrla', '48v rack', 'telecom battery', 'ups'],
    fixSummary: 'Symmetrized dual-tier rack shelves holding 6 uniform VRLA backup battery blocks and bus links.',
    primitives: [
      // 2-tier open battery rack frame
      { tag: 'rect', attrs: { x: 14, y: 13, width: 36, height: 39, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 50, y2: 32 }, role: 'stroke' },
      // Top shelf: 3 battery modules
      { tag: 'rect', attrs: { x: 17, y: 17, width: 8, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 17, width: 8, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 17, width: 8, height: 13, rx: 1 }, role: 'accent' },
      // Bottom shelf: 3 battery modules
      { tag: 'rect', attrs: { x: 17, y: 36, width: 8, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 36, width: 8, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 36, width: 8, height: 13, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'generator',
    index: 33,
    name: 'Generator',
    category: 'Cabinets, Power & Field',
    keywords: ['backup genset', 'diesel generator', 'silent canopy', 'emergency power', 'gonerator fix'],
    fixSummary: 'Fixed severe "33. GONERATOR" typo/duplicate pair and retained clean silent-canopy standby genset enclosure.',
    primitives: [
      // Overhead exhaust muffler cap left
      { tag: 'rect', attrs: { x: 22, y: 13, width: 8, height: 4, rx: 1 }, role: 'accent' },
      // Sound-attenuated canopy housing
      { tag: 'rect', attrs: { x: 13, y: 17, width: 38, height: 28, rx: 2 }, role: 'surface' },
      // Intake radiator louvers left
      { tag: 'line', attrs: { x1: 16, y1: 23, x2: 22, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 22, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 31, x2: 22, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 35, x2: 22, y2: 35 }, role: 'stroke' },
      // Service access doors right
      { tag: 'rect', attrs: { x: 25, y: 22, width: 10, height: 16, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 22, width: 10, height: 16, rx: 1 }, role: 'accent' },
      // Skid base rails
      { tag: 'rect', attrs: { x: 11, y: 45, width: 42, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'monitor-screen',
    index: 34,
    name: 'Monitor Screen',
    category: 'RF & Signal Gear',
    keywords: ['noc dashboard', 'network telemetry', 'nms', 'console', 'display'],
    fixSummary: 'Converted blurry telemetry micro-text cards into clean vector dashboard tiles and waveform trend chart.',
    primitives: [
      // Monitor bezel frame
      { tag: 'rect', attrs: { x: 12, y: 16, width: 40, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 20, width: 32, height: 24, rx: 1.5 }, role: 'surface' },
      // 3 top KPI metric cards
      { tag: 'rect', attrs: { x: 18, y: 22, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 22, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 22, width: 8, height: 7, rx: 1 }, role: 'accent' },
      // Lower network throughput chart
      { tag: 'rect', attrs: { x: 18, y: 31, width: 28, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '20,38 25,35 30,37 36,33 44,36' }, role: 'stroke' },
    ],
  },
  {
    id: 'cable-locator',
    index: 35,
    name: 'Cable Locator',
    category: 'RF & Signal Gear',
    keywords: ['tone probe', 'wire tracer', 'fox and hound', 'fault finder', 'wand'],
    fixSummary: 'Deduplicated twin #35 Cable Locator cells into one diagonal inductive probe wand paired with tone generator.',
    primitives: [
      // Diagonal tracing probe wand left
      {
        tag: 'rect',
        attrs: { x: 12, y: 27, width: 28, height: 9, rx: 2, transform: 'rotate(-45 26 31.5)' },
        role: 'accent',
      },
      { tag: 'line', attrs: { x1: 34, y1: 23, x2: 41, y2: 16 }, role: 'stroke' },
      // Signal detection LED on wand
      { tag: 'circle', attrs: { cx: 29, cy: 28, r: 2 }, role: 'surface' },
      // Pocket tone generator box right
      { tag: 'rect', attrs: { x: 36, y: 31, width: 14, height: 19, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 34, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      // Connecting lead bottom
      { tag: 'path', attrs: { d: 'M17 42 C15 51 31 53 36 47' }, role: 'stroke' },
    ],
  },
  {
    id: 'blowing-machine',
    index: 36,
    name: 'Blowing Machine',
    category: 'Fiber & Splice',
    keywords: ['fiber blowing', 'air jet', 'microduct', 'ftth installer', 'pusher'],
    fixSummary: 'Aligned pneumatic fiber jetting housing, entry duct guide tube, feed rollers, and top air valve.',
    primitives: [
      // Left optical cable entry chute extending out
      { tag: 'path', attrs: { d: 'M11 22 H21 L25 27 H11' }, role: 'stroke' },
      // Central caterpillar drive block & motor housing
      { tag: 'rect', attrs: { x: 20, y: 24, width: 22, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 17, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 29, width: 14, height: 9, rx: 1 }, role: 'surface' },
      // Outbound microduct outlet port right
      { tag: 'rect', attrs: { x: 42, y: 30, width: 9, height: 6, rx: 1 }, role: 'surface' },
      // Skid feet bottom
      { tag: 'rect', attrs: { x: 18, y: 46, width: 26, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'telecom-manhole',
    index: 37,
    name: 'Telecom Manhole',
    category: 'Cabinets, Power & Field',
    keywords: ['handhole', 'splice pit', 'underground vault', 'slack coil', 'lid'],
    fixSummary: 'Cleaned circular underground handhole vault, lifted manhole cover lid above, and concentric stored fiber coils.',
    primitives: [
      // Lower cylindrical splice chamber pit
      { tag: 'path', attrs: { d: 'M18 33 V44 C18 50 46 50 46 44 V33 Z' }, role: 'accent' },
      // Coiled spare fiber rings inside chamber
      { tag: 'ellipse', attrs: { cx: 32, cy: 36, rx: 12, ry: 5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 36, rx: 7, ry: 2.5 }, role: 'accent' },
      // Raised circular cast manhole cover lid top
      { tag: 'ellipse', attrs: { cx: 32, cy: 19, rx: 14, ry: 6 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 19, rx: 9, ry: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'underground-duct',
    index: 38,
    name: 'Underground Duct',
    category: 'Cabinets, Power & Field',
    keywords: ['hdpe conduit', 'innerduct', 'armored fiber', 'direct buried', 'trench'],
    fixSummary: 'Removed outer tile box clipping the diagonal duct end and aligned outer HDPE sleeve housing 3 inner fiber cores.',
    primitives: [
      // Diagonal thick outer HDPE conduit pipe
      {
        tag: 'rect',
        attrs: { x: 20, y: 20, width: 29, height: 22, rx: 2, transform: 'rotate(-45 34.5 31)' },
        role: 'accent',
      },
      // Open pipe face circle bottom-left showing 3 fiber cores
      { tag: 'circle', attrs: { cx: 23, cy: 41, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 39, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 38, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 44, r: 2.2 }, role: 'accent' },
      // Extending stripped fiber optic tails bottom-left
      { tag: 'line', attrs: { x1: 18, y1: 41, x2: 12, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 46, x2: 17, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'climbing-harness',
    index: 39,
    name: 'Climbing Harness',
    category: 'Cabinets, Power & Field',
    keywords: ['fall arrest', 'tower safety', 'ppe', 'rigging', 'lineman'],
    fixSummary: 'Symmetrized Y-shoulder webbing, chest buckle, padded waist belt, and dual thigh leg loops.',
    primitives: [
      // Shoulder X/H webbing straps top
      { tag: 'path', attrs: { d: 'M24 12 L26 28 H38 L40 12' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 12, width: 4, height: 17, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 12, width: 4, height: 17, rx: 1 }, role: 'accent' },
      // Central chest D-ring & buckle
      { tag: 'rect', attrs: { x: 29, y: 19, width: 6, height: 5, rx: 1 }, role: 'surface' },
      // Heavy padded waist belt
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 7, rx: 2 }, role: 'accent' },
      // Left & right padded thigh leg loops bottom
      { tag: 'path', attrs: { d: 'M21 35 L18 49 L25 51 L29 35 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 35 L46 49 L39 51 L35 35 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 31, width: 8, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'testing-kit',
    index: 40,
    name: 'Testing Kit',
    category: 'Cabinets, Power & Field',
    keywords: ['otdr case', 'fiber toolkit', 'field case', 'hard case', 'tools'],
    fixSummary: 'Deduplicated twin #40 Testing Kit cases into one open ruggedized hard case displaying meter, cleaver & probe tools.',
    primitives: [
      // Open upper hinged lid top
      { tag: 'rect', attrs: { x: 15, y: 13, width: 34, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 16, width: 10, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 18, x2: 35, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 18, x2: 42, y2: 26 }, role: 'stroke' },
      // Lower foam-lined tool tray bottom & latches
      { tag: 'rect', attrs: { x: 13, y: 31, width: 38, height: 18, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 35, width: 14, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 35, width: 13, height: 9, rx: 1 }, role: 'accent' },
      // Front carry handle & twin latches bottom
      { tag: 'rect', attrs: { x: 27, y: 49, width: 10, height: 3, rx: 1 }, role: 'accent' },
    ],
  },
];
