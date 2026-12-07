import { IconDefinition } from '../types/icon';

export const PLUMBING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'sewage-pump',
    index: 21,
    name: 'Sewage Pump',
    category: 'Pumps & Tanks',
    keywords: ['grinder pump', 'effluent', 'submersible', 'strainer', 'wastewater'],
    fixSummary: 'Aligned heavy domed grinder housing, dual overhead cable/handle arches, strainer slots, and vertical standpipe.',
    primitives: [
      // Overhead handle & cord arches
      { tag: 'path', attrs: { d: 'M22 23 V16 C22 14 29 14 29 16 V23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M29 18 C29 12 43 12 43 19 V43' }, role: 'stroke' },
      // Heavy motor cylinder & discharge side pipe
      { tag: 'rect', attrs: { x: 19, y: 22, width: 15, height: 19, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 31, width: 12, height: 8, rx: 1.5 }, role: 'surface' },
      // Strainer slotted bottom skirt
      { tag: 'rect', attrs: { x: 16, y: 41, width: 22, height: 9, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 44, x2: 20, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 44, x2: 25, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 44, x2: 30, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 44, x2: 34, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'pressure-tank',
    index: 22,
    name: 'Pressure Tank',
    category: 'Pumps & Tanks',
    keywords: ['well tank', 'booster vessel', 'hydro-pneumatic', 'stand', 'water storage'],
    fixSummary: 'Symmetrized tall pressure tank dome, weld seam rings, spec plate, and bottom pedestal stand.',
    primitives: [
      // Tall pill pressure vessel
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 33, rx: 9 }, role: 'accent' },
      // Horizontal weld seams
      { tag: 'line', attrs: { x1: 20, y1: 20, x2: 44, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 38, x2: 44, y2: 38 }, role: 'stroke' },
      // Spec label bottom-left of tank
      { tag: 'rect', attrs: { x: 24, y: 31, width: 7, height: 4, rx: 0.6 }, role: 'surface' },
      // Pedestal stand skirt & drain tee bottom
      { tag: 'polygon', attrs: { points: '22,45 42,45 44,51 20,51' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 45, width: 4, height: 7 }, role: 'accent' },
    ],
  },
  {
    id: 'water-heater',
    index: 23,
    name: 'Water Heater',
    category: 'Pumps & Tanks',
    keywords: ['hot water tank', 'geyser', 'boiler', 'thermostat', 'cylinder'],
    fixSummary: 'Aligned upright storage tank, twin top water inlets, circular dial thermometer, and lower thermostat cover.',
    primitives: [
      // Top cold/hot pipe stubs
      { tag: 'line', attrs: { x1: 27, y1: 11, x2: 27, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 11, x2: 37, y2: 15 }, role: 'stroke' },
      // Cylindrical heater body
      { tag: 'rect', attrs: { x: 21, y: 15, width: 22, height: 35, rx: 5 }, role: 'accent' },
      // Upper dial & lower access door
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 1 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 27, y: 37, width: 10, height: 8, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'tankless-heater',
    index: 24,
    name: 'Tankless Heater',
    category: 'Pumps & Tanks',
    keywords: ['instant heater', 'on-demand', 'wall hung', 'combi boiler', 'gas'],
    fixSummary: 'Deduplicated twin #24 Tankless Heater cells into one sleek wall-hung cabinet with viewport, display, and 3 bottom stubs.',
    primitives: [
      // Wall-hung bevel cabinet
      { tag: 'rect', attrs: { x: 20, y: 13, width: 24, height: 34, rx: 4 }, role: 'accent' },
      // Upper burner sight lens
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 3.5 }, role: 'surface' },
      // Lower digital temperature display box
      { tag: 'rect', attrs: { x: 27, y: 35, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 38.5, r: 1 }, role: 'solid' },
      // Bottom 3 inlet/outlet stubs
      { tag: 'line', attrs: { x1: 26, y1: 47, x2: 26, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 47, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 47, x2: 38, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'heat-exchanger',
    index: 25,
    name: 'Heat Exchanger',
    category: 'Pumps & Tanks',
    keywords: ['plate heat exchanger', 'thermal', 'hydronic', 'brazed plates', 'hvac'],
    fixSummary: 'Symmetrized clamping end plates, port nozzles, tie-rod nuts, and uniform vertical thermal plates.',
    primitives: [
      // Port nozzles left
      { tag: 'rect', attrs: { x: 11, y: 18, width: 5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 40, width: 5, height: 6, rx: 1 }, role: 'surface' },
      // Left & right thick frame plates
      { tag: 'rect', attrs: { x: 16, y: 13, width: 6, height: 38, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 13, width: 6, height: 38, rx: 1 }, role: 'accent' },
      // Center thermal plate stack
      { tag: 'rect', attrs: { x: 22, y: 16, width: 20, height: 32 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 16, x2: 26, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 16, x2: 30, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 16, x2: 34, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 16, x2: 38, y2: 48 }, role: 'stroke' },
      // Tie-rod bolt tips right
      { tag: 'rect', attrs: { x: 48, y: 19, width: 4, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48, y: 41, width: 4, height: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'floor-drain',
    index: 26,
    name: 'Floor Drain',
    category: 'Drains & Fixtures',
    keywords: ['gully grate', 'round drain', 'strainer', 'bathroom drain', 'slots'],
    fixSummary: 'Deduplicated twin #26 Floor Drain cells into one symmetrical slotted cast circular grate.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 15.5 }, role: 'surface' },
      // 5 symmetrical horizontal drain slots
      { tag: 'rect', attrs: { x: 24, y: 20, width: 16, height: 2.5, rx: 1.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 25.5, width: 24, height: 2.5, rx: 1.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 31, width: 26, height: 2.5, rx: 1.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 36.5, width: 24, height: 2.5, rx: 1.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 42, width: 16, height: 2.5, rx: 1.2 }, role: 'accent' },
    ],
  },
  {
    id: 'shower-drain',
    index: 27,
    name: 'Shower Drain',
    category: 'Drains & Fixtures',
    keywords: ['linear drain', 'trench grate', 'wet room', 'channel', 'slot'],
    fixSummary: 'Centered beveled trench channel bezel with evenly spaced vertical drainage slots.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 23, width: 42, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 27, width: 34, height: 10, rx: 1 }, role: 'surface' },
      // Evenly spaced vertical grate slots
      { tag: 'line', attrs: { x1: 19, y1: 29, x2: 19, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 23, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 29, x2: 27, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 29, x2: 31, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 29, x2: 35, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 29, x2: 39, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 29, x2: 43, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 29, x2: 46, y2: 35 }, role: 'stroke' },
    ],
  },
  {
    id: 'cleanout-plug',
    index: 28,
    name: 'Cleanout Plug',
    category: 'Drains & Fixtures',
    keywords: ['threaded cap', 'sewer cleanout', 'square lug', 'brass plug', 'access'],
    fixSummary: 'Aligned threaded pipe plug cylinder, bevelled collar, and isometric raised square wrench head.',
    primitives: [
      // Lower threaded body
      { tag: 'path', attrs: { d: 'M17 31 V44 C17 48 47 48 47 44 V31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17 36 C17 40 47 40 47 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M17 41 C17 45 47 45 47 41' }, role: 'stroke' },
      // Top bevel flange oval
      { tag: 'ellipse', attrs: { cx: 32, cy: 29, rx: 19, ry: 7 }, role: 'surface' },
      // Raised square drive nut head
      { tag: 'polygon', attrs: { points: '32,16 40,20 32,24 24,20' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '24,20 32,24 32,30 24,26' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '40,20 32,24 32,30 40,26' }, role: 'surface' },
    ],
  },
  {
    id: 'cistern-mechanism',
    index: 29,
    name: 'Cistern Mechanism',
    category: 'Drains & Fixtures',
    keywords: ['toilet fill valve', 'flush float', 'cistern', 'toilet tank', 'syphon'],
    fixSummary: 'Cleaned dual cistern float cup, overflow standpipe, lever linkage, and bottom tank tailpiece nut.',
    primitives: [
      // Float cup left
      { tag: 'rect', attrs: { x: 14, y: 17, width: 11, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 17, x2: 27, y2: 17 }, role: 'stroke' },
      // Connecting arm & central standpipe rod
      { tag: 'line', attrs: { x1: 25, y1: 21, x2: 38, y2: 21 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 14, width: 6, height: 30, rx: 1 }, role: 'surface' },
      // Right flush lever bracket
      { tag: 'rect', attrs: { x: 38, y: 17, width: 10, height: 6, rx: 1 }, role: 'accent' },
      // Bottom float bell & mounting locknut
      { tag: 'rect', attrs: { x: 19, y: 29, width: 4, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 44, width: 16, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 49, width: 7, height: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'flush-valve',
    index: 30,
    name: 'Flush Valve',
    category: 'Drains & Fixtures',
    keywords: ['flushometer', 'urinal valve', 'chrome flush', 'lever', 'commercial'],
    fixSummary: 'Aligned vertical chrome flushometer tailpiece, diaphragm chamber, side handle, and vacuum breaker coupling.',
    primitives: [
      // Vertical top & bottom pipe tailpiece
      { tag: 'rect', attrs: { x: 29, y: 11, width: 6, height: 41, rx: 1 }, role: 'surface' },
      // Top cap & flange collar
      { tag: 'rect', attrs: { x: 26, y: 11, width: 12, height: 4, rx: 1 }, role: 'accent' },
      // Diaphragm body & side actuator lever
      { tag: 'rect', attrs: { x: 25, y: 26, width: 14, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 31, width: 8, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 27, width: 3, height: 10, rx: 1 }, role: 'accent' },
      // Lower spud coupling nuts
      { tag: 'rect', attrs: { x: 26, y: 42, width: 12, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 48, width: 10, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'faucet-cartridge',
    index: 31,
    name: 'Faucet Cartridge',
    category: 'Drains & Fixtures',
    keywords: ['ceramic disc', 'mixer cartridge', 'valve stem', 'tap repair', 'o-ring'],
    fixSummary: 'Normalized stray tan brass tint into the unified duotone palette and aligned stem, intake slots, and base seals.',
    primitives: [
      // Top splined lever stem
      { tag: 'rect', attrs: { x: 29, y: 12, width: 6, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 21 }, role: 'stroke' },
      // Upper collar
      { tag: 'rect', attrs: { x: 26, y: 21, width: 12, height: 5, rx: 1 }, role: 'accent' },
      // Main cylindrical cartridge barrel
      { tag: 'rect', attrs: { x: 22, y: 26, width: 20, height: 18, rx: 2.5 }, role: 'accent' },
      // Side water mixing port cutout
      { tag: 'rect', attrs: { x: 25, y: 31, width: 6, height: 8, rx: 1 }, role: 'surface' },
      // Bottom twin locating pins & O-ring base
      { tag: 'rect', attrs: { x: 25, y: 44, width: 14, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 50, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 36, cy: 50, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'mixer-tap',
    index: 32,
    name: 'Mixer Tap',
    category: 'Drains & Fixtures',
    keywords: ['bathroom faucet', 'single lever', 'basin tap', 'spout', 'chrome'],
    fixSummary: 'Deduplicated twin #32 Mixer Tap cells into one crisp single-lever basin faucet with spout and aerator.',
    primitives: [
      // Single-lever handle top
      { tag: 'polygon', attrs: { points: '17,22 25,14 43,14 43,18 26,18 20,24' }, role: 'accent' },
      // Angled faucet column body
      { tag: 'path', attrs: { d: 'M19 46 L23 22 H33 L31 31 L48 31 L50 38 H30 L28 46 Z' }, role: 'accent' },
      // Spout aerator tip & escutcheon base plate
      { tag: 'rect', attrs: { x: 45, y: 38, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 46, width: 15, height: 4, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'flex-connector',
    index: 33,
    name: 'Flex Connector',
    category: 'Fittings & Joints',
    keywords: ['braided hose', 'supply line', 'stainless flex', 'hex nuts', 'water connector'],
    fixSummary: 'Combined the unlabeled hex-end braided hose cell and #33 sleeve into one crisp double-nut flex connector.',
    primitives: [
      // Bottom-left hex nut & ferrule
      {
        tag: 'rect',
        attrs: { x: 12, y: 42, width: 9, height: 7, rx: 1, transform: 'rotate(-45 16.5 45.5)' },
        role: 'surface',
      },
      // Top-right hex nut & ferrule
      {
        tag: 'rect',
        attrs: { x: 43, y: 15, width: 9, height: 7, rx: 1, transform: 'rotate(-45 47.5 18.5)' },
        role: 'surface',
      },
      // Diagonal braided steel hose body
      {
        tag: 'rect',
        attrs: { x: 15, y: 28, width: 34, height: 8, rx: 1, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      // Clean diamond braid weave marks
      { tag: 'line', attrs: { x1: 23, y1: 35, x2: 29, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 29, x2: 35, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 23, x2: 41, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 41, y2: 23 }, role: 'stroke' },
    ],
  },
  {
    id: 'insulation-sleeve',
    index: 34,
    name: 'Insulation Sleeve',
    category: 'Fittings & Joints',
    keywords: ['pipe lagging', 'foam sleeve', 'thermal wrap', 'freeze protection', 'pipe'],
    fixSummary: 'Removed outer frame and aligned diagonal cushioned foam lagging cylinder around projecting inner pipe.',
    primitives: [
      // Inner projecting pipe top-right
      {
        tag: 'rect',
        attrs: { x: 38, y: 15, width: 13, height: 8, rx: 1.5, transform: 'rotate(-45 44.5 19)' },
        role: 'surface',
      },
      // Thick foam insulation cylinder
      {
        tag: 'rect',
        attrs: { x: 12, y: 26, width: 36, height: 14, rx: 4, transform: 'rotate(-45 30 33)' },
        role: 'accent',
      },
      // Hollow bore circle bottom-left & seam highlight line
      { tag: 'circle', attrs: { cx: 18.5, cy: 44.5, r: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 37, x2: 37, y2: 22 }, role: 'stroke' },
    ],
  },
  {
    id: 'leak-cable',
    index: 35,
    name: 'Leak Cable',
    category: 'Valves & Metering',
    keywords: ['water sensor', 'flood detector', 'sensing cord', 'alarm box', 'iot'],
    fixSummary: 'Aligned coiled water-sensing cable rings with the vertical leak alarm controller module.',
    primitives: [
      // Coiled sensor cable circles bottom-left
      { tag: 'circle', attrs: { cx: 26, cy: 36, r: 13 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 36, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 36, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 36, r: 2.5 }, role: 'surface' },
      // Cable lead to controller right
      { tag: 'path', attrs: { d: 'M39 36 V49 H47 V33' }, role: 'stroke' },
      // Leak alarm sensor box right
      { tag: 'rect', attrs: { x: 42, y: 18, width: 10, height: 15, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 20, width: 6, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 29, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'inspection-camera',
    index: 36,
    name: 'Inspection Camera',
    category: 'Tools & Testing',
    keywords: ['sewer endoscope', 'borescope', 'drain camera', 'reel', 'monitor'],
    fixSummary: 'Cleaned coiled push-cable reel drum, central illuminated camera head, and articulated top LCD display screen.',
    primitives: [
      // Articulated bracket & LCD monitor top-right
      { tag: 'line', attrs: { x1: 36, y1: 27, x2: 41, y2: 22 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 12, width: 17, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37.5, y: 14.5, width: 12, height: 7, rx: 1 }, role: 'surface' },
      // Reel cage stand & circular cable drum
      { tag: 'line', attrs: { x1: 15, y1: 50, x2: 41, y2: 50 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 36, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 36, r: 9 }, role: 'surface' },
      // Central camera probe head
      { tag: 'circle', attrs: { cx: 27, cy: 36, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 36, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'drain-snake',
    index: 37,
    name: 'Drain Snake',
    category: 'Tools & Testing',
    keywords: ['auger coil', 'plumbing snake', 'rooter cable', 'unclog', 'spring'],
    fixSummary: 'Replaced noisy spiral coil lines with 4 crisp concentric spring rings and corkscrew auger tip.',
    primitives: [
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 19 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 15 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 31, r: 3 }, role: 'solid' },
      // Outward auger cable & corkscrew tip bottom-right
      { tag: 'line', attrs: { x1: 32, y1: 33, x2: 48, y2: 49 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 50.5, r: 2.2 }, role: 'accent' },
    ],
  },
  {
    id: 'test-pump',
    index: 38,
    name: 'Test Pump',
    category: 'Tools & Testing',
    keywords: ['hydrostatic tester', 'pressure test', 'hand pump', 'gauge', 'leak test'],
    fixSummary: 'Aligned water reservoir tank, piston tower, angled pumping lever handle, and circular test pressure gauge.',
    primitives: [
      // Circular pressure gauge top-left
      { tag: 'circle', attrs: { cx: 20, cy: 23, r: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 23, x2: 22.5, y2: 20.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 29, x2: 20, y2: 33 }, role: 'stroke' },
      // Piston pump block & diagonal pump handle top-right
      { tag: 'rect', attrs: { x: 28, y: 26, width: 7, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 26, x2: 49, y2: 14 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 14, r: 2 }, role: 'accent' },
      // Lower rectangular fluid reservoir tank
      { tag: 'rect', attrs: { x: 14, y: 33, width: 35, height: 17, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 49, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'support-clamp',
    index: 39,
    name: 'Support Clamp',
    category: 'Fittings & Joints',
    keywords: ['pipe hanger', 'split ring', 'bracket', 'mounting clamp', 'clevis'],
    fixSummary: 'Symmetrized split-ring pipe clamp circle, top mounting stud, and left/right bolted flange ears.',
    primitives: [
      // Top mounting boss
      { tag: 'rect', attrs: { x: 29, y: 14, width: 6, height: 6, rx: 1 }, role: 'surface' },
      // Main circular pipe ring
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 9.5 }, role: 'surface' },
      // Left & right bolted clamp ears
      { tag: 'rect', attrs: { x: 11, y: 29, width: 8, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 29, width: 8, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 11, y1: 33, x2: 19, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 33, x2: 53, y2: 33 }, role: 'stroke' },
    ],
  },
  {
    id: 'manifold',
    index: 40,
    name: 'Manifold',
    category: 'Drains & Fixtures',
    keywords: ['hydronic manifold', 'radiant heat', 'distribution', 'ports', 'balancer'],
    fixSummary: 'Aligned dual horizontal collector/return manifold bars with 4 symmetric top actuator ports and bottom takeoffs.',
    primitives: [
      // Top collector bar & inlet cap left
      { tag: 'rect', attrs: { x: 16, y: 21, width: 35, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 22, width: 4, height: 4, rx: 0.8 }, role: 'surface' },
      // Top 4 flow meters / valves
      { tag: 'rect', attrs: { x: 21, y: 13, width: 5, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 13, width: 5, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 13, width: 5, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 13, width: 5, height: 8, rx: 1 }, role: 'surface' },
      // Lower return bar & inlet cap left
      { tag: 'rect', attrs: { x: 16, y: 38, width: 35, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 39, width: 4, height: 4, rx: 0.8 }, role: 'surface' },
      // Bottom 4 takeoff nuts (plus upper return nipples)
      { tag: 'rect', attrs: { x: 22, y: 34, width: 3, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 34, width: 3, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 34, width: 3, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 34, width: 3, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 44, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 44, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 44, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 44, width: 3, height: 6 }, role: 'surface' },
    ],
  },
];
