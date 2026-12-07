import { IconDefinition } from '../types/icon';
import { gearPath, isoCubeFaces } from './svgGeometry';

const bimCube = isoCubeFaces(32, 31, 16);

export const CONSTRUCTION_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'prefabricated-components',
    index: 21,
    name: 'Prefabricated Components',
    category: 'Site & Structure',
    keywords: ['precast panel', 'modular', 'crane sling', 'concrete wall', 'hoist'],
    fixSummary: 'Symmetrized crane hook slings hoisting isometric precast concrete wall module with window cutout.',
    primitives: [
      { tag: 'path', attrs: { d: 'M30 9 H34 V13 C34 15 32 16 32 18' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 18, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 18, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 46, y2: 29 }, role: 'stroke' },
      // Isometric precast panel
      { tag: 'polygon', attrs: { points: '14,29 44,24 50,27 20,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '14,29 44,24 44,47 14,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '44,24 50,27 50,50 44,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '23,34 36,32 36,41 23,43' }, role: 'surface' },
    ],
  },
  {
    id: 'construction-planning',
    index: 22,
    name: 'Construction Planning',
    category: 'Design & Planning',
    keywords: ['gantt chart', 'schedule', 'clipboard', 'timeline', 'calendar'],
    fixSummary: 'Aligned Gantt timeline bars inside clipboard overlapped cleanly by mini schedule calendar.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 31, height: 39, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 10, width: 13, height: 5, rx: 1 }, role: 'accent' },
      // Gantt timeline bars
      { tag: 'rect', attrs: { x: 17, y: 20, width: 14, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 27, width: 16, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 34, width: 12, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 44, x2: 29, y2: 44 }, role: 'stroke' },
      // Mini calendar bottom-right
      { tag: 'rect', attrs: { x: 34, y: 34, width: 19, height: 18, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 34, width: 19, height: 5, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 42, width: 3.5, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 42, width: 3.5, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 42, width: 3.5, height: 3.5, rx: 0.5 }, role: 'accent' },
    ],
  },
  {
    id: 'project-estimation',
    index: 23,
    name: 'Project Estimation',
    category: 'Design & Planning',
    keywords: ['cost estimate', 'boq', 'budget', 'calculator', 'coins'],
    fixSummary: 'Converted $ currency coins to pure vector paths beside cost calculator and estimate sheet.',
    primitives: [
      { tag: 'rect', attrs: { x: 21, y: 13, width: 28, height: 35, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 21, x2: 45, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 26, x2: 45, y2: 26 }, role: 'stroke' },
      // Pure-vector $ coin badges
      { tag: 'circle', attrs: { cx: 34, cy: 17, r: 5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M35.2 14.8 C32.8 14.8 32.8 17 34 17 C35.2 17 35.2 19.2 32.8 19.2 M34 13.8 V20.2' }, role: 'stroke' },
      // Calculator bottom-left
      { tag: 'rect', attrs: { x: 11, y: 26, width: 22, height: 27, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 29, width: 16, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 37, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 37, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 37, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 42.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 42.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 42.5, width: 4, height: 8, rx: 0.5 }, role: 'surface' },
      // $ Coin bottom-right
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 6 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M48.5 43.5 C45.5 43.5 45.5 46 47 46 C48.5 46 48.5 48.5 45.5 48.5 M47 42.3 V49.7' }, role: 'stroke' },
    ],
  },
  {
    id: 'engineering-calculator',
    index: 24,
    name: 'Engineering Calculator',
    category: 'Design & Planning',
    keywords: ['scientific calculator', 'compute', 'math', 'keypad', 'formula'],
    fixSummary: 'Replaced blurry keypad glyphs and display 0 with crisp LCD readout bar and 4x4 grid keys.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 9, width: 32, height: 46, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 13, width: 24, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33, y1: 17.5, x2: 41, y2: 17.5 }, role: 'stroke' },
      // 4x4 crisp buttons
      ...[0, 1, 2, 3].flatMap((row) =>
        [0, 1, 2, 3].map((col) => ({
          tag: 'rect' as const,
          attrs: {
            x: 20 + col * 6.5,
            y: 25 + row * 6.5,
            width: 4.5,
            height: 4.5,
            rx: 0.8,
          },
          role: (row === 3 && col === 3 ? 'solid' : 'surface') as 'solid' | 'surface',
        }))
      ),
    ],
  },
  {
    id: 'cad-design',
    index: 25,
    name: 'CAD Design',
    category: 'Design & Planning',
    keywords: ['3d cad', 'autocad', 'wireframe', 'mesh', 'monitor'],
    fixSummary: 'Aligned desktop CAD workstation displaying isometric 3D grid cube and pointer cursor.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 15.5, width: 37, height: 25, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 44 L25 51 H39 L37 44' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 51, x2: 43, y2: 51 }, role: 'stroke' },
      // Isometric wireframe cube inside screen
      { tag: 'polygon', attrs: { points: '27,19 36,23.5 27,28 18,23.5' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '18,23.5 27,28 27,37 18,32.5' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27,28 36,23.5 36,32.5 27,37' }, role: 'surface' },
      // Cursor & coordinate guides
      { tag: 'polygon', attrs: { points: '39,24 46,31 42.5,32 41,35.5' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 20, x2: 47, y2: 20 }, role: 'stroke' },
    ],
  },
  {
    id: 'bim-modeling',
    index: 26,
    name: 'BIM Modeling',
    category: 'Design & Planning',
    keywords: ['bim', 'building information modeling', '3d layers', 'isometric', 'digital twin'],
    fixSummary: 'Replaced raw text-only BIM placeholder cell with a true 3D isometric BIM structural cube & layer model.',
    primitives: [
      { tag: 'path', attrs: { d: bimCube.top }, role: 'surface' },
      { tag: 'path', attrs: { d: bimCube.left }, role: 'accent' },
      { tag: 'path', attrs: { d: bimCube.right }, role: 'surface' },
      // Internal BIM architectural grid & floors
      { tag: 'polyline', attrs: { points: '18.2,29 32,37 45.8,29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18.2,35 32,43 45.8,35' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.1, y1: 27, x2: 25.1, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38.9, y1: 27, x2: 38.9, y2: 43 }, role: 'stroke' },
      // Axis pins
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18.2, cy: 23, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45.8, cy: 23, r: 2.2 }, role: 'accent' },
    ],
  },
  {
    id: 'construction-monitoring',
    index: 27,
    name: 'Construction Monitoring',
    category: 'Safety & Inspection',
    keywords: ['drone survey', 'aerial', 'site progress', 'uav', 'building'],
    fixSummary: 'Symmetrized 4-rotor survey drone camera scanning framed building structure below.',
    primitives: [
      // Quadcopter drone top
      { tag: 'line', attrs: { x1: 15, y1: 14, x2: 49, y2: 14 }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 15, cy: 12, rx: 5.5, ry: 1.8 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 49, cy: 12, rx: 5.5, ry: 1.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 6, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 20.5, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 20.5, r: 1.3 }, role: 'solid' },
      // Scan cone
      { tag: 'line', attrs: { x1: 28.5, y1: 24, x2: 18, y2: 33, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.5, y1: 24, x2: 46, y2: 33, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      // Framed building below
      { tag: 'rect', attrs: { x: 16, y: 34, width: 32, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 38, width: 5, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 38, width: 5, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 38, width: 5, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 45, width: 5, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 45, width: 5, height: 8 }, role: 'accent' },
    ],
  },
  {
    id: 'site-safety',
    index: 28,
    name: 'Site Safety',
    category: 'Safety & Inspection',
    keywords: ['safety first', 'cone', 'warning', 'shield', 'ppe'],
    fixSummary: 'Replaced SAFETY FIRST text inside shield with crisp checkmark beside traffic cone and alert triangle.',
    primitives: [
      // Center safety shield
      { tag: 'path', attrs: { d: 'M19 15 L32 10 L45 15 V27 C45 36.5 39 42 32 45 C25 42 19 36.5 19 27 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22.5 17.5 L32 14 L41.5 17.5 V26.5 C41.5 34 37 38.5 32 41 C27 38.5 22.5 34 22.5 26.5 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '27,27.5 30.5,31 37.5,23.5' }, role: 'stroke' },
      // Traffic cone bottom-left
      { tag: 'polygon', attrs: { points: '14,35 19,35 23,51 10,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 8, y1: 51, x2: 25, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12.5, y1: 42, x2: 20.5, y2: 42 }, role: 'stroke' },
      // Warning triangle bottom-right
      { tag: 'polygon', attrs: { points: '46,35 55,51 37,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46, y1: 41, x2: 46, y2: 45.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 48.2, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'material-testing',
    index: 29,
    name: 'Material Testing',
    category: 'Safety & Inspection',
    keywords: ['compression test', 'lab', 'concrete strength', 'press', 'qa'],
    fixSummary: 'Replaced blurry side test labels with clean pressure gauge bars beside compression test press.',
    primitives: [
      // Top & bottom press platens
      { tag: 'rect', attrs: { x: 24, y: 10, width: 6, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 18, width: 26, height: 5, rx: 1 }, role: 'accent' },
      // Concrete cylinder specimen
      { tag: 'rect', attrs: { x: 20, y: 26, width: 14, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 27, cy: 26, rx: 7, ry: 2.2 }, role: 'accent' },
      // Base platen
      { tag: 'rect', attrs: { x: 14, y: 42, width: 26, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 47, width: 32, height: 5, rx: 1 }, role: 'surface' },
      // Side gauge bars (zero blurry text)
      { tag: 'rect', attrs: { x: 44, y: 24, width: 9, height: 16, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46.5, y1: 28, x2: 50.5, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 32, x2: 50.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 36, x2: 50.5, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'building-inspection',
    index: 30,
    name: 'Building Inspection',
    category: 'Safety & Inspection',
    keywords: ['home inspection', 'checklist', 'magnifying glass', 'audit', 'building'],
    fixSummary: 'Balanced house silhouette inside inspection magnifying glass beside 3-item clipboard.',
    primitives: [
      // Checklist clipboard right
      { tag: 'rect', attrs: { x: 32, y: 13, width: 20, height: 29, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 10.5, width: 8, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '35,22 36.8,23.8 40,20.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22.5, x2: 49, y2: 22.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,28.5 36.8,30.3 40,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 29, x2: 49, y2: 29 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,35 36.8,36.8 40,33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 35.5, x2: 49, y2: 35.5 }, role: 'stroke' },
      // Magnifying glass + house left
      { tag: 'line', attrs: { x1: 34, y1: 39, x2: 47, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 29, r: 12 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,20 15,27 17,27 17,36 31,36 31,27 33,27' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 30, width: 4, height: 6 }, role: 'surface' },
    ],
  },
  {
    id: 'equipment-maintenance',
    index: 31,
    name: 'Equipment Maintenance',
    category: 'Heavy Equipment',
    keywords: ['machinery repair', 'wrench', 'gears', 'excavator arm', 'service'],
    fixSummary: 'Constructed symmetrical gears via gearPath alongside excavator bucket arm and diagonal wrench.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(33, 18, 7, 4.7, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 18, r: 2.3 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(46, 20, 5.5, 3.7, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 20, r: 1.8 }, role: 'surface' },
      // Excavator arm left
      { tag: 'rect', attrs: { x: 11, y: 42, width: 17, height: 8, rx: 4 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,42 23,23 27,25 22,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '23,23 32,33 29,36 21,26' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 33 L35 34 L34 41 L28 39 Z' }, role: 'surface' },
      // Wrench bottom-right
      { tag: 'path', attrs: { d: 'M46 31 A5.5 5.5 0 0 0 38.5 38 L31 46.5 L34.5 50 L42 41.5 A5.5 5.5 0 0 0 49.5 34.5 L46 37.5 L43.5 35 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'floor-plan',
    index: 32,
    name: 'Floor Plan',
    category: 'Design & Planning',
    keywords: ['layout', 'dimensions', 'rooms', 'walls', 'interior'],
    fixSummary: 'Removed redundant 20 dimension numerals and refined room walls, door swing, and outer measure ticks.',
    primitives: [
      // Outer dimension guides
      { tag: 'line', attrs: { x1: 16, y1: 11, x2: 48, y2: 11 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 53, x2: 48, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 16, x2: 11, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 16, x2: 53, y2: 48 }, role: 'stroke' },
      // Room floor plan walls
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 33, x2: 26, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 33, x2: 48, y2: 33 }, role: 'stroke' },
      // Door swing arc
      { tag: 'path', attrs: { d: 'M26 33 A7 7 0 0 0 33 40' }, role: 'stroke' },
    ],
  },
  {
    id: 'electrical-installation',
    index: 33,
    name: 'Electrical Installation',
    category: 'MEP & Systems',
    keywords: ['wiring', 'high voltage', 'breaker box', 'pliers', 'power'],
    fixSummary: 'Cleaned electrical panel LCD readout and balanced twin lightning bolts, wire spool, and pliers.',
    primitives: [
      // Twin lightning bolts top-left
      { tag: 'polygon', attrs: { points: '17,11 12,21 16,21 14,30 22,19 18,19' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,11 24,21 28,21 26,30 34,19 30,19' }, role: 'accent' },
      // Insulated pliers top-right
      { tag: 'path', attrs: { d: 'M43 11 L45 19 L49 30 M47 11 L46 19 L42 30' }, role: 'stroke' },
      // Wire spool bottom-left
      { tag: 'rect', attrs: { x: 13, y: 34, width: 18, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 37, width: 14, height: 11 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 40.5, x2: 29, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 44.5, x2: 29, y2: 44.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 13, y: 48, width: 18, height: 3, rx: 0.8 }, role: 'accent' },
      // Breaker panel bottom-right
      { tag: 'rect', attrs: { x: 37, y: 33, width: 15, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 36, width: 9, height: 5, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 40, y1: 45, x2: 49, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'plumbing-system',
    index: 34,
    name: 'Plumbing System',
    category: 'MEP & Systems',
    keywords: ['pipes', 'valve', 'waterworks', 'fittings', 'droplets'],
    fixSummary: 'Symmetrized flanged elbow-and-tee pipework with overhead gate valve wheel and water droplets.',
    primitives: [
      // Gate valve wheel top
      { tag: 'line', attrs: { x1: 34, y1: 15, x2: 34, y2: 23 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 12, width: 18, height: 3.5, rx: 1.5 }, role: 'accent' },
      // Pipe assembly
      { tag: 'path', attrs: { d: 'M15 39 V27 A4 4 0 0 1 19 23 H45 A4 4 0 0 1 49 27 V39 H41 V30 H23 V39 Z' }, role: 'accent' },
      // Pipe flanges
      { tag: 'rect', attrs: { x: 13, y: 37, width: 12, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 37, width: 12, height: 4, rx: 1 }, role: 'surface' },
      // Water droplets
      { tag: 'path', attrs: { d: 'M19 44 C19 44 22.5 48 22.5 50.5 A3.5 3.5 0 1 1 15.5 50.5 C15.5 48 19 44 19 44 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M45 44 C45 44 48.5 48 48.5 50.5 A3.5 3.5 0 1 1 41.5 50.5 C41.5 48 45 44 45 44 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'hvac-system',
    index: 35,
    name: 'HVAC System',
    category: 'MEP & Systems',
    keywords: ['air conditioning', 'condenser', 'split unit', 'ventilation', 'cooling'],
    fixSummary: 'Balanced outdoor condenser fan unit paired with split wall AC unit and three airflow arrows.',
    primitives: [
      // Split wall AC unit top-right
      { tag: 'rect', attrs: { x: 27, y: 12, width: 26, height: 12, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 19.5, width: 20, height: 3, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 15.5, x2: 50, y2: 15.5 }, role: 'stroke' },
      // Condenser box bottom-left
      { tag: 'rect', attrs: { x: 10, y: 27, width: 24, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 39, r: 8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 39, r: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 39, x2: 30, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 31, x2: 22, y2: 47 }, role: 'stroke' },
      // 3 Airflow arrows bottom-right
      { tag: 'line', attrs: { x1: 40, y1: 48, x2: 40, y2: 31 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37.5,33.5 40,31 42.5,33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 48, x2: 46, y2: 31 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43.5,33.5 46,31 48.5,33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 48, x2: 52, y2: 31 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '49.5,33.5 52,31 54.5,33.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'construction-report',
    index: 36,
    name: 'Construction Report',
    category: 'Design & Planning',
    keywords: ['progress report', 'charts', 'clipboard', 'audit', 'metrics'],
    fixSummary: 'Aligned clipboard report featuring pie chart, ascending bars, and ribbon seal emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 32, height: 40, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 9.5, width: 12, height: 5, rx: 1 }, role: 'accent' },
      // Pie chart top-left
      { tag: 'circle', attrs: { cx: 23, cy: 23, r: 5.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23 23 V17.5 A5.5 5.5 0 0 1 28.5 23 Z' }, role: 'surface' },
      // Bars top-right
      { tag: 'rect', attrs: { x: 32, y: 24, width: 2.8, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 21, width: 2.8, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 18, width: 2.8, height: 11 }, role: 'accent' },
      // Report lines
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 36, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 40, x2: 33, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 45, x2: 30, y2: 45 }, role: 'stroke' },
      // Certification seal bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 42, r: 6.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '42,42 44,44 48,40' }, role: 'stroke' },
    ],
  },
  {
    id: 'site-management',
    index: 37,
    name: 'Site Management',
    category: 'Safety & Inspection',
    keywords: ['project manager', 'supervisor', 'crane', 'megaphone', 'gears'],
    fixSummary: 'Balanced hard-hat site manager silhouette with gearPath cogwheels, crane jib, and megaphone.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(17, 17, 6, 4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 17, r: 2 }, role: 'surface' },
      // Crane boom top-right
      { tag: 'line', attrs: { x1: 28, y1: 15, x2: 52, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 10, x2: 46, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 15, x2: 35, y2: 24 }, role: 'stroke' },
      // Site manager portrait
      { tag: 'path', attrs: { d: 'M15 31 C15 25 19 21 24 21 C29 21 33 25 33 31 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 31, x2: 35, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 35, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 51 C13 43 35 43 36 51 Z' }, role: 'accent' },
      // Megaphone bottom-right
      { tag: 'polygon', attrs: { points: '37,35 50,28 50,43 37,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,40 42,40 43,46 40,46' }, role: 'accent' },
    ],
  },
  {
    id: 'engineering-tools',
    index: 38,
    name: 'Engineering Tools',
    category: 'Design & Planning',
    keywords: ['wrench', 'ruler', 'tools', 'drafting', 'hardware'],
    fixSummary: 'Symmetrically crossed diagonal mechanical wrench over graduated straightedge scale.',
    primitives: [
      // Diagonal ruler top-left to bottom-right
      { tag: 'rect', attrs: { x: 27, y: 9, width: 9, height: 46, rx: 1, transform: 'rotate(-45 31.5 32)' }, role: 'surface' },
      // Crossed mechanical wrench bottom-left to top-right
      { tag: 'path', attrs: { d: 'M46 14 A6.5 6.5 0 0 0 38 22 L17 43 A5 5 0 1 0 23 49 L44 28 A6.5 6.5 0 0 0 51 19 L46 23 L42 19 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 46, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'building-automation',
    index: 39,
    name: 'Building Automation',
    category: 'MEP & Systems',
    keywords: ['smart building', 'bms', 'iot', 'wifi', 'gears'],
    fixSummary: 'Aligned smart twin office towers under Wi-Fi arcs flanked by gearPath automation wheels.',
    primitives: [
      // Wi-Fi arcs top
      { tag: 'path', attrs: { d: 'M25 18 A10 10 0 0 1 39 18' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 21.5 A6 6 0 0 1 36 21.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 24.5, r: 1.4 }, role: 'solid' },
      // Twin automation gears
      { tag: 'path', attrs: { d: gearPath(15, 21, 5.5, 3.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 21, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(49, 21, 5.5, 3.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 21, r: 1.8 }, role: 'surface' },
      // Twin buildings
      { tag: 'rect', attrs: { x: 13, y: 31, width: 13, height: 22, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 15, height: 26, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 35, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20.5, y: 35, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 41, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20.5, y: 41, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 31, width: 3.5, height: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34.5, y: 31, width: 3.5, height: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 37, width: 3.5, height: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34.5, y: 37, width: 3.5, height: 3.5 }, role: 'surface' },
      // Smart control tablet bottom-right
      { tag: 'rect', attrs: { x: 43, y: 35, width: 11, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 48, r: 2.2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45.5, y1: 39, x2: 51.5, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'infrastructure-development',
    index: 40,
    name: 'Infrastructure Development',
    category: 'Site & Structure',
    keywords: ['civil works', 'suspension bridge', 'highway', 'roads', 'urban'],
    fixSummary: 'Balanced cable-stayed suspension bridge silhouette behind curving multi-lane highway.',
    primitives: [
      // Suspension bridge tower & cables
      { tag: 'line', attrs: { x1: 18, y1: 12, x2: 18, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 12, x2: 24, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 15, x2: 25, y2: 15 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10 31 Q15 27 18 14 Q29 29 53 26' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 15, x2: 36, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 18, x2: 45, y2: 28 }, role: 'stroke' },
      // Curving highway bottom
      { tag: 'path', attrs: { d: 'M10 34 Q32 34 54 44 V53 Q32 42 10 42 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 38 Q32 38 52 48.5', 'stroke-dasharray': '3.5 2.5' }, role: 'stroke' },
      // Streetlamps
      { tag: 'line', attrs: { x1: 16, y1: 43, x2: 16, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 42, r: 1.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 46, x2: 42, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 42, cy: 45, r: 1.8 }, role: 'surface' },
    ],
  },
];
