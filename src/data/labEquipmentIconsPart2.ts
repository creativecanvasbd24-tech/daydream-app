import { IconDefinition } from '../types/icon';

export const LAB_EQUIPMENT_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'fume-hood',
    index: 21,
    name: 'Fume Hood',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['fume hood', 'exhaust cabinet', 'sash', 'ventilation', 'chemistry'],
    fixSummary: 'Normalized cyan sash tint and centered chemical fume hood cabinet with overhead exhaust plenum and sliding glass sash.',
    primitives: [
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 15, width: 38, height: 37, rx: 2 }, role: 'accent' },
      // Exhaust louvers header
      { tag: 'rect', attrs: { x: 16, y: 18, width: 32, height: 5, rx: 1 }, role: 'surface' },
      // Sash opening work chamber
      { tag: 'rect', attrs: { x: 17, y: 26, width: 30, height: 18, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 36, x2: 47, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29, y: 34.5, width: 6, height: 3, rx: 0.8 }, role: 'accent' },
      // Side control indicator dots
      { tag: 'circle', attrs: { cx: 15, cy: 32, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 36, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 32, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 36, r: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'laminar-flow-cabinet',
    index: 22,
    name: 'Laminar Flow Cabinet',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['laminar flow', 'biosafety cabinet', 'clean bench', 'hepa', 'sterile'],
    fixSummary: 'Replaced dense noisy HEPA mesh stippling with clean uniform laminar airflow vent bars inside clean bench enclosure.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 32, rx: 2 }, role: 'accent' },
      // Top blower control bar
      { tag: 'rect', attrs: { x: 15, y: 15, width: 34, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 17.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 43.5, cy: 17.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 47, cy: 17.5, r: 1 }, role: 'solid', noStroke: true },
      // Sterile interior work bay with crisp vertical laminar lines
      { tag: 'rect', attrs: { x: 16, y: 23, width: 32, height: 17, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 25, x2: 22, y2: 35, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28.5, y1: 25, x2: 28.5, y2: 35, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.5, y1: 25, x2: 35.5, y2: 35, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 25, x2: 42, y2: 35, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      // Stand legs
      { tag: 'rect', attrs: { x: 14, y: 44, width: 4, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 44, width: 4, height: 8 }, role: 'accent' },
    ],
  },
  {
    id: 'desiccator',
    index: 23,
    name: 'Desiccator',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['desiccator', 'vacuum jar', 'moisture free', 'glass dome', 'drying'],
    fixSummary: 'Normalized cyan glass tint into unified duotone glass vacuum desiccator jar with flange rim and top knob.',
    primitives: [
      { tag: 'rect', attrs: { x: 28, y: 12, width: 8, height: 4, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M15 27 C15 19 22 16 32 16 C42 16 49 19 49 27 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 40, height: 4, rx: 1.5 }, role: 'accent' },
      // Lower jar & internal perforated shelf
      { tag: 'path', attrs: { d: 'M15 31 L49 31 L46 47 C45 50 42 52 38 52 L26 52 C22 52 19 50 18 47 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 46, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 49, width: 20, height: 3, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'lab-incubator',
    index: 24,
    name: 'Lab Incubator',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['incubator', 'cell culture', 'co2 chamber', 'shelves', 'temperature'],
    fixSummary: 'Normalized blue glass tint and centered upright microbiological incubator cabinet with top controller and 3 interior racks.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 41, rx: 2.5 }, role: 'accent' },
      // Top thermostat display
      { tag: 'rect', attrs: { x: 27, y: 13.5, width: 14, height: 4, rx: 0.8 }, role: 'surface' },
      // Windowed chamber door & racks
      { tag: 'rect', attrs: { x: 20, y: 20, width: 24, height: 27, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 27, x2: 43, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 34, x2: 43, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 41, x2: 43, y2: 41 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 52, width: 4, height: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 52, width: 4, height: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'orbital-shaker',
    index: 25,
    name: 'Orbital Shaker',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['orbital shaker', 'flask clamps', 'culture flasks', 'agitation', 'benchtop'],
    fixSummary: 'Normalized orange/cyan liquid fills and aligned 4 spring-clamped Erlenmeyer flasks mounted on orbital shaker deck.',
    primitives: [
      // 4 flasks on spring tray
      { tag: 'polygon', attrs: { points: '17,14 21,14 24,28 14,28' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27,13 31,13 33,28 24,28' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '37,13 41,13 43,28 34,28' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '46,14 50,14 52,28 43,28' }, role: 'surface' },
      // Clamping deck & orbital drive base
      { tag: 'rect', attrs: { x: 11, y: 28, width: 42, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 33, width: 14, height: 4 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '15,37 49,37 52,51 12,51' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 41, width: 16, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 43.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'lab-freezer',
    index: 26,
    name: 'Lab Freezer',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['ultra-low freezer', 'ult -80', 'cold storage', 'lab fridge', 'cryo'],
    fixSummary: 'Centered vertical ultra-low temperature laboratory freezer with top controller panel, side handle latch, and lower vent grille.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 41, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 15, width: 11, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 18, r: 1 }, role: 'surface' },
      // Door handle latch right
      { tag: 'rect', attrs: { x: 42, y: 24, width: 3, height: 10, rx: 1 }, role: 'accent' },
      // Lower compressor vent panel
      { tag: 'rect', attrs: { x: 21, y: 41, width: 22, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 44, x2: 41, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 46.5, x2: 41, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'cryogenic-vessel',
    index: 27,
    name: 'Cryogenic Vessel',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['dewar', 'cryogenic vessel', 'liquid nitrogen', 'ln2', 'storage'],
    fixSummary: 'Centered stainless cryogenic LN2 dewar vessel with pressure-cap neck, carry bail handle, and ribbed jacket.',
    primitives: [
      // Neck & bail handle
      { tag: 'rect', attrs: { x: 22, y: 11, width: 20, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 14, width: 10, height: 5 }, role: 'accent' },
      // Dewar drum body
      { tag: 'rect', attrs: { x: 17, y: 19, width: 30, height: 32, rx: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 27, x2: 47, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 47, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 43, x2: 47, y2: 43 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 51, width: 24, height: 2.5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'ph-electrode',
    index: 28,
    name: 'pH Electrode',
    category: 'Analytical Meters & Probes',
    keywords: ['ph meter', 'electrode', 'acidity', 'sensor', 'analytical'],
    fixSummary: 'Normalized green LCD and cyan electrode tints into unified duotone handheld pH meter with tethered glass probe.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 18, width: 22, height: 33, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 22, width: 14, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 27, x2: 29, y2: 27 }, role: 'stroke' },
      // Keypad
      { tag: 'rect', attrs: { x: 18, y: 36, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 36, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 42.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 42.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      // Cord & tethered glass pH electrode
      { tag: 'path', attrs: { d: 'M24 18 C24 11 46 10 46 18 L46 25' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43.5, y: 25, width: 5, height: 21, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 48, r: 2.2 }, role: 'accent' },
    ],
  },
  {
    id: 'conductivity-meter',
    index: 29,
    name: 'Conductivity Meter',
    category: 'Analytical Meters & Probes',
    keywords: ['conductivity meter', 'tds', 'ec meter', 'water quality', 'probe'],
    fixSummary: 'Converted garbled "488" LCD text into crisp geometric digital readout bars on handheld conductivity meter with probe.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 19, width: 21, height: 31, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 23, width: 13, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 27.5, x2: 30, y2: 27.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 38, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 36, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 38, r: 1.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 42.5, width: 5, height: 4, rx: 1 }, role: 'surface' },
      // Tethered probe right
      { tag: 'path', attrs: { d: 'M25.5 19 C25.5 11 45 11 45 19 L45 27' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42.5, y: 27, width: 5, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43.5, y: 46, width: 3, height: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'dissolved-oxygen-probe',
    index: 30,
    name: 'Dissolved Oxygen Probe',
    category: 'Analytical Meters & Probes',
    keywords: ['dissolved oxygen', 'do meter', 'probe', 'water analysis', 'sensor'],
    fixSummary: 'Replaced "LD" LCD text with clean geometric waveform display bar on rugged dissolved oxygen meter and membrane probe.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 19, width: 21, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 23, width: 13, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '20,29 22.5,26.5 25.5,29.5 29,26' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 37, width: 4, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 37, width: 4, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 43, width: 5, height: 4, rx: 1 }, role: 'surface' },
      // Probe cable & weighted sensor
      { tag: 'path', attrs: { d: 'M24.5 19 C24.5 11 46 11 46 19 L46 24' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43, y: 24, width: 6, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 46, width: 4, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'refractometer',
    index: 31,
    name: 'Refractometer',
    category: 'Analytical Meters & Probes',
    keywords: ['refractometer', 'brix', 'optical index', 'prism', 'benchtop'],
    fixSummary: 'Normalized cyan LCD display into unified duotone benchtop digital refractometer with sample prism well and keypad.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 20 C12 18 14 17 16 17 L42 17 C49 17 53 23 53 31 C53 39 48 45 40 45 L16 45 C13 45 12 43 12 41 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 21, width: 20, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 26.5, x2: 31, y2: 26.5 }, role: 'stroke' },
      // Keypad buttons
      { tag: 'rect', attrs: { x: 16, y: 36, width: 5, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 36, width: 5, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 36, width: 5, height: 4.5, rx: 1 }, role: 'surface' },
      // Optical prism sample well right
      { tag: 'circle', attrs: { cx: 43.5, cy: 31, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 31, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'viscometer',
    index: 32,
    name: 'Viscometer',
    category: 'Analytical Meters & Probes',
    keywords: ['viscometer', 'rheometer', 'viscosity', 'spindle', 'fluid'],
    fixSummary: 'Normalized cyan screen tint and centered upright digital rotational viscometer head with lowered spindle guard.',
    primitives: [
      { tag: 'rect', attrs: { x: 22, y: 11, width: 20, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 14.5, width: 13, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 24.5, width: 4, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 24.5, width: 4, height: 3.5, rx: 0.8 }, role: 'surface' },
      // Guard leg bracket & rotating spindle
      { tag: 'rect', attrs: { x: 27, y: 33, width: 10, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 33, x2: 32, y2: 47 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29.5, y: 45, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'melting-point-apparatus',
    index: 33,
    name: 'Melting Point Apparatus',
    category: 'Analytical Meters & Probes',
    keywords: ['melting point', 'capillary', 'thermal analysis', 'eyepiece', 'optics'],
    fixSummary: 'Aligned benchtop melting-point analyzer featuring angled magnifying eyepiece, triple capillary slots, and digital readout.',
    primitives: [
      // Eyepiece turret top-left
      { tag: 'rect', attrs: { x: 18, y: 12, width: 11, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 7, height: 13 }, role: 'accent' },
      // Capillary tubes right
      { tag: 'line', attrs: { x1: 38, y1: 21, x2: 38, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 21, x2: 42, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 21, x2: 46, y2: 29 }, role: 'stroke' },
      // Instrument housing
      { tag: 'rect', attrs: { x: 14, y: 29, width: 36, height: 21, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 35, width: 12, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 33, width: 13, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 50, width: 5, height: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 50, width: 5, height: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'chromatography-column',
    index: 34,
    name: 'Chromatography Column',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['chromatography', 'silica column', 'elution', 'fraction', 'separation'],
    fixSummary: 'Normalized red/yellow/blue fraction bands into distinct stepped duotone elution layers along glass column with bottom stopcock.',
    primitives: [
      // Funnel reservoir top
      { tag: 'polygon', attrs: { points: '27,11 37,11 35,19 29,19' }, role: 'surface' },
      // Vertical glass column with fraction bands
      { tag: 'rect', attrs: { x: 29, y: 19, width: 6, height: 24 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 24, width: 6, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 34, width: 6, height: 5 }, role: 'accent' },
      // Stopcock valve & drip tip
      { tag: 'rect', attrs: { x: 26, y: 43, width: 12, height: 4, rx: 1.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30.5,47 33.5,47 32.5,53 31.5,53' }, role: 'surface' },
    ],
  },
  {
    id: 'electrophoresis-chamber',
    index: 35,
    name: 'Electrophoresis Chamber',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['electrophoresis', 'gel tank', 'dna', 'power supply', 'biotech'],
    fixSummary: 'Normalized bright green lid & red/black leads into crisp duotone horizontal gel electrophoresis tank and power pack.',
    primitives: [
      // Mini power supply left
      { tag: 'rect', attrs: { x: 12, y: 31, width: 16, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 35, width: 10, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 45, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 22.5, cy: 45, r: 1.2 }, role: 'solid', noStroke: true },
      // Electrode cables
      { tag: 'path', attrs: { d: 'M17 31 L17 16 L32 16 L32 21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 31 L23 20 L38 20 L38 21' }, role: 'stroke' },
      // Gel buffer tank right
      { tag: 'rect', attrs: { x: 28, y: 21, width: 24, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 27, width: 20, height: 23, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 32, width: 14, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 39, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 37, x2: 45, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 41, x2: 39, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'gel-documentation',
    index: 36,
    name: 'Gel Documentation',
    category: 'Analytical Meters & Probes',
    keywords: ['gel doc', 'uv imager', 'transilluminator', 'biotech', 'camera'],
    fixSummary: 'Centered benchtop UV gel imaging cabinet with angled touchscreen display and top optical camera hood.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,11 39,11 43,21 21,21' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 21, width: 30, height: 29, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 26, width: 20, height: 16, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 31, x2: 38, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 36, x2: 34, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 50, width: 24, height: 3, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'spectrometer-cuvette',
    index: 37,
    name: 'Spectrometer Cuvette',
    category: 'Analytical Meters & Probes',
    keywords: ['cuvette', 'spectrophotometer', 'sample cell', 'quartz', 'uv-vis'],
    fixSummary: 'Normalized cyan liquid tint and paired optical glass spectrometer cuvette beside screw-capped reagent vial.',
    primitives: [
      // Left optical cuvette
      { tag: 'rect', attrs: { x: 16, y: 15, width: 13, height: 35, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 29, width: 13, height: 21 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 19, x2: 20, y2: 26 }, role: 'stroke' },
      // Right screw-cap vial
      { tag: 'rect', attrs: { x: 35, y: 13, width: 13, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 18, width: 11, height: 32, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 31, width: 11, height: 19 }, role: 'accent' },
    ],
  },
  {
    id: 'sample-vial-rack',
    index: 38,
    name: 'Sample Vial Rack',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['vial rack', 'autosampler tray', 'test tubes', 'samples', 'array'],
    fixSummary: 'Aligned symmetrical 2-tier 5×2 sample vial tray holding uniformly spaced screw-cap autosampler vials.',
    primitives: [
      // Back row of 5 vials
      { tag: 'rect', attrs: { x: 15, y: 14, width: 5, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 14, width: 5, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 14, width: 5, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37.5, y: 14, width: 5, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 14, width: 5, height: 13, rx: 1 }, role: 'surface' },
      // Upper rack shelf
      { tag: 'rect', attrs: { x: 11, y: 27, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      // Front row of 5 vials
      { tag: 'rect', attrs: { x: 15, y: 31.5, width: 5, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 31.5, width: 5, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 31.5, width: 5, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37.5, y: 31.5, width: 5, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 31.5, width: 5, height: 13 }, role: 'surface' },
      // Lower rack shelf
      { tag: 'rect', attrs: { x: 11, y: 44.5, width: 42, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'wash-bottle',
    index: 39,
    name: 'Wash Bottle',
    category: 'Glassware & Liquid Handling',
    keywords: ['wash bottle', 'squirt bottle', 'distilled water', 'solvent', 'rinse'],
    fixSummary: 'Normalized cyan bottle tint into unified duotone squeeze wash bottle with curved swan-neck dispensing nozzle.',
    primitives: [
      // Curved dispensing nozzle
      { tag: 'path', attrs: { d: 'M32 20 L32 14 C32 11 26 11 23 14 L18 19' }, role: 'stroke' },
      // Screw cap & bottle body
      { tag: 'rect', attrs: { x: 27.5, y: 20, width: 9, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 29 C22 26 25 24.5 28 24.5 L36 24.5 C39 24.5 42 26 42 29 L42 50 C42 52 40 53 38 53 L26 53 C24 53 22 52 22 50 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 35, width: 20, height: 17, rx: 1.5 }, role: 'accent' },
      // Internal dip tube
      { tag: 'line', attrs: { x1: 32, y1: 24.5, x2: 32, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'waste-container',
    index: 40,
    name: 'Waste Container',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['biohazard bin', 'sharps container', 'lab waste', 'safety', 'disposal'],
    fixSummary: 'Normalized bright red container fill, stripped garbled micro-text, and centered crisp symmetrical 3-ring biohazard symbol.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 18, width: 36, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,21.5 47,21.5 44,52 20,52' }, role: 'accent' },
      // Central hazard plaque
      { tag: 'rect', attrs: { x: 23, y: 28, width: 18, height: 17, rx: 1.5 }, role: 'surface' },
      // Crisp 3-ring biohazard emblem
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 38.5, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34.5, cy: 38.5, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 36.8, r: 1.4 }, role: 'surface' },
    ],
  },
];
