import { IconDefinition } from '../types/icon';

export const CIVIL_MACHINERY_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'tower-crane',
    index: 1,
    name: 'Tower Crane',
    category: 'Cranes & Earthmoving',
    keywords: ['crane', 'high-rise', 'jib', 'counterweight', 'hoisting'],
    fixSummary: 'Removed inconsistent outer tile border and aligned lattice mast bracing, jib truss, counterweight, and hoist hook.',
    primitives: [
      // Base & lattice mast
      { tag: 'rect', attrs: { x: 20, y: 49, width: 14, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 20, width: 6, height: 29 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 26, x2: 30, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 26, x2: 24, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 35, x2: 30, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 35, x2: 24, y2: 41 }, role: 'stroke' },
      // Operator cab & peak A-frame
      { tag: 'polygon', attrs: { points: '27,10 21,16 33,16' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 16, width: 7, height: 5 }, role: 'accent' },
      // Counter-jib left & main jib right
      { tag: 'rect', attrs: { x: 11, y: 16, width: 13, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 20, width: 6, height: 4 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '30,16 54,18 54,20 30,20' }, role: 'accent' },
      // Guy cables
      { tag: 'line', attrs: { x1: 27, y1: 10, x2: 13, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 10, x2: 50, y2: 18 }, role: 'stroke' },
      // Trolley & hook right
      { tag: 'line', attrs: { x1: 46, y1: 20, x2: 46, y2: 31 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 31 C44 31 44 35 46.5 35 C48.5 35 48.5 33 47 32' }, role: 'stroke' },
    ],
  },
  {
    id: 'mobile-crane',
    index: 2,
    name: 'Mobile Crane',
    category: 'Cranes & Earthmoving',
    keywords: ['truck crane', 'telescopic boom', 'outriggers', 'rigging'],
    fixSummary: 'Unified framing cleanly on 64x64 canvas with 3-axle carrier truck, cab, outrigger pads, and telescopic boom.',
    primitives: [
      // Telescopic boom sloped top-right
      { tag: 'polygon', attrs: { points: '17,33 48,13 51,17 21,36' }, role: 'accent' },
      // Hoist line & hook
      { tag: 'line', attrs: { x1: 50, y1: 17, x2: 50, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 28 C48 28 48 32 50.5 32' }, role: 'stroke' },
      // Slewing turret & forward truck cab
      { tag: 'rect', attrs: { x: 10, y: 31, width: 15, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 28 H49 L52 34 V40 H40 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,30 48,30 50,34 42,34' }, role: 'surface' },
      // Chassis deck & wheels
      { tag: 'rect', attrs: { x: 10, y: 40, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 47, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 47, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 47, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 47, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 47, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 47, r: 1.4 }, role: 'surface' },
    ],
  },
  {
    id: 'excavator',
    index: 3,
    name: 'Excavator',
    category: 'Cranes & Earthmoving',
    keywords: ['digger', 'crawler', 'bucket', 'boom', 'earthmoving'],
    fixSummary: 'Aligned crawler track frame, operator house, articulated boom/stick, and toothed digging bucket.',
    primitives: [
      // Crawler track undercarriage
      { tag: 'rect', attrs: { x: 11, y: 41, width: 25, height: 8, rx: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 45, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 45, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31.5, cy: 45, r: 2 }, role: 'surface' },
      // House & cab
      { tag: 'rect', attrs: { x: 10, y: 31, width: 25, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '21,21 31,21 33,31 21,31' }, role: 'surface' },
      // Boom & stick arm
      { tag: 'polygon', attrs: { points: '32,33 49,14 53,18 35,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '49,14 54,16 52,37 48,37' }, role: 'surface' },
      // Bucket
      { tag: 'path', attrs: { d: 'M48 37 L42 42 C43 46 49 48 52 44 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'bulldozer',
    index: 4,
    name: 'Bulldozer',
    category: 'Cranes & Earthmoving',
    keywords: ['crawler dozer', 'blade', 'grading', 'earthmoving', 'tracks'],
    fixSummary: 'Removed outer box border and aligned armored cab, curved front dozer blade, hydraulic lift cylinder, and tracks.',
    primitives: [
      // Tracks
      { tag: 'rect', attrs: { x: 11, y: 39, width: 29, height: 9, rx: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 43.5, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 43.5, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 43.5, r: 2.2 }, role: 'surface' },
      // Body & cab
      { tag: 'rect', attrs: { x: 13, y: 27, width: 25, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 17, width: 13, height: 10, rx: 1 }, role: 'surface' },
      // Exhaust pipe & push arm
      { tag: 'line', attrs: { x1: 33, y1: 21, x2: 33, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 42, x2: 47, y2: 42 }, role: 'stroke' },
      // Front dozer blade right
      { tag: 'path', attrs: { d: 'M44 28 C48 35 49 42 54 47 H46 L43 34 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'wheel-loader',
    index: 5,
    name: 'Wheel Loader',
    category: 'Cranes & Earthmoving',
    keywords: ['front loader', 'bucket', 'quarry', 'earthmoving', 'tires'],
    fixSummary: 'Aligned articulated wheel loader chassis, cab glass, boom linkage, and wide front bucket.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 17, width: 13, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 29, width: 25, height: 11, rx: 1.5 }, role: 'accent' },
      // Loader arms & front bucket
      { tag: 'polygon', attrs: { points: '31,32 46,38 44,42 29,35' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '44,36 53,48 41,48 41,41' }, role: 'accent' },
      // Front & rear tires
      { tag: 'circle', attrs: { cx: 18, cy: 43, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 43, r: 2.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 43, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35, cy: 43, r: 2.3 }, role: 'surface' },
    ],
  },
  {
    id: 'backhoe-loader',
    index: 6,
    name: 'Backhoe Loader',
    category: 'Cranes & Earthmoving',
    keywords: ['backhoe', 'excavator loader', 'trencher', 'dual bucket', 'tractor'],
    fixSummary: 'Unified framing cleanly on 64x64 canvas balancing rear backhoe boom left, central cab, and front loader bucket right.',
    primitives: [
      // Rear backhoe boom left
      { tag: 'polygon', attrs: { points: '17,33 13,18 17,17 21,33' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,18 17,20 12,35 9,33' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M9 33 L13 38 L10 41 Z' }, role: 'accent' },
      // Cab & chassis center
      { tag: 'rect', attrs: { x: 24, y: 18, width: 11, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 30, width: 22, height: 9, rx: 1 }, role: 'accent' },
      // Front loader arm & bucket right
      { tag: 'polygon', attrs: { points: '36,30 48,39 46,42 34,33' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '46,38 55,48 45,48 44,42' }, role: 'accent' },
      // Rear large wheel & front small wheel
      { tag: 'circle', attrs: { cx: 26, cy: 42, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 42, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 44, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 44, r: 1.4 }, role: 'surface' },
    ],
  },
  {
    id: 'motor-grader',
    index: 7,
    name: 'Motor Grader',
    category: 'Cranes & Earthmoving',
    keywords: ['road grader', 'leveling', 'moldboard', 'tandem axle', 'roadwork'],
    fixSummary: 'Aligned 6-wheel motor grader gooseneck frame, central circle blade, and rear cab.',
    primitives: [
      // Cab & rear engine hood left
      { tag: 'rect', attrs: { x: 25, y: 17, width: 11, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 27, width: 15, height: 11, rx: 1.5 }, role: 'accent' },
      // Long curved gooseneck frame right
      { tag: 'path', attrs: { d: 'M26 29 H48 L51 39 H47 L45 33 H26 Z' }, role: 'accent' },
      // Under-belly moldboard blade
      { tag: 'polygon', attrs: { points: '31,39 43,36 44,41 32,44' }, role: 'surface' },
      // Tandem rear & front wheels
      { tag: 'circle', attrs: { cx: 15, cy: 42, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 42, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 42, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 42, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 42, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 42, r: 1.6 }, role: 'surface' },
    ],
  },
  {
    id: 'road-roller',
    index: 8,
    name: 'Road Roller',
    category: 'Road & Paving',
    keywords: ['compactor', 'steamroller', 'asphalt drum', 'paving', 'highway'],
    fixSummary: 'Removed circular ring border and aligned rear drive tire, operator canopy, and heavy front steel roller drum.',
    primitives: [
      { tag: 'rect', attrs: { x: 25, y: 17, width: 12, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 27, width: 25, height: 11, rx: 1.5 }, role: 'accent' },
      // Rear wheel left
      { tag: 'circle', attrs: { cx: 20, cy: 41, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 41, r: 2.8 }, role: 'surface' },
      // Front steel drum yoke & roller right
      { tag: 'rect', attrs: { x: 37, y: 31, width: 15, height: 15, rx: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 53, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'concrete-mixer',
    index: 9,
    name: 'Concrete Mixer',
    category: 'Concrete & Drilling',
    keywords: ['cement truck', 'transit mixer', 'rotating drum', 'concrete'],
    fixSummary: 'Removed outer box border and aligned tilted rotating mixer drum, rear chute, truck cab, and tandem axles.',
    primitives: [
      // Tilted mixer drum
      { tag: 'polygon', attrs: { points: '12,21 27,15 39,25 36,35 16,35 11,29' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 19, x2: 26, y2: 35 }, role: 'stroke' },
      // Truck cab right
      { tag: 'path', attrs: { d: 'M40 24 H49 L53 31 V39 H40 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '42,26 48,26 50.5,31 42,31' }, role: 'accent' },
      // Chassis & 3 wheels
      { tag: 'rect', attrs: { x: 11, y: 39, width: 42, height: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 45, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 45, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 1.4 }, role: 'surface' },
    ],
  },
  {
    id: 'concrete-pump',
    index: 10,
    name: 'Concrete Pump',
    category: 'Concrete & Drilling',
    keywords: ['boom pump', 'concrete placing', 'truck', 'outriggers', 'hose'],
    fixSummary: 'Aligned folded overhead multi-stage concrete boom, cab, outrigger stabilizer jacks, and tandem axles.',
    primitives: [
      // Folded multi-stage boom overhead
      { tag: 'path', attrs: { d: 'M43 29 L48 16 L31 16 L16 27' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '17,25 32,14 35,17 19,28' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,14 48,14 48,18 32,18' }, role: 'accent' },
      // Pump truck body & cab right
      { tag: 'rect', attrs: { x: 12, y: 31, width: 29, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M41 25 H50 L53 31 V39 H41 Z' }, role: 'surface' },
      // Outrigger jacks & wheels
      { tag: 'rect', attrs: { x: 10, y: 39, width: 43, height: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 45, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 45, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 45, r: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'pile-driver',
    index: 11,
    name: 'Pile Driver',
    category: 'Concrete & Drilling',
    keywords: ['piling rig', 'hammer mast', 'foundation', 'crawler', 'vertical'],
    fixSummary: 'Aligned vertical steel piling lead mast, sliding drop hammer ram, and tracked crawler base.',
    primitives: [
      // Vertical mast & diagonal brace
      { tag: 'rect', attrs: { x: 22, y: 10, width: 4.5, height: 42 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26.5, y1: 16, x2: 36, y2: 39 }, role: 'stroke' },
      // Drop hammer head
      { tag: 'rect', attrs: { x: 19, y: 26, width: 10, height: 11, rx: 1 }, role: 'accent' },
      // Crawler carrier base right
      { tag: 'rect', attrs: { x: 31, y: 35, width: 18, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 44, width: 22, height: 7, rx: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'drilling-rig',
    index: 12,
    name: 'Drilling Rig',
    category: 'Concrete & Drilling',
    keywords: ['borehole rig', 'auger drill', 'foundation drill', 'crawler', 'mast'],
    fixSummary: 'Aligned vertical drill mast, helical auger screw flights, rotary head, and tracked crawler machine.',
    primitives: [
      // Mast & auger shaft left
      { tag: 'rect', attrs: { x: 21, y: 10, width: 4, height: 32 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 17, x2: 17, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 20, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 20, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 43, x2: 20, y2: 46 }, role: 'stroke' },
      // Rotary drive head
      { tag: 'rect', attrs: { x: 14, y: 23, width: 10, height: 6, rx: 1 }, role: 'accent' },
      // Crawler rig house right
      { tag: 'polygon', attrs: { points: '25,30 34,27 49,34 49,42 25,42' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 42, width: 28, height: 8, rx: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'scaffolding-tower',
    index: 13,
    name: 'Scaffolding Tower',
    category: 'Structures & Shoring',
    keywords: ['scaffold', 'mobile tower', 'work platform', 'guardrail', 'bracing'],
    fixSummary: 'Symmetrized dual vertical scaffold standards, horizontal deck planks, X-braces, and bottom caster pads.',
    primitives: [
      // Vertical standards
      { tag: 'line', attrs: { x1: 17, y1: 12, x2: 17, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 12, x2: 47, y2: 50 }, role: 'stroke' },
      // Guardrails & work decks
      { tag: 'line', attrs: { x1: 17, y1: 15, x2: 47, y2: 15 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 21, width: 32, height: 3.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 32, height: 3.5, rx: 0.8 }, role: 'accent' },
      // Diagonal X-bracing
      { tag: 'line', attrs: { x1: 17, y1: 24.5, x2: 47, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 24.5, x2: 17, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 39.5, x2: 47, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 39.5, x2: 17, y2: 49 }, role: 'stroke' },
      // Caster bases
      { tag: 'circle', attrs: { cx: 17, cy: 51, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 51, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'formwork-panel',
    index: 14,
    name: 'Formwork Panel',
    category: 'Structures & Shoring',
    keywords: ['shuttering', 'concrete form', 'wall panel', 'bracing', 'ribs'],
    fixSummary: 'Aligned hinged steel concrete formwork panels with evenly spaced horizontal waler ribs.',
    primitives: [
      // Angled left wing panel
      { tag: 'polygon', attrs: { points: '12,13 24,18 24,49 12,52' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 15.5, x2: 18, y2: 50.5 }, role: 'stroke' },
      // Main front formwork panel right
      { tag: 'rect', attrs: { x: 26, y: 13, width: 25, height: 38, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38.5, y1: 13, x2: 38.5, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 20, x2: 51, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 27.5, x2: 51, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 35, x2: 51, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 42.5, x2: 51, y2: 42.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'rebar-bender',
    index: 15,
    name: 'Rebar Bender',
    category: 'Concrete & Drilling',
    keywords: ['bar bender', 'steel bending', 'reinforcement', 'workbench', 'rebar'],
    fixSummary: 'Removed circular frame and aligned bending table deck, turntable pin, and reinforcing steel bar.',
    primitives: [
      // Bender pedestal & table
      { tag: 'polygon', attrs: { points: '15,24 34,24 34,47 28,47 28,39 21,39 21,47 15,47' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 21, width: 41, height: 4, rx: 1 }, role: 'surface' },
      // Bending pins & steel bar extending right
      { tag: 'rect', attrs: { x: 24, y: 15, width: 3.5, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 15, width: 3.5, height: 10 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 11, y1: 27, x2: 53, y2: 27 }, role: 'stroke' },
    ],
  },
  {
    id: 'rebar-cutter',
    index: 16,
    name: 'Rebar Cutter',
    category: 'Concrete & Drilling',
    keywords: ['hydraulic shears', 'bolt cutter', 'steel cutter', 'jaws', 'rebar'],
    fixSummary: 'Removed circular ring and aligned horizontal hydraulic piston cylinder with opposing crescent cutting jaws.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 23, width: 17, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 20, width: 7, height: 24, rx: 1 }, role: 'surface' },
      // Opposing heavy cutter jaws right
      { tag: 'path', attrs: { d: 'M35 24 L46 19 C51 20 53 24 51 28 L43 29 L35 30 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M35 40 L46 45 C51 44 53 40 51 36 L43 35 L35 34 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'concrete-vibrator',
    index: 17,
    name: 'Concrete Vibrator',
    category: 'Concrete & Drilling',
    keywords: ['poker vibrator', 'consolidation', 'flex shaft', 'motor', 'concrete'],
    fixSummary: 'Removed outer box and aligned ribbed drive motor, flexible U-shaft hose, and vibrating steel poker needle.',
    primitives: [
      // Motor drive handle & ribbed housing top
      { tag: 'rect', attrs: { x: 24, y: 16, width: 20, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 20, width: 8, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 16, x2: 28, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 16, x2: 36, y2: 30 }, role: 'stroke' },
      // Flexible U-hose & steel poker head bottom
      { tag: 'path', attrs: { d: 'M24 23 H17 C11 23 11 45 17 45 H27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 42 H43 C47 42 47 48 43 48 H27 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'laser-level',
    index: 18,
    name: 'Laser Level',
    category: 'Surveying & Drafting',
    keywords: ['rotary laser', 'leveling', 'surveying', 'beam', 'alignment'],
    fixSummary: 'Removed outer circle ring and centered rotary laser head, leveling base plate, and crisp horizontal laser line.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 47, width: 24, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 42, width: 18, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 15, width: 22, height: 27, rx: 2.5 }, role: 'accent' },
      // Top rotary turret & optical aperture
      { tag: 'rect', attrs: { x: 27, y: 12, width: 10, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 26, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 26, r: 1.8 }, role: 'solid' },
      // Horizontal laser beam line right
      { tag: 'line', attrs: { x1: 36.5, y1: 26, x2: 54, y2: 26 }, role: 'stroke' },
    ],
  },
  {
    id: 'theodolite',
    index: 19,
    name: 'Theodolite',
    category: 'Surveying & Drafting',
    keywords: ['optical transit', 'angles', 'surveying', 'telescope', 'level'],
    fixSummary: 'Symmetrized U-standard yoke frame, tilting optical telescope tube, and tribrach leveling base.',
    primitives: [
      // Carrying arch & U-yoke standards
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 4, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 16, width: 22, height: 26, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 20, width: 12, height: 15, rx: 1.5 }, role: 'accent' },
      // Side focusing dial & eyepiece
      { tag: 'circle', attrs: { cx: 32, cy: 27.5, r: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 25, width: 3, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 25, width: 3, height: 6 }, role: 'accent' },
      // Tribrach leveling base
      { tag: 'rect', attrs: { x: 21, y: 42, width: 22, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 47, width: 18, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'total-station',
    index: 20,
    name: 'Total Station',
    category: 'Surveying & Drafting',
    keywords: ['electronic transit', 'edm', 'surveying', 'digital display', 'angles'],
    fixSummary: 'Symmetrized top carrying handle, optical EDM telescope aperture, and digital keypad display screen.',
    primitives: [
      // Handle & standards housing
      { tag: 'path', attrs: { d: 'M24 17 V13 A2 2 0 0 1 26 11 H38 A2 2 0 0 1 40 13 V17' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 24, height: 26, rx: 3 }, role: 'accent' },
      // Optical lens & LCD readout panel
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 2 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 24, y: 33, width: 16, height: 7, rx: 1 }, role: 'surface' },
      // Leveling tribrach base
      { tag: 'rect', attrs: { x: 22, y: 43, width: 20, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 47.5, width: 22, height: 4.5, rx: 1 }, role: 'accent' },
    ],
  },
];
