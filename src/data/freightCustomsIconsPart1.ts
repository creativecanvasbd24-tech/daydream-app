import { IconDefinition } from '../types/icon';

export const FREIGHT_CUSTOMS_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'bill-of-lading',
    index: 1,
    name: 'Bill of Lading',
    category: 'Customs & Filings',
    keywords: ['bol', 'shipping document', 'vessel', 'cargo', 'manifest'],
    fixSummary: 'Removed outer circular badge frame and clarified layered vessel header, document checkboxes, cargo ship emblem, and checklist card.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 10 H34 L40 16 V46 H14 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 10 V16 H40' }, role: 'stroke' },
      // Top mini ship glyph & form lines
      { tag: 'rect', attrs: { x: 20, y: 14, width: 10, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18 18 H34 L32 22 H20 L18 18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 26, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 28, x2: 35, y2: 28 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 33, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 32, y2: 35 }, role: 'stroke' },
      // Foreground checklist card right & mini vessel left
      { tag: 'rect', attrs: { x: 35, y: 27, width: 17, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M38 33 L40 35 L43 32' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 34, x2: 49, y2: 34 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38 39 L40 41 L43 38' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 40, x2: 49, y2: 40 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10 42 H31 L28 50 H13 L10 42 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'invoice',
    index: 2,
    name: 'Invoice',
    category: 'Billing, Duties & Tariffs',
    keywords: ['commercial invoice', 'billing', 'customs value', 'ledger', 'cost'],
    fixSummary: 'Converted font-dependent "$" glyph into a pure geometric vector currency mark above a crisp 3-row commercial invoice ledger.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Pure vector "$" mark top-left
      { tag: 'line', attrs: { x1: 25, y1: 15, x2: 25, y2: 25 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27.5 17 C27.5 15.8 22.5 15.8 22.5 18 C22.5 20.2 27.5 19.8 27.5 22 C27.5 24 22.5 24 22.5 22.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 42, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 22, x2: 40, y2: 22 }, role: 'stroke' },
      // Invoice table box
      { tag: 'rect', attrs: { x: 21, y: 27, width: 22, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 32, x2: 43, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 37, x2: 43, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 27, x2: 33, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 46, x2: 43, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'packing-list',
    index: 3,
    name: 'Packing List',
    category: 'Packaging, Yard & Handling',
    keywords: ['packing list', 'manifest', 'cartons', 'inventory', 'boxes'],
    fixSummary: 'Aligned clipboard inventory checklist beside three neatly stacked shipping cartons with crisp tape tabs.',
    primitives: [
      // Clipboard left
      { tag: 'rect', attrs: { x: 11, y: 14, width: 26, height: 34, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 10, width: 12, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M15 23 L17 25 L20 22' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 33, y2: 24 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 30 L17 32 L20 29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 31, x2: 31, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 36, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      // Stacked cargo boxes right
      { tag: 'rect', attrs: { x: 34, y: 21, width: 14, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 21, width: 4, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 35, width: 14, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 35, width: 14, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 35, width: 4, height: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'cert-of-origin',
    index: 4,
    name: 'Cert of Origin',
    category: 'Customs & Filings',
    keywords: ['certificate of origin', 'coo', 'trade', 'seal', 'export docs'],
    fixSummary: 'Replaced raster "CERTIFICATE" plaque text with a pure vector certificate header bar, meridian globe base, and bottom-right seal.',
    primitives: [
      // Globe hemisphere underneath
      { tag: 'path', attrs: { d: 'M20 43 A12 12 0 0 0 44 43 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 43, x2: 32, y2: 54 }, role: 'stroke' },
      // Framed certificate body
      { tag: 'rect', attrs: { x: 12, y: 15, width: 40, height: 28, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 18, width: 34, height: 22, rx: 1 }, role: 'surface' },
      // Title bar replacing "CERTIFICATE"
      { tag: 'rect', attrs: { x: 20, y: 21, width: 24, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 29, x2: 45, y2: 29 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M19 35 Q23 32 26 35 T32 34' }, role: 'stroke' },
      // Ribbon seal bottom-right
      { tag: 'polyline', attrs: { points: '39,39 38,48 42,46 46,48 45,39' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 36, r: 5 }, role: 'accent' },
    ],
  },
  {
    id: 'customs-dec',
    index: 5,
    name: 'Customs Dec.',
    category: 'Customs & Filings',
    keywords: ['customs declaration', 'import entry', 'shield', 'stamp', 'clearance'],
    fixSummary: 'Balanced customs declaration sheet flanked by a protective compliance shield on the left and approval rubber stamp on the right.',
    primitives: [
      { tag: 'path', attrs: { d: 'M20 10 H40 L47 17 V50 H20 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 10 V17 H47' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 21, x2: 42, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 26, x2: 42, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 31, x2: 39, y2: 31 }, role: 'stroke' },
      // Protection shield left
      { tag: 'path', attrs: { d: 'M20 26 L30 29 V36 C30 41.5 25.8 45.5 20 47.5 C14.2 45.5 10 41.5 10 36 V29 L20 26 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M16.5 36.5 L19 39 L24 34' }, role: 'stroke' },
      // Hand rubber stamp bottom right
      { tag: 'path', attrs: { d: 'M43 32 C43 30 47 30 47 32 C47 34.5 45.5 36.5 45.5 39 H44.5 C44.5 36.5 43 34.5 43 32 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 39, width: 16, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 46, x2: 51, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'import-permit',
    index: 6,
    name: 'Import Permit',
    category: 'Customs & Filings',
    keywords: ['import license', 'entry permit', 'customs', 'arrow', 'approval'],
    fixSummary: 'Aligned inward download arrow badge, document lines, and verified certification ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 10 H39 L46 17 V51 H17 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V17 H46' }, role: 'stroke' },
      // Broad downward import arrow
      { tag: 'polygon', attrs: { points: '29,15 35,15 35,22 39,22 32,29 25,22 29,22' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 40, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 39, x2: 35, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 44, x2: 33, y2: 44 }, role: 'stroke' },
      // Seal bottom right
      { tag: 'polyline', attrs: { points: '40,44 39,53 43,51 47,53 46,44' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'export-license',
    index: 7,
    name: 'Export License',
    category: 'Customs & Filings',
    keywords: ['export permit', 'outbound license', 'customs', 'arrow', 'clearance'],
    fixSummary: 'Matched proportions identically with Import Permit, featuring clean outward upward export arrow and ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 10 H39 L46 17 V51 H17 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V17 H46' }, role: 'stroke' },
      // Broad upward export arrow
      { tag: 'polygon', attrs: { points: '32,14 39,21 35,21 35,28 29,28 29,21 25,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 40, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 39, x2: 35, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 44, x2: 33, y2: 44 }, role: 'stroke' },
      // Seal bottom right
      { tag: 'polyline', attrs: { points: '40,44 39,53 43,51 47,53 46,44' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'tariff-schedule',
    index: 8,
    name: 'Tariff Schedule',
    category: 'Billing, Duties & Tariffs',
    keywords: ['tariff', 'customs duty', 'tax rate', 'schedule', 'percent'],
    fixSummary: 'Converted "% $" font glyphs into pure vector percentage and currency geometry over a structured 2-column tariff schedule table.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Vector "%" left
      { tag: 'line', attrs: { x1: 21, y1: 26, x2: 28, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 18.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 25.5, r: 1.5 }, role: 'accent' },
      // Vector "$" right
      { tag: 'line', attrs: { x1: 36, y1: 16, x2: 36, y2: 26 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38.5 18 C38.5 17 33.5 17 33.5 19 C33.5 21 38.5 21 38.5 23 C38.5 24.8 33.5 24.8 33.5 23.5' }, role: 'stroke' },
      // Tariff rate table
      { tag: 'rect', attrs: { x: 20, y: 30, width: 24, height: 17, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 32, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 35.5, x2: 44, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 41.5, x2: 44, y2: 41.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'customs-stamp',
    index: 9,
    name: 'Customs Stamp',
    category: 'Stamps, Release & Trade',
    keywords: ['approved', 'rubber stamp', 'clearance', 'verified', 'customs'],
    fixSummary: 'Converted "APPROVED" raster stamp text into a pure vector verified stamp plaque beneath a symmetrical wooden hand stamp.',
    primitives: [
      // Wooden handle bulb & flat stamping base
      { tag: 'path', attrs: { d: 'M26 17 C26 12.5 28.5 10 32 10 C35.5 10 38 12.5 38 17 C38 21.5 34.5 25 34.5 29 H29.5 C29.5 25 26 21.5 26 17 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 29, width: 28, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 36, x2: 52, y2: 36 }, role: 'stroke' },
      // Stamped clearance plaque replacing "APPROVED"
      { tag: 'rect', attrs: { x: 19, y: 41, width: 26, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 46 L26.5 48.5 L31 43.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 46, x2: 41, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'freight-folder',
    index: 10,
    name: 'Freight Folder',
    category: 'Stamps, Release & Trade',
    keywords: ['shipping file', 'dossier', 'freight folder', 'truck', 'vessel'],
    fixSummary: 'Aligned tabbed shipping dossier folder displaying crisp matching cargo truck and ocean container ship icons.',
    primitives: [
      { tag: 'path', attrs: { d: 'M10 16 H25 L28 20 H54 V48 C54 49.6 52.6 51 51 51 H13 C11.4 51 10 49.6 10 48 V16 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 23, width: 38, height: 25, rx: 1.5 }, role: 'surface' },
      // Mini delivery truck left
      { tag: 'rect', attrs: { x: 16, y: 29, width: 11, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 32 H31 L33 35 V37 H27 V32 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 38.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 38.5, r: 1.8 }, role: 'surface' },
      // Mini freight vessel right
      { tag: 'rect', attrs: { x: 38, y: 28, width: 6, height: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M35 33 H50 L47.5 39 H37 L35 33 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 43, x2: 48, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'broker-desk',
    index: 11,
    name: 'Broker Desk',
    category: 'Stamps, Release & Trade',
    keywords: ['customs broker', 'workstation', 'office', 'filings', 'desk'],
    fixSummary: 'Balanced customs agent workstation with stacked binders left, monitor center, hand stamp right, and trailing form.',
    primitives: [
      // Monitor
      { tag: 'rect', attrs: { x: 24, y: 14, width: 16, height: 11, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 28, x2: 36, y2: 28 }, role: 'stroke' },
      // Stacked files left
      { tag: 'rect', attrs: { x: 13, y: 20, width: 9, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 24, width: 9, height: 4, rx: 0.5 }, role: 'accent' },
      // Hand stamp right
      { tag: 'circle', attrs: { cx: 46, cy: 22, r: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 25, width: 6, height: 3, rx: 0.5 }, role: 'surface' },
      // Desk tabletop & legs
      { tag: 'rect', attrs: { x: 10, y: 28, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 32, width: 4, height: 19 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 32, width: 4, height: 19 }, role: 'surface' },
      // Customs sheet under desk right
      { tag: 'rect', attrs: { x: 34, y: 36, width: 11, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 40, x2: 42, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 44, x2: 42, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'cargo-insurance',
    index: 12,
    name: 'Cargo Insurance',
    category: 'Billing, Duties & Tariffs',
    keywords: ['marine insurance', 'policy', 'coverage', 'shield', 'container'],
    fixSummary: 'Layered marine insurance policy sheet cleanly behind protective shield left and ribbed container box lower-right.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 12 H40 L46 18 V46 H18 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 12 V18 H46' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 23, x2: 42, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 28, x2: 42, y2: 28 }, role: 'stroke' },
      // Shield left
      { tag: 'path', attrs: { d: 'M20 17 L29 20 V27.5 C29 33 25 37 20 39 C15 37 11 33 11 27.5 V20 L20 17 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M16.5 27.5 L19 30 L23.5 25' }, role: 'stroke' },
      // Container bottom right
      { tag: 'rect', attrs: { x: 28, y: 35, width: 24, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 38, x2: 33, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37.5, y1: 38, x2: 37.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 38, x2: 42, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 38, x2: 46.5, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'booking-confirm',
    index: 13,
    name: 'Booking Confirm',
    category: 'Packaging, Yard & Handling',
    keywords: ['freight booking', 'confirmation', 'container', 'calendar', 'check'],
    fixSummary: 'Aligned hoisted container ribs, background scheduling calendar, and overlapping verified booking checkmark badge.',
    primitives: [
      // Background schedule calendar upper-right
      { tag: 'rect', attrs: { x: 32, y: 14, width: 18, height: 17, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 11, x2: 37, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 11, x2: 45, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 50, y2: 20 }, role: 'stroke' },
      // Crane hook & suspended container left-center
      { tag: 'path', attrs: { d: 'M24 12 C26.5 12 27 15 24 17 L13 24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 17, x2: 35, y2: 24 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 24, width: 26, height: 17, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 27, x2: 17, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 27, x2: 24, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27, x2: 31, y2: 38 }, role: 'stroke' },
      // Verified badge bottom right
      { tag: 'circle', attrs: { cx: 43, cy: 42, r: 8.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39.5 42 L42 44.5 L46.5 39.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'shipping-instr',
    index: 14,
    name: 'Shipping Instr',
    category: 'Packaging, Yard & Handling',
    keywords: ['shipping instructions', 'routing', 'clipboard', 'arrows', 'sli'],
    fixSummary: 'Symmetrized dual reciprocal routing arrows framed crisply inside a standardized shipping instruction clipboard.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 14, width: 32, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 18, width: 24, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // Bidirectional routing S-arrows
      { tag: 'path', attrs: { d: 'M24 26 H34 C37 26 37 32 34 32 H26 C23 32 23 39 26 39 H37' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '27,23 24,26 27,29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,36 37,39 34,42' }, role: 'stroke' },
    ],
  },
  {
    id: 'customs-bond',
    index: 15,
    name: 'Customs Bond',
    category: 'Customs & Filings',
    keywords: ['surety bond', 'customs bond', 'guarantee', 'seal', 'contract'],
    fixSummary: 'Replaced raster "BOND" header text with a clean legal title bar above signature line and ribbon guarantee seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L46 17 V50 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V17 H46' }, role: 'stroke' },
      // Title plaque replacing "BOND"
      { tag: 'rect', attrs: { x: 22, y: 17, width: 18, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 27, x2: 41, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 32, x2: 36, y2: 32 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 41 Q24 38 27 41 T32 40' }, role: 'stroke' },
      // Surety ribbon seal bottom-right
      { tag: 'polyline', attrs: { points: '39,44 38,53 42,51 46,53 45,44' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 40, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 40, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'duty-calculator',
    index: 16,
    name: 'Duty Calculator',
    category: 'Billing, Duties & Tariffs',
    keywords: ['duty estimator', 'customs fee', 'calculator', 'tax', 'landed cost'],
    fixSummary: 'Replaced font "$" and "%" inside calculator and badge with crisp vector geometric marks beside bidirectional adjustment arrows.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 28, height: 38, rx: 3 }, role: 'accent' },
      // Screen with vector "$" glyph
      { tag: 'rect', attrs: { x: 16, y: 16, width: 20, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 17.5, x2: 31, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 20, x2: 26, y2: 20 }, role: 'stroke' },
      // Keypad buttons
      { tag: 'rect', attrs: { x: 16, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 35, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 35, width: 5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 42, width: 12.5, height: 4, rx: 0.5 }, role: 'surface' },
      // Vertical adjustment arrows right & % badge bottom right
      { tag: 'line', attrs: { x1: 48, y1: 17, x2: 48, y2: 33 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,21 48,17 52,21' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,29 48,33 52,29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 34, y: 38, width: 17, height: 12, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 47, x2: 46, y2: 41 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 41.5, r: 1.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45.5, cy: 46.5, r: 1.3 }, role: 'accent' },
    ],
  },
  {
    id: 'hs-code-book',
    index: 17,
    name: 'HS Code Book',
    category: 'Customs & Filings',
    keywords: ['tariff book', 'hs code', 'harmonized schedule', 'manual', 'classification'],
    fixSummary: 'Converted "HS CODE 0123.45" font text into crisp framed cover header bars, binding spine ribs, and classification index badge.',
    primitives: [
      // Hardcover spine & pages
      { tag: 'rect', attrs: { x: 16, y: 10, width: 32, height: 44, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 10, x2: 22, y2: 54 }, role: 'stroke' },
      // Inner cover plate replacing text
      { tag: 'rect', attrs: { x: 26, y: 15, width: 17, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 20, x2: 40, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 25, x2: 40, y2: 25 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29, y: 29, width: 11, height: 4, rx: 0.5 }, role: 'accent' },
      // Spine clasps & bottom edge pages
      { tag: 'rect', attrs: { x: 25, y: 41, width: 19, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'inspection-seal',
    index: 18,
    name: 'Inspection Seal',
    category: 'Inspection, Seals & Hazmat',
    keywords: ['sealed', 'customs seal', 'tamper evident', 'crate', 'lock'],
    fixSummary: 'Converted "SEALED" angled banner text into a crisp diagonal tamper-seal ribbon paired with box tape and corner security padlock.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 16, width: 32, height: 30, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 16, width: 6, height: 7 }, role: 'accent' },
      // Angled tamper-seal band across box
      { tag: 'rect', attrs: { x: 12, y: 28, width: 26, height: 7, rx: 1, transform: 'rotate(-16 25 31.5)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 31.5, x2: 34, y2: 31.5, transform: 'rotate(-16 25 31.5)' }, role: 'stroke' },
      // Corner security padlock bottom-right
      { tag: 'path', attrs: { d: 'M39 34 V29 C39 26.2 41.2 24 44 24 C46.8 24 49 26.2 49 29 V34' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 36, y: 34, width: 16, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 39.5, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44, y1: 41, x2: 44, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'export-pallet',
    index: 19,
    name: 'Export Pallet',
    category: 'Packaging, Yard & Handling',
    keywords: ['export crate', 'wooden crate', 'pallet', 'ispm15', 'freight'],
    fixSummary: 'Replaced raster "EXPORT" banner across crate slats with a clean angled badge & outward export arrow above a uniform skid pallet.',
    primitives: [
      // Vertical crate slat body
      { tag: 'rect', attrs: { x: 14, y: 14, width: 36, height: 29, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 14, x2: 23, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 14, x2: 41, y2: 43 }, role: 'stroke' },
      // Pallet deck & runner blocks
      { tag: 'rect', attrs: { x: 11, y: 43, width: 42, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 47, width: 6, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 47, width: 6, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 47, width: 6, height: 4 }, role: 'surface' },
      // Angled badge replacing "EXPORT"
      { tag: 'rect', attrs: { x: 20, y: 24, width: 24, height: 9, rx: 1.5, transform: 'rotate(-14 32 28.5)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 28.5, x2: 38, y2: 28.5, transform: 'rotate(-14 32 28.5)' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,26 38,28.5 35,31', transform: 'rotate(-14 32 28.5)' }, role: 'stroke' },
    ],
  },
  {
    id: 'bonded-whse',
    index: 20,
    name: 'Bonded Whse',
    category: 'Packaging, Yard & Handling',
    keywords: ['bonded warehouse', 'customs storage', 'depot', 'cargo', 'facility'],
    fixSummary: 'Converted "BONDED" warehouse ribbon text into a clean vector seal stripe over a pitched-roof customs warehouse storing cargo crates.',
    primitives: [
      // Pitched warehouse roof & outer walls
      { tag: 'polygon', attrs: { points: '8,25 32,12 56,25 56,29 8,29' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 29, width: 40, height: 22 }, role: 'surface' },
      // Inner cargo bay opening & stacked pallets
      { tag: 'rect', attrs: { x: 18, y: 34, width: 28, height: 17 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 43, width: 8, height: 8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 43, width: 8, height: 8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 36, width: 8, height: 7 }, role: 'surface' },
      // Angled seal strap across gate replacing "BONDED"
      { tag: 'rect', attrs: { x: 20, y: 31, width: 24, height: 7, rx: 1.5, transform: 'rotate(-12 32 34.5)' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 34.5, x2: 40, y2: 34.5, transform: 'rotate(-12 32 34.5)' }, role: 'stroke' },
    ],
  },
];
