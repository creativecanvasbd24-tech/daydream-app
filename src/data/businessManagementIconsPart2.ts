import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath } from './svgGeometry';

export const BUSINESS_MANAGEMENT_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'mgmt-business-operations',
    index: 21,
    name: 'Business Operations',
    category: 'Operations & Admin',
    keywords: ['operations', 'cogs', 'machinery', 'efficiency', 'process'],
    fixSummary:
      'Synchronized a central cobalt control gear driven by four interlocking corner gears and top regulator.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(15, 22, 7.5, 5.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 15, cy: 22, r: 2.4 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(49, 22, 7.5, 5.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 49, cy: 22, r: 2.4 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(15, 45, 7.5, 5.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 15, cy: 45, r: 2.4 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(49, 45, 7.5, 5.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 49, cy: 45, r: 2.4 }, role: 'surface' },
      // Central gear
      { tag: 'path', attrs: { d: gearPath(32, 34, 13, 9.2, 10) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 5.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 2.2 }, role: 'inverseSolid' },
      { tag: 'polygon', attrs: { points: '25,13 39,13 36,18 28,18' }, role: 'headerWash' },
    ],
  },
  {
    id: 'mgmt-office-administration',
    index: 22,
    name: 'Office Administration',
    category: 'Operations & Admin',
    keywords: ['office', 'administration', 'workstation', 'desk', 'back office'],
    fixSummary:
      'Built an organized administrative workstation with chamfered monitor, binder shelf, drawers, and filing sheets.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 20, width: 12, height: 15, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 14, y1: 20, x2: 14, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 20, x2: 18, y2: 35 }, role: 'stroke' },
      { tag: 'path', attrs: { d: chamferRectPath(24, 18, 19, 14, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 27, y: 21, width: 13, height: 8, rx: 1 }, role: 'blueAccent' },
      // Desk & drawers
      { tag: 'rect', attrs: { x: 9, y: 35, width: 35, height: 3.5, rx: 1 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 11, y: 38.5, width: 12, height: 14, rx: 1 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 14, y1: 43, x2: 20, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 48, x2: 20, y2: 48 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '31,42 39,42 38,52 32,52' }, role: 'mutedSurface' },
      // Document right
      { tag: 'path', attrs: { d: chamferRectPath(46, 15, 11, 16, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(46, 36, 11, 15, 3, 0, 1) }, role: 'blueAccent' },
    ],
  },
  {
    id: 'mgmt-workflow-management',
    index: 23,
    name: 'Workflow Management',
    category: 'Operations & Admin',
    keywords: ['workflow', 'process', 'automation', 'loop', 'pipeline'],
    fixSummary:
      'Constructed a closed-loop directional workflow connecting task cards, central hierarchy hub, and stopwatch SLA timer.',
    primitives: [
      { tag: 'rect', attrs: { x: 27, y: 10, width: 10, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 10, y: 26, width: 13, height: 14, rx: 1.5 }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 13, y1: 30, x2: 20, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 35, x2: 20, y2: 35 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 26, y: 25, width: 12, height: 14, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 2.2 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 43, y: 26, width: 12, height: 12, rx: 1.5 }, role: 'mutedSurface' },
      // Loop connectors
      { tag: 'polyline', attrs: { points: '16,26 16,13.5 27,13.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37,13.5 49,13.5 49,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '16,40 16,49 39,49' }, role: 'stroke' },
      // Stopwatch
      { tag: 'circle', attrs: { cx: 47, cy: 47, r: 7 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '47,43.5 47,47 49.5,48.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-resource-allocation',
    index: 24,
    name: 'Resource Allocation',
    category: 'Operations & Admin',
    keywords: ['resources', 'allocation', 'capacity', 'budget', 'staffing'],
    fixSummary:
      'Replaced "$" raster symbols with stacked cobalt capacity cells radiating 4-way allocation arrows to budget and team nodes.',
    primitives: [
      { tag: 'ellipse', attrs: { cx: 29, cy: 27, rx: 6, ry: 3 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M23 27 V39 C23 41 35 41 35 39 V27' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 35, y: 27, width: 8, height: 14, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 37, y: 31, width: 4, height: 3, rx: 0.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 37, y: 36, width: 4, height: 3, rx: 0.5 }, role: 'blueSolid' },
      // 4-way arrows
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 12 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29,15 32,12 35,15' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 42, x2: 32, y2: 53 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29,50 32,53 35,50' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21, y1: 33, x2: 10, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 33, x2: 54, y2: 33 }, role: 'stroke' },
      // Corner resource nodes
      { tag: 'circle', attrs: { cx: 15, cy: 16, r: 5.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 15, y1: 13.5, x2: 15, y2: 18.5 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 16, r: 5.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 10, y: 45, width: 10, height: 7, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 49, cy: 48, r: 5.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'mgmt-budget-management',
    index: 25,
    name: 'Budget Management',
    category: 'Operations & Admin',
    keywords: ['budget', 'allocation', 'departments', 'finance', 'spend'],
    fixSummary:
      'Replaced "MARKETING", "R&D", "OPERATIONS", "$", and "£" raster labels with a chamfered coin ledger feeding three departmental progress bars.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 23, 39, 5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 22, r: 6 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 21.5, y1: 18.5, x2: 21.5, y2: 25.5 }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 33, x2: 29, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 38, x2: 26, y2: 38 }, role: 'mutedStroke' },
      { tag: 'rect', attrs: { x: 14, y: 42, width: 15, height: 5, rx: 1 }, role: 'blueAccent' },
      // Allocation bars right
      { tag: 'rect', attrs: { x: 38, y: 15, width: 17, height: 5, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 15, width: 11, height: 5, rx: 2.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 38, y: 29, width: 17, height: 5, rx: 2.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 38, y: 29, width: 8, height: 5, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 43, width: 17, height: 5, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 43, width: 13, height: 5, rx: 2.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 33, y1: 31, x2: 37, y2: 31 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mgmt-procurement-management',
    index: 26,
    name: 'Procurement Management',
    category: 'Operations & Admin',
    keywords: ['procurement', 'purchasing', 'supply', 'orders', 'logistics'],
    fixSummary:
      'Linked a chamfered procurement order sheet with cart emblem and approval seal to dual supply delivery trucks.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 23, 36, 5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '14,19 17,19 19,28 28,28 30,21 17.5,21' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 20, cy: 31, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 27, cy: 31, r: 1.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 28, y2: 37 }, role: 'stroke' },
      // Seal
      { tag: 'circle', attrs: { cx: 28, cy: 47, r: 5.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '25.5,47 27.3,48.8 30.8,45.2' }, role: 'inverseStroke' },
      // Trucks right
      { tag: 'rect', attrs: { x: 37, y: 17, width: 12, height: 9, rx: 1 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M49 20 H54 L56 23 V26 H49 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 41, cy: 27.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 52, cy: 27.5, r: 1.8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 37, y: 34, width: 12, height: 9, rx: 1 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M49 37 H54 L56 40 V43 H49 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 41, cy: 44.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 52, cy: 44.5, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'mgmt-vendor-management',
    index: 27,
    name: 'Vendor Management',
    category: 'Operations & Admin',
    keywords: ['vendor', 'supplier', 'partner', 'b2b', 'contract'],
    fixSummary:
      'Connected a central enterprise tower and partnership handshake to three supplier capability badges on the right.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(24, 11, 14, 18, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 28, y1: 16, x2: 28, y2: 25 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 16, x2: 34, y2: 25 }, role: 'blueStroke' },
      // Handshake
      { tag: 'path', attrs: { d: 'M18 42 L26 36 L34 40 L42 36 L44 43 L34 49 L22 47 Z' }, role: 'blueAccent' },
      // Left node
      { tag: 'circle', attrs: { cx: 14, cy: 31, r: 5.5 }, role: 'mutedSurface' },
      // 3 Vendor badges right
      { tag: 'circle', attrs: { cx: 49, cy: 17, r: 5.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 46.8, y: 14.8, width: 4.4, height: 4.4, rx: 0.6 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 49, cy: 32, r: 5.5 }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 46.5, y1: 32, x2: 51.5, y2: 32 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 47, r: 5.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '46.5,47 48.2,48.7 51.8,45.2' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-document-management',
    index: 28,
    name: 'Document Management',
    category: 'Operations & Admin',
    keywords: ['documents', 'dms', 'archive', 'cloud storage', 'search'],
    fixSummary:
      'Anchored indexed chamfered files inside a wide repository folder beneath a cobalt cloud sync badge and search bar.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 22 C20 22 19 17 22 15 C24 11 32 10 35 14 C39 14 42 18 39 22 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M10 24 H24 L27 28 H54 V51 H10 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(13, 29, 12, 13, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(26, 29, 12, 13, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(39, 29, 12, 13, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 13, y: 44, width: 38, height: 5, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 46.5, r: 1.8 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mgmt-risk-management',
    index: 29,
    name: 'Risk Management',
    category: 'Operations & Admin',
    keywords: ['risk', 'mitigation', 'shield', 'alert', 'safety'],
    fixSummary:
      'Shielded an enterprise facility icon with a cobalt protection shield and exclamation hazard octagon.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 49 V31 L20 35 V31 L29 35 V26 H34 V49 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M17 22 C17 17 24 14 29 17 C33 14 40 16 39 21' }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M32 24 L48 29 V39 C48 46 41 51 32 54 C23 51 16 46 16 39 V29 Z' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 54 }, role: 'blueStroke' },
      // Alert badge
      { tag: 'polygon', attrs: { points: '48,37 56,51 40,51' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 48, y1: 42, x2: 48, y2: 46 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 48.5, r: 0.9 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'mgmt-compliance-management',
    index: 30,
    name: 'Compliance Management',
    category: 'Operations & Admin',
    keywords: ['compliance', 'audit', 'regulation', 'gavel', 'certified'],
    fixSummary:
      'Replaced "COMPLIANT" raster text with a verified certificate sheet, legal gavel, and solid cobalt audit checklist badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 26, 38, 5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 23, cy: 21, r: 5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '20.5,21 22.3,22.8 25.8,19.2' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 31, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 36, x2: 29, y2: 36 }, role: 'mutedStroke' },
      // Gavel top right
      { tag: 'rect', attrs: { x: 40, y: 15, width: 12, height: 6, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 46, y1: 21, x2: 53, y2: 28 }, role: 'stroke' },
      // Checklist card bottom right
      { tag: 'path', attrs: { d: chamferRectPath(34, 31, 20, 20, 4, 0, 1.5) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44, cy: 36, r: 3 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '42.5,36 43.7,37.2 46,34.8' }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 43, x2: 50, y2: 43 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 47, x2: 47, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'mgmt-business-performance',
    index: 31,
    name: 'Business Performance',
    category: 'Performance & Quality',
    keywords: ['performance', 'metrics', 'gauge', 'dashboard', 'results'],
    fixSummary:
      'Engineered a chamfered performance console featuring twin gauges, column chart, and a rising cobalt growth arrow.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 39, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 19, x2: 54, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.5, r: 0.9 }, role: 'solid' },
      // Gauges & bars
      { tag: 'rect', attrs: { x: 14, y: 23, width: 12, height: 10, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M16.5 30 A3.5 3.5 0 0 1 23.5 30' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 28, y: 23, width: 11, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 23, width: 9, height: 10, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 14, y: 36, width: 12, height: 10, rx: 1.5 }, role: 'mutedSurface' },
      // Upward growth arrow
      { tag: 'path', attrs: { d: 'M24 49 L38 38 L42 41 L51 31' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '45,31 51,31 51,37' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mgmt-goal-management',
    index: 32,
    name: 'Goal Management',
    category: 'Performance & Quality',
    keywords: ['goals', 'okr', 'target', 'milestone', 'progress'],
    fixSummary:
      'Replaced "PROGRESS", "MILESTONE", and "823%" raster text with a bullseye target hit by a cobalt arrow and three progress gauges.',
    primitives: [
      { tag: 'circle', attrs: { cx: 24, cy: 33, r: 14 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 24, cy: 33, r: 9 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 24, cy: 33, r: 4 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 17, y1: 46, x2: 14, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 46, x2: 34, y2: 52 }, role: 'stroke' },
      // Arrow
      { tag: 'line', attrs: { x1: 24, y1: 33, x2: 37, y2: 16 }, role: 'blueStroke' },
      { tag: 'polygon', attrs: { points: '35,13 40,13 38,18' }, role: 'blueSolid' },
      // Progress bars right
      { tag: 'rect', attrs: { x: 40, y: 17, width: 15, height: 5, rx: 2.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 40, y: 17, width: 11, height: 5, rx: 2.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 40, y: 29, width: 15, height: 5, rx: 2.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 40, y: 29, width: 8, height: 5, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 40, y: 41, width: 15, height: 5, rx: 2.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 40, y: 41, width: 13, height: 5, rx: 2.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-kpi-management',
    index: 33,
    name: 'KPI Management',
    category: 'Performance & Quality',
    keywords: ['kpi', 'metrics', 'analytics', 'percentage', 'scorecard'],
    fixSummary:
      'Replaced "KPI 75%" raster text with a clean chamfered metric header progress bar over column and trend charts.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 11, 42, 42, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 18, x2: 53, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 22, cy: 14.5, r: 0.9 }, role: 'solid' },
      // KPI header bar
      { tag: 'rect', attrs: { x: 16, y: 22, width: 32, height: 10, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 19, y: 25, width: 19, height: 4, rx: 2 }, role: 'blueSolid' },
      // Bar & trend charts bottom
      { tag: 'rect', attrs: { x: 16, y: 42, width: 4, height: 6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 22, y: 39, width: 4, height: 9 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 28, y: 36, width: 4, height: 12 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '35,46 40,41 44,44 49,37' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 37, r: 1.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-productivity-management',
    index: 34,
    name: 'Productivity Management',
    category: 'Performance & Quality',
    keywords: ['productivity', 'tasks', 'time management', 'checklist', 'output'],
    fixSummary:
      'Removed garbled "COORE" raster text and combined a checked task clipboard over laptop with a stacked-file stopwatch.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 21, width: 25, height: 26, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 9, y: 47, width: 29, height: 5, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: chamferRectPath(15, 13, 18, 28, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 20, y: 11, width: 8, height: 4, rx: 1 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '18,22 19.5,23.5 22,21' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 22.5, x2: 30, y2: 22.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,29 19.5,30.5 22,28' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 29.5, x2: 30, y2: 29.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,36 19.5,37.5 22,35' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 36.5, x2: 30, y2: 36.5 }, role: 'stroke' },
      // Stopwatch & stack right
      { tag: 'circle', attrs: { cx: 47, cy: 21, r: 7 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '47,17.5 47,21 49.5,22.5' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 40, y: 34, width: 14, height: 5, rx: 1 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 40, y: 40, width: 14, height: 5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 40, y: 46, width: 14, height: 5, rx: 1 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'mgmt-quality-management',
    index: 35,
    name: 'Quality Management',
    category: 'Performance & Quality',
    keywords: ['quality', 'qa', 'inspection', 'certified', 'award'],
    fixSummary:
      'Merged a chamfered QA document, gear-inspection lens, verified checkmark badge, and cobalt award ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(16, 11, 29, 40, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 29, cy: 20, r: 5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '26.5,20 28.3,21.8 31.8,18.2' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 26, y1: 30, x2: 40, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 35, x2: 38, y2: 35 }, role: 'mutedStroke' },
      // Gear magnifier left
      { tag: 'circle', attrs: { cx: 19, cy: 33, r: 9 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(19, 33, 6.2, 4.4, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 19, cy: 33, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 12, y1: 40, x2: 8, y2: 47 }, role: 'stroke' },
      // Seal bottom right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 44, 6.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '43.5,44 45.3,45.8 48.8,42.2' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-customer-relationship-management',
    index: 36,
    name: 'Customer Relationship Management',
    category: 'Performance & Quality',
    keywords: ['crm', 'customer', 'relationship', 'loyalty', 'retention'],
    fixSummary:
      'Centered a cobalt customer avatar beneath a heart loyalty badge surrounded by feedback, chat, and order touchpoints.',
    primitives: [
      { tag: 'path', attrs: { d: 'M32 19 C32 19 26 15.5 26 12.2 C26 10 28 8.8 30 9.8 C31 10.3 32 11.4 32 11.4 C32 11.4 33 10.3 34 9.8 C36 8.8 38 10 38 12.2 C38 15.5 32 19 32 19 Z' }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 8.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 2.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 37 C27 34 29 32.5 32 32.5 C35 32.5 37 34 37 37' }, role: 'blueSolid' },
      // Touchpoints
      { tag: 'rect', attrs: { x: 10, y: 17, width: 13, height: 10, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 10, y: 36, width: 13, height: 10, rx: 2 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(43, 15, 11, 12, 3, 0, 1) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 43, y: 31, width: 11, height: 10, rx: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 48, r: 5 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'mgmt-customer-experience-management',
    index: 37,
    name: 'Customer Experience Management',
    category: 'Performance & Quality',
    keywords: ['cx', 'customer experience', 'nps', 'sentiment', 'journey'],
    fixSummary:
      'Replaced journey stage and "NPS Score" raster text with a 4-face sentiment meter above clean milestone nodes and an NPS gauge bar.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 39, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 19, x2: 54, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.5, r: 0.9 }, role: 'solid' },
      // 4 sentiment faces
      { tag: 'circle', attrs: { cx: 17, cy: 27, r: 4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 27, cy: 27, r: 4 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 37, cy: 27, r: 4 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 47, cy: 27, r: 4 }, role: 'mutedSurface' },
      // Journey line
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 49, y2: 37 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 37, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 27, cy: 37, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 37, cy: 37, r: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 47, cy: 37, r: 2 }, role: 'mutedSurface' },
      // NPS bar
      { tag: 'rect', attrs: { x: 15, y: 43, width: 34, height: 4.5, rx: 2.2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 15, y: 43, width: 25, height: 4.5, rx: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-business-growth-management',
    index: 38,
    name: 'Business Growth Management',
    category: 'Performance & Quality',
    keywords: ['business growth', 'scaling', 'expansion', 'revenue', 'chart'],
    fixSummary:
      'Removed garbled "MAAAO 88%" raster text and framed rising enterprise column towers with a soaring cobalt arrow and sparkline card.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(24, 13, 18, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '27,23 30,19 34,21 39,16' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 10, y: 38, width: 11, height: 14, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 25, y: 32, width: 13, height: 20, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 42, y: 24, width: 12, height: 28, rx: 1 }, role: 'blueSolid' },
      // Growth arrow
      { tag: 'polyline', attrs: { points: '10,27 21,17 21,23' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '38,31 53,16' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '48,16 53,16 53,21' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mgmt-continuous-improvement',
    index: 39,
    name: 'Continuous Improvement',
    category: 'Performance & Quality',
    keywords: ['kaizen', 'pdca', 'continuous improvement', 'iteration', 'cycle'],
    fixSummary:
      'Replaced "PLAN DO CHECK ACT" raster text with a crisp 4-quadrant chamfered PDCA cycle ring around a rising cobalt improvement arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 30 A18 18 0 0 1 30 14 L30 22 A10 10 0 0 0 22 30 Z' }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M34 14 A18 18 0 0 1 50 30 L42 30 A10 10 0 0 0 34 22 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M50 34 A18 18 0 0 1 34 50 L34 42 A10 10 0 0 0 42 34 Z' }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M30 50 A18 18 0 0 1 14 34 L22 34 A10 10 0 0 0 30 42 Z' }, role: 'mutedSurface' },
      // Central upward improvement arrow
      { tag: 'polygon', attrs: { points: '32,22 39,30 35,30 35,41 29,41 29,30 25,30' }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-organizational-sustainability',
    index: 40,
    name: 'Organizational Sustainability',
    category: 'Performance & Quality',
    keywords: ['sustainability', 'esg', 'green business', 'ethics', 'balance'],
    fixSummary:
      'Replaced "SUSTAINABLE" raster banner text with an ESG enterprise tower topped by a cobalt leaf and flanked by gear, scale, and recycle cycle.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 21, width: 16, height: 23, rx: 1.5 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M32 21 C32 14 36 11 40 12 C40 17 36 21 32 21 Z' }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M32 21 C32 16 28 13 24 14 C24 18 28 21 32 21 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: gearPath(15, 19, 6, 4.2, 8) }, role: 'mutedSurface' },
      // Scale left
      { tag: 'line', attrs: { x1: 10, y1: 35, x2: 20, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 15, y2: 43 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '10,35 12.5,41 7.5,41' }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '20,35 22.5,41 17.5,41' }, role: 'blueAccent' },
      // Leaf & recycle right
      { tag: 'path', attrs: { d: 'M44 27 C44 19 48 15 53 16 C53 23 48 27 44 27 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M49 34 L54 43 H44 Z' }, role: 'mutedSurface' },
      // Base ESG plaque
      { tag: 'path', attrs: { d: chamferRectPath(19, 46, 26, 7, 2.5, 0, 1.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 24, y1: 49.5, x2: 40, y2: 49.5 }, role: 'inverseStroke' },
    ],
  },
];
