import { IconDefinition } from '../types/icon';

export const CONSTRUCTION_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'architectural-blueprint',
    index: 1,
    name: 'Architectural Blueprint',
    category: 'Design & Planning',
    keywords: ['blueprint', 'drafting', 'plan', 'pencil', 'ruler'],
    fixSummary: 'Removed grid borders and aligned unrolled blueprint plan with diagonal pencil and scale ruler.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 32, height: 34, rx: 1.5 }, role: 'surface' },
      // Rolled cylinder left & bottom
      { tag: 'rect', attrs: { x: 10, y: 12, width: 6, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 42, width: 32, height: 6, rx: 3 }, role: 'accent' },
      // Blueprint floor lines
      { tag: 'rect', attrs: { x: 20, y: 17, width: 21, height: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 27, x2: 33, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 17, x2: 31, y2: 27 }, role: 'stroke' },
      // Diagonal pencil
      { tag: 'polygon', attrs: { points: '31,34 45,14 49,17 35,37 30,39' }, role: 'accent' },
      // Vertical ruler right
      { tag: 'rect', attrs: { x: 49, y: 14, width: 5, height: 36, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 49, y1: 20, x2: 51.5, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 26, x2: 51.5, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 32, x2: 51.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 38, x2: 51.5, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 44, x2: 51.5, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'building-model',
    index: 2,
    name: 'Building Model',
    category: 'Design & Planning',
    keywords: ['scale model', 'architecture', '3d building', 'maquette', 'table'],
    fixSummary: 'Aligned isometric scale high-rise tower centered cleanly on drafting table stand.',
    primitives: [
      // Isometric table top & legs
      { tag: 'polygon', attrs: { points: '11,40 32,31 53,40 32,49' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 44, x2: 18, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 49, x2: 32, y2: 55 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 44, x2: 46, y2: 53 }, role: 'stroke' },
      // 3D Isometric building model
      { tag: 'polygon', attrs: { points: '32,10 43,15 32,20 21,15' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '21,15 32,20 32,41 21,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,20 43,15 43,36 32,41' }, role: 'surface' },
      // Window grid lines
      { tag: 'line', attrs: { x1: 24, y1: 21, x2: 29, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 26, x2: 29, y2: 28.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 31, x2: 29, y2: 33.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 23.5, x2: 40, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 28.5, x2: 40, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 33.5, x2: 40, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'structural-engineering',
    index: 3,
    name: 'Structural Engineering',
    category: 'Design & Planning',
    keywords: ['truss bridge', 'load', 'compression', 'beams', 'civil'],
    fixSummary: 'Symmetrized Warren truss bridge span and vertical load compression arrows.',
    primitives: [
      // Top & bottom load arrows
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 20 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,17.5 32,20 34.5,17.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 53, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,45.5 32,43 34.5,45.5' }, role: 'stroke' },
      // Bridge piers
      { tag: 'rect', attrs: { x: 16, y: 37, width: 6, height: 15, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 37, width: 6, height: 15, rx: 0.8 }, role: 'accent' },
      // Bridge deck & truss chords
      { tag: 'rect', attrs: { x: 10, y: 34, width: 44, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 24, x2: 52, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '12,34 18,24 25,34 32,24 39,34 46,24 52,34' }, role: 'stroke' },
    ],
  },
  {
    id: 'site-surveying',
    index: 4,
    name: 'Site Surveying',
    category: 'Site & Structure',
    keywords: ['total station', 'theodolite', 'tripod', 'land survey', 'level'],
    fixSummary: 'Symmetrized optical total station head mounted atop 3-leg surveyor tripod.',
    primitives: [
      // 3 Tripod legs
      { tag: 'line', attrs: { x1: 29, y1: 33, x2: 18, y2: 54 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 33, x2: 32, y2: 54 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 33, x2: 46, y2: 54 }, role: 'stroke' },
      // Tripod plate & level head
      { tag: 'rect', attrs: { x: 25, y: 29, width: 14, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 29 V15 A8 8 0 0 1 40 15 V29 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 16, width: 10, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 11, x2: 36, y2: 11 }, role: 'stroke' },
    ],
  },
  {
    id: 'laser-measurement',
    index: 5,
    name: 'Laser Measurement',
    category: 'Site & Structure',
    keywords: ['laser meter', 'distance', 'rangefinder', 'reticle', 'measure'],
    fixSummary: 'Aligned digital laser distance meter housing with target reticle screen and dashed projection beam.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 11, width: 22, height: 42, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21.5, y: 14.5, width: 15, height: 15, rx: 1.5 }, role: 'surface' },
      // Reticle inside screen
      { tag: 'circle', attrs: { cx: 29, cy: 22, r: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 16, x2: 29, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 22, x2: 35, y2: 22 }, role: 'stroke' },
      // Measure button & keypad
      { tag: 'polygon', attrs: { points: '29,32 25,37 33,37' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 40, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30.5, y: 40, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 45.5, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30.5, y: 45.5, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      // Dashed laser beam to target
      { tag: 'line', attrs: { x1: 35, y1: 22, x2: 50, y2: 22, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 49.5, y: 19.5, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'construction-helmet',
    index: 6,
    name: 'Construction Helmet',
    category: 'Safety & Inspection',
    keywords: ['hard hat', 'ppe', 'headgear', 'safety', 'worker'],
    fixSummary: 'Smoothed dome shell, center protective ridge crest, and front brim visor curvature.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 38 V33 C14 21 22 14 32 14 C42 14 50 21 50 33 V38 Z' }, role: 'accent' },
      // Center crest ridge
      { tag: 'path', attrs: { d: 'M28 14.5 C29 12 35 12 36 14.5 V34 H28 Z' }, role: 'surface' },
      // Front visor brim
      { tag: 'path', attrs: { d: 'M10 38 H54 C54 41.5 47 43.5 32 43.5 C17 43.5 10 41.5 10 38 Z' }, role: 'accent' },
      // Chin/suspension strap
      { tag: 'path', attrs: { d: 'M19 43 C21 48 26 50 32 50 C38 50 43 48 45 43' }, role: 'stroke' },
    ],
  },
  {
    id: 'safety-harness',
    index: 7,
    name: 'Safety Harness',
    category: 'Safety & Inspection',
    keywords: ['fall arrest', 'ppe', 'rigging', 'climbing', 'straps'],
    fixSummary: 'Symmetrized full-body safety harness shoulder straps, chest buckle, and twin leg loops.',
    primitives: [
      // Back & shoulder harness loop
      { tag: 'rect', attrs: { x: 22, y: 10, width: 20, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 10, x2: 22, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 10, x2: 42, y2: 33 }, role: 'stroke' },
      // Chest strap & buckle
      { tag: 'rect', attrs: { x: 21, y: 23, width: 22, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 22, width: 6, height: 6.5, rx: 1 }, role: 'accent' },
      // Waist belt
      { tag: 'rect', attrs: { x: 18, y: 33, width: 28, height: 5.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 32.5, width: 6, height: 6.5, rx: 1 }, role: 'surface' },
      // Leg straps
      { tag: 'path', attrs: { d: 'M20 38.5 L17 51 H25 L29 38.5 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M44 38.5 L47 51 H39 L35 38.5 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'crane',
    index: 8,
    name: 'Crane',
    category: 'Heavy Equipment',
    keywords: ['tower crane', 'hoist', 'jib', 'heavy lift', 'load'],
    fixSummary: 'Aligned lattice crane mast, balanced horizontal boom truss, counterweight, and hoisted load block.',
    primitives: [
      // Mast lattice
      { tag: 'rect', attrs: { x: 18, y: 16, width: 7, height: 34 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 24, x2: 25, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 24, x2: 18, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 25, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 18, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 14, y: 50, width: 15, height: 4, rx: 1 }, role: 'accent' },
      // Apex peak & guy wires
      { tag: 'polygon', attrs: { points: '21.5,10 18,16 25,16' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21.5, y1: 10, x2: 12, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 10, x2: 49, y2: 16 }, role: 'stroke' },
      // Jib boom & counterweight
      { tag: 'rect', attrs: { x: 9, y: 16, width: 45, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 21, width: 6, height: 5, rx: 0.8 }, role: 'accent' },
      // Trolley, hook & suspended crate
      { tag: 'rect', attrs: { x: 42, y: 21, width: 5, height: 3 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 44.5, y1: 24, x2: 44.5, y2: 34 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 34, width: 15, height: 11, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'excavator',
    index: 9,
    name: 'Excavator',
    category: 'Heavy Equipment',
    keywords: ['digger', 'backhoe', 'earthmoving', 'caterpillar', 'bucket'],
    fixSummary: 'Balanced hydraulic excavator boom arm, cab window, and continuous crawler track assembly.',
    primitives: [
      // Crawler track
      { tag: 'rect', attrs: { x: 24, y: 42, width: 29, height: 9, rx: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 46.5, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 46.5, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 46.5, r: 2.2 }, role: 'surface' },
      // Cab body
      { tag: 'path', attrs: { d: 'M27 42 V27 H39 L44 35 V42 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30,30 37,30 40,35 30,35' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 34, width: 9, height: 8, rx: 1 }, role: 'surface' },
      // Articulated boom & toothed bucket
      { tag: 'polygon', attrs: { points: '27,36 16,17 20,14 31,32' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,17 11,31 15,32 20,17' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M10 31 L16 32 L18 40 L11 39 A4 4 0 0 1 10 31 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'bulldozer',
    index: 10,
    name: 'Bulldozer',
    category: 'Heavy Equipment',
    keywords: ['crawler', 'dozer', 'grading', 'earthmoving', 'blade'],
    fixSummary: 'Aligned bulldozer curved front dozer blade with enclosed cab and heavy track undercarriage.',
    primitives: [
      // Crawler track
      { tag: 'rect', attrs: { x: 25, y: 39, width: 29, height: 10, rx: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 44, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 44, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 44, r: 2.2 }, role: 'surface' },
      // Engine hood & cab
      { tag: 'rect', attrs: { x: 27, y: 28, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 18, width: 13, height: 21, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 21, width: 7, height: 8, rx: 0.8 }, role: 'surface' },
      // Blade & hydraulic arm
      { tag: 'path', attrs: { d: 'M14 29 H19 L21 48 H10 C10 41 12 34 14 29 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 33, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'concrete-mixer',
    index: 11,
    name: 'Concrete Mixer',
    category: 'Heavy Equipment',
    keywords: ['cement truck', 'transit mixer', 'drum', 'pouring', 'concrete'],
    fixSummary: 'Balanced tilted rotating concrete drum over heavy truck chassis and three wheels.',
    primitives: [
      // Tilted mixer drum
      { tag: 'polygon', attrs: { points: '11,26 19,17 34,19 37,33 17,37' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 18, x2: 24, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 18.5, x2: 31.5, y2: 34 }, role: 'stroke' },
      // Cab right
      { tag: 'path', attrs: { d: 'M38 24 H48 L53 33 V43 H38 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,27 46.5,27 50,33 41,33' }, role: 'surface' },
      // Chassis frame
      { tag: 'rect', attrs: { x: 11, y: 39, width: 42, height: 4.5, rx: 1 }, role: 'surface' },
      // 3 Wheels
      { tag: 'circle', attrs: { cx: 17, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 46, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 46, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'drilling-rig',
    index: 12,
    name: 'Drilling Rig',
    category: 'Heavy Equipment',
    keywords: ['pile driver', 'auger', 'borehole', 'foundation drill', 'rig'],
    fixSummary: 'Aligned vertical drill mast tower, spiral auger bit, and tracked crawler base.',
    primitives: [
      // Crawler base
      { tag: 'rect', attrs: { x: 26, y: 44, width: 25, height: 7.5, rx: 3.75 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 44 V32 H45 L49 38 V44 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 34.5, width: 6, height: 4.5, rx: 0.6 }, role: 'surface' },
      // Vertical mast tower
      { tag: 'rect', attrs: { x: 24, y: 10, width: 6, height: 34, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 18, x2: 40, y2: 34 }, role: 'stroke' },
      // Auger head & spiral drill bit
      { tag: 'rect', attrs: { x: 14, y: 18, width: 8, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 25, x2: 18, y2: 52 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '15,29 21,32 15,35 21,38 15,41 21,44 15,47 18,52' }, role: 'stroke' },
    ],
  },
  {
    id: 'scaffolding',
    index: 13,
    name: 'Scaffolding',
    category: 'Site & Structure',
    keywords: ['scaffold', 'platforms', 'ladder', 'rigging', 'access'],
    fixSummary: 'Aligned vertical scaffolding poles, 3 deck platforms, diagonal cross-braces, and right ladder.',
    primitives: [
      // Main vertical poles
      { tag: 'line', attrs: { x1: 14, y1: 11, x2: 14, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 11, x2: 38, y2: 53 }, role: 'stroke' },
      // Cross braces
      { tag: 'line', attrs: { x1: 14, y1: 16, x2: 38, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 16, x2: 14, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 38, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 32, x2: 14, y2: 46 }, role: 'stroke' },
      // 3 Plank decks
      { tag: 'rect', attrs: { x: 11, y: 15, width: 30, height: 3, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 30, width: 30, height: 3, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 45, width: 30, height: 3, rx: 0.6 }, role: 'accent' },
      // Side ladder right
      { tag: 'line', attrs: { x1: 44, y1: 13, x2: 44, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 13, x2: 51, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 19, x2: 51, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 26, x2: 51, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 33, x2: 51, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 40, x2: 51, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 47, x2: 51, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'building-foundation',
    index: 14,
    name: 'Building Foundation',
    category: 'Site & Structure',
    keywords: ['footing', 'rebar', 'concrete slab', 'pile cap', 'civil'],
    fixSummary: 'Symmetrized isometric concrete footing block with vertical & tied horizontal steel rebar cage.',
    primitives: [
      // Concrete slab isometric
      { tag: 'polygon', attrs: { points: '32,21 52,30 32,39 12,30' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,30 32,39 32,52 12,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,39 52,30 52,43 32,52' }, role: 'accent' },
      // Rebar vertical bars
      { tag: 'line', attrs: { x1: 28, y1: 11, x2: 28, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 11, x2: 36, y2: 31 }, role: 'stroke' },
      // Tie hoops
      { tag: 'line', attrs: { x1: 26, y1: 16, x2: 38, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 22, x2: 38, y2: 22 }, role: 'stroke' },
      // Outer perimeter rebar pins
      { tag: 'line', attrs: { x1: 17, y1: 24, x2: 17, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 24, x2: 47, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 32, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'steel-structure',
    index: 15,
    name: 'Steel Structure',
    category: 'Site & Structure',
    keywords: ['i-beam', 'girders', 'structural steel', 'framing', 'metal'],
    fixSummary: 'Aligned dual interlocking isometric steel H-beams on supporting vertical steel column.',
    primitives: [
      // Vertical I-beam column center
      { tag: 'rect', attrs: { x: 28, y: 24, width: 8, height: 29 }, role: 'accent' },
      // Upper isometric girder beam
      { tag: 'polygon', attrs: { points: '12,24 41,11 48,14 19,27' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,24 19,27 19,35 12,32' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '19,27 48,14 48,22 19,35' }, role: 'accent' },
      // Lower parallel isometric girder beam
      { tag: 'polygon', attrs: { points: '23,33 52,20 52,28 23,41' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '16,30 23,33 23,41 16,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,30 45,17 52,20 23,33' }, role: 'surface' },
    ],
  },
  {
    id: 'construction-materials',
    index: 16,
    name: 'Construction Materials',
    category: 'Site & Structure',
    keywords: ['cement bag', 'bricks', 'masonry', 'mortar', 'supplies'],
    fixSummary: 'Replaced raster CEMENT sack text with clean geometric label badge beside stacked masonry bricks.',
    primitives: [
      // Upright cement bag right
      { tag: 'polygon', attrs: { points: '34,11 49,11 46,16 37,16' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31, y: 16, width: 21, height: 35, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 23, width: 13, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37.5, y1: 28, x2: 45.5, y2: 28 }, role: 'stroke' },
      // Stacked bricks left
      { tag: 'rect', attrs: { x: 10, y: 42, width: 13, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 42, width: 13, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 35, width: 13, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 35, width: 13, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 28, width: 13, height: 7, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'welding-equipment',
    index: 17,
    name: 'Welding Equipment',
    category: 'MEP & Systems',
    keywords: ['welder', 'arc torch', 'gas cylinder', 'helmet', 'fabrication'],
    fixSummary: 'Removed stray 4 text artifact left of torch and balanced welding mask, tank, and arc spark.',
    primitives: [
      // Welding helmet top-left
      { tag: 'path', attrs: { d: 'M17 20 C17 13 22 10 28 10 C34 10 39 13 39 20 V30 L28 35 L17 30 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 16, width: 14, height: 6.5, rx: 1 }, role: 'surface' },
      // Gas tank right
      { tag: 'rect', attrs: { x: 43, y: 12, width: 4, height: 4, rx: 0.8 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M39 22 A6 6 0 0 1 51 22 V51 H39 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.5, y: 25, width: 7, height: 5, rx: 0.8 }, role: 'surface' },
      // Welding torch & spark bottom-left
      { tag: 'path', attrs: { d: 'M15 51 L26 39 L30 42 L19 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,34 15,38 19,38 15,41 16,45 13,42 10,45 11,41 8,38 11,38' }, role: 'accent' },
    ],
  },
  {
    id: 'site-inspection',
    index: 18,
    name: 'Site Inspection',
    category: 'Safety & Inspection',
    keywords: ['inspector', 'engineer', 'checklist', 'quality control', 'qa'],
    fixSummary: 'Balanced hard-hat inspector portrait beside overlapping 3-point checklist clipboard.',
    primitives: [
      // Inspector head & hard hat
      { tag: 'path', attrs: { d: 'M17 23 C17 16 21.5 12 27 12 C32.5 12 37 16 37 23 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 23, x2: 40, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 27.5, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 48 C15 38 39 38 40 48 Z' }, role: 'accent' },
      // Clipboard right
      { tag: 'rect', attrs: { x: 35, y: 27, width: 18, height: 25, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 24.5, width: 8, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '38,35 39.5,36.5 42,33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 35, x2: 50, y2: 35 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,41 39.5,42.5 42,39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 41, x2: 50, y2: 41 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,47 39.5,48.5 42,45.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 47, x2: 50, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'structural-analysis',
    index: 19,
    name: 'Structural Analysis',
    category: 'Design & Planning',
    keywords: ['fea', 'load simulation', 'monitor', 'truss', 'engineering'],
    fixSummary: 'Aligned desktop monitor screen framing truss span stress diagram and simulation bars.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 15.5, width: 37, height: 25, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 44 L25 51 H39 L37 44' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 51, x2: 43, y2: 51 }, role: 'stroke' },
      // Mini truss inside monitor
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 48, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 26, x2: 44, y2: 26 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,34 22,26 27,34 32,26 37,34 42,26 47,34' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 20, x2: 26, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 20, x2: 47, y2: 20 }, role: 'stroke' },
    ],
  },
  {
    id: 'building-renovation',
    index: 20,
    name: 'Building Renovation',
    category: 'Site & Structure',
    keywords: ['remodel', 'repair', 'house', 'hammer', 'refresh'],
    fixSummary: 'Balanced pitched-roof building overlapped by crossed hammer/ruler and circular refresh arrows.',
    primitives: [
      // House
      { tag: 'polygon', attrs: { points: '28,15 11,29 14,29 14,50 42,50 42,29 45,29' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '28,13 10,28 14,28 28,17 42,28 46,28' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 37, width: 8, height: 13 }, role: 'accent' },
      // Refresh cycle top-right
      { tag: 'path', attrs: { d: 'M40 20 A9 9 0 0 1 53 16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '50,14 53.5,16 51.5,19.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M54 22 A9 9 0 0 1 41 26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,28 40.5,26 42.5,22.5' }, role: 'stroke' },
      // Crossed hammer & ruler bottom-right
      { tag: 'line', attrs: { x1: 39, y1: 50, x2: 51, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 46, y: 32, width: 8, height: 4.5, rx: 1, transform: 'rotate(40 50 34.25)' }, role: 'accent' },
    ],
  },
];
