import { IconDefinition } from '../types/icon';

export const FREIGHT_CUSTOMS_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'exam-table',
    index: 21,
    name: 'Exam Table',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['customs inspection', 'exam table', 'open box', 'search', 'audit'],
    fixSummary: 'Balanced inspection workbench beneath an open corrugated cargo parcel and angled magnifying lens.',
    primitives: [
      // Open cardboard box flaps
      { tag: 'rect', attrs: { x: 20, y: 18, width: 22, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '20,18 16,13 28,12 31,18' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,18 46,13 34,12 31,18' }, role: 'accent' },
      // Inspection table bench
      { tag: 'rect', attrs: { x: 11, y: 31, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 35.5, width: 4, height: 15.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 35.5, width: 4, height: 15.5 }, role: 'surface' },
      // Magnifying lens lower right
      { tag: 'circle', attrs: { cx: 36, cy: 36, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 36, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 41, x2: 47, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'freight-quote',
    index: 22,
    name: 'Freight Quote',
    category: 'Billing, Duties & Tariffs',
    keywords: ['rate quote', 'shipping cost', 'route pricing', 'document', 'estimate'],
    fixSummary: 'Replaced raster "$" font glyph with clean vector currency path next to a crisp S-curve route estimation arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Vector "$" upper left
      { tag: 'line', attrs: { x1: 24, y1: 15, x2: 24, y2: 25 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26.5 17 C26.5 15.8 21.5 15.8 21.5 18 C21.5 20.2 26.5 19.8 26.5 22 C26.5 24 21.5 24 21.5 22.5' }, role: 'stroke' },
      // Route quote arrow
      { tag: 'circle', attrs: { cx: 23, cy: 31, r: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M25 31 C33 31 28 24 36 24 H42' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,21.5 42,24 39,26.5' }, role: 'stroke' },
      // Summary lines
      { tag: 'line', attrs: { x1: 21, y1: 38, x2: 43, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 43, x2: 43, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 47, x2: 34, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'rate-calculator',
    index: 23,
    name: 'Rate Calculator',
    category: 'Billing, Duties & Tariffs',
    keywords: ['freight calculator', 'shipping rate', 'monitor', 'route', 'vessel'],
    fixSummary: 'Converted "RATE" label text inside monitor screen into a pure vector quote strip beside route map pins and mini vessel.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 12, width: 48, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 16, width: 40, height: 22, rx: 1.5 }, role: 'surface' },
      // Route map inset left
      { tag: 'rect', attrs: { x: 15, y: 19, width: 17, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 23, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 26, r: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M19 25 Q23 31 28 27.5', 'stroke-dasharray': '2 2' }, role: 'stroke' },
      // Vessel & vector rate bar right
      { tag: 'path', attrs: { d: 'M36 24 H48 L46 28 H38 L36 24 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 14, height: 4, rx: 1 }, role: 'accent' },
      // Monitor stand & base
      { tag: 'rect', attrs: { x: 28, y: 44, width: 8, height: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 49, x2: 44, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'cargo-release',
    index: 24,
    name: 'Cargo Release',
    category: 'Stamps, Release & Trade',
    keywords: ['customs release', 'unlock', 'vessel', 'clearance', 'permit'],
    fixSummary: 'Aligned open security padlock left with customs clearance form behind and discharged container vessel silhouette bottom-right.',
    primitives: [
      // Clearance form back center
      { tag: 'path', attrs: { d: 'M24 10 H42 L48 16 V40 H24 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42 10 V16 H48' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 20, x2: 43, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 25, x2: 43, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 30, x2: 40, y2: 30 }, role: 'stroke' },
      // Open padlock left
      { tag: 'path', attrs: { d: 'M16 28 V20 C16 17.2 18.2 15 21 15 C23.8 15 26 17.2 26 20' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 28, width: 18, height: 16, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 34.5, r: 1.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 36.3, x2: 20, y2: 39.5 }, role: 'stroke' },
      // Discharged ship bottom-right
      { tag: 'rect', attrs: { x: 35, y: 34, width: 9, height: 6 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M30 40 H54 L50 48 H33 L30 40 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'delivery-order',
    index: 25,
    name: 'Delivery Order',
    category: 'Packaging, Yard & Handling',
    keywords: ['delivery order', 'd/o', 'freight truck', 'dispatch', 'checklist'],
    fixSummary: 'Symmetrized delivery box truck chassis and checkmark seal paired with clean floating checklist slip top-right.',
    primitives: [
      // Floating checklist top-right
      { tag: 'path', attrs: { d: 'M36 12 H48 L52 16 V32 H36 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 19 L41 21 L44 18' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 20, x2: 49, y2: 20 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 25 L41 27 L44 24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 26, x2: 49, y2: 26 }, role: 'stroke' },
      // Delivery truck body & cab
      { tag: 'rect', attrs: { x: 10, y: 24, width: 25, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 33, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 33 L21.8 34.8 L25.5 31' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 28 H43 L48 34 V42 H35 V28 Z' }, role: 'surface' },
      // Wheels
      { tag: 'circle', attrs: { cx: 17, cy: 45, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 45, r: 3.5 }, role: 'surface' },
    ],
  },
  {
    id: 'transit-dec',
    index: 26,
    name: 'Transit Dec.',
    category: 'Customs & Filings',
    keywords: ['t1 transit', 'route map', 'corridor', 'customs', 'bond'],
    fixSummary: 'Refined 3-panel folded transit route map with origin/destination map pins overlapping customs transit filing sheet.',
    primitives: [
      // Background lined filing sheet right
      { tag: 'rect', attrs: { x: 34, y: 18, width: 18, height: 28, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 24, x2: 48, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 29, x2: 48, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 34, x2: 48, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 39, x2: 45, y2: 39 }, role: 'stroke' },
      // 3-panel folded transit map left
      { tag: 'polygon', attrs: { points: '10,20 20,16 20,44 10,48' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '20,16 30,20 30,48 20,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30,20 39,16 39,44 30,48' }, role: 'surface' },
      // Route & pin
      { tag: 'path', attrs: { d: 'M14 38 L25 28 L34 32', 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M31 19 C31 16.8 32.8 15 35 15 C37.2 15 39 16.8 39 19 C39 22.5 35 25.5 35 25.5 C35 25.5 31 22.5 31 19 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'hazmat-dec',
    index: 27,
    name: 'Hazmat Dec.',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['dangerous goods', 'imdg', 'hazmat', 'skull', 'toxic cargo'],
    fixSummary: 'Rendered crisp symmetrical dangerous goods skull-and-crossbones emblem centered neatly inside declaration document.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Symmetrical skull & crossbones
      { tag: 'path', attrs: { d: 'M25 26 C25 21.5 28 19 32 19 C36 19 39 21.5 39 26 C39 28.5 37.5 30.5 36 31.5 V34 H28 V31.5 C26.5 30.5 25 28.5 25 26 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 26, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 34.5, cy: 26, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'line', attrs: { x1: 23, y1: 37, x2: 41, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 37, x2: 23, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'phytosanitary',
    index: 28,
    name: 'Phytosanitary',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['phytosanitary', 'agricultural', 'plant health', 'leaf', 'quarantine'],
    fixSummary: 'Symmetrized twin botanical inspection leaves inside crisp certificate frame with certified bottom-right ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L46 17 V50 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V17 H46' }, role: 'stroke' },
      // Centered twin botanical leaves
      { tag: 'line', attrs: { x1: 31, y1: 21, x2: 31, y2: 33 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M31 28 C25 28 22 24 22 19 C27 19 31 22 31 28 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M31 28 C37 28 40 24 40 19 C35 19 31 22 31 28 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 37, x2: 36, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 42, x2: 34, y2: 42 }, role: 'stroke' },
      // Bottom right ribbon seal
      { tag: 'polyline', attrs: { points: '40,44 39,53 43,51 47,53 46,44' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'fumigation-cert',
    index: 29,
    name: 'Fumigation Cert',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['fumigation', 'ispm15', 'treatment cert', 'biohazard', 'quarantine'],
    fixSummary: 'Replaced raster "FUMIGATED" ribbon text with clean angled stamp bar beneath symmetrical trefoil fumigation emblem.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Caution triangle with 3 clean fumigation discs
      { tag: 'polygon', attrs: { points: '32,16 42,33 22,33' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 23.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 29, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35, cy: 29, r: 1.8 }, role: 'accent' },
      // Angled treatment stamp replacing "FUMIGATED"
      { tag: 'rect', attrs: { x: 20, y: 37, width: 24, height: 8, rx: 1.5, transform: 'rotate(-10 32 41)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 41, x2: 40, y2: 41, transform: 'rotate(-10 32 41)' }, role: 'stroke' },
    ],
  },
  {
    id: 'port-storage',
    index: 30,
    name: 'Port Storage',
    category: 'Packaging, Yard & Handling',
    keywords: ['terminal storage', 'demurrage', 'gantry crane', 'crate', 'container'],
    fixSummary: 'Symmetrized lattice crane mast, suspended hoist hook, stacked ISO container and timber crate on quay slab.',
    primitives: [
      { tag: 'line', attrs: { x1: 9, y1: 52, x2: 55, y2: 52 }, role: 'stroke' },
      // Crane frame & boom
      { tag: 'rect', attrs: { x: 18, y: 20, width: 6, height: 32 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 24, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 26, x2: 18, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 24, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 35, x2: 18, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 15, width: 40, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 10, x2: 11, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 10, x2: 49, y2: 15 }, role: 'stroke' },
      // Hoist cable & hook
      { tag: 'line', attrs: { x1: 45, y1: 20, x2: 45, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 28 C47 28 47.5 31 45 32.5' }, role: 'stroke' },
      // Stacked container & crate
      { tag: 'rect', attrs: { x: 27, y: 36, width: 23, height: 16, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 39, x2: 33, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38.5, y1: 39, x2: 38.5, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 39, x2: 44, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'demurrage-inv',
    index: 31,
    name: 'Demurrage Inv',
    category: 'Billing, Duties & Tariffs',
    keywords: ['demurrage', 'late fee', 'port delay', 'clock', 'container'],
    fixSummary: 'Converted "INVOICE" text on background slip to a clean vector header strip behind crisp delay clock and ribbed container.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 12 H36 L42 18 V44 H14 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 12 V18 H42' }, role: 'stroke' },
      // Vector header & rows replacing "INVOICE"
      { tag: 'rect', attrs: { x: 18, y: 17, width: 16, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 23, width: 16, height: 9, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 27.5, x2: 34, y2: 27.5 }, role: 'stroke' },
      // Delay clock upper right & container bottom right
      { tag: 'circle', attrs: { cx: 40, cy: 29, r: 7.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 24.5 V29 L43 31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 24, y: 37, width: 26, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 40, x2: 29, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 40, x2: 34, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 40, x2: 39, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 40, x2: 44, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'detention-notice',
    index: 32,
    name: 'Detention Notice',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['detention', 'warning notice', 'stopwatch', 'delay', 'hold'],
    fixSummary: 'Balanced warning exclamation triangle inside notice sheet above a clean corner stopwatch timer.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 H39 L47 19 V48 H15 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 11 V19 H47' }, role: 'stroke' },
      // Warning triangle center
      { tag: 'polygon', attrs: { points: '31,17 40,32 22,32' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 22, x2: 31, y2: 27 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 31, cy: 29.5, r: 0.9 }, role: 'solid', noStroke: true },
      // Notice body lines
      { tag: 'line', attrs: { x1: 20, y1: 37, x2: 34, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 32, y2: 42 }, role: 'stroke' },
      // Stopwatch timer bottom right
      { tag: 'line', attrs: { x1: 41, y1: 30, x2: 47, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 30, x2: 44, y2: 33 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 6.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 38 V42 L47 44' }, role: 'stroke' },
    ],
  },
  {
    id: 'tracking-label',
    index: 33,
    name: 'Tracking Label',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['shipping label', 'barcode', 'qr code', 'awb', 'waybill'],
    fixSummary: 'Simplified noisy micro-QR matrix into crisp symmetrical 3-corner finder squares alongside linear barcode and route pin.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 12, width: 38, height: 40, rx: 3 }, role: 'surface' },
      // Linear barcode top
      { tag: 'rect', attrs: { x: 18, y: 16, width: 28, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 18, x2: 21, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 18, x2: 25, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 18, x2: 29, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 18, x2: 33, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 18, x2: 37, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 18, x2: 41, y2: 24 }, role: 'stroke' },
      // Clean symmetrical QR finder squares bottom left
      { tag: 'rect', attrs: { x: 18, y: 31, width: 6, height: 6, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 31, width: 6, height: 6, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 40, width: 6, height: 6, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 41, width: 4, height: 4, rx: 0.5 }, role: 'solid', noStroke: true },
      // Location pin bottom right
      { tag: 'path', attrs: { d: 'M37 36 C37 32.7 39.7 30 43 30 C46.3 30 49 32.7 49 36 C49 41 43 46 43 46 C43 46 37 41 37 36 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 36, r: 1.8 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'valuation-sheet',
    index: 34,
    name: 'Valuation Sheet',
    category: 'Billing, Duties & Tariffs',
    keywords: ['customs valuation', 'audit', 'financial', 'tax rate', 'magnifier'],
    fixSummary: 'Converted font "$" and "%" signs to pure vector geometric marks paired with tabular ledger and magnifying lens.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 10 H36 L44 18 V50 H14 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 10 V18 H44' }, role: 'stroke' },
      // Vector "$" upper left
      { tag: 'line', attrs: { x1: 22, y1: 15, x2: 22, y2: 23 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24.2 16.5 C24.2 15.5 19.8 15.5 19.8 17.5 C19.8 19.5 24.2 19 24.2 21 C24.2 22.8 19.8 22.8 19.8 21.5' }, role: 'stroke' },
      // Spreadsheet grid
      { tag: 'rect', attrs: { x: 18, y: 27, width: 19, height: 18, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27.5, y1: 27, x2: 27.5, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 33, x2: 37, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 39, x2: 37, y2: 39 }, role: 'stroke' },
      // Overlapping % magnifier lens bottom right
      { tag: 'circle', attrs: { cx: 38, cy: 36, r: 8.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44, y1: 42, x2: 50, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 39, x2: 41, y2: 33 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 33.5, r: 1.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 38.5, r: 1.2 }, role: 'accent' },
    ],
  },
  {
    id: 'compliance',
    index: 35,
    name: 'Compliance',
    category: 'Customs & Filings',
    keywords: ['trade compliance', 'global audit', 'checklist', 'globe', 'verified'],
    fixSummary: 'Aligned meridian globe left beneath verified clipboard checklist and circular compliance stamp badge.',
    primitives: [
      // Latitude/longitude globe left
      { tag: 'circle', attrs: { cx: 23, cy: 34, r: 13 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 23, cy: 34, rx: 6, ry: 13 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 34, x2: 36, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 27, x2: 34, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 41, x2: 34, y2: 41 }, role: 'stroke' },
      // Checklist clipboard right
      { tag: 'rect', attrs: { x: 31, y: 16, width: 20, height: 29, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 12, width: 8, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 24 L35.8 25.8 L38.5 23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 24.5, x2: 47, y2: 24.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 31 L35.8 32.8 L38.5 30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 31.5, x2: 47, y2: 31.5 }, role: 'stroke' },
      // Check seal bottom right
      { tag: 'circle', attrs: { cx: 43, cy: 44, r: 6.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40.2 44 L42 45.8 L45.8 42' }, role: 'stroke' },
    ],
  },
  {
    id: 'customs-gateway',
    index: 36,
    name: 'Customs Gateway',
    category: 'Stamps, Release & Trade',
    keywords: ['edi portal', 'customs web', 'e-filing', 'globe', 'browser'],
    fixSummary: 'Balanced customs EDI browser frame with title bar dots, trade globe panel left, and interactive mouse pointer.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 42, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 17 C11 15.3 12.3 14 14 14 H50 C51.7 14 53 15.3 53 17 V22 H11 V17 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 18, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 20, cy: 18, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 24, cy: 18, r: 1 }, role: 'solid', noStroke: true },
      // Web trade globe left inside page
      { tag: 'rect', attrs: { x: 15, y: 26, width: 15, height: 17, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 34.5, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17.5, y1: 34.5, x2: 27.5, y2: 34.5 }, role: 'stroke' },
      // Filing lines & cursor right
      { tag: 'line', attrs: { x1: 34, y1: 28, x2: 49, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 33, x2: 49, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 38, x2: 42, y2: 38 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '44,36 45,45 47.5,42.5 51,42.5' }, role: 'accent' },
    ],
  },
  {
    id: 'cargo-scanner',
    index: 37,
    name: 'Cargo Scanner',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['barcode gun', 'handheld scanner', 'parcel scan', 'inventory', 'warehousing'],
    fixSummary: 'Clarified three stacked shipping parcels, clean dashed scan laser beam, and ergonomic handheld barcode trigger gun.',
    primitives: [
      // Three stacked cartons left
      { tag: 'rect', attrs: { x: 18, y: 18, width: 13, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 21, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 31, width: 13, height: 13, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 31, width: 13, height: 13, rx: 1 }, role: 'accent' },
      // Scan beam laser
      { tag: 'line', attrs: { x1: 29, y1: 23, x2: 40, y2: 23, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      // Handheld barcode scanner right
      { tag: 'path', attrs: { d: 'M41 18 H53 V26 H46 L49 44 H42 L39 26 L41 18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 19, width: 5, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'export-tray',
    index: 38,
    name: 'Export Tray',
    category: 'Packaging, Yard & Handling',
    keywords: ['outbox tray', 'export filings', 'desk tray', 'documents', 'customs'],
    fixSummary: 'Converted "EXPORT" raster label on tray front into a clean pure vector upward-export arrow emblem holding stacked filings.',
    primitives: [
      // Stacked export filings inside tray
      { tag: 'rect', attrs: { x: 22, y: 12, width: 20, height: 22, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 28, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 23, x2: 41, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 28, x2: 37, y2: 28 }, role: 'stroke' },
      // Desk organizer tray housing
      { tag: 'path', attrs: { d: 'M14 29 H18 V35 H46 V29 H50 V50 H14 V29 Z' }, role: 'accent' },
      // Pure vector export arrow plaque on tray front
      { tag: 'rect', attrs: { x: 22, y: 39, width: 20, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 42.5, x2: 35, y2: 42.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '32.5,40 35,42.5 32.5,45' }, role: 'stroke' },
    ],
  },
  {
    id: 'import-stamp',
    index: 39,
    name: 'Import Stamp',
    category: 'Stamps, Release & Trade',
    keywords: ['import passed', 'cleared', 'rubber stamp', 'customs check', 'badge'],
    fixSummary: 'Converted "IMPORT PASSED" raster text into a crisp angled checkmark stamp plaque alongside document lines and stamp tool.',
    primitives: [
      // Declaration slip background right
      { tag: 'path', attrs: { d: 'M26 11 H46 L52 17 V39 H26 V11 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 47, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 47, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 44, y2: 30 }, role: 'stroke' },
      // Hand rubber stamp left
      { tag: 'path', attrs: { d: 'M18 20 C18 17 20 15 22 15 C24 15 26 17 26 20 C26 23 24 25.5 24 28 H20 C20 25.5 18 23 18 20 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 28, width: 18, height: 6, rx: 1 }, role: 'accent' },
      // Angled cleared seal badge replacing "IMPORT PASSED"
      { tag: 'rect', attrs: { x: 25, y: 38, width: 24, height: 11, rx: 1.5, transform: 'rotate(-10 37 43.5)' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M29 44 L31.5 46.5 L36 41.5', transform: 'rotate(-10 37 43.5)' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 44, x2: 45, y2: 44, transform: 'rotate(-10 37 43.5)' }, role: 'stroke' },
    ],
  },
  {
    id: 'pay-receipt',
    index: 40,
    name: 'Pay Receipt',
    category: 'Stamps, Release & Trade',
    keywords: ['paid receipt', 'freight settlement', 'payment', 'proof', 'invoice'],
    fixSummary: 'Converted "$" and "PAID" raster text into clean vector currency symbol and verified payment seal below freight truck graphic.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H41 L49 18 V52 H15 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M41 10 V18 H49' }, role: 'stroke' },
      // Mini freight truck top inside receipt
      { tag: 'rect', attrs: { x: 21, y: 18, width: 13, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 21 H39 L42 24.5 V27 H34 V21 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 29, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 29, r: 2 }, role: 'surface' },
      // Vector "$" bottom-left
      { tag: 'line', attrs: { x1: 22, y1: 36, x2: 22, y2: 46 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24.5 38 C24.5 36.8 19.5 36.8 19.5 39 C19.5 41.2 24.5 40.8 24.5 43 C24.5 45 19.5 45 19.5 43.5' }, role: 'stroke' },
      // Stamped verified payment seal replacing "PAID"
      { tag: 'rect', attrs: { x: 28, y: 37, width: 16, height: 8, rx: 1.5, transform: 'rotate(-10 36 41)' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M31 41 L33 43 L37 39', transform: 'rotate(-10 36 41)' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 41, x2: 42, y2: 41, transform: 'rotate(-10 36 41)' }, role: 'stroke' },
    ],
  },
];
