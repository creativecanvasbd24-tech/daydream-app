import { IconDefinition } from '../types/icon';

export const PURCHASING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'delivery-docket',
    index: 21,
    name: 'Delivery Docket',
    category: 'Operations & Fulfillment',
    keywords: ['docket', 'delivery note', 'truck', 'shipment', 'clipboard'],
    fixSummary: 'Stripped outer square border and converted "DOCKET" label into pure vector header bar above delivery truck.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 42, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 17, width: 28, height: 33, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 8, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 20, width: 20, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 29, x2: 42, y2: 29 }, role: 'stroke' },
      // Delivery truck + motion lines
      { tag: 'rect', attrs: { x: 24, y: 34, width: 12, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 36 H41 L44 39.5 V43 H36 V36 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 44.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 44.5, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 37, x2: 22, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 40, x2: 22, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'three-way-matching',
    index: 22,
    name: 'Three-Way Matching',
    category: 'Operations & Fulfillment',
    keywords: ['3-way matching', 'po', 'invoice', 'verification', 'reconciliation'],
    fixSummary: 'Removed shaded circular border, converted "PO" and "INVOICE" labels into clean vector title plaques, and balanced document stack with check badge.',
    primitives: [
      // Back PO sheet
      { tag: 'path', attrs: { d: 'M11 11 H29 L35 17 V39 H11 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M29 11 V17 H35' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 15, width: 10, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 24, x2: 28, y2: 24 }, role: 'stroke' },
      // Back right sheet
      { tag: 'path', attrs: { d: 'M35 12 H47 L52 17 V36 H35 V12 Z' }, role: 'surface' },
      // Front Invoice sheet
      { tag: 'path', attrs: { d: 'M21 21 H39 L45 27 V49 H21 V21 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 21 V27 H45' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 25, width: 13, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 34, x2: 40, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 39, x2: 36, y2: 39 }, role: 'stroke' },
      // Check circle bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 7.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M41.5 44 L44 46.5 L48.5 41.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'workflow-board',
    index: 23,
    name: 'Workflow Board',
    category: 'Operations & Fulfillment',
    keywords: ['kanban', 'workflow', 'board', 'stages', 'tasks'],
    fixSummary: 'Stripped outer square border and aligned 3 equal Kanban columns with symmetrical task cards.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 36, rx: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 22, x2: 54, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 14, x2: 24.5, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39.5, y1: 14, x2: 39.5, y2: 50 }, role: 'stroke' },
      // Header bars
      { tag: 'line', attrs: { x1: 13, y1: 18, x2: 21, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 18, x2: 36, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 18, x2: 51, y2: 18 }, role: 'stroke' },
      // Kanban cards
      { tag: 'rect', attrs: { x: 13, y: 26, width: 8.5, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 26, width: 9, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 37, width: 9, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42.5, y: 26, width: 8.5, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42.5, y: 37, width: 8.5, height: 8, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'tender-opening',
    index: 24,
    name: 'Tender Opening',
    category: 'Requisitions & Bidding',
    keywords: ['tender', 'unlock', 'key', 'bid opening', 'security'],
    fixSummary: 'Removed shaded circular border and clarified key entering tender box slot above front padlock.',
    primitives: [
      // Angled key top
      { tag: 'circle', attrs: { cx: 39, cy: 13, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 13, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 16, x2: 28, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 21, x2: 33, y2: 23 }, role: 'stroke' },
      // Tender box
      { tag: 'rect', attrs: { x: 12, y: 25, width: 40, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 28.5, x2: 44, y2: 28.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 32, width: 34, height: 21, rx: 1.5 }, role: 'accent' },
      // Padlock centered on front
      { tag: 'path', attrs: { d: 'M28 39 V36.5 A4 4 0 0 1 36 36.5 V39' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 39, width: 12, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 1.3 }, role: 'solid', noStroke: true },
      { tag: 'line', attrs: { x1: 32, y1: 44, x2: 32, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'vendor-audit',
    index: 25,
    name: 'Vendor Audit',
    category: 'Suppliers & Evaluation',
    keywords: ['audit', 'report', 'inspection', 'checklist', 'magnifying glass'],
    fixSummary: 'Removed shaded circular border, converted "REPORT" font text into crisp vector plaque, and aligned checked boxes with inspection lens.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 10 H36 L44 18 V50 H13 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 10 V18 H44' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 15, width: 16, height: 5, rx: 1 }, role: 'accent' },
      // Checkboxes
      { tag: 'rect', attrs: { x: 18, y: 24, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 26.5 L20.5 28 L22.5 25' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 26.5, x2: 38, y2: 26.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 32, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 34.5 L20.5 36 L22.5 33' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 40, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 42.5 L20.5 44 L22.5 41' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 42.5, x2: 31, y2: 42.5 }, role: 'stroke' },
      // Magnifying glass bottom-right
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36.5 36 L38.5 38 L42 34' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 42.5, x2: 53, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'sourcing-map',
    index: 26,
    name: 'Sourcing Map',
    category: 'Operations & Fulfillment',
    keywords: ['sourcing map', 'global sourcing', 'route', 'pins', 'supply'],
    fixSummary: 'Stripped outer square border and cleaned 3-panel folded map with dashed sourcing route between dual location pins.',
    primitives: [
      { tag: 'polygon', attrs: { points: '10,19 24,14 24,48 10,53' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,14 39,19 39,53 24,48' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,19 54,14 54,48 39,53' }, role: 'surface' },
      // Route path
      { tag: 'path', attrs: { d: 'M18 39 C24 31 28 43 34 35 C38 30 42 34 45 29', 'stroke-dasharray': '3 2' }, role: 'stroke' },
      // Left pin
      { tag: 'path', attrs: { d: 'M18 23 A4.5 4.5 0 1 1 22.5 27.5 L18 35 L13.5 27.5 A4.5 4.5 0 0 1 18 23 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 27, r: 1.6 }, role: 'surface' },
      // Right pin
      { tag: 'path', attrs: { d: 'M45 11 A5 5 0 1 1 50 16 L45 25 L40 16 A5 5 0 0 1 45 11 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 16, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'supplier-diversity',
    index: 27,
    name: 'Supplier Diversity',
    category: 'Suppliers & Evaluation',
    keywords: ['diversity', 'inclusion', 'global', 'handshake', 'suppliers'],
    fixSummary: 'Removed shaded circular border and refined globe meridian geometry flanked by dual inclusive supplier avatars and central handshake.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 20, rx: 7, ry: 7 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 20, rx: 3, ry: 7 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 20, x2: 39, y2: 20 }, role: 'stroke' },
      // Flanking community avatars
      { tag: 'circle', attrs: { cx: 20, cy: 22, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 21, r: 1.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 22, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 21, r: 1.3 }, role: 'accent' },
      // Shaking hands across globe
      { tag: 'path', attrs: { d: 'M13 33 L22 28 L31 33 L42 28 L51 33 L45 43 L32 39 L19 43 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 44 A11 11 0 0 0 40 44' }, role: 'stroke' },
    ],
  },
  {
    id: 'savings-report',
    index: 28,
    name: 'Savings Report',
    category: 'Spend, Risk & Systems',
    keywords: ['savings', 'cost reduction', 'spend', 'downward trend', 'dollar'],
    fixSummary: 'Stripped outer square border, converted "$" coin glyph into pure vector mark, and aligned descending cost bars with reduction arrow.',
    primitives: [
      { tag: 'polyline', attrs: { points: '12,13 12,50 52,50' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 26, width: 6, height: 24, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 31, width: 6, height: 19, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 36, width: 6, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 40, width: 6, height: 10, rx: 1 }, role: 'surface' },
      // Downward cost reduction trend arrow
      { tag: 'path', attrs: { d: 'M18 16 L46 34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,35 47,35 46,29' }, role: 'stroke' },
      // Pure vector coin badge top-right
      { tag: 'circle', attrs: { cx: 45, cy: 17, r: 6.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 13.5, x2: 45, y2: 20.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 17, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'signature-pad',
    index: 29,
    name: 'Signature Pad',
    category: 'Contracts & Compliance',
    keywords: ['esign', 'signature', 'tablet', 'stylus', 'signoff'],
    fixSummary: 'Removed shaded circular border and converted italic "Sign" text into an authentic hand-drawn vector signature curve beside tablet stylus.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 20, width: 42, height: 28, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 24, width: 34, height: 20, rx: 1.5 }, role: 'surface' },
      // Stylus cable
      { tag: 'path', attrs: { d: 'M31 20 C31 15 36 14 40 15' }, role: 'stroke' },
      // Pure vector cursive signature path
      { tag: 'path', attrs: { d: 'M19 36 C21 31 24 31 23 36 C22 39 27 33 29 36 C31 38 35 33 38 36' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 40, x2: 45, y2: 40 }, role: 'stroke' },
      // Stylus pen overlapping right
      { tag: 'path', attrs: { d: 'M48 16 L52 19 L43 35 L39 37 L40 32 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'performance-chart',
    index: 30,
    name: 'Performance Chart',
    category: 'Spend, Risk & Systems',
    keywords: ['performance', 'growth', 'stars', 'trophy', 'kpi'],
    fixSummary: 'Stripped outer square border and built symmetrical 5-point stars, crisp trophy cup, and ascending performance bars.',
    primitives: [
      { tag: 'polyline', attrs: { points: '11,13 11,49 52,49' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 6, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 34, width: 6, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 28, width: 6, height: 21, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 23, width: 6, height: 26, rx: 1 }, role: 'surface' },
      // Curved upward arrow
      { tag: 'path', attrs: { d: 'M15 35 Q30 31 44 19' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,18 45,18 44,24' }, role: 'stroke' },
      // Two symmetrical 5-point stars
      { tag: 'polygon', attrs: { points: '25,14 26.2,16.5 29,16.9 27,18.8 27.5,21.6 25,20.3 22.5,21.6 23,18.8 21,16.9 23.8,16.5' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '46,10 47,12 49.2,12.3 47.6,13.9 48,16.1 46,15 44,16.1 44.4,13.9 42.8,12.3 45,12' }, role: 'accent' },
      // Trophy cup bottom-right
      { tag: 'path', attrs: { d: 'M41 37 H51 V41 A5 5 0 0 1 41 41 V37 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46, y1: 46, x2: 46, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 50, x2: 50, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'risk-matrix',
    index: 31,
    name: 'Risk Matrix',
    category: 'Spend, Risk & Systems',
    keywords: ['risk matrix', 'threat', 'assessment', 'grid', 'alert'],
    fixSummary: 'Normalized jarring rainbow grid colors into unified duotone surface/accent risk tiers, stripped outer square border, and sharpened exclamation circle.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 34, height: 34, rx: 2 }, role: 'surface' },
      // Upper-right high-risk tier cells in accent
      { tag: 'rect', attrs: { x: 11, y: 12, width: 11.3, height: 11.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.3, y: 12, width: 11.4, height: 11.3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.7, y: 12, width: 11.3, height: 11.3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 23.3, width: 11.3, height: 11.4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.3, y: 23.3, width: 11.4, height: 11.4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.7, y: 23.3, width: 11.3, height: 11.4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 34.7, width: 11.3, height: 11.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.3, y: 34.7, width: 11.4, height: 11.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.7, y: 34.7, width: 11.3, height: 11.3 }, role: 'surface' },
      // Exclamation badge bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 9.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 39, x2: 45, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 48.2, r: 1.2 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'order-amendment',
    index: 32,
    name: 'Order Amendment',
    category: 'Contracts & Compliance',
    keywords: ['amendment', 'change order', 'revision', 'edit', 'update'],
    fixSummary: 'Removed shaded circular border and symmetrized left/right amendment cycle arrows framing edited purchase order sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 12 H39 L46 19 V51 H17 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 12 V19 H46' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 25, width: 20, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 31.5, x2: 41, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 25, x2: 31, y2: 38 }, role: 'stroke' },
      // Left & right amendment cycle arrows
      { tag: 'path', attrs: { d: 'M13 24 A16 16 0 0 0 13 42' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '10,40 13.5,42.5 14.5,38.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 40 A16 16 0 0 0 51 22' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '54,24 50.5,21.5 49.5,25.5' }, role: 'stroke' },
      // Diagonal editing pen
      { tag: 'path', attrs: { d: 'M49 27 L53 31 L39 45 L34 47 L36 42 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'blanket-agreement',
    index: 33,
    name: 'Blanket Agreement',
    category: 'Contracts & Compliance',
    keywords: ['bpa', 'blanket agreement', 'folder', 'shield', 'master contract'],
    fixSummary: 'Removed shaded circular border and converted "BPA" text into crisp geometric shield stripes beside tabbed contract folder.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 19 H23 L26 23 H51 V49 H11 V19 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 12 H40 L45 17 V31 H20 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 12 V17 H45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 20, x2: 40, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 25, x2: 37, y2: 25 }, role: 'stroke' },
      // Front BPA vector shield plaque bottom-right
      { tag: 'path', attrs: { d: 'M33 32 L42 29 L51 32 V41 C51 46.5 46.5 50.5 42 52 C37.5 50.5 33 46.5 33 41 V32 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 37, x2: 47, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 42, x2: 45, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'framework-agreement',
    index: 34,
    name: 'Framework Agreement',
    category: 'Contracts & Compliance',
    keywords: ['framework', 'partnership', 'nodes', 'puzzle', 'folder'],
    fixSummary: 'Stripped outer square border and simplified folder front diagrams into clean multi-node link left and interlocking puzzle join right.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 18 H23 L26 22 H53 V50 H11 V18 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 11 H42 L47 16 V26 H22 V11 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 18, x2: 42, y2: 18 }, role: 'stroke' },
      // Network triad left on folder
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 27, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 27, y2: 41 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 36, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 31, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 41, r: 2.5 }, role: 'surface' },
      // Interlocking agreement badge right
      { tag: 'rect', attrs: { x: 34, y: 29, width: 14, height: 14, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 36 L40 39 L45 33' }, role: 'stroke' },
    ],
  },
  {
    id: 'payment-request',
    index: 35,
    name: 'Payment Request',
    category: 'Spend, Risk & Systems',
    keywords: ['payment', 'bill', 'invoice', 'remittance', 'dollar'],
    fixSummary: 'Removed shaded circular border and converted "$" and "bill" font glyphs into crisp vector currency badge and remittance line.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H37 L44 17 V51 H15 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 10 V17 H44' }, role: 'stroke' },
      // Pure vector $ badge top-left
      { tag: 'circle', attrs: { cx: 22.5, cy: 19, r: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22.5, y1: 16, x2: 22.5, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 29, x2: 39, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 36, y2: 35 }, role: 'stroke' },
      // Pure vector "bill" label bar
      { tag: 'rect', attrs: { x: 19, y: 42, width: 11, height: 4.5, rx: 1 }, role: 'accent' },
      // Curved outgoing payment arrow right
      { tag: 'path', attrs: { d: 'M33 44 Q41 44 46 39 L44 36 L54 38 L50 47 L48 44 Q42 49 33 46 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'complaint-form',
    index: 36,
    name: 'Complaint Form',
    category: 'Spend, Risk & Systems',
    keywords: ['complaint', 'issue', 'dispute', 'feedback', 'warning'],
    fixSummary: 'Stripped outer square border and paired warning-triangle form with expressive frowning complaint bubble.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 11 H37 L44 18 V50 H13 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 11 V18 H44' }, role: 'stroke' },
      // Warning triangle
      { tag: 'polygon', attrs: { points: '25,18 32,30 18,30' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 22, x2: 25, y2: 25.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 27.8, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 32, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 34, y2: 42 }, role: 'stroke' },
      // Frowning speech bubble right
      { tag: 'path', attrs: { d: 'M33 34 A9.5 8.5 0 1 1 42 42.5 L38 47 L38.5 42 A9.5 8.5 0 0 1 33 34 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 32.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 45.5, cy: 32.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'path', attrs: { d: 'M39.5 38 Q42.5 35.5 45.5 38' }, role: 'stroke' },
    ],
  },
  {
    id: 'procurement-dashboard',
    index: 37,
    name: 'Procurement Dashboard',
    category: 'Spend, Risk & Systems',
    keywords: ['dashboard', 'analytics', 'kpi', 'monitor', 'charts'],
    fixSummary: 'Removed shaded circular border and rebuilt crisp monitor widgets (pie chart, trend bars, gauge dial) without micro-text clutter.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 16, width: 36, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 44, x2: 32, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 51, x2: 42, y2: 51 }, role: 'stroke' },
      // Pie widget top-left
      { tag: 'circle', attrs: { cx: 21, cy: 23, r: 4.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 23 L21 18.5 A4.5 4.5 0 0 1 25.5 23 Z' }, role: 'surface' },
      // Gauge widget top-right
      { tag: 'path', attrs: { d: 'M36 25 A6 6 0 0 1 48 25' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 25, x2: 45.5, y2: 21.5 }, role: 'stroke' },
      // Trend bars bottom
      { tag: 'rect', attrs: { x: 17, y: 33, width: 4, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 31, width: 4, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 32, width: 4, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 29, width: 4, height: 9 }, role: 'accent' },
    ],
  },
  {
    id: 'event-calendar',
    index: 38,
    name: 'Event Calendar',
    category: 'Spend, Risk & Systems',
    keywords: ['sourcing event', 'calendar', 'schedule', 'deadline', 'clock'],
    fixSummary: 'Stripped outer square tile border, converted "SOURCING" header text into crisp vector band, and aligned date grid with clock badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 15, width: 36, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 18 A3 3 0 0 1 14 15 H44 A3 3 0 0 1 47 18 V24 H11 V18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 11, width: 4, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 11, width: 4, height: 7, rx: 1.5 }, role: 'surface' },
      // Date cells
      { tag: 'rect', attrs: { x: 15, y: 28, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 28, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 28, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 36, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 36, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      // Clock bottom-right
      { tag: 'circle', attrs: { cx: 44, cy: 43, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 43, r: 6.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '44,39 44,43 47,45' }, role: 'stroke' },
    ],
  },
  {
    id: 'purchasing-card',
    index: 39,
    name: 'Purchasing Card',
    category: 'Spend, Risk & Systems',
    keywords: ['p-card', 'corporate card', 'payment', 'cart', 'procurement card'],
    fixSummary: 'Removed shaded circular border, converted "P-CARD" font text into crisp card banner bar, and sharpened EMV chip and shopping cart glyph.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 3.5 }, role: 'accent' },
      // P-CARD vector bar
      { tag: 'rect', attrs: { x: 26, y: 21, width: 23, height: 4.5, rx: 1 }, role: 'surface' },
      // EMV chip left
      { tag: 'rect', attrs: { x: 15, y: 28, width: 9, height: 7, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 31.5, x2: 24, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.5, y1: 28, x2: 19.5, y2: 35 }, role: 'stroke' },
      // Mini shopping cart right
      { tag: 'polyline', attrs: { points: '37,29 39.5,29 41.5,35 48,35 49.5,31 40.5,31' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 42, cy: 37.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 47, cy: 37.5, r: 1 }, role: 'solid', noStroke: true },
      // Overlapping card network circles bottom-right
      { tag: 'circle', attrs: { cx: 42, cy: 42, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 42, r: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 33, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'archive-cabinet',
    index: 40,
    name: 'Archive Cabinet',
    category: 'Operations & Fulfillment',
    keywords: ['archive', 'cabinet', 'records', 'folders', 'drawer'],
    fixSummary: 'Stripped outer square border and converted "ARCHIVE" folder text into crisp vector label bar inside open filing drawer.',
    primitives: [
      { tag: 'polygon', attrs: { points: '17,12 47,12 52,27 12,27' }, role: 'accent' },
      // Staggered archive folders
      { tag: 'path', attrs: { d: 'M18 16 H29 L31 19 H46 V27 H18 V16 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 20, width: 24, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 23.5, x2: 40, y2: 23.5 }, role: 'stroke' },
      // Drawer box front
      { tag: 'rect', attrs: { x: 12, y: 27, width: 40, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 31, width: 32, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 39, x2: 38, y2: 39 }, role: 'stroke' },
    ],
  },
];
