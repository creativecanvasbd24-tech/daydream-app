import { IconDefinition } from '../types/icon';

export const RECYCLING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'glass-crusher',
    index: 21,
    name: 'Glass Crusher',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['glass crusher', 'cullet', 'bottles', 'pulverizer', 'shards'],
    fixSummary: 'Centered funnel glass bottle crusher with 3 input bottles and crisp faceted glass cullet shards beneath.',
    primitives: [
      // 3 input glass bottles
      { tag: 'path', attrs: { d: 'M21 12 L23.5 12 L24.5 17 L24.5 23 L20 23 L20 17 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30.5 11 L33.5 11 L34.5 16 L34.5 23 L29.5 23 L29.5 16 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40.5 12 L43 12 L44 17 L44 23 L39.5 23 L39.5 17 Z' }, role: 'accent' },
      // Crusher hopper & support legs
      { tag: 'polygon', attrs: { points: '15,23 49,23 44,38 20,38' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 33, width: 5, height: 19, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 33, width: 5, height: 19, rx: 0.8 }, role: 'accent' },
      // Crushed cullet glass shards falling below
      { tag: 'polygon', attrs: { points: '25,43 29,41 28,46' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,42 36,44 33,48' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '37,43 40,46 36,48' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '28,49 32,48 31,52' }, role: 'accent' },
    ],
  },
  {
    id: 'compost-screening-drum',
    index: 22,
    name: 'Compost Screening Drum',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['trommel screen', 'compost drum', 'rotary sieve', 'screening', 'organics'],
    fixSummary: 'Replaced dense tangled mesh lines with crisp symmetrical diagonal lattice ribs inside tilted rotary trommel drum.',
    primitives: [
      // Frame base & uprights
      { tag: 'rect', attrs: { x: 11, y: 49, width: 42, height: 3, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 38, width: 4, height: 11 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 42, width: 4, height: 7 }, role: 'accent' },
      // Tilted rotary trommel drum
      { tag: 'polygon', attrs: { points: '16,15 51,22 46,43 11,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '19,17 48,23 44,41 15,35' }, role: 'surface' },
      // Symmetrical diagonal screening ribs
      { tag: 'line', attrs: { x1: 21, y1: 18, x2: 18, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 19, x2: 25, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 21, x2: 32, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22, x2: 39, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 24, x2: 46, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 30, x2: 45, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'anaerobic-digestion-tank',
    index: 23,
    name: 'Anaerobic Digestion Tank',
    category: 'Organics, Biogas & Landfill',
    keywords: ['digester', 'anaerobic tank', 'biogas', 'fermentation', 'sludge'],
    fixSummary: 'Centered domed anaerobic digester tank with access ladder, gas recovery riser pipe, and fermentation bubbles.',
    primitives: [
      // Gas recovery pipe top to side outlet
      { tag: 'path', attrs: { d: 'M32 13 L32 10 L49 10 L49 52' }, role: 'stroke' },
      // Digester dome & cylindrical tank
      { tag: 'path', attrs: { d: 'M14 27 C14 17 22 13 32 13 C42 13 46 17 46 27 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 27, width: 32, height: 25, rx: 1 }, role: 'accent' },
      // Access ladder left
      { tag: 'line', attrs: { x1: 18, y1: 27, x2: 18, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 27, x2: 22, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 33, x2: 22, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 39, x2: 22, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 45, x2: 22, y2: 45 }, role: 'stroke' },
      // Fermentation bubbles
      { tag: 'circle', attrs: { cx: 30, cy: 34, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 38, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 43, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 52, x2: 54, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'biogas-storage-dome',
    index: 24,
    name: 'Biogas Storage Dome',
    category: 'Organics, Biogas & Landfill',
    keywords: ['biogas dome', 'gas holder', 'methane', 'renewable', 'storage'],
    fixSummary: 'Centered hemispherical double-membrane biogas holder dome with ribbed seams and top gas manifold.',
    primitives: [
      { tag: 'path', attrs: { d: 'M32 18 L32 12 L48 12 L48 50' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M13 48 C13 28 21 18 32 18 C43 18 51 28 51 48 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 48 C24 31 28 21 32 18' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 48 C40 31 36 21 32 18' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 48, width: 44, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'landfill-gas-well',
    index: 25,
    name: 'Landfill Gas Well',
    category: 'Organics, Biogas & Landfill',
    keywords: ['landfill gas', 'methane flare', 'extraction well', 'subsurface', 'pipe'],
    fixSummary: 'Removed noisy soil stippling and rebuilt stratified landfill layers with vertical perforated well casing and flare flame.',
    primitives: [
      // Ground layers block
      { tag: 'path', attrs: { d: 'M12 31 C22 28 42 28 52 31 L52 52 L12 52 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 38 C24 35 40 35 52 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 45 C24 42 40 42 52 45' }, role: 'stroke' },
      // Well pipe & flare stack right
      { tag: 'rect', attrs: { x: 29, y: 18, width: 5, height: 32, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 25 L44 25 L44 21' }, role: 'stroke' },
      // Methane flare flame
      { tag: 'path', attrs: { d: 'M44 10 C40 14 40 18 44 19 C48 18 48 14 44 10 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31.5, y1: 34, x2: 31.5, y2: 46, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'leachate-collection-pipe',
    index: 26,
    name: 'Leachate Collection Pipe',
    category: 'Organics, Biogas & Landfill',
    keywords: ['leachate pipe', 'landfill liner', 'drainage', 'perforated pipe', 'groundwater'],
    fixSummary: 'Replaced grainy subsoil speckles with clean geological landfill layers, perforated leachate pipe, and 3 drainage droplets.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 40, height: 25 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 19 C22 17 42 21 52 18' }, role: 'stroke' },
      // Horizontal slotted collection pipe
      { tag: 'rect', attrs: { x: 12, y: 29, width: 40, height: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 30, x2: 16, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 30, x2: 22, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 30, x2: 28, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 30, x2: 34, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 30, x2: 40, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 30, x2: 46, y2: 33 }, role: 'stroke' },
      // 3 leachate droplets below pipe
      { tag: 'path', attrs: { d: 'M21 39 C19 42 19 45 21 45 C23 45 23 42 21 39 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 39 C30 42 30 45 32 45 C34 45 34 42 32 39 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 39 C41 42 41 45 43 45 C45 45 45 42 43 39 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'waste-transfer-station',
    index: 27,
    name: 'Waste Transfer Station',
    category: 'Compaction, Balers & Yards',
    keywords: ['transfer station', 'depot', 'loading bay', 'dump truck', 'facility'],
    fixSummary: 'Balanced gable waste transfer building bay with docked dump truck and stacked recycling bales.',
    primitives: [
      // Warehouse bay left
      { tag: 'polygon', attrs: { points: '11,26 27,15 43,26' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 26, width: 28, height: 22 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 34, width: 12, height: 14 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 40, width: 5, height: 8 }, role: 'surface' },
      // Docked dump truck right
      { tag: 'rect', attrs: { x: 30, y: 32, width: 15, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '45,35 51,35 53,40 53,45 45,45' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 46, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 46, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 46, r: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 49, x2: 54, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'refuse-collection-truck',
    index: 28,
    name: 'Refuse Collection Truck',
    category: 'Collection, Safety & Audits',
    keywords: ['garbage truck', 'refuse collection', 'compactor truck', 'sanitation', 'haul'],
    fixSummary: 'Centered rear-loader garbage collection truck with hopper bin lift, compactor body, cab, and 3 wheels.',
    primitives: [
      // Rear bin & compactor body
      { tag: 'polygon', attrs: { points: '11,31 16,31 16,42 12,42' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 21 L40 21 L40 43 L16 43 L16 32 L21 24 Z' }, role: 'accent' },
      // Cab front right
      { tag: 'polygon', attrs: { points: '41,25 50,25 53,33 53,43 41,43' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 27.5, width: 6, height: 5, rx: 0.8 }, role: 'accent' },
      // Wheels
      { tag: 'circle', attrs: { cx: 23, cy: 45, r: 3.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 45, r: 3.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 3.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 49, x2: 54, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'street-litter-picker',
    index: 29,
    name: 'Street Litter Picker',
    category: 'Collection, Safety & Audits',
    keywords: ['litter picker', 'grabber', 'trash bag', 'cleanup', 'sanitation'],
    fixSummary: 'Centered angled reacher-grabber litter picker pinching crushed cup beside tied waste sack.',
    primitives: [
      // Reacher handle & shaft
      { tag: 'polygon', attrs: { points: '34,14 40,11 42,14 36,17' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 35, y1: 16, x2: 18, y2: 39 }, role: 'stroke' },
      // Grabber jaws bottom-left + tiny litter cup
      { tag: 'polyline', attrs: { points: '18,39 12,42 15,46' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,39 21,44 18,47' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '23,41 30,41 29,51 24,51' }, role: 'surface' },
      // Tied black trash sack bottom-right
      { tag: 'polygon', attrs: { points: '37,26 43,24 41,29 39,29' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 29 C35 33 32 41 34 47 C35 51 40 52 44 52 C48 52 51 50 51 46 C51 40 47 33 43 29 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'skip-container',
    index: 30,
    name: 'Skip Container',
    category: 'Collection, Safety & Audits',
    keywords: ['skip bin', 'open top dumpster', 'debris', 'construction waste', 'haul'],
    fixSummary: 'Centered trapezoidal open-top skip container filled with debris pile and symmetrical side lifting lugs.',
    primitives: [
      // Debris mound inside top
      { tag: 'polygon', attrs: { points: '16,25 24,20 31,23 39,19 48,25' }, role: 'accent' },
      // Skip rim & trapezoidal steel body
      { tag: 'rect', attrs: { x: 10, y: 25, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '12,29 52,29 45,49 19,49' }, role: 'accent' },
      // Side structural ribs & lifting lugs
      { tag: 'line', attrs: { x1: 22, y1: 29, x2: 25, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 29, x2: 39, y2: 49 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 36, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 36, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'roll-off-dumpster',
    index: 31,
    name: 'Roll-Off Dumpster',
    category: 'Collection, Safety & Audits',
    keywords: ['roll-off dumpster', 'container', 'wheeled bin', 'industrial waste', 'haul'],
    fixSummary: 'Centered heavy-duty ribbed roll-off waste container with front tow hook, top rail, and rear caster wheels.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 22, width: 40, height: 24, rx: 1.5 }, role: 'accent' },
      // Vertical structural ribs
      { tag: 'line', attrs: { x1: 20, y1: 22, x2: 20, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 22, x2: 28, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 22, x2: 36, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 22, x2: 44, y2: 46 }, role: 'stroke' },
      // Wheels
      { tag: 'circle', attrs: { cx: 18, cy: 49, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 49, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'weighing-station',
    index: 32,
    name: 'Weighing Station',
    category: 'Collection, Safety & Audits',
    keywords: ['weighbridge', 'scale', 'platform scale', 'weight terminal', 'tonnage'],
    fixSummary: 'Aligned heavy industrial platform weighing scale with upright post and digital readout indicator head.',
    primitives: [
      // Digital indicator terminal top-right
      { tag: 'rect', attrs: { x: 35, y: 14, width: 17, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 17, width: 11, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 25, r: 0.8 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 42, cy: 25, r: 0.8 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 45, cy: 25, r: 0.8 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 48, cy: 25, r: 0.8 }, role: 'solid', noStroke: true },
      // Support column
      { tag: 'rect', attrs: { x: 42, y: 27, width: 3.5, height: 17 }, role: 'accent' },
      // Weigh deck & feet
      { tag: 'rect', attrs: { x: 10, y: 44, width: 42, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 48.5, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 48.5, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'waste-audit-clipboard',
    index: 33,
    name: 'Waste Audit Clipboard',
    category: 'Collection, Safety & Audits',
    keywords: ['waste audit', 'clipboard', 'checklist', 'compliance', 'inspection'],
    fixSummary: 'Centered waste audit clipboard with 3 checkmark rows and crisp symmetrical 3-arrow recycling emblem at bottom.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 14, width: 32, height: 39, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 26, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'accent' },
      // Check rows
      { tag: 'polyline', attrs: { points: '22,24 23.5,25.5 26,22.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 24, x2: 41, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,30 23.5,31.5 26,28.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 30, x2: 41, y2: 30 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,36 23.5,37.5 26,34.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 36, x2: 39, y2: 36 }, role: 'stroke' },
      // Clean recycling emblem bottom-right
      { tag: 'circle', attrs: { cx: 36, cy: 43, r: 5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '34,41 36,39.5 38,41' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38.5,43.5 37.5,45.5 35.5,45.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'contamination-label',
    index: 34,
    name: 'Contamination Label',
    category: 'Collection, Safety & Audits',
    keywords: ['contamination', 'rejected', 'wrong bin', 'warning', 'sorting error'],
    fixSummary: 'Centered contamination alert sign showing cross-out mark beside mixed wrong-stream waste bin.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 32, rx: 3 }, role: 'surface' },
      // Large rejection X top-left
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 27, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 18, x2: 15, y2: 30 }, role: 'stroke' },
      // Wrong-waste items protruding into bin
      { tag: 'rect', attrs: { x: 35, y: 20, width: 6, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,20 47,22 45,30 40,29' }, role: 'surface' },
      // Bin at bottom-right
      { tag: 'rect', attrs: { x: 29, y: 30, width: 20, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '31,33.5 47,33.5 45,51 33,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 36, y1: 39, x2: 42, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 39, x2: 36, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'hazardous-waste-drum',
    index: 35,
    name: 'Hazardous Waste Drum',
    category: 'Collection, Safety & Audits',
    keywords: ['hazardous waste', 'toxic drum', 'chemical barrel', 'skull', 'safety'],
    fixSummary: 'Centered ribbed steel hazardous waste barrel with clean geometric skull-and-crossbones warning emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 42, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 22, width: 32, height: 3, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 32, height: 3, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 49, width: 32, height: 3.5, rx: 1 }, role: 'accent' },
      // Skull & crossbones center
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30.2, cy: 30.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 33.8, cy: 30.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'line', attrs: { x1: 26, y1: 37, x2: 38, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 34, x2: 38, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'fluorescent-waste-cabinet',
    index: 36,
    name: 'Fluorescent Waste Cabinet',
    category: 'Collection, Safety & Audits',
    keywords: ['lamp cabinet', 'fluorescent storage', 'hazard cabinet', 'bulbs', 'mercury'],
    fixSummary: 'Converted "!" hazard mark inside cabinet door into crisp geometric warning triangle, dot, and twin stored fluorescent tubes.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 11, width: 36, height: 40, rx: 2 }, role: 'accent' },
      // Left door with hazard triangle & keyhole
      { tag: 'rect', attrs: { x: 17, y: 14, width: 15, height: 34, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24.5,18 19.5,27 29.5,27' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24.5, y1: 21, x2: 24.5, y2: 24 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 25.5, r: 0.7 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 28, cy: 32, r: 1.5 }, role: 'accent' },
      // Right compartment with 2 upright fluorescent tubes
      { tag: 'rect', attrs: { x: 34, y: 14, width: 13, height: 34, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36.5, y: 17, width: 3, height: 28, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.5, y: 17, width: 3, height: 28, rx: 0.8 }, role: 'accent' },
      // Feet
      { tag: 'rect', attrs: { x: 16, y: 51, width: 4, height: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 51, width: 4, height: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'material-recovery-facility',
    index: 37,
    name: 'Material Recovery Facility',
    category: 'Compaction, Balers & Yards',
    keywords: ['mrf', 'recovery plant', 'recycling facility', 'silos', 'conveyor'],
    fixSummary: 'Balanced industrial material recovery plant featuring twin silos, sorting hall, and roller feed conveyor.',
    primitives: [
      { tag: 'line', attrs: { x1: 10, y1: 52, x2: 54, y2: 52 }, role: 'stroke' },
      // Twin silos
      { tag: 'path', attrs: { d: 'M24 31 L24 16 C24 13 32 13 32 16 L32 31 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 31 L34 21 C34 19 41 19 41 21 L41 31 Z' }, role: 'accent' },
      // Main sorting plant building
      { tag: 'rect', attrs: { x: 13, y: 31, width: 36, height: 21 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,31 20,25 27,31' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 40, width: 7, height: 12 }, role: 'accent' },
      // Conveyor rollers right
      { tag: 'rect', attrs: { x: 31, y: 37, width: 22, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34.5, cy: 40, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 40, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 40, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 40, r: 1.3 }, role: 'surface' },
    ],
  },
  {
    id: 'compost-temperature-probe',
    index: 38,
    name: 'Compost Temperature Probe',
    category: 'Organics, Biogas & Landfill',
    keywords: ['compost probe', 'thermometer', 'heat', 'mulch', 'pile'],
    fixSummary: 'Sharpened faint steam waves and centered dial compost thermometer inserted into organic compost mound.',
    primitives: [
      // Heat vapor waves top-left
      { tag: 'path', attrs: { d: 'M21 31 C19 27 23 24 21 20' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 29 C25 25 29 22 27 18' }, role: 'stroke' },
      // Organic compost mound
      { tag: 'path', attrs: { d: 'M12 50 C14 42 22 36 32 36 C42 36 50 42 52 50 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 50 C22 45 27 42 32 42 C37 42 42 45 44 50' }, role: 'stroke' },
      // Long metal probe & circular dial gauge
      { tag: 'line', attrs: { x1: 42, y1: 22, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 18, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 18, r: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 18, x2: 47, y2: 15 }, role: 'stroke' },
    ],
  },
  {
    id: 'waste-route-map',
    index: 39,
    name: 'Waste Route Map',
    category: 'Collection, Safety & Audits',
    keywords: ['route map', 'pickup route', 'gps', 'collection truck', 'dispatch'],
    fixSummary: 'Centered folded collection route map with dashed truck itinerary connecting garbage truck and two bin-pin waypoints.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,14 26,12 40,15 53,12 53,49 40,52 26,49 11,52' }, role: 'surface' },
      // Truck square icon top-left
      { tag: 'rect', attrs: { x: 14, y: 17, width: 15, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 27, r: 1.8 }, role: 'surface' },
      // Dashed route curve
      { tag: 'path', attrs: { d: 'M21 38 C28 38 35 45 43 39 C47 36 45 28 39 27', 'stroke-dasharray': '3 2.5' }, role: 'stroke' },
      // Waypoint pins (bottom-left & top-right)
      { tag: 'path', attrs: { d: 'M18 33 C15 33 13 35 13 38 C13 42 18 47 18 47 C18 47 23 42 23 38 C23 35 21 33 18 33 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 38, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42 16 C39 16 37 18 37 21 C37 25 42 30 42 30 C42 30 47 25 47 21 C47 18 45 16 42 16 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 21, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'recycling-bale-strap',
    index: 40,
    name: 'Recycling Bale Strap',
    category: 'Compaction, Balers & Yards',
    keywords: ['recycling bale', 'strapped bale', 'compressed paper', 'bundle', 'strapping'],
    fixSummary: 'Replaced crumpled scribble noise with clean isometric compressed recycling bale secured by symmetrical tension straps.',
    primitives: [
      // Isometric cube bale
      { tag: 'polygon', attrs: { points: '32,12 52,20 34,29 14,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '14,21 34,29 34,51 14,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '34,29 52,20 52,42 34,51' }, role: 'surface' },
      // Layered compressed material lines
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 34, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 39, x2: 52, y2: 30 }, role: 'stroke' },
      // Taut vertical & cross baling straps
      { tag: 'polyline', attrs: { points: '23,16 43,24 43,46' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,16 24,25 24,47' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 31, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
    ],
  },
];
