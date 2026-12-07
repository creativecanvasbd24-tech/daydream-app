import { IconDefinition } from '../types/icon';

export const CIVIL_MACHINERY_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'surveying-tripod',
    index: 21,
    name: 'Surveying Tripod',
    category: 'Surveying & Drafting',
    keywords: ['tripod stand', 'surveyor', 'legs', 'total station mount', 'field'],
    fixSummary: 'Symmetrized three telescoping tripod legs with pointed ground shoes below flat mounting head.',
    primitives: [
      { tag: 'rect', attrs: { x: 23, y: 12, width: 18, height: 4.5, rx: 1 }, role: 'accent' },
      // Left, center, and right tripod legs
      { tag: 'polygon', attrs: { points: '25,16.5 29,16.5 19,48 16,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '35,16.5 39,16.5 48,47 45,48' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 16.5, width: 4, height: 32 }, role: 'accent' },
      // Pointed foot tips
      { tag: 'polygon', attrs: { points: '16,47 19,48 15,53' }, role: 'solid' },
      { tag: 'polygon', attrs: { points: '30,48.5 34,48.5 32,54' }, role: 'solid' },
      { tag: 'polygon', attrs: { points: '45,48 48,47 49,53' }, role: 'solid' },
    ],
  },
  {
    id: 'measuring-wheel',
    index: 22,
    name: 'Measuring Wheel',
    category: 'Surveying & Drafting',
    keywords: ['trundle wheel', 'distance', 'survey', 'odometer', 'road measurement'],
    fixSummary: 'Removed circular ring and aligned tilted telescopic handle, odometer counter hub, and spoked measuring wheel.',
    primitives: [
      // Angled grip & handle shaft
      { tag: 'path', attrs: { d: 'M21 12 L29 15 L36 39' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 10.5, width: 8, height: 3.5, rx: 1, transform: 'rotate(20 22 12)' }, role: 'accent' },
      // Spoked wheel bottom-right
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 6.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 35.5, x2: 39, y2: 48.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 42, x2: 45.5, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'dump-truck',
    index: 23,
    name: 'Dump Truck',
    category: 'Cranes & Earthmoving',
    keywords: ['tipper', 'haul truck', 'gravel', 'earthmoving', 'excavation'],
    fixSummary: 'Aligned ribbed dump body bed filled with aggregate mound beside forward cab and 3 heavy tires.',
    primitives: [
      // Aggregate mound inside bed
      { tag: 'path', attrs: { d: 'M13 24 Q24 15 36 24 Z' }, role: 'accent' },
      // Ribbed dump bed left
      { tag: 'polygon', attrs: { points: '10,24 41,24 38,39 12,39' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 27, x2: 18, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 27, x2: 24, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 27, x2: 30, y2: 36 }, role: 'stroke' },
      // Cab right
      { tag: 'path', attrs: { d: 'M41 25 H50 L53 32 V39 H41 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '43,27 49,27 51,32 43,32' }, role: 'accent' },
      // Chassis & tires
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
    id: 'asphalt-paver',
    index: 24,
    name: 'Asphalt Paver',
    category: 'Road & Paving',
    keywords: ['road paver', 'blacktop', 'screed', 'hopper', 'highway'],
    fixSummary: 'Aligned tracked asphalt paver body, elevated operator canopy, screed plate left, and front material hopper right.',
    primitives: [
      // Canopy & driver seat left-center
      { tag: 'path', attrs: { d: 'M21 27 V19 H33 V27' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 14, height: 3, rx: 1 }, role: 'accent' },
      // Screed & body
      { tag: 'rect', attrs: { x: 16, y: 27, width: 22, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38,30 54,32 52,41 38,41' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '10,41 18,36 18,45 10,45' }, role: 'accent' },
      // Crawler track & rollers
      { tag: 'rect', attrs: { x: 19, y: 39, width: 23, height: 7, rx: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 42.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30.5, cy: 42.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 42.5, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'road-milling',
    index: 25,
    name: 'Road Milling',
    category: 'Road & Paving',
    keywords: ['cold planer', 'asphalt miller', 'discharge conveyor', 'roadwork'],
    fixSummary: 'Aligned cold planer machine frame, operator station, crawler tracks, and angled discharge boom right.',
    primitives: [
      // Cab & main milling body left
      { tag: 'rect', attrs: { x: 20, y: 18, width: 11, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 28, width: 26, height: 12, rx: 1.5 }, role: 'accent' },
      // Angled discharge conveyor boom top-right
      { tag: 'polygon', attrs: { points: '36,33 52,18 55,21 38,38' }, role: 'surface' },
      // Crawler tracks
      { tag: 'rect', attrs: { x: 13, y: 40, width: 11, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 40, width: 11, height: 6, rx: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'trench-compactor',
    index: 26,
    name: 'Trench Compactor',
    category: 'Road & Paving',
    keywords: ['vibratory plate', 'rammer', 'trench roller', 'soil compaction'],
    fixSummary: 'Removed circular border and aligned handle bars, eccentric motor engine housing, and heavy base skid plate.',
    primitives: [
      // Operating handles left
      { tag: 'polyline', attrs: { points: '17,18 19,35 23,35' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '25,18 27,35 23,35' }, role: 'stroke' },
      // Engine & exciter housing
      { tag: 'rect', attrs: { x: 26, y: 23, width: 19, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 17, width: 11, height: 6, rx: 1 }, role: 'surface' },
      // Curved bottom compactor skid plate
      { tag: 'path', attrs: { d: 'M14 40 C16 44 20 45 26 45 H44 C48 45 50 43 51 40 H47 C46 42 44 42 42 42 H20 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'demolition-breaker',
    index: 27,
    name: 'Demolition Breaker',
    category: 'Concrete & Drilling',
    keywords: ['jackhammer', 'pneumatic hammer', 'chisel', 'demolition', 'breaker'],
    fixSummary: 'Symmetrized twin side T-handles, vertical hammer barrel, collar chuck, and pointed chisel bit.',
    primitives: [
      // Side T-handles
      { tag: 'rect', attrs: { x: 16, y: 15, width: 32, height: 4.5, rx: 2 }, role: 'accent' },
      // Pneumatic hammer body
      { tag: 'polygon', attrs: { points: '23,19.5 41,19.5 38,32 26,32' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 32, width: 10, height: 9, rx: 1 }, role: 'surface' },
      // Chisel bit
      { tag: 'polygon', attrs: { points: '30,41 34,41 34,50 32,54 30,50' }, role: 'accent' },
    ],
  },
  {
    id: 'hydraulic-cutter',
    index: 28,
    name: 'Hydraulic Cutter',
    category: 'Concrete & Drilling',
    keywords: ['jaws of life', 'demolition shears', 'steel cutter', 'hydraulic'],
    fixSummary: 'Removed circular ring and symmetrized angled 45-degree hydraulic cylinder housing with dual serrated jaws.',
    primitives: [
      // Cylinder housing rotated 45 deg
      { tag: 'rect', attrs: { x: 28, y: 17, width: 16, height: 14, rx: 2, transform: 'rotate(-45 36 24)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 12, x2: 47, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 17, x2: 52, y2: 22 }, role: 'stroke' },
      // Heavy angled cutter jaws bottom-left
      { tag: 'path', attrs: { d: 'M24 27 L14 38 C13 41 16 44 19 42 L29 33 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 35 L22 46 C23 49 27 50 30 47 L38 38 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'core-drill',
    index: 29,
    name: 'Core Drill',
    category: 'Concrete & Drilling',
    keywords: ['diamond drill', 'concrete coring', 'hole saw', 'drilling', 'tool'],
    fixSummary: 'Aligned horizontal drill motor head, pistol handle, and toothed cylindrical diamond core barrel.',
    primitives: [
      // Horizontal drill motor & rear handle
      { tag: 'rect', attrs: { x: 14, y: 16, width: 28, height: 9, rx: 2 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '36,25 42,25 45,35 39,35' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 25, width: 8, height: 7 }, role: 'surface' },
      // Diamond core barrel with serrated crown
      { tag: 'polygon', attrs: { points: '20,33 30,33 30,52 28,50 26,52 24,50 22,52 20,50' }, role: 'accent' },
    ],
  },
  {
    id: 'material-hoist',
    index: 30,
    name: 'Material Hoist',
    category: 'Structures & Shoring',
    keywords: ['construction lift', 'buck hoist', 'cage elevator', 'mast', 'tower'],
    fixSummary: 'Symmetrized vertical lattice mast shaft and suspended wire-mesh material hoist cage.',
    primitives: [
      // Vertical lattice mast column behind
      { tag: 'rect', attrs: { x: 28, y: 10, width: 8, height: 44 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 12, x2: 36, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 12, x2: 28, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 46, x2: 36, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 46, x2: 28, y2: 52 }, role: 'stroke' },
      // Hoist cage box
      { tag: 'rect', attrs: { x: 16, y: 20, width: 32, height: 24, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 24, width: 22, height: 16 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'lifting-sling',
    index: 31,
    name: 'Lifting Sling',
    category: 'Structures & Shoring',
    keywords: ['rigging', 'webbing sling', 'crane hook', 'shackle', 'hoist'],
    fixSummary: 'Symmetrized overhead crane hook, shackle eye, and triangular two-leg rigging sling loops.',
    primitives: [
      // Crane hook top
      { tag: 'path', attrs: { d: 'M32 10 V14 C27 14 27 23 32 23 C36 23 37 20 35 18' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 3.5 }, role: 'accent' },
      // Dual symmetrical webbing sling legs
      { tag: 'polygon', attrs: { points: '30,27 32,29 20,49 16,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '34,27 32,29 44,49 48,47' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 48, x2: 46, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'structural-beam',
    index: 32,
    name: 'Structural Beam',
    category: 'Structures & Shoring',
    keywords: ['i-beam', 'h-beam', 'steel girder', 'structural steel', 'girder'],
    fixSummary: 'Constructed crisp isometric structural I-beam cross-section and recessed web channel.',
    primitives: [
      // Front I-beam face
      { tag: 'polygon', attrs: { points: '14,32 32,32 32,37 26,37 26,47 32,47 32,52 14,52 14,47 20,47 20,37 14,37' }, role: 'accent' },
      // Isometric extruded flanges & web going top-right
      { tag: 'polygon', attrs: { points: '14,32 36,12 53,12 32,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,32 53,12 53,17 32,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '26,37 47,17 47,27 26,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,47 53,27 53,32 32,52' }, role: 'accent' },
    ],
  },
  {
    id: 'steel-connection',
    index: 33,
    name: 'Steel Connection',
    category: 'Structures & Shoring',
    keywords: ['bolted splice', 'gusset plate', 'structural steel', 'bolts', 'beam'],
    fixSummary: 'Aligned isometric structural steel flange gusset plate with four symmetrical anchor bolt nuts.',
    primitives: [
      // Isometric beam left
      { tag: 'polygon', attrs: { points: '11,27 24,27 24,32 19,32 19,44 24,44 24,49 11,49 11,44 15,44 15,32 11,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,27 28,15 41,15 24,27' }, role: 'accent' },
      // Vertical bolted gusset plate right
      { tag: 'polygon', attrs: { points: '31,15 49,15 49,49 31,49' }, role: 'accent' },
      // Four symmetrical bolts
      { tag: 'circle', attrs: { cx: 36, cy: 23, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 23, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 40, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 40, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'retaining-wall',
    index: 34,
    name: 'Retaining Wall',
    category: 'Structures & Shoring',
    keywords: ['stepped wall', 'gabion', 'concrete blocks', 'embankment', 'soil'],
    fixSummary: 'Aligned 4-tier stepped concrete retaining wall blocks holding back contoured upper earth slope.',
    primitives: [
      // Soil embankment behind top edge
      { tag: 'path', attrs: { d: 'M14 17 Q24 13 38 15 L45 19 H14 Z' }, role: 'accent' },
      // Stepped retaining courses (perspective right faces)
      { tag: 'polygon', attrs: { points: '13,19 44,19 44,27 13,27' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,27 46,27 46,35 13,35' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,35 49,35 49,43 13,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,43 52,43 52,51 13,51' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '44,19 52,15 52,23 44,27' }, role: 'surface' },
    ],
  },
  {
    id: 'drainage-culvert',
    index: 35,
    name: 'Drainage Culvert',
    category: 'Road & Paving',
    keywords: ['concrete pipe', 'stormwater', 'sewer pipe', 'culvert', 'civil'],
    fixSummary: 'Aligned cylindrical concrete culvert pipe barrel with flared bell joint collar and hollow bore interior.',
    primitives: [
      // Cylindrical culvert body
      { tag: 'path', attrs: { d: 'M21 17 H44 C50 17 53 24 53 32 C53 40 50 47 44 47 H21 Z' }, role: 'surface' },
      // Bell joint band middle
      { tag: 'path', attrs: { d: 'M32 16 C36 16 39 23 39 32 C39 41 36 48 32 48' }, role: 'stroke' },
      // Pipe front rim & interior bore
      { tag: 'ellipse', attrs: { cx: 21, cy: 32, rx: 9, ry: 15 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 21, cy: 32, rx: 5.5, ry: 10 }, role: 'surface' },
    ],
  },
  {
    id: 'manhole-cover',
    index: 36,
    name: 'Manhole Cover',
    category: 'Road & Paving',
    keywords: ['sewer lid', 'cast iron cover', 'utility access', 'drainage', 'street'],
    fixSummary: 'Replaced muddy filigree raster dots with crisp concentric cast-iron rings and symmetrical radial tread notches.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 16 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3 }, role: 'surface' },
      // Symmetrical radial tread ribs & pick slots
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 41, x2: 32, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 32, x2: 23, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 32, x2: 48, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 26, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 38, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 43, x2: 26, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 43, x2: 38, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'road-barrier',
    index: 37,
    name: 'Road Barrier',
    category: 'Road & Paving',
    keywords: ['sawhorse', 'barricade', 'traffic safety', 'striped', 'construction'],
    fixSummary: 'Normalized stray orange stripe tint to duotone accent across symmetrical A-frame sawhorse barricade.',
    primitives: [
      // Left & right A-frame legs
      { tag: 'polygon', attrs: { points: '19,14 23,14 18,50 14,50' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,14 45,14 50,50 46,50' }, role: 'surface' },
      // Twin horizontal striped rails
      { tag: 'rect', attrs: { x: 11, y: 18, width: 42, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,18 23,18 19,26 13,26' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,18 35,18 31,26 25,26' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,18 47,18 43,26 37,26' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 32, width: 42, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,32 23,32 19,40 13,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,32 35,32 31,40 25,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,32 47,32 43,40 37,40' }, role: 'accent' },
    ],
  },
  {
    id: 'expansion-joint',
    index: 38,
    name: 'Expansion Joint',
    category: 'Road & Paving',
    keywords: ['bridge joint', 'modular seal', 'thermal expansion', 'concrete slab'],
    fixSummary: 'Replaced messy jagged concrete noise with crisp interlocking steel bridge expansion teeth between smooth concrete decks.',
    primitives: [
      // Left & right concrete deck slabs
      { tag: 'rect', attrs: { x: 10, y: 21, width: 17, height: 22, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 21, width: 17, height: 22, rx: 1 }, role: 'accent' },
      // Interlocking steel finger expansion teeth
      { tag: 'polygon', attrs: { points: '25,23 32,26 25,29 32,32 25,35 32,38 25,41 29,41 36,38 29,35 36,32 29,29 36,26 29,23' }, role: 'surface' },
      // Horizontal reinforcement lines
      { tag: 'line', attrs: { x1: 12, y1: 28, x2: 22, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 36, x2: 22, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 28, x2: 52, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 36, x2: 52, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'drawing-board',
    index: 39,
    name: 'Drawing Board',
    category: 'Surveying & Drafting',
    keywords: ['drafting table', 'blueprint', 'cad desk', 'rolled plans', 'architecture'],
    fixSummary: 'Cleaned tiny fuzzy plan strokes into sharp blueprint lines beside rolled drawing scroll on tilted drafting table.',
    primitives: [
      // Trestle legs
      { tag: 'line', attrs: { x1: 16, y1: 37, x2: 14, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 37, x2: 50, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 44, x2: 49, y2: 44 }, role: 'stroke' },
      // Tilted drafting board
      { tag: 'polygon', attrs: { points: '13,15 51,15 54,37 10,37' }, role: 'accent' },
      // Clean blueprint sheet & rolled scroll left
      { tag: 'polygon', attrs: { points: '22,19 46,19 48,33 21,33' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 22, width: 14, height: 8, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 22, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 18, width: 4, height: 14, rx: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'measurement-marker',
    index: 40,
    name: 'Measurement Marker',
    category: 'Surveying & Drafting',
    keywords: ['survey stake', 'pin flag', 'boundary peg', 'grading stake', 'site'],
    fixSummary: 'Normalized stray orange survey ribbon flags to duotone accent beside centered pointed survey stake.',
    primitives: [
      // Twin fluttering ribbon flags
      { tag: 'polygon', attrs: { points: '29,15 16,17 15,28 22,26 22,20 29,19' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '35,14 49,13 48,25 42,24 41,18 35,18' }, role: 'accent' },
      // Pointed wooden survey stake center
      { tag: 'polygon', attrs: { points: '29.5,11 34.5,11 34.5,47 32,53 29.5,47' }, role: 'surface' },
    ],
  },
];
