import { IconDefinition } from '../types/icon';
import { gearPath, sparklePath } from './svgGeometry';

export const ENERGY_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'grid-connection',
    index: 21,
    name: 'Grid Connection',
    category: 'Storage & Grids',
    keywords: ['feed-in', 'plug', 'pylon', 'net metering', 'utility'],
    fixSummary: 'Aligned electric plug cable smoothly connecting into the steel transmission tower.',
    primitives: [
      // Plug left
      { tag: 'line', attrs: { x1: 15, y1: 17, x2: 15, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 17, x2: 23, y2: 23 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 23 H26 V32 C26 36 22.5 39 19 39 C15.5 39 12 36 12 32 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,26.5 17,31 19.5,31 18.5,35 21.5,30 19,30' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M19 39 V48 A4 4 0 0 0 27 48 V36 H36' }, role: 'stroke' },
      // Tower right
      { tag: 'polygon', attrs: { points: '41,14 47,14 51,51 37,51' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 21, x2: 53, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 29, x2: 54, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 51, x2: 50, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 51, x2: 38, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 51, x2: 54, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'energy-efficiency',
    index: 22,
    name: 'Energy Efficiency',
    category: 'Efficiency & Maintenance',
    keywords: ['rating', 'green home', 'a+++', 'eco efficiency', 'leaf'],
    fixSummary: 'Converted font-dependent "A+++" text inside the efficiency badge to pure geometric vector glyphs.',
    primitives: [
      // Leaf backdrop
      { tag: 'path', attrs: { d: 'M14 49 C12 31 20 18 33 13 C39 24 41 37 31 48 C25 51 17 51 14 49 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 23, x2: 20, y2: 49 }, role: 'stroke' },
      // Home inside leaf
      { tag: 'polygon', attrs: { points: '17,37 26,29 35,37' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 37, width: 12, height: 11 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 42, width: 4, height: 6 }, role: 'accent' },
      // A+ circular badge top-right
      { tag: 'circle', attrs: { cx: 45, cy: 20, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 20, r: 7 }, role: 'surface' },
      // Vector A+
      { tag: 'polyline', attrs: { points: '39.5,23 42,16.5 44.5,23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 21, x2: 43.5, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48.5, y1: 17.5, x2: 48.5, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.2, y1: 19.7, x2: 50.8, y2: 19.7 }, role: 'stroke' },
    ],
  },
  {
    id: 'power-generation',
    index: 23,
    name: 'Power Generation',
    category: 'Generation & Hydro',
    keywords: ['turbine wheel', 'generator', 'rotor', 'hydro', 'cycle'],
    fixSummary: 'Symmetrized 8 curved turbine blades around the central lightning seal and outer circulation ring.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 24 A20 20 0 0 1 48 18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,14 48,18 44,19.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 39 A20 20 0 0 1 16 45' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '19.5,49 16,45 20,43.5' }, role: 'stroke' },
      // Turbine wheel
      { tag: 'path', attrs: { d: gearPath(32, 32, 13.5, 9.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 6.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '33,28 30,32.5 32.5,32.5 31,36.5 34.5,31.5 32,31.5' }, role: 'accent' },
    ],
  },
  {
    id: 'energy-audit',
    index: 24,
    name: 'Energy Audit',
    category: 'Efficiency & Maintenance',
    keywords: ['home inspection', 'clipboard', 'audit', 'efficiency check', 'checklist'],
    fixSummary: 'Aligned clipboard checkmarks, home header, and overlapping inspection lens.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 13, width: 32, height: 39, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 17, width: 25, height: 31, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 10, width: 12, height: 6, rx: 1.5 }, role: 'accent' },
      // Mini house inside clipboard
      { tag: 'path', attrs: { d: 'M27 25 L32.5 20 L38 25 V30 H27 Z' }, role: 'accent' },
      // Checklist
      { tag: 'polyline', attrs: { points: '20,25 21.5,26.5 24,23.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,34 21.5,35.5 24,32.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 34.5, x2: 35, y2: 34.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,42 21.5,43.5 24,40.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 42.5, x2: 33, y2: 42.5 }, role: 'stroke' },
      // Magnifier bottom-right
      { tag: 'line', attrs: { x1: 48, y1: 46, x2: 54, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 42, cy: 40, r: 8.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 40.5 L42 36.5 L46 40.5 V44 H38 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'solar-maintenance',
    index: 25,
    name: 'Solar Maintenance',
    category: 'Efficiency & Maintenance',
    keywords: ['repair', 'wrench', 'screwdriver', 'solar service', 'tools'],
    fixSummary: 'Aligned solar panel stand alongside precision wrench and screwdriver tools.',
    primitives: [
      { tag: 'polygon', attrs: { points: '13,22 36,22 33,40 10,40' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 11.5, y1: 31, x2: 34.5, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 22, x2: 21.5, y2: 40 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 40, width: 5, height: 10 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 13, y1: 50, x2: 30, y2: 50 }, role: 'stroke' },
      // Wrench
      { tag: 'path', attrs: { d: 'M40 14 A4.5 4.5 0 0 0 36 21 V48 A2 2 0 0 0 40 48 V21 A4.5 4.5 0 0 0 40 14 Z' }, role: 'surface' },
      // Screwdriver
      { tag: 'line', attrs: { x1: 49, y1: 15, x2: 49, y2: 33 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 46, y: 33, width: 6, height: 17, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'battery-management',
    index: 26,
    name: 'Battery Management',
    category: 'Monitoring & AI',
    keywords: ['bms', 'microchip', 'circuit', 'smart battery', 'controller'],
    fixSummary: 'Connected battery PCB traces cleanly to the symmetrical BMS microchip pins.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 10, width: 10, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 13.5, width: 26, height: 40, rx: 3 }, role: 'surface' },
      // Circuit traces left
      { tag: 'polyline', attrs: { points: '22,22 25,22 28,26 36,26' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 22, r: 1.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '22,30 27,30 30,33 36,33' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 30, r: 1.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '22,38 25,38 28,41 36,41' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 38, r: 1.5 }, role: 'accent' },
      // Microchip right
      { tag: 'rect', attrs: { x: 37, y: 24, width: 14, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 27.5, width: 7, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41, y1: 21, x2: 41, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 21, x2: 47, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 42, x2: 41, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 42, x2: 47, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 29, x2: 54, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 37, x2: 54, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'energy-dashboard',
    index: 27,
    name: 'Energy Dashboard',
    category: 'Monitoring & AI',
    keywords: ['analytics ui', 'gauges', 'bar chart', 'dashboard', 'telemetry'],
    fixSummary: 'Aligned tachometer gauge, load bars, and secondary meter panel inside the dashboard window.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 12, width: 46, height: 40, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M9 15 A3 3 0 0 1 12 12 H52 A3 3 0 0 1 55 15 V19 H9 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1 }, role: 'surface' },
      // Gauge left
      { tag: 'path', attrs: { d: 'M14 33 A9 9 0 0 1 32 33' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 33, x2: 27, y2: 27 }, role: 'stroke' },
      // Bars bottom-left
      { tag: 'rect', attrs: { x: 14, y: 43, width: 3, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 40, width: 3, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 42, width: 3, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 38, width: 3, height: 10 }, role: 'accent' },
      // Right mini gauge + lines
      { tag: 'path', attrs: { d: 'M37 33 A7 7 0 0 1 51 33' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 33, x2: 47, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 40, x2: 50, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 45, x2: 47, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-electricity',
    index: 28,
    name: 'Smart Electricity',
    category: 'Monitoring & AI',
    keywords: ['smart bulb', 'chip', 'intelligent lighting', 'iot energy', 'idea'],
    fixSummary: 'Centered IoT microchip inside the radiating bulb with clean screw base.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 9, x2: 32, y2: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 15, x2: 19, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 15, x2: 45, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 28, x2: 16, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 28, x2: 48, y2: 28 }, role: 'stroke' },
      // Bulb outline
      { tag: 'path', attrs: { d: 'M21 28 A11 11 0 1 1 43 28 C43 33 39 36 39 41 H25 C25 36 21 33 21 28 Z' }, role: 'surface' },
      // Chip inside
      { tag: 'rect', attrs: { x: 27.5, y: 23.5, width: 9, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 20.5, x2: 30, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 20.5, x2: 34, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32.5, x2: 30, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 32.5, x2: 34, y2: 35.5 }, role: 'stroke' },
      // Screw base
      { tag: 'rect', attrs: { x: 26, y: 41, width: 12, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 45, width: 10, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M29 49 H35 A3 3 0 0 1 29 49 Z' }, role: 'solid' },
    ],
  },
  {
    id: 'microgrid',
    index: 29,
    name: 'Microgrid',
    category: 'Storage & Grids',
    keywords: ['local grid', 'distributed energy', 'community solar', 'wind', 'network'],
    fixSummary: 'Balanced 4 solar houses and wind generator connected via orthogonal microgrid buses.',
    primitives: [
      // Bus lines
      { tag: 'line', attrs: { x1: 17, y1: 24, x2: 17, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 24, x2: 47, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 32, x2: 47, y2: 32 }, role: 'stroke' },
      // Top-left house
      { tag: 'path', attrs: { d: 'M11 16 L17 11 L23 16 V24 H11 Z' }, role: 'accent' },
      // Top-right wind turbine
      { tag: 'line', attrs: { x1: 47, y1: 16, x2: 47, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 16, x2: 47, y2: 10 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 16, x2: 41, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 16, x2: 53, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 16, r: 1.5 }, role: 'surface' },
      // Center solar home
      { tag: 'path', attrs: { d: 'M26 28 L32 23 L38 28 V36 H26 Z' }, role: 'surface' },
      // Bottom-left house
      { tag: 'path', attrs: { d: 'M11 45 L17 40 L23 45 V53 H11 Z' }, role: 'accent' },
      // Bottom-right house
      { tag: 'path', attrs: { d: 'M41 45 L47 40 L53 45 V53 H41 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'power-converter',
    index: 30,
    name: 'Power Converter',
    category: 'Storage & Grids',
    keywords: ['ac to dc', 'rectifier', 'transformer', 'inverter box'],
    fixSummary: 'Converted font-dependent "AC" and "DC" labels to pure crisp vector geometry inside the diagonal converter block.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 32, rx: 3 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '48,16 48,48 16,48' }, role: 'accent' },
      // Vector AC top-left
      { tag: 'polyline', attrs: { points: '20,27 22,20.5 24,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20.8, y1: 25, x2: 23.2, y2: 25 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 21.5 A2.5 3.2 0 1 0 30 26' }, role: 'stroke' },
      // Vector DC bottom-right
      { tag: 'path', attrs: { d: 'M33 36.5 V43 H35.5 A2.8 3.2 0 0 0 35.5 36.5 Z' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44.5 37.5 A2.5 3.2 0 1 0 44.5 42' }, role: 'stroke' },
      // Arrows left and right
      { tag: 'line', attrs: { x1: 9, y1: 22, x2: 16, y2: 22 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13,19.5 16,22 13,24.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 22, x2: 55, y2: 22 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '52,19.5 55,22 52,24.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 42, x2: 16, y2: 42 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '12,39.5 9,42 12,44.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49.5 38.5 Q51.5 36.5 53.5 38.5 T56 38.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49.5, y1: 43, x2: 55.5, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'solar-farm',
    index: 31,
    name: 'Solar Farm',
    category: 'Solar & Wind',
    keywords: ['utility solar', 'solar park', 'arrays', 'hills', 'sunlight'],
    fixSummary: 'Balanced staggered solar rows across rolling terrain below the radiating top-right sun.',
    primitives: [
      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 48, y1: 9.5, x2: 48, y2: 11 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 21, x2: 48, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.5, y1: 16, x2: 43, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 16, x2: 54.5, y2: 16 }, role: 'stroke' },
      // Solar panels
      { tag: 'polygon', attrs: { points: '15,20 34,20 31,29 12,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '10,33 32,33 29,43 7,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '35,28 53,28 50,37 32,37' }, role: 'accent' },
      // Rolling hills
      { tag: 'path', attrs: { d: 'M9 49 Q25 41 42 48 T55 46 V53 H9 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M9 51 Q30 45 55 51' }, role: 'stroke' },
    ],
  },
  {
    id: 'energy-storage-unit',
    index: 32,
    name: 'Energy Storage Unit',
    category: 'Storage & Grids',
    keywords: ['bess', 'battery container', 'grid battery', 'module', 'power unit'],
    fixSummary: 'Symmetrized grid-scale battery enclosure fins, top terminals, and central energy bolt.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 8, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 14, width: 8, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 17.5, width: 44, height: 33, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 23, x2: 16, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 21, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 23, x2: 43, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 23, x2: 48, y2: 45 }, role: 'stroke' },
      // Center lightning badge
      { tag: 'rect', attrs: { x: 26, y: 23, width: 12, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '33,26 28.5,33.5 32,33.5 30.5,41 35.5,32 32,32' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 8, y1: 50.5, x2: 56, y2: 50.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'turbine-maintenance',
    index: 33,
    name: 'Turbine Maintenance',
    category: 'Efficiency & Maintenance',
    keywords: ['wind technician', 'service', 'gear', 'engineer', 'wind repair'],
    fixSummary: 'Aligned wind turbine, hard-hat technician, and precision gear emblem.',
    primitives: [
      // Turbine left
      { tag: 'polygon', attrs: { points: '21,29 24,29 25.5,52 19.5,52' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22.5, y1: 28, x2: 22.5, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.5, y1: 28, x2: 11, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.5, y1: 28, x2: 34, y2: 36 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 28, r: 2.2 }, role: 'surface' },
      // Gear top-right
      { tag: 'path', attrs: { d: gearPath(40, 18, 7.5, 5.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 18, r: 2.5 }, role: 'surface' },
      // Technician bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 36, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40.5 34.5 A4.5 4.5 0 0 1 49.5 34.5 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 52 C36 43 54 43 54 52 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'electricity-transmission',
    index: 34,
    name: 'Electricity Transmission',
    category: 'Storage & Grids',
    keywords: ['power transfer', 'high voltage', 'towers', 'arrow', 'grid transfer'],
    fixSummary: 'Matched symmetrical transmission towers flanking the directional electricity transfer arrow.',
    primitives: [
      // Left tower
      { tag: 'polygon', attrs: { points: '17,13 23,13 26,51 14,51' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 30, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 28, x2: 31, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 51, x2: 26, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 51, x2: 14, y2: 37 }, role: 'stroke' },
      // Right tower
      { tag: 'polygon', attrs: { points: '41,13 47,13 50,51 38,51' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 34, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 28, x2: 55, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 51, x2: 50, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 51, x2: 38, y2: 37 }, role: 'stroke' },
      // Transfer arrow
      { tag: 'path', attrs: { d: 'M27 31 H34 V28.5 L39 33 L34 37.5 V35 H27 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 51, x2: 54, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'clean-energy',
    index: 35,
    name: 'Clean Energy',
    category: 'Efficiency & Maintenance',
    keywords: ['green power', 'leaf', 'bolt', 'gear', 'eco energy'],
    fixSummary: 'Aligned eco leaf, crisp lightning bolt, twin 4-point sparkles, and precision gear.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 48 C11 33 17 20 27 14 C34 23 35 35 28 45 C23 49 17 50 14 48 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 22, x2: 19, y2: 47 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '41,12 37,20 40.5,20 39,26 44,17.5 40.5,17.5' }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(34, 15, 3) }, role: 'surface' },
      { tag: 'path', attrs: { d: sparklePath(49, 22, 3) }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(41, 41, 10.5, 7.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 41, r: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'power-station',
    index: 36,
    name: 'Power Station',
    category: 'Generation & Hydro',
    keywords: ['plant', 'chimneys', 'power grid', 'station', 'electricity'],
    fixSummary: 'Aligned factory power plant silhouette with twin smokestacks and foreground lightning shield.',
    primitives: [
      // Smokestacks + steam
      { tag: 'path', attrs: { d: 'M17 17 C19 14 23 14 25 11' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 15 C31 12 35 12 38 9' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '15,21 20,21 21,36 14,36' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,18 31,18 32,36 24,36' }, role: 'surface' },
      // Station hall
      { tag: 'rect', attrs: { x: 11, y: 36, width: 28, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 40, width: 4, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 40, width: 4, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 40, width: 4, height: 4 }, role: 'surface' },
      // Lightning shield right
      { tag: 'path', attrs: { d: 'M37 31 H52 V45 L44.5 52 L37 45 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '45.5,34 42,41 44.8,41 43.5,47 47.5,39.5 44.8,39.5' }, role: 'accent' },
    ],
  },
  {
    id: 'energy-forecasting',
    index: 37,
    name: 'Energy Forecasting',
    category: 'Monitoring & AI',
    keywords: ['solar prediction', 'weather', 'cloud', 'trend chart', 'forecast'],
    fixSummary: 'Aligned weather sun-cloud prediction icon cleanly above the rising area chart.',
    primitives: [
      // Axes
      { tag: 'polyline', attrs: { points: '11,13 11,51 54,51' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 17, x2: 27, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 21, x2: 24, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 21, y2: 25 }, role: 'stroke' },
      // Sun + cloud
      { tag: 'circle', attrs: { cx: 39, cy: 17, r: 4.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 25 A4 4 0 0 1 39 20 A5 5 0 0 1 48 21 A3.5 3.5 0 0 1 49 28 H34 A3 3 0 0 1 34 25 Z' }, role: 'surface' },
      // Area chart + trend arrow
      { tag: 'polygon', attrs: { points: '15,51 22,42 30,45 38,37 49,40 49,51' }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '15,47 22,38 30,41 39,33 49,33' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45.5,30 49,33 45.5,36' }, role: 'stroke' },
    ],
  },
  {
    id: 'energy-optimization',
    index: 38,
    name: 'Energy Optimization',
    category: 'Efficiency & Maintenance',
    keywords: ['gears', 'efficiency', 'tuning', 'up arrow', 'leaf'],
    fixSummary: 'Aligned twin precision gears alongside the upward optimization arrow and eco leaf.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(22, 22, 10, 7.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 22, r: 3.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(28, 42, 9.5, 6.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 42, r: 3.5 }, role: 'surface' },
      // Upward optimization arrow
      { tag: 'path', attrs: { d: 'M43 13 L51 21 H46.5 V35 H39.5 V21 H35 Z' }, role: 'accent' },
      // Eco leaf bottom-right
      { tag: 'path', attrs: { d: 'M37 49 C37 40 45 36 52 37 C52 45 45 50 37 49 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 47, y1: 41, x2: 39, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'renewable-monitoring',
    index: 39,
    name: 'Renewable Monitoring',
    category: 'Monitoring & AI',
    keywords: ['audit dashboard', 'wind inspect', 'solar telemetry', 'magnifier'],
    fixSummary: 'Centered sun metric readout on the dashboard behind the inspecting wind-turbine magnifier.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 14, width: 38, height: 32, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 9, y1: 20, x2: 47, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 19, cy: 28, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 38, x2: 26, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 23, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 25, x2: 42, y2: 25 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28,31 33,28 38,31 43,27' }, role: 'stroke' },
      // Magnifier bottom-right
      { tag: 'line', attrs: { x1: 46, y1: 44, x2: 54, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 38, r: 9.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 37, x2: 39, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 37, x2: 39, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 37, x2: 34.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 37, x2: 43.5, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'sustainable-power',
    index: 40,
    name: 'Sustainable Power',
    category: 'Efficiency & Maintenance',
    keywords: ['earth', 'eco globe', 'sustainability', 'green planet', 'hands'],
    fixSummary: 'Symmetrized open hands cradling the eco-globe wrapped with a crisp leaf.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 12.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M26 24 C29 22 35 23 37 27 C34 30 28 31 26 24 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 27 C21 18 28 13 35 14 C33 21 27 26 21 27 Z' }, role: 'accent' },
      // Cradling hands
      { tag: 'path', attrs: { d: 'M12 29 V41 C12 46 18 51 27 52 L25 46 C20 45 17 42 17 38 V30 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M52 29 V41 C52 46 46 51 37 52 L39 46 C44 45 47 42 47 38 V30 Z' }, role: 'accent' },
    ],
  },
];
