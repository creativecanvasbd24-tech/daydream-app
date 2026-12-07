import { IconDefinition } from '../types/icon';
import { gearPath, sparklePath } from './svgGeometry';

export const SMART_HOME_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'smart-fridge',
    index: 21,
    name: 'Smart Fridge',
    category: 'Appliances & Hubs',
    keywords: ['refrigerator', 'smart kitchen', 'water dispenser', 'wifi fridge'],
    fixSummary: 'Aligned double-door refrigerator dispenser, smart touch display, and wireless broadcast waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 11, width: 30, height: 42, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 11, x2: 29, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 39, x2: 44, y2: 39 }, role: 'stroke' },
      // Left door dispenser
      { tag: 'rect', attrs: { x: 18, y: 19, width: 7, height: 10, rx: 1 }, role: 'accent' },
      // Right door smart screen + wifi
      { tag: 'rect', attrs: { x: 32.5, y: 18, width: 8, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 22 A3.5 3.5 0 0 1 39 22' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 14, y: 39, width: 30, height: 14, rx: 2 }, role: 'accent' },
      // Wireless waves right
      { tag: 'path', attrs: { d: 'M48 22 A7 7 0 0 1 48 34' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 19 A11 11 0 0 1 51 37' }, role: 'stroke' },
    ],
  },
  {
    id: 'robotic-vacuum',
    index: 22,
    name: 'Robotic Vacuum',
    category: 'Appliances & Hubs',
    keywords: ['roomba', 'robot cleaner', 'autonomous vacuum', 'floor', 'brushes'],
    fixSummary: 'Symmetrized top-down circular robot chassis, side sweeper brushes, and speed motion lines.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 17 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 20 A15 15 0 0 1 43 20' }, role: 'stroke' },
      // Speed / sweep lines below
      { tag: 'line', attrs: { x1: 11, y1: 48, x2: 20, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 48, x2: 53, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 52, x2: 25, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 52, x2: 50, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-washer',
    index: 23,
    name: 'Smart Washer',
    category: 'Appliances & Hubs',
    keywords: ['washing machine', 'laundry', 'smart drum', 'appliance'],
    fixSummary: 'Aligned detergent tray, control dial, and swirling water drum inside the front-load washer.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 10, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 17, x2: 25, y2: 17 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 33, cy: 17, r: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 15, width: 7, height: 4, rx: 0.8 }, role: 'accent' },
      // Drum window
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 11 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 37 Q28 33 32 37 T40 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 42 Q32 45 38 41' }, role: 'stroke' },
    ],
  },
  {
    id: 'garage-controller',
    index: 24,
    name: 'Garage Controller',
    category: 'Security & Access',
    keywords: ['smart garage', 'door opener', 'mobile app', 'driveway', 'sensor'],
    fixSummary: 'Aligned slatted garage bay with the wireless smartphone controller overlay.',
    primitives: [
      { tag: 'polygon', attrs: { points: '9,21 32,12 55,21' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 21, width: 38, height: 28 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 24, width: 28, height: 9 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 28.5, x2: 46, y2: 28.5 }, role: 'stroke' },
      // Smartphone bottom-right
      { tag: 'rect', attrs: { x: 39, y: 31, width: 13, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 34, width: 9, height: 14, rx: 0.8 }, role: 'surface' },
      // Signal waves
      { tag: 'path', attrs: { d: 'M35 39 A6 6 0 0 0 35 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 37 A9 9 0 0 0 32 49' }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-door',
    index: 25,
    name: 'Smart Door',
    category: 'Security & Access',
    keywords: ['entryway', 'smart entry', 'keypad door', 'security', 'wifi'],
    fixSummary: 'Aligned digital keypad lock panel inside the vertical door leaf and radiating waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 12, width: 24, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 16, height: 32 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 28, width: 6, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 52, x2: 44, y2: 52 }, role: 'stroke' },
      // Waves right
      { tag: 'path', attrs: { d: 'M43 29 A6 6 0 0 1 43 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 26 A10 10 0 0 1 46 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 23 A14 14 0 0 1 49 43' }, role: 'stroke' },
    ],
  },
  {
    id: 'home-access',
    index: 26,
    name: 'Home Access',
    category: 'Security & Access',
    keywords: ['digital key', 'smart home key', 'access control', 'wifi house'],
    fixSummary: 'Balanced overlapping house key emblem with crisp wireless access waves top-right.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,29 31,14 50,29' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 29, width: 30, height: 22 }, role: 'surface' },
      // Key diagonal
      { tag: 'circle', attrs: { cx: 23, cy: 38, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 38, r: 2.2 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '27.5,33.5 39,22 42,25' }, role: 'stroke' },
      // Wifi bottom-right inside house
      { tag: 'path', attrs: { d: 'M32 43 A6 6 0 0 1 42 43' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 46.5, r: 1.3 }, role: 'solid' },
      // Wifi outer top-right
      { tag: 'path', attrs: { d: 'M43 13 A9 9 0 0 1 53 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 9.5 A13 13 0 0 1 56 21' }, role: 'stroke' },
    ],
  },
  {
    id: 'surveillance',
    index: 27,
    name: 'Surveillance',
    category: 'Security & Access',
    keywords: ['home protection', 'shield', 'twin cameras', 'cctv', 'guard'],
    fixSummary: 'Symmetrized flanking CCTV cameras guarding the central smart home shield.',
    primitives: [
      // Left & right cameras
      { tag: 'polygon', attrs: { points: '9,14 23,20 20,27 11,22' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '55,14 41,20 44,27 53,22' }, role: 'accent' },
      // Central shield
      { tag: 'path', attrs: { d: 'M32 16 L47 21.5 V33 C47 43 40 49.5 32 52.5 C24 49.5 17 43 17 33 V21.5 Z' }, role: 'accent' },
      // House inside shield
      { tag: 'path', attrs: { d: 'M24 34 L32 27 L40 34 V43 H24 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 37, width: 4, height: 6 }, role: 'accent' },
    ],
  },
  {
    id: 'lighting-schedule',
    index: 28,
    name: 'Lighting Schedule',
    category: 'Lighting & Switches',
    keywords: ['timer', 'light automation', 'clock', 'bulb', 'schedule'],
    fixSummary: 'Aligned analog clock ticks behind the bottom-right smart lightbulb.',
    primitives: [
      { tag: 'circle', attrs: { cx: 29, cy: 29, r: 17.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 29, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 29, x2: 17, y2: 29 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29,21 29,29 35,33' }, role: 'stroke' },
      // Bulb bottom-right
      { tag: 'path', attrs: { d: 'M36 37 A8.5 8.5 0 1 1 53 37 C53 41 49.5 43.5 49.5 47 H39.5 C39.5 43.5 36 41 36 37 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40.5, y: 47, width: 8, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.5, y: 50.5, width: 6, height: 2.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'room-automation',
    index: 29,
    name: 'Room Automation',
    category: 'Energy & Automation',
    keywords: ['living room', 'sofa', 'gear', 'smart interior', 'lamps'],
    fixSummary: 'Centered living room sofa and lamps beneath the automated wrench-and-gear emblem.',
    primitives: [
      // Gear top
      { tag: 'path', attrs: { d: gearPath(32, 18, 9, 6.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 18, r: 4 }, role: 'surface' },
      // Sofa bottom
      { tag: 'rect', attrs: { x: 20, y: 34, width: 24, height: 10, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 39, width: 30, height: 8, rx: 2 }, role: 'surface' },
      // Floor lamp left
      { tag: 'line', attrs: { x1: 13, y1: 26, x2: 13, y2: 50 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '10,27 16,27 15,22 11,22' }, role: 'accent' },
      // Table lamp right
      { tag: 'rect', attrs: { x: 48, y: 40, width: 6, height: 10 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '48,37 54,37 53,32 49,32' }, role: 'accent' },
    ],
  },
  {
    id: 'dashboard',
    index: 30,
    name: 'Dashboard',
    category: 'Appliances & Hubs',
    keywords: ['smart home app', 'toggles', 'sliders', 'mobile control', 'hand'],
    fixSummary: 'Aligned hand grip, smart switch toggles, and slider tracks inside the mobile UI.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 11, width: 24, height: 39, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 15, width: 18, height: 30, rx: 1.5 }, role: 'surface' },
      // Toggle switches
      { tag: 'rect', attrs: { x: 26, y: 18.5, width: 12, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35, cy: 21.5, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 12, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 2 }, role: 'surface' },
      // Sliders
      { tag: 'line', attrs: { x1: 26, y1: 37.5, x2: 38, y2: 37.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 31, cy: 37.5, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 42, x2: 38, y2: 42 }, role: 'stroke' },
      // Hand thumb left
      { tag: 'path', attrs: { d: 'M12 52 L20 34 V49 L39 50 V53 H12 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'remote-control',
    index: 31,
    name: 'Remote Control',
    category: 'Appliances & Hubs',
    keywords: ['universal remote', 'ir blaster', 'wifi remote', 'd-pad'],
    fixSummary: 'Symmetrized D-pad buttons inside the remote casing beneath top IR/Wi-Fi arcs.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 14 A11 11 0 0 1 40 14' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 17.5 A7 7 0 0 1 37 17.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 21, width: 20, height: 32, rx: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 27, r: 1.8 }, role: 'surface' },
      // D-pad center
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 44, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 44, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 44, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'smart-switch',
    index: 32,
    name: 'Smart Switch',
    category: 'Lighting & Switches',
    keywords: ['wall switch', 'rocker', 'wifi toggle', 'dimmer switch'],
    fixSummary: 'Centered wall switch plate, tilted rocker toggle, and wireless arcs.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 42, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 17, width: 14, height: 30, rx: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M28 24 A6 6 0 0 1 36 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 26.5 A3 3 0 0 1 34 26.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 27, y: 31, width: 10, height: 13, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'monitoring',
    index: 33,
    name: 'Monitoring',
    category: 'Climate & Sensors',
    keywords: ['smart telemetry', 'mobile sensors', 'climate app', 'phone'],
    fixSummary: 'Aligned mobile climate telemetry widgets (appliance status, droplet, battery, Wi-Fi).',
    primitives: [
      { tag: 'rect', attrs: { x: 19, y: 10, width: 26, height: 44, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 14, width: 20, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 51, x2: 35, y2: 51 }, role: 'stroke' },
      // Widgets inside
      { tag: 'rect', attrs: { x: 24.5, y: 17, width: 7, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 22 A4.5 4.5 0 0 1 40 22' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 25, r: 1.3 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 24.5, y: 33, width: 9, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M38 31 C38 31 35.5 34.5 35.5 36 A2.5 2.5 0 0 0 40.5 36 C40.5 34.5 38 31 38 31 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 42, x2: 39, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'home-alarm',
    index: 34,
    name: 'Home Alarm',
    category: 'Security & Access',
    keywords: ['siren', 'intrusion alert', 'house security', 'beacon'],
    fixSummary: 'Centered flashing siren dome and symmetrical alert arcs inside the home silhouette.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,29 32,12 52,29' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 29, width: 30, height: 22 }, role: 'surface' },
      // Siren inside house
      { tag: 'path', attrs: { d: 'M26 44 V38 A6 6 0 0 1 38 38 V44 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 44, width: 16, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 36 A7 7 0 0 0 22 44' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M42 36 A7 7 0 0 1 42 44' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 28, x2: 32, y2: 30 }, role: 'stroke' },
    ],
  },
  {
    id: 'climate-control',
    index: 35,
    name: 'Climate Control',
    category: 'Climate & Sensors',
    keywords: ['air conditioner', 'hvac', 'cooling', 'snowflake', 'airflow'],
    fixSummary: 'Centered split AC unit above crisp vector fan, snowflake, and directional cooling waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 19, rx: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 48, y2: 27 }, role: 'stroke' },
      // Fan bottom-left
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 1.8 }, role: 'surface' },
      // Snowflake center
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 40, x2: 37, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 40, x2: 27, y2: 46 }, role: 'stroke' },
      // Airflow waves right
      { tag: 'path', attrs: { d: 'M42 37 Q40 41 42 45 T42 50' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 37 Q45 41 47 45 T47 50' }, role: 'stroke' },
    ],
  },
  {
    id: 'occupancy-sensor',
    index: 36,
    name: 'Occupancy Sensor',
    category: 'Climate & Sensors',
    keywords: ['presence', 'person detection', 'radar', 'smart room', 'waves'],
    fixSummary: 'Symmetrized triple overhead and lateral detection arcs framing the central person silhouette.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 33 H37 L38 45 H26 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 45, x2: 28, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 45, x2: 36, y2: 53 }, role: 'stroke' },
      // Top arcs
      { tag: 'path', attrs: { d: 'M25 18 A10 10 0 0 1 39 18' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 14 A15 15 0 0 1 43 14' }, role: 'stroke' },
      // Side arcs
      { tag: 'path', attrs: { d: 'M20 27 A13 13 0 0 0 20 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 24 A18 18 0 0 0 15 50' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44 27 A13 13 0 0 1 44 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 24 A18 18 0 0 1 49 50' }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-window',
    index: 37,
    name: 'Smart Window',
    category: 'Lighting & Switches',
    keywords: ['automated window', 'casement', 'gear', 'wifi window', 'ventilation'],
    fixSummary: 'Aligned double-pane casement frames with precision gear actuator and wireless waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 14, width: 17, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 14, width: 17, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 28, x2: 25, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 34, x2: 23, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 48, x2: 50, y2: 48 }, role: 'stroke' },
      // Wi-Fi top-right + gear bottom-right
      { tag: 'path', attrs: { d: 'M41 21 A7 7 0 0 1 51 21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 24 A4 4 0 0 1 49 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: gearPath(43, 37, 9, 6.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 37, r: 3.2 }, role: 'surface' },
    ],
  },
  {
    id: 'energy-management',
    index: 38,
    name: 'Energy Management',
    category: 'Energy & Automation',
    keywords: ['solar home', 'eco meter', 'bolt', 'leaf', 'green house'],
    fixSummary: 'Balanced solar-paneled roof house paired with eco leaf, bolt, and power dial.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,29 31,14 50,29' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 29, width: 30, height: 22 }, role: 'surface' },
      // Solar roof left
      { tag: 'polygon', attrs: { points: '9,19 25,11 29,19 13,27' }, role: 'accent' },
      // Eco leaf top-right
      { tag: 'path', attrs: { d: 'M37 22 C37 15 44 12 51 13 C51 20 44 24 37 22 Z' }, role: 'accent' },
      // Lightning bolt inside left
      { tag: 'polygon', attrs: { points: '23,34 19,41 22.5,41 21,47 26,39.5 22.5,39.5' }, role: 'accent' },
      // Power meter dial bottom-right
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 5.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44, y1: 42, x2: 47.5, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'automation-scene',
    index: 39,
    name: 'Automation Scene',
    category: 'Energy & Automation',
    keywords: ['routines', 'magic wand', 'smart scene', 'sparkles', 'preset'],
    fixSummary: 'Symmetrized 4-point sparkles around the smart home and diagonal automation wand.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,28 29,14 47,28' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 28, width: 28, height: 23 }, role: 'surface' },
      { tag: 'path', attrs: { d: sparklePath(29, 31, 6) }, role: 'accent' },
      // Magic wand bottom-right
      { tag: 'line', attrs: { x1: 37, y1: 35, x2: 53, y2: 51 }, role: 'stroke' },
      { tag: 'path', attrs: { d: sparklePath(49, 25, 4) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(51, 37, 2.5) }, role: 'solid' },
    ],
  },
  {
    id: 'connectivity',
    index: 40,
    name: 'Connectivity',
    category: 'Energy & Automation',
    keywords: ['iot mesh', 'clouds', 'hub network', 'connected home', 'smart nodes'],
    fixSummary: 'Symmetrized central smart home connected to 4 IoT nodes and twin cloud hubs.',
    primitives: [
      // Radial lines
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 20, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 32, y2: 13 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 44, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 36, x2: 17, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 36, x2: 47, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 44, x2: 21, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 44, x2: 43, y2: 50 }, role: 'stroke' },
      // Nodes
      { tag: 'circle', attrs: { cx: 20, cy: 16, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 13, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 16, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 50, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 50, r: 3 }, role: 'accent' },
      // Left & right clouds
      { tag: 'path', attrs: { d: 'M10 38 A3.5 3.5 0 0 1 13 33 A4 4 0 0 1 20 34 A3 3 0 0 1 20 39 H10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 38 A3.5 3.5 0 0 1 47 33 A4 4 0 0 1 54 34 A3 3 0 0 1 54 39 H44 Z' }, role: 'surface' },
      // Center house
      { tag: 'path', attrs: { d: 'M24 35 L32 28 L40 35 V45 H24 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 39, width: 4, height: 6 }, role: 'surface' },
    ],
  },
];
