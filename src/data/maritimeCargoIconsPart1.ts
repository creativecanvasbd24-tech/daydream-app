import { IconDefinition } from '../types/icon';

export const MARITIME_CARGO_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'container-ship',
    index: 1,
    name: 'Container Ship',
    category: 'Vessels & Marine',
    keywords: ['vessel', 'cargo ship', 'teu', 'freights', 'maritime'],
    fixSummary: 'Removed outer tile border and aligned stacked TEU container tiers, stern bridge cabin, and tapered bulbous hull.',
    primitives: [
      // Stern superstructure & funnel
      { tag: 'rect', attrs: { x: 11, y: 27, width: 10, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 22, width: 4, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 15, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 31, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 17.5, cy: 31, r: 0.9 }, role: 'solid', noStroke: true },
      // Container stacks (2 tiers)
      { tag: 'rect', attrs: { x: 23, y: 32, width: 8, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31, y: 32, width: 8, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 32, width: 8, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 26, width: 8, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 26, width: 8, height: 6 }, role: 'accent' },
      // Ship hull
      { tag: 'path', attrs: { d: 'M8 38 H56 L51 47 H12 L8 38 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 42, x2: 53.5, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'bulk-carrier',
    index: 2,
    name: 'Bulk Carrier',
    category: 'Vessels & Marine',
    keywords: ['bulk carrier', 'dry bulk', 'vessel cranes', 'cargo hold', 'ship'],
    fixSummary: 'Symmetrized twin deck cranes, raised hatch coamings, aft accommodation block, and balanced vessel hull lines.',
    primitives: [
      // Aft bridge
      { tag: 'rect', attrs: { x: 10, y: 26, width: 9, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 21, width: 3.5, height: 5 }, role: 'accent' },
      // Two deck jib cranes
      { tag: 'line', attrs: { x1: 27, y1: 38, x2: 27, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '27,25 35,23 35,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 38, x2: 41, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,25 49,23 49,27' }, role: 'stroke' },
      // Bulk hatch coamings
      { tag: 'rect', attrs: { x: 22, y: 34, width: 10, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 34, width: 10, height: 4 }, role: 'surface' },
      // Hull
      { tag: 'path', attrs: { d: 'M8 38 H56 L51 47 H12 L8 38 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 42, x2: 53.5, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'tanker-vessel',
    index: 3,
    name: 'Tanker Vessel',
    category: 'Vessels & Marine',
    keywords: ['lng tanker', 'oil tanker', 'cargo ship', 'spherical tanks', 'marine'],
    fixSummary: 'Aligned twin pressurized dome cargo tanks, deck manifold piping, stern bridge, and sleek tanker hull.',
    primitives: [
      // Aft bridge
      { tag: 'rect', attrs: { x: 10, y: 26, width: 10, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 21, width: 4, height: 5 }, role: 'accent' },
      // Twin cylindrical/dome deck tanks
      { tag: 'rect', attrs: { x: 23, y: 30, width: 11, height: 8, rx: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 30, width: 11, height: 8, rx: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 34, x2: 50, y2: 34 }, role: 'stroke' },
      // Bow mast
      { tag: 'line', attrs: { x1: 50, y1: 38, x2: 50, y2: 29 }, role: 'stroke' },
      // Hull
      { tag: 'path', attrs: { d: 'M8 38 H56 L51 47 H12 L8 38 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 42, x2: 53.5, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'harbor-tugboat',
    index: 4,
    name: 'Harbor Tugboat',
    category: 'Vessels & Marine',
    keywords: ['tugboat', 'towage', 'harbor', 'fenders', 'boat'],
    fixSummary: 'Symmetrized tugboat wheelhouse windows, funnel mast, three side tire fenders, and compact rounded hull.',
    primitives: [
      // Mast & wheelhouse
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 29, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 17, x2: 33, y2: 17 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 21 H36 L40 31 H20 L22 21 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 24, width: 4, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31, y: 24, width: 4, height: 3 }, role: 'accent' },
      // Lower cabin & deck bitt
      { tag: 'rect', attrs: { x: 18, y: 31, width: 24, height: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 14, y2: 33 }, role: 'stroke' },
      // Hull & 3 side tire fenders
      { tag: 'path', attrs: { d: 'M10 37 H54 C53 44 48 47 42 47 H16 C12 47 10 43 10 37 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 42, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 42, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 42, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'pilot-boat',
    index: 5,
    name: 'Pilot Boat',
    category: 'Vessels & Marine',
    keywords: ['pilot boat', 'harbor pilot', 'launch', 'vessel', 'marine'],
    fixSummary: 'Converted raster "PILOT" cabin label into a pure vector side stripe and porthole detail along the streamlined pilot launch.',
    primitives: [
      // Radar mast
      { tag: 'line', attrs: { x1: 25, y1: 20, x2: 23, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 22, x2: 27, y2: 22 }, role: 'stroke' },
      // Streamlined cabin
      { tag: 'path', attrs: { d: 'M16 26 H34 L42 36 H14 L16 26 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '31,28 35,28 39,34 31,34' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 31, x2: 27, y2: 31 }, role: 'stroke' },
      // Planing launch hull
      { tag: 'path', attrs: { d: 'M9 36 H54 L49 45 H14 C11 45 9 42 9 36 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 40, x2: 51, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'port-crane',
    index: 6,
    name: 'Port Crane',
    category: 'Cranes & Handling',
    keywords: ['jib crane', 'dock crane', 'container lift', 'quayside', 'hoist'],
    fixSummary: 'Aligned A-frame jib crane tower, diagonal truss boom, hoist cables, and suspended ISO container box.',
    primitives: [
      // Quay dock base
      { tag: 'line', attrs: { x1: 9, y1: 52, x2: 55, y2: 52 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 47, width: 16, height: 5 }, role: 'surface' },
      // Portal legs & operator cab
      { tag: 'line', attrs: { x1: 19, y1: 47, x2: 22, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 47, x2: 28, y2: 24 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 20, width: 11, height: 7, rx: 1 }, role: 'accent' },
      // Crane boom & tieback cables
      { tag: 'path', attrs: { d: 'M11 22 L25 12 L52 19' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 12, x2: 25, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 24, x2: 52, y2: 19 }, role: 'stroke' },
      // Hoist ropes & container load
      { tag: 'line', attrs: { x1: 44, y1: 21, x2: 41, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 20, x2: 51, y2: 33 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 33, width: 14, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 43, y1: 35, x2: 43, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 35, x2: 46, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 35, x2: 49, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'reach-stacker',
    index: 7,
    name: 'Reach Stacker',
    category: 'Cranes & Handling',
    keywords: ['reach stacker', 'container handler', 'forklift', 'terminal', 'yard'],
    fixSummary: 'Refined telescopic boom cylinder angles, heavy front/rear yard tires, and suspended container spreader head.',
    primitives: [
      { tag: 'line', attrs: { x1: 9, y1: 52, x2: 55, y2: 52 }, role: 'stroke' },
      // Telescopic boom arm
      { tag: 'path', attrs: { d: 'M12 36 L40 14 L43 18 L15 40 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 29, x2: 31, y2: 39 }, role: 'stroke' },
      // Cab & chassis
      { tag: 'path', attrs: { d: 'M10 40 H35 V48 H10 V40 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 31, width: 8, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 48, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 47, r: 5 }, role: 'surface' },
      // Spreader & container right
      { tag: 'line', attrs: { x1: 41, y1: 18, x2: 45, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 26, width: 16, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 29, width: 16, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 31, x2: 41, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 31, x2: 45, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 31, x2: 49, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'straddle-carrier',
    index: 8,
    name: 'Straddle Carrier',
    category: 'Cranes & Handling',
    keywords: ['straddle carrier', 'gantry', 'yard equipment', 'container mover', 'port'],
    fixSummary: 'Symmetrized tall four-leg straddle frame, top cab deck, 8-wheel bogie baseline, and centered lifted container.',
    primitives: [
      // Top beam & operator cabin
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 17, width: 8, height: 6 }, role: 'surface' },
      // Tall outer gantry legs & lower sills
      { tag: 'rect', attrs: { x: 16, y: 17, width: 4, height: 29 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 17, width: 4, height: 29 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 46, width: 38, height: 4, rx: 1 }, role: 'accent' },
      // Hoist ropes & container
      { tag: 'line', attrs: { x1: 27, y1: 17, x2: 27, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 17, x2: 37, y2: 32 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 32, width: 18, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 34, x2: 28, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 32, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 34, x2: 36, y2: 41 }, role: 'stroke' },
      // Bottom wheel bogies
      { tag: 'circle', attrs: { cx: 17, cy: 52, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 52, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 52, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 52, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'sts-gantry',
    index: 9,
    name: 'STS Gantry',
    category: 'Cranes & Handling',
    keywords: ['ship to shore', 'sts crane', 'quay crane', 'gantry', 'terminal'],
    fixSummary: 'Crisp structural A-frame trusses, horizontal outreach boom over dockside waterline, and suspended trolley spreader.',
    primitives: [
      // Quay dock wall & water edge
      { tag: 'rect', attrs: { x: 9, y: 47, width: 34, height: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 50 Q47 48 51 50 T56 50' }, role: 'stroke' },
      // Portal legs & diagonal cross braces
      { tag: 'line', attrs: { x1: 18, y1: 47, x2: 21, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 47, x2: 29, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 30, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 26, x2: 29, y2: 35 }, role: 'stroke' },
      // Upper A-frame peak & stay cables
      { tag: 'polyline', attrs: { points: '21,22 26,12 31,22' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 12, x2: 11, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 12, x2: 53, y2: 23 }, role: 'stroke' },
      // Horizontal cantilever boom
      { tag: 'rect', attrs: { x: 10, y: 22, width: 44, height: 3.5 }, role: 'accent' },
      // Trolley & suspended hoist
      { tag: 'rect', attrs: { x: 41, y: 25.5, width: 6, height: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 28.5, x2: 43, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 28.5, x2: 45, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 36, width: 8, height: 4, rx: 0.5 }, role: 'accent' },
    ],
  },
  {
    id: 'spreader',
    index: 10,
    name: 'Spreader',
    category: 'Cranes & Handling',
    keywords: ['spreader beam', 'headblock', 'twistlock frame', 'hoist', 'crane hook'],
    fixSummary: 'Symmetrized top crane hook, upper headblock trolley, and telescopic container spreader lock arms.',
    primitives: [
      // Crane hook top center
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 16 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 16 C35 16 36 20 33 22 C30 23.5 28 21.5 29 19' }, role: 'stroke' },
      // Pulley block & crossbar beam
      { tag: 'rect', attrs: { x: 27, y: 23, width: 10, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 29, width: 34, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 35, x2: 19, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 35, x2: 45, y2: 42 }, role: 'stroke' },
      // Bottom telescopic spreader bar & corner twistlock shoes
      { tag: 'rect', attrs: { x: 11, y: 42, width: 42, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 47, width: 5, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48, y: 47, width: 5, height: 5, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'cargo-container',
    index: 11,
    name: 'Cargo Container',
    category: 'Containers & Securing',
    keywords: ['iso container', 'shipping box', '20ft', '40ft', 'freight'],
    fixSummary: 'Constructed crisp isometric ISO freight container with parallel sidewall corrugation ribs and front locking door bars.',
    primitives: [
      // Top face
      { tag: 'polygon', attrs: { points: '30,14 52,25 34,34 12,23' }, role: 'surface' },
      // Left corrugated sidewall
      { tag: 'polygon', attrs: { points: '12,23 34,34 34,50 12,39' }, role: 'accent' },
      // Right door face
      { tag: 'polygon', attrs: { points: '34,34 52,25 52,41 34,50' }, role: 'surface' },
      // Side corrugation vertical ribs
      { tag: 'line', attrs: { x1: 16.5, y1: 27, x2: 16.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 29, x2: 21, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 31, x2: 25.5, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 33.5, x2: 30, y2: 46.5 }, role: 'stroke' },
      // Door split & locking cam bars
      { tag: 'line', attrs: { x1: 43, y1: 29.5, x2: 43, y2: 45.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38.5, y1: 31.8, x2: 38.5, y2: 47.8 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47.5, y1: 27.3, x2: 47.5, y2: 43.3 }, role: 'stroke' },
    ],
  },
  {
    id: 'reefer-container',
    index: 12,
    name: 'Reefer Container',
    category: 'Containers & Securing',
    keywords: ['reefer', 'refrigerated container', 'cold chain', 'cooling unit', 'iso'],
    fixSummary: 'Distinguished insulated smooth reefer sidewall and right-hand mechanical condenser grille & compressor housing.',
    primitives: [
      // Top insulated roof
      { tag: 'polygon', attrs: { points: '30,14 52,25 34,34 12,23' }, role: 'surface' },
      // Left insulated sidewall
      { tag: 'polygon', attrs: { points: '12,23 34,34 34,50 12,39' }, role: 'accent' },
      // Right refrigeration bulkhead face
      { tag: 'polygon', attrs: { points: '34,34 52,25 52,41 34,50' }, role: 'surface' },
      // Condenser grille & control box on right face
      { tag: 'polygon', attrs: { points: '37,35 45,31 45,38 37,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '46.5,30.5 50,28.8 50,35 46.5,36.8' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 45, x2: 49, y2: 39 }, role: 'stroke' },
      // Light side seam lines
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 18, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 29, x2: 24, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'container-chassis',
    index: 13,
    name: 'Container Chassis',
    category: 'Containers & Securing',
    keywords: ['skeletal trailer', 'chassis', 'intermodal', 'semi-trailer', 'drayage'],
    fixSummary: 'Aligned skeletal container frame beams, twistlock bolsters, front landing gear leg, and tandem rear axle wheels.',
    primitives: [
      // Skeletal main deck & front bolster
      { tag: 'rect', attrs: { x: 10, y: 31, width: 43, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49, y: 24, width: 4, height: 11, rx: 0.5 }, role: 'surface' },
      // Landing gear leg & kingpin hitch
      { tag: 'line', attrs: { x1: 37, y1: 35, x2: 37, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 43, x2: 40, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 35, x2: 48, y2: 38 }, role: 'stroke' },
      // Rear axle mudguard & dual tires
      { tag: 'line', attrs: { x1: 11, y1: 35, x2: 29, y2: 35 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 40, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 40, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 40, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 40, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'mooring-bollard',
    index: 14,
    name: 'Mooring Bollard',
    category: 'Navigation & Telemetry',
    keywords: ['bollard', 'bitt', 'mooring line', 'quay post', 'berth'],
    fixSummary: 'Aligned symmetrical quay bollard pedestal, domed mushroom cap, and clean criss-crossed mooring rope wraps.',
    primitives: [
      // Quay base plate
      { tag: 'rect', attrs: { x: 18, y: 44, width: 28, height: 6, rx: 1.5 }, role: 'accent' },
      // Bollard post & domed mushroom top
      { tag: 'rect', attrs: { x: 24, y: 22, width: 16, height: 22 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 20 C21 15.5 25.5 14 32 14 C38.5 14 43 15.5 43 20 V22 H21 V20 Z' }, role: 'accent' },
      // Mooring rope figure-8 coils
      { tag: 'path', attrs: { d: 'M10 38 C16 38 22 33 24 30 C27 26 37 26 40 30 C42 33 48 38 54 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10 42 C17 42 22 37 25 34 C29 31 35 31 39 34 C42 37 47 42 54 42' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 32, x2: 40, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'ship-anchor',
    index: 15,
    name: 'Ship Anchor',
    category: 'Vessels & Marine',
    keywords: ['anchor', 'admiralty anchor', 'chain', 'mooring', 'marine'],
    fixSummary: 'Symmetrized top shackle ring, crossbar stock, arched fluke palms, and cleanly routed chain links.',
    primitives: [
      // Shackle ring & upper shank
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 23, x2: 41, y2: 23 }, role: 'stroke' },
      // Curved anchor arms & pointed flukes
      { tag: 'path', attrs: { d: 'M16 37 C17 45 24 49 32 49 C40 49 47 45 48 37' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '16,33 13,39 19,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '48,33 45,38 51,39' }, role: 'accent' },
      // Chain wrap accent links
      { tag: 'path', attrs: { d: 'M20 46 Q32 34 40 24' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 42, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 36, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 29, r: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'harbor-fender',
    index: 16,
    name: 'Harbor Fender',
    category: 'Navigation & Telemetry',
    keywords: ['marine fender', 'yokohama fender', 'dock bumper', 'berth', 'chain'],
    fixSummary: 'Clarified cylindrical marine pneumatic fender hanging from twin dock chains against the quay wall waterline.',
    primitives: [
      // Quay dock wall slab & waterline
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 38 Q18 35 26 38 T42 38 T54 38' }, role: 'stroke' },
      // Hanging chains
      { tag: 'path', attrs: { d: 'M29 18 L27 28' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 18 L37 28' }, role: 'stroke' },
      // Cylindrical rubber fender
      { tag: 'rect', attrs: { x: 22, y: 27, width: 20, height: 19, rx: 8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 36.5, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 27, x2: 35, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'gangway',
    index: 17,
    name: 'Gangway',
    category: 'Navigation & Telemetry',
    keywords: ['accommodation ladder', 'gangway', 'boarding ramp', 'quay', 'ship'],
    fixSummary: 'Aligned ship-to-shore truss gangway span, crossed handrail stanchions, vessel freeboard hatch, and pier plinth.',
    primitives: [
      // Ship hull right & pier block left
      { tag: 'path', attrs: { d: 'M40 24 L54 20 V45 H38 L40 24 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 26, width: 6, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 40, width: 14, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 47, x2: 54, y2: 47 }, role: 'stroke' },
      // Truss gangway deck & handrail
      { tag: 'polygon', attrs: { points: '16,36 42,27 42,33 16,42' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 36, x2: 42, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 33.2, x2: 24, y2: 39.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 30, x2: 33, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 39.2, x2: 33, y2: 30 }, role: 'stroke' },
    ],
  },
  {
    id: 'pilot-ladder',
    index: 18,
    name: 'Pilot Ladder',
    category: 'Vessels & Marine',
    keywords: ['pilot ladder', 'jacob ladder', 'boarding', 'rope rungs', 'vessel'],
    fixSummary: 'Aligned even wooden step rungs suspended along the deck gunwale beside a coiled marine heaving loop.',
    primitives: [
      // Vessel gunwale rim
      { tag: 'line', attrs: { x1: 10, y1: 14, x2: 54, y2: 14 }, role: 'stroke' },
      // Vertical side ropes
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 29, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 14, x2: 39, y2: 52 }, role: 'stroke' },
      // 6 Wooden ladder steps
      { tag: 'rect', attrs: { x: 27, y: 18, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 24, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 30, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 36, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 42, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 48, width: 14, height: 2.5, rx: 0.5 }, role: 'accent' },
      // Safety heaving loop left
      { tag: 'line', attrs: { x1: 20, y1: 14, x2: 20, y2: 27 }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 20, cy: 32, rx: 3, ry: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'signal-flags',
    index: 19,
    name: 'Signal Flags',
    category: 'Navigation & Telemetry',
    keywords: ['nautical flags', 'maritime code', 'hoist', 'pennants', 'signals'],
    fixSummary: 'Balanced nautical yardarm mast with four crisp maritime signal pennants and taut rigging halyards.',
    primitives: [
      // Signal mast & yardarm
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 21, x2: 46, y2: 21 }, role: 'stroke' },
      // Halyards
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 18, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 44, y2: 21 }, role: 'stroke' },
      // Left pennant triangle
      { tag: 'polygon', attrs: { points: '25,21 25,31 13,26' }, role: 'surface' },
      // Right stacked 3 signal flags
      { tag: 'path', attrs: { d: 'M34 15 H48 L45 19 L48 23 H34 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 26 H48 L45 30 L48 34 H34 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 37, width: 13, height: 9, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 40.5, y1: 37, x2: 40.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 41.5, x2: 47, y2: 41.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'nav-beacon',
    index: 20,
    name: 'Nav Beacon',
    category: 'Navigation & Telemetry',
    keywords: ['lighthouse', 'navigation beacon', 'harbor light', 'buoy', 'aid'],
    fixSummary: 'Symmetrized tapered lighthouse shaft bands, gallery deck, lantern cupola, and radial light beam ticks.',
    primitives: [
      // Radial beam rays
      { tag: 'line', attrs: { x1: 18, y1: 18, x2: 23, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 18, x2: 41, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 12, x2: 24, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 12, x2: 40, y2: 15 }, role: 'stroke' },
      // Lantern house & dome
      { tag: 'path', attrs: { d: 'M27 16 C27 13 29.2 11 32 11 C34.8 11 37 13 37 16 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 16, width: 8, height: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 22, x2: 39, y2: 22 }, role: 'stroke' },
      // Tapered lighthouse tower with bands
      { tag: 'polygon', attrs: { points: '27,22 37,22 40,48 24,48' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '26,30 38,30 38.8,37 25.2,37' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 27.5 }, role: 'stroke' },
      // Plinth base
      { tag: 'rect', attrs: { x: 21, y: 48, width: 22, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
];
