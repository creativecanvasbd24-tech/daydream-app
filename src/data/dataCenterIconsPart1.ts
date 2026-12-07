import { IconDefinition } from '../types/icon';

function fanBlades(cx: number, cy: number, rIn: number, rOut: number, count: number): string[] {
  const paths: string[] = [];
  for (let i = 0; i < count; i++) {
    const a0 = ((i * 360) / count - 90) * (Math.PI / 180);
    const a1 = a0 + 0.55;
    const a2 = a0 + 1.05;
    const x0 = Math.round((cx + rIn * Math.cos(a0)) * 10) / 10;
    const y0 = Math.round((cy + rIn * Math.sin(a0)) * 10) / 10;
    const x1 = Math.round((cx + rOut * Math.cos(a1)) * 10) / 10;
    const y1 = Math.round((cy + rOut * Math.sin(a1)) * 10) / 10;
    const x2 = Math.round((cx + rOut * Math.cos(a2)) * 10) / 10;
    const y2 = Math.round((cy + rOut * Math.sin(a2)) * 10) / 10;
    const x3 = Math.round((cx + rIn * Math.cos(a2 - 0.15)) * 10) / 10;
    const y3 = Math.round((cy + rIn * Math.sin(a2 - 0.15)) * 10) / 10;
    const cx1 = Math.round((cx + (rIn + rOut) * 0.55 * Math.cos(a0 + 0.15)) * 10) / 10;
    const cy1 = Math.round((cy + (rIn + rOut) * 0.55 * Math.sin(a0 + 0.15)) * 10) / 10;
    paths.push(`M${x0} ${y0} Q${cx1} ${cy1} ${x1} ${y1} A${rOut} ${rOut} 0 0 1 ${x2} ${y2} Q${cx1} ${cy1} ${x3} ${y3} Z`);
  }
  return paths;
}

const coolingBlades = fanBlades(32, 32, 5.5, 16, 5);

export const DATA_CENTER_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'server-rack',
    index: 1,
    name: 'Server Rack',
    category: 'Servers & Hardware',
    keywords: ['42u', 'cabinet', 'rack', 'datacenter', 'chassis'],
    fixSummary: 'Aligned upright server rack chassis with three LED blade units and perforated ventilation mesh.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 9, width: 30, height: 43, rx: 2 }, role: 'accent' },
      // Feet
      { tag: 'rect', attrs: { x: 19, y: 52, width: 4, height: 3, rx: 0.5 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 41, y: 52, width: 4, height: 3, rx: 0.5 }, role: 'solid' },
      // 3 Server blades
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 19, width: 24, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 26, width: 24, height: 5.5, rx: 0.8 }, role: 'surface' },
      // Indicators
      { tag: 'line', attrs: { x1: 23, y1: 14.75, x2: 33, y2: 14.75 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38, cy: 14.75, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 14.75, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 23, y1: 21.75, x2: 33, y2: 21.75 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38, cy: 21.75, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 21.75, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 23, y1: 28.75, x2: 33, y2: 28.75 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38, cy: 28.75, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 28.75, r: 1 }, role: 'solid' },
      // Lower mesh panel
      { tag: 'rect', attrs: { x: 20, y: 34, width: 24, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 38, x2: 41, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 41.5, x2: 41, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 45, x2: 41, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'server-blade',
    index: 2,
    name: 'Server Blade',
    category: 'Servers & Hardware',
    keywords: ['1u server', 'rackmount', 'blade', 'compute', 'unit'],
    fixSummary: 'Centered 1U rack-mount server chassis with perspective top lid and balanced front drive bays.',
    primitives: [
      { tag: 'polygon', attrs: { points: '14,25 50,25 54,32 10,32' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 32, width: 44, height: 11, rx: 1.5 }, role: 'accent' },
      // Mounting ears
      { tag: 'circle', attrs: { cx: 12.5, cy: 37.5, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 51.5, cy: 37.5, r: 1 }, role: 'solid' },
      // Bezel drive & vent bays
      { tag: 'rect', attrs: { x: 16, y: 34.5, width: 17, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 37.5, x2: 30, y2: 37.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 34.5, width: 9, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 36, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 39.5, r: 1.1 }, role: 'surface' },
    ],
  },
  {
    id: 'network-switch',
    index: 3,
    name: 'Network Switch',
    category: 'Networking & Cabling',
    keywords: ['ethernet switch', 'ports', 'rj45', 'sfp', 'lan'],
    fixSummary: 'Aligned 12 RJ45 ports and 4 SFP uplink cages inside symmetrical rack-mount switch bezel.',
    primitives: [
      { tag: 'polygon', attrs: { points: '15,24 49,24 54,31 10,31' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 31, width: 44, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 12.5, cy: 37, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 51.5, cy: 37, r: 1 }, role: 'solid' },
      // 2x6 Ethernet ports
      { tag: 'rect', attrs: { x: 16, y: 33.5, width: 22, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 37, x2: 38, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.7, y1: 33.5, x2: 19.7, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.3, y1: 33.5, x2: 23.3, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 33.5, x2: 27, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.7, y1: 33.5, x2: 30.7, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.3, y1: 33.5, x2: 34.3, y2: 40.5 }, role: 'stroke' },
      // 4 SFP uplink cages
      { tag: 'rect', attrs: { x: 40.5, y: 33.5, width: 8, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44.5, y1: 33.5, x2: 44.5, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 37, x2: 48.5, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'router',
    index: 4,
    name: 'Router',
    category: 'Networking & Cabling',
    keywords: ['wireless router', 'gateway', 'wan', 'antennas', 'wifi'],
    fixSummary: 'Symmetrized dual antennas above enterprise router box with aligned front ports and status LEDs.',
    primitives: [
      // Dual antennas
      { tag: 'path', attrs: { d: 'M17 33 V15 A1.5 1.5 0 0 1 20 15 V33' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M44 33 V15 A1.5 1.5 0 0 1 47 15 V33' }, role: 'accent' },
      // Chassis
      { tag: 'rect', attrs: { x: 11, y: 33, width: 42, height: 15, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 48, width: 6, height: 3, rx: 0.8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 43, y: 48, width: 6, height: 3, rx: 0.8 }, role: 'solid' },
      // Inner panel & ports
      { tag: 'rect', attrs: { x: 14.5, y: 36.5, width: 35, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 38.5, width: 4.5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 38.5, width: 4.5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 38.5, width: 4.5, height: 4, rx: 0.6 }, role: 'accent' },
      // LEDs
      { tag: 'circle', attrs: { cx: 39, cy: 40.5, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42.5, cy: 40.5, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 46, cy: 40.5, r: 1.1 }, role: 'solid' },
    ],
  },
  {
    id: 'firewall-appliance',
    index: 5,
    name: 'Firewall Appliance',
    category: 'Security & Access',
    keywords: ['hardware firewall', 'utm', 'brick wall', 'shield', 'perimeter'],
    fixSummary: 'Aligned staggered brick masonry grid beneath rack bezel and overlapping protective shield.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 42, height: 33, rx: 2.5 }, role: 'accent' },
      // Top control strip
      { tag: 'rect', attrs: { x: 13.5, y: 17, width: 35, height: 6.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16.5, y1: 20.25, x2: 29, y2: 20.25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 20.25, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 40, cy: 20.25, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 44, cy: 20.25, r: 1.1 }, role: 'solid' },
      // Brick wall rows
      { tag: 'line', attrs: { x1: 10, y1: 30, x2: 52, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 38.5, x2: 52, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 23.5, x2: 24, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 23.5, x2: 38, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 30, x2: 17, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 30, x2: 31, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 38.5, x2: 24, y2: 47 }, role: 'stroke' },
      // Shield overlapping bottom right
      { tag: 'path', attrs: { d: 'M37 33 L46 29.5 L55 33 V40.5 C55 46.5 50.5 50.5 46 53 C41.5 50.5 37 46.5 37 40.5 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40.5 35 L46 32.8 L51.5 35 V40.2 C51.5 44.5 48.5 47.2 46 49 C43.5 47.2 40.5 44.5 40.5 40.2 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'storage-array',
    index: 6,
    name: 'Storage Array',
    category: 'Servers & Hardware',
    keywords: ['san', 'nas', 'jbod', 'hard drives', 'raid'],
    fixSummary: 'Normalized stray status tint dots into unified duotone across 8 symmetrical hot-swap drive bays.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 14, width: 46, height: 36, rx: 2 }, role: 'accent' },
      // Left 4 drive bays
      { tag: 'rect', attrs: { x: 14, y: 17.5, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 25.2, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 32.8, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 40.5, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      // Right 4 drive bays
      { tag: 'rect', attrs: { x: 33.5, y: 17.5, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 25.2, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 32.8, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 40.5, width: 16.5, height: 6, rx: 1 }, role: 'surface' },
      // Drive bay vents & status LEDs
      { tag: 'line', attrs: { x1: 16.5, y1: 20.5, x2: 24, y2: 20.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 20.5, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16.5, y1: 28.2, x2: 24, y2: 28.2 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 28.2, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16.5, y1: 35.8, x2: 24, y2: 35.8 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 35.8, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16.5, y1: 43.5, x2: 24, y2: 43.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 43.5, r: 1 }, role: 'solid' },

      { tag: 'line', attrs: { x1: 36, y1: 20.5, x2: 43.5, y2: 20.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 20.5, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 36, y1: 28.2, x2: 43.5, y2: 28.2 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 28.2, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 36, y1: 35.8, x2: 43.5, y2: 35.8 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 35.8, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 36, y1: 43.5, x2: 43.5, y2: 43.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 43.5, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'backup-server',
    index: 7,
    name: 'Backup Server',
    category: 'Servers & Hardware',
    keywords: ['tape drive', 'archive', 'backup', 'reels', 'recovery'],
    fixSummary: 'Symmetrized dual magnetic tape reels above centered sync loop and lower drive console.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 18, width: 34, height: 34, rx: 2 }, role: 'surface' },
      // Dual tape reels
      { tag: 'circle', attrs: { cx: 22, cy: 21, r: 10 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 21, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 21, r: 10 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 21, r: 3.5 }, role: 'surface' },
      // Sync loop arrows
      { tag: 'path', attrs: { d: 'M27.5 34 A5.5 5.5 0 0 1 36.5 34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34.5,34 37,34 37,31.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36.5 38.5 A5.5 5.5 0 0 1 27.5 38.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,38.5 27,38.5 27,41' }, role: 'stroke' },
      // Lower console
      { tag: 'rect', attrs: { x: 15, y: 44, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 48, r: 1.4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 48, x2: 44, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'data-center-cooling',
    index: 8,
    name: 'Data Center Cooling',
    category: 'Power & Cooling',
    keywords: ['hvac', 'crac', 'airflow', 'cooling unit', 'thermal'],
    fixSummary: 'Replaced unreadable LCD digits on cooling unit with crisp thermostat indicator bar and symmetrical airflow arrows.',
    primitives: [
      // Top intake airflow arrows
      { tag: 'path', attrs: { d: 'M21 18 Q21 13 24 10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '21,10 24,10 24,13' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 9 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,11.5 32,9 34.5,11.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 18 Q43 13 40 10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,13 40,10 43,10' }, role: 'stroke' },
      // HVAC unit
      { tag: 'rect', attrs: { x: 11, y: 21, width: 42, height: 22, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 27, x2: 37, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 37, y2: 31 }, role: 'stroke' },
      // Crisp thermostat display bar (no garbled digits)
      { tag: 'rect', attrs: { x: 40, y: 25, width: 9, height: 6.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42.5, y1: 28.25, x2: 46.5, y2: 28.25 }, role: 'stroke' },
      // Bottom exhaust louvers
      { tag: 'rect', attrs: { x: 14, y: 36, width: 36, height: 7 }, role: 'accent' },
      // Bottom cool airflow arrows
      { tag: 'path', attrs: { d: 'M21 46 Q21 51 18 54' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,51 18,54 21,54' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 55 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,52.5 32,55 34.5,52.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 46 Q43 51 46 54' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,54 46,54 46,51' }, role: 'stroke' },
    ],
  },
  {
    id: 'cooling-fan',
    index: 9,
    name: 'Cooling Fan',
    category: 'Power & Cooling',
    keywords: ['chassis fan', 'ventilation', 'airflow', 'blower', 'cooler'],
    fixSummary: 'Constructed exact 5-blade rotational-symmetric fan impeller inside square frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 10, width: 44, height: 44, rx: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 14.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 14.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 49.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 49.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 18 }, role: 'surface' },
      ...coolingBlades.map((d) => ({
        tag: 'path' as const,
        attrs: { d },
        role: 'accent' as const,
      })),
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2 }, role: 'solid' },
    ],
  },
  {
    id: 'power-distribution-unit',
    index: 10,
    name: 'Power Distribution Unit',
    category: 'Power & Cooling',
    keywords: ['pdu', 'power strip', 'outlets', 'surge', 'rack power'],
    fixSummary: 'Symmetrized 3-outlet PDU housing with clean meter gauge and dual looped power cords.',
    primitives: [
      // Top cord & plug
      { tag: 'path', attrs: { d: 'M18 15 H45 A4.5 4.5 0 0 1 45 24 H13 A4 4 0 0 0 13 32 H15' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 13, y: 12.5, width: 6, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 14, x2: 13, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 16, x2: 13, y2: 16 }, role: 'stroke' },
      // Bottom cord & plug
      { tag: 'path', attrs: { d: 'M49 32 H51 A4 4 0 0 1 51 40 H20 A4.5 4.5 0 0 0 20 49 H46' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 45, y: 46.5, width: 6, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 51, y1: 48, x2: 54, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 50, x2: 54, y2: 50 }, role: 'stroke' },
      // PDU bar
      { tag: 'rect', attrs: { x: 15, y: 26, width: 34, height: 12, rx: 2 }, role: 'accent' },
      // 3 Outlets
      { tag: 'rect', attrs: { x: 18, y: 29, width: 5.5, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25.2, y: 29, width: 5.5, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32.4, y: 29, width: 5.5, height: 6, rx: 0.8 }, role: 'surface' },
      // Meter gauge
      { tag: 'rect', attrs: { x: 39.5, y: 29, width: 7, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 33.5, x2: 45, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'ups-system',
    index: 11,
    name: 'UPS System',
    category: 'Power & Cooling',
    keywords: ['uninterruptible power', 'battery backup', 'ups', 'rack power', 'failover'],
    fixSummary: 'Aligned dual battery level meters, LCD status panel, and horizontal louver rows inside UPS cabinet.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 2.5 }, role: 'accent' },
      // Top display bays
      { tag: 'rect', attrs: { x: 17, y: 15.5, width: 12, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 17.5, width: 3, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 17.5, width: 3, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 15.5, width: 15, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 20.5, x2: 44, y2: 20.5 }, role: 'stroke' },
      // Louver bars
      { tag: 'line', attrs: { x1: 17, y1: 29.5, x2: 47, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 33.5, x2: 47, y2: 33.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 37.5, x2: 47, y2: 37.5 }, role: 'stroke' },
      // Bottom vent panel
      { tag: 'rect', attrs: { x: 17, y: 41.5, width: 30, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 45, x2: 27, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 45, x2: 44, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'fiber-optic-cable',
    index: 12,
    name: 'Fiber Optic Cable',
    category: 'Networking & Cabling',
    keywords: ['optical fiber', 'light', 'high speed', 'backbone', 'strand'],
    fixSummary: 'Balanced diagonal cable jacket emitting 5 cleanly spaced optical fiber strands and glowing end caps.',
    primitives: [
      { tag: 'polygon', attrs: { points: '10,46 27,29 35,37 18,54 10,54' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 31, x2: 42, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 32.5, x2: 47, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 51, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 35, x2: 52, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 30, x2: 36, y2: 13 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 13, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 14, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 16, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 51, cy: 20, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 52, cy: 26, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'network-port',
    index: 13,
    name: 'Network Port',
    category: 'Networking & Cabling',
    keywords: ['rj45 jack', 'wall port', 'socket', 'ethernet', 'keystone'],
    fixSummary: 'Normalized RJ45 contact pin tint to unified duotone and symmetrized stepped keystone socket.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 11, width: 42, height: 42, rx: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 15, width: 34, height: 34, rx: 3 }, role: 'accent' },
      // Keystone port silhouette
      { tag: 'path', attrs: { d: 'M19 20 H45 V38 H38 V43 H26 V38 H19 Z' }, role: 'surface' },
      // 6 Gold-style contact fingers in unified duotone
      { tag: 'line', attrs: { x1: 23, y1: 20, x2: 23, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.6, y1: 20, x2: 26.6, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.2, y1: 20, x2: 30.2, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33.8, y1: 20, x2: 33.8, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37.4, y1: 20, x2: 37.4, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 20, x2: 41, y2: 28 }, role: 'stroke' },
    ],
  },
  {
    id: 'ethernet-connector',
    index: 14,
    name: 'Ethernet Connector',
    category: 'Networking & Cabling',
    keywords: ['rj45 plug', 'cat6', 'patch cord', 'lan plug', 'crimped'],
    fixSummary: 'Symmetrized diagonal RJ45 modular plug boot, grip ribs, and top contact pins.',
    primitives: [
      // Cable cord bottom-left
      { tag: 'line', attrs: { x1: 11, y1: 53, x2: 21, y2: 43 }, role: 'stroke' },
      // Strain boot
      { tag: 'polygon', attrs: { points: '17,41 28,30 34,36 23,47' }, role: 'accent' },
      // Plug body
      { tag: 'polygon', attrs: { points: '28,30 43,15 49,21 34,36' }, role: 'surface' },
      // Transparent crystal head + contact pins
      { tag: 'polygon', attrs: { points: '40,18 47,11 53,17 46,24' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 13, x2: 48, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47.5, y1: 15.5, x2: 50.5, y2: 18.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'patch-panel',
    index: 15,
    name: 'Patch Panel',
    category: 'Networking & Cabling',
    keywords: ['structured cabling', 'ports', 'patch cords', 'rack panel', 'wiring'],
    fixSummary: 'Replaced tiny garbled port label text with clean geometric label bars and aligned 4 hanging patch cords.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 16, width: 46, height: 22, rx: 1.5 }, role: 'accent' },
      // Clean label bar strip (no garbled text)
      { tag: 'rect', attrs: { x: 14, y: 18.5, width: 36, height: 3, rx: 0.5 }, role: 'surface' },
      // 6 Ports
      { tag: 'rect', attrs: { x: 14, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20.2, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.4, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32.6, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.8, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 24, width: 5, height: 6, rx: 0.6 }, role: 'surface' },
      // 4 Patch cords dropping from ports 3-6
      { tag: 'line', attrs: { x1: 28.9, y1: 30, x2: 28.9, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.1, y1: 30, x2: 35.1, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.3, y1: 30, x2: 41.3, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47.5, y1: 30, x2: 47.5, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'server-monitoring',
    index: 16,
    name: 'Server Monitoring',
    category: 'Monitoring & Ops',
    keywords: ['telemetry', 'display', 'graphs', 'noc', 'uptime'],
    fixSummary: 'Aligned 3 stacked server blade panels on left with dual live telemetry charts inside monitor frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 15.5, width: 37, height: 25, rx: 1 }, role: 'surface' },
      // Monitor stand
      { tag: 'path', attrs: { d: 'M27 44 L25 51 H39 L37 44' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 51, x2: 43, y2: 51 }, role: 'stroke' },
      // Left 3 server blades
      { tag: 'rect', attrs: { x: 16, y: 18, width: 14, height: 5.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 25.25, width: 14, height: 5.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 32.5, width: 14, height: 5.5, rx: 0.8 }, role: 'accent' },
      // Right 2 line graph charts
      { tag: 'rect', attrs: { x: 32.5, y: 18, width: 15.5, height: 9.2, rx: 0.8 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '34,25 37,20.5 40,23.5 43.5,19.5 46.5,24' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 32.5, y: 29, width: 15.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '34,36 38,32.5 41.5,35 45,31.5 46.5,34' }, role: 'stroke' },
    ],
  },
  {
    id: 'rack-management',
    index: 17,
    name: 'Rack Management',
    category: 'Monitoring & Ops',
    keywords: ['audit', 'inventory', 'clipboard', 'dcim', 'rack report'],
    fixSummary: 'Balanced upright server rack behind bottom-right DCIM audit clipboard with pie and bar charts.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 10, width: 27, height: 42, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 13.5, width: 21, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 21.5, width: 21, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 29.5, width: 21, height: 6, rx: 0.8 }, role: 'surface' },
      // Overlapping report clipboard
      { tag: 'rect', attrs: { x: 31, y: 26, width: 21, height: 27, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 24, width: 9, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 35, r: 4 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '38,31 38,35 41.5,35' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 42.5, x2: 43, y2: 42.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 46, x2: 41, y2: 46 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 45, y: 40, width: 2.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48.5, y: 36, width: 2.5, height: 13 }, role: 'accent' },
    ],
  },
  {
    id: 'cable-management',
    index: 18,
    name: 'Cable Management',
    category: 'Networking & Cabling',
    keywords: ['wire organizer', 'd-rings', 'cable tray', 'harness', 'routing'],
    fixSummary: 'Symmetrized vertical cable trunk with paired left/right D-ring guides and bundled curved harnesses.',
    primitives: [
      // Vertical rails
      { tag: 'rect', attrs: { x: 14, y: 10, width: 4, height: 44, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 10, width: 4, height: 44, rx: 1 }, role: 'accent' },
      // Center vertical cable bundle
      { tag: 'rect', attrs: { x: 27, y: 10, width: 10, height: 44 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 10, x2: 30, y2: 54 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 10, x2: 34, y2: 54 }, role: 'stroke' },
      // Paired D-ring guides & branching cables
      { tag: 'path', attrs: { d: 'M18 17 H25 C28 17 29 20 29 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 17 H39 C36 17 35 20 35 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 32 H25 C28 32 29 35 29 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 32 H39 C36 32 35 35 35 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 46 H26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 46 H38' }, role: 'stroke' },
      // Cable tie collars
      { tag: 'rect', attrs: { x: 25, y: 26, width: 14, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 41, width: 14, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'data-center-access',
    index: 19,
    name: 'Data Center Access',
    category: 'Security & Access',
    keywords: ['keycard', 'keypad', 'server room door', 'physical security', 'entry'],
    fixSummary: 'Aligned secure server-room door flanked symmetrically by keypad terminal and keycard badge.',
    primitives: [
      // Door & frame
      { tag: 'rect', attrs: { x: 22, y: 10, width: 20, height: 43, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 13, width: 15, height: 40 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 3.5, height: 5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 33.5, x2: 36.5, y2: 33.5 }, role: 'stroke' },
      // Left keypad
      { tag: 'rect', attrs: { x: 9.5, y: 24, width: 9.5, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 26, width: 5.5, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 12.2, cy: 31.5, r: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14.25, cy: 31.5, r: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16.3, cy: 31.5, r: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 12.2, cy: 34.5, r: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14.25, cy: 34.5, r: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16.3, cy: 34.5, r: 0.8 }, role: 'surface' },
      // Right badge reader
      { tag: 'rect', attrs: { x: 45, y: 24, width: 9.5, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47.5, y: 27, width: 4.5, height: 7.5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 49.75, y1: 29, x2: 49.75, y2: 32.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'biometric-scanner',
    index: 20,
    name: 'Biometric Scanner',
    category: 'Security & Access',
    keywords: ['fingerprint reader', 'access control', 'biometric', 'scanner', 'auth'],
    fixSummary: 'Upgraded low-contrast side tabs to crisp laser scan brackets over concentric fingerprint arcs.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 10, width: 28, height: 44, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 13.5, width: 22, height: 30, rx: 2 }, role: 'surface' },
      // Fingerprint ridges
      { tag: 'path', attrs: { d: 'M25.5 29 C25.5 22.5 28.5 18.5 32 18.5 C35.5 18.5 38.5 22.5 38.5 29' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28.5 32 V27.5 C28.5 24 30 22 32 22 C34 22 35.5 24 35.5 27.5 V32' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 26, x2: 32, y2: 35 }, role: 'stroke' },
      // Crisp laser scan beam & side guides
      { tag: 'line', attrs: { x1: 11, y1: 28.5, x2: 53, y2: 28.5 }, role: 'stroke' },
      // Lower touch strip
      { tag: 'line', attrs: { x1: 27, y1: 48.5, x2: 37, y2: 48.5 }, role: 'stroke' },
    ],
  },
];
