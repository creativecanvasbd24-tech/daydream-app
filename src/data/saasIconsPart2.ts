import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

export const SAAS_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'cloud-analytics',
    index: 21,
    name: 'Cloud Analytics',
    category: 'Data & Analytics',
    keywords: ['bi', 'bars', 'trend', 'cloud', 'metrics'],
    fixSummary: 'Aligned bar columns, rising trend arrow, and inspection lens cleanly against the cloud silhouette.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 39 H49 A8 8 0 0 0 50.5 23.5 A12.5 12.5 0 0 0 26 18.5 A10 10 0 0 0 13 39 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 42, width: 5, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 37, width: 5, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 5, height: 21, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '13,38 22,29 27,32 37,22' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '32,22 37,22 37,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 45, x2: 54, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41, cy: 39, r: 8.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 39, r: 5 }, role: 'accent' },
    ],
  },
  {
    id: 'saas-identity-management',
    index: 22,
    name: 'Identity Management',
    category: 'Security & Access',
    keywords: ['iam', 'sso', 'badge', 'user', 'lock'],
    fixSummary: 'Balanced the lanyard ID badge layout and centered the overlapping access padlock.',
    primitives: [
      { tag: 'rect', attrs: { x: 25, y: 11, width: 7, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 14.5, r: 1.2 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 10, y: 18, width: 37, height: 27, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 23, width: 12, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 28.5, r: 2.3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 36.5 A4 4 0 0 1 24 36.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 26, x2: 43, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 31.5, x2: 42, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 37, x2: 38, y2: 37 }, role: 'stroke' },
      // Lock bottom-right
      { tag: 'path', attrs: { d: 'M42 38 V34.5 A4.5 4.5 0 0 1 51 34.5 V38' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 38, width: 15, height: 13, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 43.5, r: 1.4 }, role: 'solid' },
    ],
  },
  {
    id: 'resource-optimization',
    index: 23,
    name: 'Resource Optimization',
    category: 'Operations & Billing',
    keywords: ['tuning', 'performance', 'gauge', 'gear', 'efficiency'],
    fixSummary: 'Aligned the speedometer arc, rising optimization arrow, and foreground 8-tooth tuning gear.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 43 A19 19 0 1 1 46 39' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17 42 A14 14 0 0 1 43 32' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 34, x2: 38, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 31, cy: 34, r: 2.2 }, role: 'solid' },
      // Rising arrow top-right
      { tag: 'line', attrs: { x1: 42, y1: 24, x2: 53, y2: 13 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '47,13 53,13 53,19' }, role: 'stroke' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(44, 44, 10.5, 7.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 3.5 }, role: 'surface' },
    ],
  },
  {
    id: 'billing-management',
    index: 24,
    name: 'Billing Management',
    category: 'Operations & Billing',
    keywords: ['invoice', 'pricing', 'coins', 'finance', 'receipt'],
    fixSummary: 'Replaced font-dependent dollar signs with crisp vector currency paths on the invoice and coin stack.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 11 H42 V49 H14 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 15, x2: 25, y2: 25 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 17 C28 15.5 22 15.5 22 17.8 C22 20 28 19.5 28 22 C28 24 22 24 22 22.2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 36, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 35, x2: 36, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 41, x2: 33, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 45, x2: 33, y2: 45 }, role: 'stroke' },
      // Coins bottom-right
      { tag: 'ellipse', attrs: { cx: 44, cy: 50, rx: 8.5, ry: 3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 44, cy: 45.5, rx: 8.5, ry: 3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 44, cy: 41, rx: 8.5, ry: 3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 44, cy: 36.5, rx: 8.5, ry: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'uptime-status',
    index: 25,
    name: 'Uptime Status',
    category: 'Operations & Billing',
    keywords: ['sla', 'availability', 'heartbeat', 'clock', 'healthy'],
    fixSummary: 'Aligned radial clock ticks around the ECG pulse wave and bottom-right verification check.',
    primitives: [
      { tag: 'circle', attrs: { cx: 31, cy: 31, r: 20 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 31, r: 16 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 15, x2: 31, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 18, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 31, x2: 47, y2: 31 }, role: 'stroke' },
      // Pulse left
      { tag: 'polyline', attrs: { points: '17,32 21,32 23,27 25.5,37 27.5,32 30,32' }, role: 'stroke' },
      // Check/hands center
      { tag: 'polyline', attrs: { points: '27,29 31,33 38,24' }, role: 'stroke' },
      // Check circle bottom-right
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 8 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '43.5,46 46,48.5 50.8,43.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'hybrid-cloud',
    index: 26,
    name: 'Hybrid Cloud',
    category: 'Cloud & Infra',
    keywords: ['on-prem', 'multi-cloud', 'servers', 'bridge', 'architecture'],
    fixSummary: 'Balanced dual on-premise server stacks connected by an orthogonal bus beneath the public cloud.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 32 H47 A6.5 6.5 0 0 0 48.5 19.5 A10.5 10.5 0 0 0 28 15.5 A8.5 8.5 0 0 0 17 32 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 32, x2: 32, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 46, x2: 38, y2: 46 }, role: 'stroke' },
      // Left server stack
      { tag: 'rect', attrs: { x: 10, y: 39, width: 16, height: 6.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 47.5, width: 16, height: 6.5, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 13.5, cy: 42.2, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 13.5, cy: 50.7, r: 0.9 }, role: 'solid' },
      // Right server stack
      { tag: 'rect', attrs: { x: 38, y: 39, width: 16, height: 6.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 47.5, width: 16, height: 6.5, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 42.2, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 50.7, r: 0.9 }, role: 'solid' },
    ],
  },
  {
    id: 'cloud-integration',
    index: 27,
    name: 'Cloud Integration',
    category: 'Architecture & API',
    keywords: ['puzzle', 'connectors', 'middleware', 'ipaas', 'plugins'],
    fixSummary: 'Aligned four interlocking 2×2 puzzle tiles with clean circular tabs and even spacing.',
    primitives: [
      // Top-left piece
      {
        tag: 'path',
        attrs: { d: 'M12 12 H28 V17 A3 3 0 0 1 28 23 V28 H23 A3 3 0 0 1 17 28 H12 Z' },
        role: 'accent',
      },
      // Top-right piece
      {
        tag: 'path',
        attrs: { d: 'M36 12 H52 V28 H47 A3 3 0 0 0 41 28 H36 V23 A3 3 0 0 0 36 17 Z' },
        role: 'surface',
      },
      // Bottom-left piece
      {
        tag: 'path',
        attrs: { d: 'M12 36 H17 A3 3 0 0 0 23 36 H28 V41 A3 3 0 0 0 28 47 V52 H12 Z' },
        role: 'accent',
      },
      // Bottom-right piece
      {
        tag: 'path',
        attrs: { d: 'M36 36 H41 A3 3 0 0 1 47 36 H52 V52 H36 V47 A3 3 0 0 1 36 41 Z' },
        role: 'surface',
      },
    ],
  },
  {
    id: 'data-sync',
    index: 28,
    name: 'Data Sync',
    category: 'Data & Analytics',
    keywords: ['replication', 'files', 'sync', 'mirror', 'refresh'],
    fixSummary: 'Centered dual stacked document sheets inside symmetrical circular sync arrows.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 24 A21 21 0 0 1 48 18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,14 49,18.5 43.5,21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 40 A21 21 0 0 1 16 46' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,50 15,45.5 20.5,43' }, role: 'stroke' },
      // Back doc
      { tag: 'path', attrs: { d: 'M27 20 H39 L43 24 V40 H27 Z' }, role: 'accent' },
      // Front doc
      { tag: 'path', attrs: { d: 'M21 24 H33 L37 28 V44 H21 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24.5, y1: 31, x2: 33.5, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 35.5, x2: 33.5, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 40, x2: 30, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'tenant-management',
    index: 29,
    name: 'Tenant Management',
    category: 'Architecture & API',
    keywords: ['workspaces', 'organizations', 'building', 'users', 'accounts'],
    fixSummary: 'Simplified building facade tiers and replaced tiny silhouettes with crisp vector tenant avatars.',
    primitives: [
      // Left wing
      { tag: 'rect', attrs: { x: 10, y: 24, width: 12, height: 28, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 18, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 36, x2: 18, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 18, y2: 42 }, role: 'stroke' },
      // Main center tower
      { tag: 'rect', attrs: { x: 22, y: 13, width: 20, height: 39, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 20, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 20, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 29, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 29, r: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 38, width: 4, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 38, width: 4, height: 4, rx: 0.5 }, role: 'accent' },
      // Right wing
      { tag: 'rect', attrs: { x: 42, y: 27, width: 12, height: 25, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 33, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 42, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'network-gateway',
    index: 30,
    name: 'Network Gateway',
    category: 'Security & Access',
    keywords: ['firewall', 'routing', 'egress', 'ingress', 'packets'],
    fixSummary: 'Aligned uniform brick firewall joints with clean 3-branch top routing and right egress arrows.',
    primitives: [
      // Top routing arrows
      { tag: 'path', attrs: { d: 'M32 30 V13' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28.5,16.5 32,12.5 35.5,16.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 30 C27 22 22 20 17 20' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,16.5 16.5,20 20,23.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37 30 C37 22 42 20 47 20' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,16.5 47.5,20 44,23.5' }, role: 'stroke' },
      // Brick wall
      { tag: 'rect', attrs: { x: 10, y: 30, width: 32, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 37.5, x2: 42, y2: 37.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 45, x2: 42, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 30, x2: 21, y2: 37.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 32, y2: 37.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 37.5, x2: 16, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 37.5, x2: 27, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 45, x2: 21, y2: 52 }, role: 'stroke' },
      // Right arrow
      { tag: 'line', attrs: { x1: 42, y1: 41, x2: 54, y2: 41 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '50,37 54.5,41 50,45' }, role: 'stroke' },
    ],
  },
  {
    id: 'cloud-backup',
    index: 31,
    name: 'Cloud Backup',
    category: 'Data & Analytics',
    keywords: ['archive', 'upload', 'snapshot', 'cloud', 'recovery'],
    fixSummary: 'Restored missing index 31 and refined the sweeping curved upload arrow into the cloud.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 42 H49 A8.5 8.5 0 0 0 51 25.5 A13.5 13.5 0 0 0 25 20 A11 11 0 0 0 13 42 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 53 C28 45 31 38 32 28' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '32,25 38,33 34,33 31,52 24,52 29,33 25,33' }, role: 'accent' },
    ],
  },
  {
    id: 'system-status',
    index: 32,
    name: 'System Status',
    category: 'Operations & Billing',
    keywords: ['health', 'ok', 'gauge', 'status', 'nominal'],
    fixSummary: 'Replaced raster OK text with crisp geometric vector O-K paths beside the verified checkmark.',
    primitives: [
      { tag: 'circle', attrs: { cx: 31, cy: 31, r: 20 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 34 A15 15 0 0 1 46 34' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 19, x2: 31, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 23, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 23, x2: 39, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 34, x2: 37, y2: 26 }, role: 'stroke' },
      // Vector OK
      { tag: 'ellipse', attrs: { cx: 25.5, cy: 40.5, rx: 2.5, ry: 3.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31.5, y1: 37.3, x2: 31.5, y2: 43.7 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36,37.3 32.5,40.5 36,43.7' }, role: 'stroke' },
      // Check circle bottom-right
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 7.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '43.5,46 46,48.5 50.8,43.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'api-management',
    index: 33,
    name: 'API Management',
    category: 'Architecture & API',
    keywords: ['api', 'gears', 'endpoints', 'orchestration', 'hub'],
    fixSummary: 'Centered crisp vector A-P-I stroke letters inside the main hub gear surrounded by four satellite gears.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 32, 13, 9.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7.5 }, role: 'surface' },
      // Vector API letters
      { tag: 'polyline', attrs: { points: '27,34.5 28.5,29.5 30,34.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 33, x2: 29.5, y2: 33 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 34.5 V29.5 H33.8 A1.3 1.3 0 0 1 33.8 32 H32' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 29.5, x2: 37, y2: 34.5 }, role: 'stroke' },
      // 4 satellite gears
      { tag: 'path', attrs: { d: gearPath(17, 17, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 17, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(47, 17, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 17, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(17, 47, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 47, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(47, 47, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 47, r: 2 }, role: 'surface' },
      // Side connectors
      { tag: 'line', attrs: { x1: 11, y1: 32, x2: 19, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 32, x2: 53, y2: 32 }, role: 'stroke' },
    ],
  },
  {
    id: 'cloud-deployment',
    index: 34,
    name: 'Cloud Deployment',
    category: 'Cloud & Infra',
    keywords: ['launch', 'rocket', 'release', 'cd', 'ship'],
    fixSummary: 'Symmetrized the launch rocket fins and balanced the billowed exhaust cloud base.',
    primitives: [
      // Rocket fins
      { tag: 'polygon', attrs: { points: '25,31 19,38 25,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,31 45,38 39,39' }, role: 'accent' },
      // Rocket body
      { tag: 'path', attrs: { d: 'M32 10 C37.5 16 39.5 26 37.5 39 H26.5 C24.5 26 26.5 16 32 10 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 3 }, role: 'accent' },
      // Exhaust plume
      { tag: 'polygon', attrs: { points: '29,39 32,46 35,39' }, role: 'accent' },
      // Cloud base
      { tag: 'path', attrs: { d: 'M12 52 H52 A6 6 0 0 0 49 41 A8 8 0 0 0 36 39 A7 7 0 0 0 21 41 A6 6 0 0 0 12 52 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'platform-configuration',
    index: 35,
    name: 'Platform Configuration',
    category: 'Operations & Billing',
    keywords: ['settings', 'sliders', 'wrench', 'gear', 'admin'],
    fixSummary: 'Aligned window chrome, wrench tool, dual vertical sliders, and foreground gear cleanly.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 13, width: 46, height: 38, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 9, y1: 21, x2: 55, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 17, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18, cy: 17, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 22, cy: 17, r: 1.1 }, role: 'solid' },
      // Wrench left
      { tag: 'path', attrs: { d: 'M15 26 A3.5 3.5 0 0 0 20 31 L20 45 H17 V31 A3.5 3.5 0 0 0 15 26 Z' }, role: 'accent' },
      // Two sliders center
      { tag: 'line', attrs: { x1: 27, y1: 26, x2: 27, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 36, r: 2.3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 35, y1: 26, x2: 35, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 35, cy: 31, r: 2.3 }, role: 'accent' },
      // Lines top-right + gear bottom-right
      { tag: 'line', attrs: { x1: 42, y1: 28, x2: 50, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 33, x2: 50, y2: 33 }, role: 'stroke' },
      { tag: 'path', attrs: { d: gearPath(45, 42, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 42, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'workflow-automation',
    index: 36,
    name: 'Workflow Automation',
    category: 'Operations & Billing',
    keywords: ['orchestration', 'gears', 'arrows', 'bpm', 'automation'],
    fixSummary: 'Balanced opposing workflow cycle arrows around two meshed 8-tooth gears.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(22, 23, 10.5, 7.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 23, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(42, 41, 10.5, 7.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 41, r: 3.5 }, role: 'surface' },
      // Top-right curved arrow
      { tag: 'path', attrs: { d: 'M36 17 H44 A4 4 0 0 1 48 21 V26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,23 48,27 51.5,23' }, role: 'stroke' },
      // Bottom-left curved arrow
      { tag: 'path', attrs: { d: 'M28 47 H20 A4 4 0 0 1 16 43 V38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '12.5,41 16,37 19.5,41' }, role: 'stroke' },
    ],
  },
  {
    id: 'cloud-database',
    index: 37,
    name: 'Cloud Database',
    category: 'Data & Analytics',
    keywords: ['rds', 'sql', 'managed db', 'cloud', 'storage'],
    fixSummary: 'Centered the three-tier database cylinder overlapping the balanced cloud silhouette.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 40 H50 A8 8 0 0 0 51.5 24.5 A12.5 12.5 0 0 0 26 19 A10.5 10.5 0 0 0 13 40 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 30 V48 A10 4 0 0 0 42 48 V30 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 30, rx: 10, ry: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 39 A10 4 0 0 0 42 39' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 36.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 26, cy: 45, r: 0.9 }, role: 'solid' },
    ],
  },
  {
    id: 'cloud-compliance',
    index: 38,
    name: 'Cloud Compliance',
    category: 'Security & Access',
    keywords: ['audit', 'policy', 'shield', 'cloud', 'governance'],
    fixSummary: 'Aligned the policy document checkmark beside the overlapping verification shield over the cloud.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 40 H50 A8 8 0 0 0 51.5 24.5 A12.5 12.5 0 0 0 26 19 A10.5 10.5 0 0 0 13 40 Z' }, role: 'surface' },
      // Document
      { tag: 'path', attrs: { d: 'M21 25 H38 L42 29 V50 H21 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '25.5,33 27.5,35 31,31.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 45, x2: 32, y2: 45 }, role: 'stroke' },
      // Shield bottom-right
      { tag: 'path', attrs: { d: 'M44 33 L53 36.5 V43 C53 48.5 48.5 52 44 54 C39.5 52 35 48.5 35 43 V36.5 Z' }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '40.5,43.5 43,46 47.8,41' }, role: 'stroke' },
    ],
  },
  {
    id: 'user-provisioning',
    index: 39,
    name: 'User Provisioning',
    category: 'Security & Access',
    keywords: ['onboarding', 'invite', 'scim', 'user', 'add'],
    fixSummary: 'Balanced the user bust, overlapping plus circle badge, and provisioning forward arrow.',
    primitives: [
      { tag: 'circle', attrs: { cx: 26, cy: 24, r: 8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13 48 C13 38 39 38 39 48 Z' }, role: 'accent' },
      // Forward arrow top-right
      { tag: 'line', attrs: { x1: 38, y1: 23, x2: 52, y2: 23 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '47.5,18.5 52.5,23 47.5,27.5' }, role: 'stroke' },
      // Plus badge bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 45, r: 8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 45, r: 5.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39.5, y1: 45, x2: 46.5, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 41.5, x2: 43, y2: 48.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'cloud-environment',
    index: 40,
    name: 'Cloud Environment',
    category: 'Cloud & Infra',
    keywords: ['ecosystem', 'sustainability', 'globe', 'green cloud', 'ops'],
    fixSummary: 'Balanced the eco tree, globe meridians, background cloud, and operations gear cleanly.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 34 H50 A7.5 7.5 0 0 0 51.5 19.5 A12 12 0 0 0 28 14.5 A9.5 9.5 0 0 0 14 34 Z' }, role: 'surface' },
      // Globe center
      { tag: 'circle', attrs: { cx: 34, cy: 36, r: 12 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 34, cy: 36, rx: 5.5, ry: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 36, x2: 46, y2: 36 }, role: 'stroke' },
      // Tree left
      { tag: 'line', attrs: { x1: 17, y1: 42, x2: 17, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 36, r: 7 }, role: 'surface' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(47, 46, 7.5, 5.2, 8) }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 2.5 }, role: 'accent' },
    ],
  },
];
