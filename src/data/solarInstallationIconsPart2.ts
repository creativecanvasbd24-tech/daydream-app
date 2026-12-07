import { IconDefinition } from '../types/icon';

export const SOLAR_INSTALLATION_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'battery-cabinet',
    index: 23,
    name: 'Battery Cabinet',
    category: 'Cables & Storage',
    keywords: ['ess rack', 'energy storage', 'battery stack', 'server rack', 'backup'],
    fixSummary: 'Aligned upright floor-standing battery rack cabinet with 4 uniform stacked LiFePO4 trays.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 42, rx: 2 }, role: 'surface' },
      // 4 evenly spaced rack battery modules
      { tag: 'rect', attrs: { x: 21, y: 14, width: 22, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 23.5, width: 22, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 33, width: 22, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 42.5, width: 22, height: 8, rx: 1 }, role: 'accent' },
      // Right pull handles
      { tag: 'line', attrs: { x1: 38, y1: 16.5, x2: 38, y2: 19.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 26, x2: 38, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 35.5, x2: 38, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 45, x2: 38, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'lithium-module',
    index: 24,
    name: 'Lithium Module',
    category: 'Cables & Storage',
    keywords: ['lifepo4', 'rack battery', '48v module', 'bms terminals', 'storage'],
    fixSummary: 'Deduplicated twin Lithium Module cells and normalized stray colored LEDs & terminal rings to unified duotone.',
    primitives: [
      // Angled top lid perspective of 19-inch battery tray
      { tag: 'polygon', attrs: { points: '16,22 48,22 52,27 12,27' }, role: 'surface' },
      // Front rack faceplate with mounting ears
      { tag: 'rect', attrs: { x: 12, y: 27, width: 40, height: 17, rx: 1.5 }, role: 'accent' },
      // Status bar & twin HV+/HV- power terminal sockets
      { tag: 'rect', attrs: { x: 16, y: 31, width: 12, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 35, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 35, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 35, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 35, r: 1.2 }, role: 'solid' },
    ],
  },
  {
    id: 'bmu-unit',
    index: 25,
    name: 'BMU Unit',
    category: 'Cables & Storage',
    keywords: ['battery management', 'bms harness', 'controller', 'ribbon cable', 'module'],
    fixSummary: 'Symmetrized BMU enclosure, multi-pin bottom ribbon harness block, and neatly routed sense wires.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 15, width: 28, height: 22, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 19, width: 20, height: 10, rx: 1 }, role: 'surface' },
      // Side communication port box
      { tag: 'rect', attrs: { x: 42, y: 20, width: 8, height: 12, rx: 1.5 }, role: 'surface' },
      // Bottom 8-pin BMS harness connector & ribbon wires to side port
      { tag: 'rect', attrs: { x: 18, y: 37, width: 14, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 42 V48 H46 V32' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M25 42 V45 H43 V32' }, role: 'stroke' },
    ],
  },
  {
    id: 'solar-gateway',
    index: 26,
    name: 'Solar Gateway',
    category: 'Cables & Storage',
    keywords: ['telemetry hub', 'monitoring router', 'wifi bridge', 'datalogger', 'iot'],
    fixSummary: 'Aligned isometric wireless telemetry router box, vertical antenna mast, and concentric radio arcs.',
    primitives: [
      // Vertical antenna mast right & symmetric signal arcs
      { tag: 'line', attrs: { x1: 44, y1: 16, x2: 44, y2: 31 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 14 A5 5 0 0 1 50 19' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 11 A9 9 0 0 1 53 19' }, role: 'stroke' },
      // Isometric router box
      { tag: 'polygon', attrs: { points: '13,35 23,28 50,28 50,36 13,36' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 36, width: 37, height: 10, rx: 1.5 }, role: 'accent' },
      // 3 front LED dots
      { tag: 'circle', attrs: { cx: 38, cy: 41, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 41, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 41, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'wireless-sensor',
    index: 27,
    name: 'Wireless Sensor',
    category: 'Diagnostics & Meters',
    keywords: ['remote node', 'pedestal sensor', 'telemetry head', 'weather node', 'rf'],
    fixSummary: 'Symmetrized circular ground mounting plate, vertical sensor stalk, and angled solar receiver plate.',
    primitives: [
      { tag: 'ellipse', attrs: { cx: 32, cy: 49, rx: 14, ry: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 27, width: 5, height: 22 }, role: 'surface' },
      // Angled top wireless solar receiver plate
      { tag: 'polygon', attrs: { points: '16,19 25,13 48,13 43,27 16,27' }, role: 'accent' },
    ],
  },
  {
    id: 'irradiance-sensor',
    index: 28,
    name: 'Irradiance Sensor',
    category: 'Diagnostics & Meters',
    keywords: ['pyranometer', 'solar radiation', 'sunlight', 'w/m2', 'tilted sensor'],
    fixSummary: 'Normalized faint yellow sunlight rays to unified duotone and aligned tilted pyranometer dome & mount.',
    primitives: [
      // Base mount & tilted sensor arm
      { tag: 'path', attrs: { d: 'M15 48 H47' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '17,48 25,35 30,38 22,48' }, role: 'surface' },
      // Angled pyranometer disc + sensor dome
      {
        tag: 'rect',
        attrs: { x: 16, y: 26, width: 22, height: 6, rx: 1.5, transform: 'rotate(38 27 29)' },
        role: 'accent',
      },
      { tag: 'circle', attrs: { cx: 30, cy: 26, r: 3.5 }, role: 'surface' },
      // Crisp incoming solar irradiance rays top-right
      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 16, x2: 36, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 38, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 23, x2: 43, y2: 27 }, role: 'stroke' },
    ],
  },
  {
    id: 'reference-cell',
    index: 29,
    name: 'Reference Cell',
    category: 'Diagnostics & Meters',
    keywords: ['calibrated cell', 'irradiance cell', 'tilt stand', 'pv sensor', 'iec'],
    fixSummary: 'Aligned tilted monocrystalline reference wafer panel on an A-frame calibration easel stand.',
    primitives: [
      // Tilted calibrated solar cell panel
      { tag: 'polygon', attrs: { points: '23,14 47,14 38,37 14,37' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,17 44,17 36,34 17,34' }, role: 'accent' },
      // A-stand base & rear strut
      { tag: 'polygon', attrs: { points: '15,43 44,43 49,49 20,49' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41, y1: 27, x2: 45, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'rooftop-anchor',
    index: 30,
    name: 'Rooftop Anchor',
    category: 'Panels & Mounting',
    keywords: ['l-foot', 'roof bracket', 'lag bolt', 'flashing', 'mounting'],
    fixSummary: 'Aligned slotted stainless L-foot roof bracket with hexagonal lag bolt and EPDM sealing washer.',
    primitives: [
      // Horizontal bottom flange base
      { tag: 'polygon', attrs: { points: '21,37 49,37 49,44 21,44' }, role: 'surface' },
      // Upright slotted bracket leg left
      { tag: 'polygon', attrs: { points: '16,13 24,13 24,44 16,44' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 29, r: 1.5 }, role: 'surface' },
      // Lag screw shaft, hex head & base washer right
      { tag: 'rect', attrs: { x: 35, y: 20, width: 10, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 24.5, width: 4, height: 26 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 34, width: 14, height: 3, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'cleaning-brush',
    index: 31,
    name: 'Cleaning Brush',
    category: 'Cleaning & Maintenance',
    keywords: ['water-fed pole', 'panel brush', 'squeegee', 'maintenance', 'wash'],
    fixSummary: 'Aligned diagonal telescopic water-fed brush handle, thick bristle head, feed tube, and clean water droplets.',
    primitives: [
      // Bristle brush block top-right
      {
        tag: 'rect',
        attrs: { x: 30, y: 16, width: 22, height: 8, rx: 1.5, transform: 'rotate(45 41 20)' },
        role: 'accent',
      },
      // Telescopic handle pole bottom-left
      { tag: 'line', attrs: { x1: 14, y1: 50, x2: 38, y2: 26 }, role: 'stroke' },
      // Feed hose loop
      { tag: 'path', attrs: { d: 'M32 51 V45 C32 41 37 41 37 45 V51' }, role: 'stroke' },
      // 3 crisp water droplets
      { tag: 'path', attrs: { d: 'M46 31 C48 34 48 36 46 36 C44 36 44 34 46 31 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M51 37 C53 40 53 42 51 42 C49 42 49 40 51 37 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 38 C45 41 45 43 43 43 C41 43 41 41 43 38 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'robotic-cleaner',
    index: 32,
    name: 'Robotic Cleaner',
    category: 'Cleaning & Maintenance',
    keywords: ['pv robot', 'automated washer', 'crawler', 'roller brush', 'solar bot'],
    fixSummary: 'Deduplicated twin Robotic Cleaner cells into one tracked rotary-brush solar rover atop an angled PV grid.',
    primitives: [
      // Perspective gridded solar panel surface below
      { tag: 'polygon', attrs: { points: '12,48 22,28 52,28 48,48' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 48, x2: 28, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 48, x2: 46, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 38, x2: 50, y2: 38 }, role: 'stroke' },
      // Crawler robot body & umbilical cable top
      { tag: 'rect', attrs: { x: 22, y: 22, width: 20, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 31, width: 28, height: 6, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 34, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 34, r: 1.5 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M32 22 C33 17 42 15 47 16' }, role: 'stroke' },
    ],
  },
  {
    id: 'washing-nozzle',
    index: 33,
    name: 'Washing Nozzle',
    category: 'Cleaning & Maintenance',
    keywords: ['pressure washer', 'spray lance', 'water jet', 'cleaning gun', 'mist'],
    fixSummary: 'Aligned high-pressure trigger grip lance, brass nozzle tip, and diverging water spray rays.',
    primitives: [
      // Trigger pistol grip
      { tag: 'path', attrs: { d: 'M16 32 L14 48 H21 L24 34 Z' }, role: 'accent' },
      // Upper barrel & lance nozzle extending right
      { tag: 'polygon', attrs: { points: '15,28 31,19 34,23 19,33' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 40, y2: 16 }, role: 'stroke' },
      // Diverging dashed water spray jet cone right
      { tag: 'line', attrs: { x1: 42, y1: 15, x2: 52, y2: 12, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 16, x2: 53, y2: 18, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 17, x2: 51, y2: 24, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'thermal-camera',
    index: 34,
    name: 'Thermal Camera',
    category: 'Diagnostics & Meters',
    keywords: ['flir', 'ir thermography', 'hotspot', 'solar inspection', 'heatmap'],
    fixSummary: 'Converted rainbow heatmap LCD photo into clean nested vector isotherm contour rings in the unified duotone palette.',
    primitives: [
      // Pistol grip bottom & camera head top
      { tag: 'rect', attrs: { x: 27, y: 37, width: 10, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 13, width: 28, height: 24, rx: 3 }, role: 'accent' },
      // LCD thermal viewport with vector isotherm hotspot contours
      { tag: 'rect', attrs: { x: 21, y: 16, width: 22, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 7, ry: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 23, r: 2.2 }, role: 'solid' },
      // 3 menu navigation buttons below screen
      { tag: 'rect', attrs: { x: 24, y: 32, width: 4, height: 2.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 32, width: 4, height: 2.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 32, width: 4, height: 2.5, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'infrared-sensor',
    index: 35,
    name: 'Infrared Sensor',
    category: 'Diagnostics & Meters',
    keywords: ['ir thermometer', 'pyrometer', 'non-contact', 'temp gun', 'hotspot'],
    fixSummary: 'Deduplicated twin Infrared Sensor cells and normalized stray purple/red hotspot screen color to clean duotone.',
    primitives: [
      // Handheld IR pyrometer gun barrel top
      { tag: 'path', attrs: { d: 'M21 15 H42 L45 21 V26 H21 Z' }, role: 'accent' },
      // Front optical lens recess
      { tag: 'rect', attrs: { x: 18, y: 17, width: 4, height: 8, rx: 1 }, role: 'surface' },
      // Back display window
      { tag: 'rect', attrs: { x: 35, y: 17, width: 7, height: 6, rx: 1 }, role: 'surface' },
      // Angled pistol grip & trigger
      { tag: 'polygon', attrs: { points: '31,26 42,26 39,50 31,50' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M31 28 H28 C28 32 30 33 31 33' }, role: 'stroke' },
    ],
  },
  {
    id: 'solar-test-meter',
    index: 36,
    name: 'Solar Test Meter',
    category: 'Diagnostics & Meters',
    keywords: ['pv analyzer', 'voc meter', 'multimeter', 'test probes', 'commissioning'],
    fixSummary: 'Aligned PV commissioning test meter, LCD window, selector dial, and side-clipped test probes.',
    primitives: [
      // Meter body left
      { tag: 'rect', attrs: { x: 14, y: 13, width: 26, height: 36, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 17, width: 18, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 35, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24.5, y1: 32.5, x2: 29.5, y2: 37.5 }, role: 'stroke' },
      // Jack dots bottom
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 27, cy: 44, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 33, cy: 44, r: 1.3 }, role: 'solid' },
      // Twin test probe wands right
      { tag: 'rect', attrs: { x: 43, y: 21, width: 3.5, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48, y: 21, width: 3.5, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44.7, y1: 14, x2: 44.7, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49.7, y1: 14, x2: 49.7, y2: 21 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M33 44 V50 H47 V35' }, role: 'stroke' },
    ],
  },
  {
    id: 'string-tester',
    index: 37,
    name: 'String Tester',
    category: 'Diagnostics & Meters',
    keywords: ['iv curve tester', 'handheld pv', 'open circuit', 'voltage', 'instrument'],
    fixSummary: 'Symmetrized tapered rubberized holster, top backlit display, softkeys, and rotary knob.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 14 C18 12 46 12 46 14 L44 50 C44 52 20 52 20 50 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 17, width: 20, height: 12, rx: 1.5 }, role: 'surface' },
      // 3 navigation pushbuttons
      { tag: 'rect', attrs: { x: 23, y: 32, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 32, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 32, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      // Bottom rotary dial & jacks
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'grounding-tester',
    index: 38,
    name: 'Grounding Tester',
    category: 'Diagnostics & Meters',
    keywords: ['earth resistance', 'ground continuity', 'field meter', 'carry case', 'ohms'],
    fixSummary: 'Aligned horizontal rugged carry-case tester, backlit screen, earth symbol, and range dial.',
    primitives: [
      // Top carry handle
      { tag: 'path', attrs: { d: 'M25 21 V16 H39 V21' }, role: 'stroke' },
      // Rugged horizontal instrument body
      { tag: 'rect', attrs: { x: 13, y: 21, width: 38, height: 26, rx: 2.5 }, role: 'accent' },
      // Screen left & rotary dial right
      { tag: 'rect', attrs: { x: 17, y: 25, width: 18, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 36, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 31, x2: 42, y2: 41 }, role: 'stroke' },
      // Clean earth ground symbol bottom-left
      { tag: 'line', attrs: { x1: 22, y1: 38, x2: 22, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 41, x2: 26, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 43.5, x2: 24, y2: 43.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'earth-stake',
    index: 39,
    name: 'Earth Stake',
    category: 'Cables & Storage',
    keywords: ['grounding stake', 'coil wire', 'earth rod', 'array earthing', 'spike'],
    fixSummary: 'Replaced fuzzy wire spool overlapping an oval with crisp concentric bonding loop, earth symbol, and vertical spike.',
    primitives: [
      // Coiled grounding wire spool left wrapping clean earth symbol
      { tag: 'circle', attrs: { cx: 24, cy: 34, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 34, r: 7.5 }, role: 'accent' },
      // Earth symbol inside coil
      { tag: 'line', attrs: { x1: 24, y1: 30, x2: 24, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 34, x2: 29, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 36.5, x2: 27, y2: 36.5 }, role: 'stroke' },
      // Vertical pointed earth stake right + bonding clamp
      { tag: 'line', attrs: { x1: 24, y1: 24, x2: 44, y2: 24 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 41, y: 17, width: 6, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42.5,21 45.5,21 44,51' }, role: 'accent' },
    ],
  },
  {
    id: 'cable-crimper',
    index: 40,
    name: 'Cable Crimper',
    category: 'Cleaning & Maintenance',
    keywords: ['mc4 crimper', 'solar pliers', 'terminal tool', 'ratchet', 'diagonal'],
    fixSummary: 'Aligned diagonal compound ratcheting MC4 terminal crimping pliers with spring latch and dual grips.',
    primitives: [
      // Angled crimping head top-right
      {
        tag: 'path',
        attrs: { d: 'M34 26 L44 14 L50 18 L40 31 Z' },
        role: 'accent',
      },
      // Ratchet gear / die pivot center
      { tag: 'circle', attrs: { cx: 34, cy: 31, r: 4.5 }, role: 'surface' },
      // Lower diverging grip handles bottom-left
      { tag: 'path', attrs: { d: 'M30 31 L14 44 C12 46 14 49 17 48 L32 35 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 34 L24 50 C25 52 28 52 30 50 L40 36 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'suction-lifter',
    index: 41,
    name: 'Suction Lifter',
    category: 'Cleaning & Maintenance',
    keywords: ['glass lifter', 'vacuum cup', 'panel hoist', 'double suction', 'ergonomic'],
    fixSummary: 'Symmetrized dual concave rubber vacuum cups, arched aluminum carry handle, and quick-release cam levers.',
    primitives: [
      // Left & right domed rubber suction cups
      { tag: 'ellipse', attrs: { cx: 20, cy: 39, rx: 9, ry: 4 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 44, cy: 39, rx: 9, ry: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M13 38 L17 28 H23 L27 38 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 38 L41 28 H47 L51 38 Z' }, role: 'surface' },
      // Horizontal bridge carry handle bar
      { tag: 'rect', attrs: { x: 18, y: 23, width: 28, height: 6, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'rooftop-cable-clip',
    index: 42,
    name: 'Rooftop Cable Clip',
    category: 'Panels & Mounting',
    keywords: ['wire management', 'frame clip', 'spring steel', 'pv wire', 'clamp'],
    fixSummary: 'Aligned spring-steel module flange S-clip grasping the diagonal insulated PV solar cable.',
    primitives: [
      // Diagonal PV wire passing bottom-left to top-right
      { tag: 'line', attrs: { x1: 12, y1: 42, x2: 52, y2: 26, 'stroke-width': 3.5 }, role: 'stroke' },
      // C-shaped spring steel clip body around wire
      { tag: 'path', attrs: { d: 'M24 27 L36 16 C40 14 43 18 40 22 L31 31 V40 H26 V32 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 31, width: 11, height: 10, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'generation-meter',
    index: 43,
    name: 'Generation Meter',
    category: 'Diagnostics & Meters',
    keywords: ['kwh meter', 'smart meter', 'net metering', 'export counter', 'utility'],
    fixSummary: 'Deduplicated twin Generation Meter cells and converted repeating "kWh" text into a clean digital meter register window.',
    primitives: [
      // Glass dome register & lower terminal neck
      { tag: 'rect', attrs: { x: 22, y: 40, width: 20, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 16 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 12 }, role: 'surface' },
      // Pure vector backlit kWh readout window + 4 digit bars
      { tag: 'rect', attrs: { x: 24, y: 22, width: 16, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 26, x2: 37, y2: 26 }, role: 'stroke' },
      // Spinning disc slot below window
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 39, y2: 35 }, role: 'stroke' },
    ],
  },
  {
    id: 'maintenance-checklist',
    index: 44,
    name: 'Maintenance Checklist',
    category: 'Cleaning & Maintenance',
    keywords: ['solar audit', 'o&m checklist', 'inspection', 'clipboard', 'wrench'],
    fixSummary: 'Sharpened top clipboard clip, 3 crisp checkmark task rows, and overlapped circular wrench service badge.',
    primitives: [
      // Clipboard board & top metal clip
      { tag: 'rect', attrs: { x: 16, y: 15, width: 30, height: 37, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 11, width: 12, height: 6, rx: 1.5 }, role: 'accent' },
      // 3 checkmarks + line rows
      { tag: 'polyline', attrs: { points: '20,24 22,26 25,22' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 24, x2: 40, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,32 22,34 25,30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 38, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,40 22,42 25,38' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      // Service wrench badge bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 44, r: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 40, y1: 47, x2: 46, y2: 41 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 41, r: 1.8 }, role: 'surface' },
    ],
  },
];
