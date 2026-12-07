import { IconDefinition } from '../types/icon';

export const ACCOUNTING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'fixed-assets',
    index: 21,
    name: 'Fixed Assets',
    category: 'Audit, Assets & Filing',
    keywords: ['capex', 'property plant equipment', 'ppe', 'real estate', 'fleet'],
    fixSummary: 'Unified unframed Fixed Assets composition showing commercial building + asset dossier left and warehouse, vehicle, and equipment assets right.',
    primitives: [
      // Office building & asset folder left
      { tag: 'rect', attrs: { x: 14, y: 12, width: 18, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 16, width: 4, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 16, width: 4, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 23, width: 4, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 23, width: 4, height: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M10 31 H21 L23 34 H35 V51 H10 V31 Z' }, role: 'accent' },
      // Warehouse top-right
      { tag: 'polygon', attrs: { points: '39,17 47,12 55,17' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 17, width: 14, height: 9 }, role: 'surface' },
      // Fleet van mid-right
      { tag: 'path', attrs: { d: 'M39 30 H49 L54 34 V38 H39 V30 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42.5, cy: 39, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50.5, cy: 39, r: 1.8 }, role: 'surface' },
      // Heavy machinery bottom-right
      { tag: 'rect', attrs: { x: 39, y: 44, width: 14, height: 6, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 41, width: 7, height: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'depreciation',
    index: 22,
    name: 'Depreciation',
    category: 'Statements & Reporting',
    keywords: ['amortization', 'value decline', 'asset write down', 'chart', 'capex'],
    fixSummary: 'Aligned 4 uniformly spaced descending depreciation value bars beneath clean downward trend arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 16 V48 H52' }, role: 'stroke' },
      // 4 descending value bars
      { tag: 'rect', attrs: { x: 16, y: 22, width: 6, height: 26 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 28, width: 6, height: 20 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 34, width: 6, height: 14 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 40, width: 6, height: 8 }, role: 'surface' },
      // Downward trend arrow
      { tag: 'line', attrs: { x1: 18, y1: 15, x2: 49, y2: 33 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,34 49,33 48,27' }, role: 'stroke' },
    ],
  },
  {
    id: 'inventory-val',
    index: 23,
    name: 'Inventory Val',
    category: 'Audit, Assets & Filing',
    keywords: ['fifo', 'lifo', 'stock valuation', 'warehouse count', 'clipboard'],
    fixSummary: 'Aligned verified inventory clipboard on left overlapping three tidy SKU stock cartons lower-right.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 14, width: 28, height: 35, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 10, width: 12, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18 23 L20 25 L23.5 21.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 23.5, x2: 38, y2: 23.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 29, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 36, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      // Stacked cartons bottom-right
      { tag: 'rect', attrs: { x: 36, y: 28, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 39, width: 12, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 39, width: 12, height: 11, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'cost-allocation',
    index: 24,
    name: 'Cost Allocation',
    category: 'Statements & Reporting',
    keywords: ['cost center', 'pie chart', 'split', 'budget allocation', 'share'],
    fixSummary: 'Constructed geometrically exact 5-slice cost allocation pie chart with radial breakdown callout lines.',
    primitives: [
      { tag: 'circle', attrs: { cx: 30, cy: 32, r: 17 }, role: 'surface' },
      // Wedges
      { tag: 'path', attrs: { d: 'M30 32 L30 15 A17 17 0 0 1 46 26 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 32 L46 38 A17 17 0 0 1 34 48.5 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 18, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 22, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 46, y2: 38 }, role: 'stroke' },
      // Callout leader ticks
      { tag: 'polyline', attrs: { points: '40,18 46,13 53,13' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 32, x2: 54, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,44 47,49 53,49' }, role: 'stroke' },
    ],
  },
  {
    id: 'audit-trail',
    index: 25,
    name: 'Audit Trail',
    category: 'Audit, Assets & Filing',
    keywords: ['audit log', 'traceability', 'footprints', 'inspection', 'forensic'],
    fixSummary: 'Aligned sequential audit footprint steps inside sheet behind clean bottom-right inspection magnifying glass.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H38 L46 18 V50 H15 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 10 V18 H46' }, role: 'stroke' },
      // Stepped audit footprint marks
      { tag: 'ellipse', attrs: { cx: 23, cy: 23, rx: 2.5, ry: 4.5, transform: 'rotate(-15 23 23)' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 30, cy: 19, rx: 2.5, ry: 4.5, transform: 'rotate(10 30 19)' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 24, cy: 36, rx: 2.5, ry: 4.5, transform: 'rotate(-10 24 36)' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 31, cy: 31, rx: 2.5, ry: 4.5, transform: 'rotate(15 31 31)' }, role: 'accent' },
      // Magnifying glass bottom-right
      { tag: 'circle', attrs: { cx: 38, cy: 37, r: 8.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 37, r: 5.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 43, x2: 51, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'calculator',
    index: 26,
    name: 'Calculator',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['calculator', 'tally', 'accounting', 'compute', 'keypad'],
    fixSummary: 'Symmetrized rounded calculator body, digital display screen, and uniform 4×4 keypad matrix.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 10, width: 32, height: 44, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 15, width: 24, height: 9, rx: 1.5 }, role: 'surface' },
      // Row 1 buttons
      { tag: 'rect', attrs: { x: 20, y: 28, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.5, y: 28, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 28, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 28, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      // Row 2 buttons
      { tag: 'rect', attrs: { x: 20, y: 35, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.5, y: 35, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 35, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 35, width: 4.5, height: 11.5, rx: 0.8 }, role: 'surface' },
      // Row 3 buttons
      { tag: 'rect', attrs: { x: 20, y: 42, width: 11, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 42, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'accounting-stamp',
    index: 27,
    name: 'Accounting Stamp',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['paid stamp', 'posted', 'rubber stamp', 'accounting', 'seal'],
    fixSummary: 'Converted angled "PAID" raster text into a crisp stamped payment verification plaque beneath an angled wooden rubber stamp.',
    primitives: [
      // Tilted stamp handle & base
      { tag: 'path', attrs: { d: 'M30 17 C30 13 32.5 11 35 11 C37.5 11 40 13 40 17 C40 20.5 37 23.5 37 27 H33 C33 23.5 30 20.5 30 17 Z', transform: 'rotate(18 35 22)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 28, width: 26, height: 6, rx: 1.5, transform: 'rotate(18 34 31)' }, role: 'accent' },
      // Stamped plaque replacing "PAID"
      { tag: 'rect', attrs: { x: 18, y: 40, width: 28, height: 10, rx: 1.5, transform: 'rotate(-8 32 45)' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M23 45 L25.5 47.5 L30 42.5', transform: 'rotate(-8 32 45)' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 45, x2: 41, y2: 45, transform: 'rotate(-8 32 45)' }, role: 'stroke' },
    ],
  },
  {
    id: 'filing-cabinet',
    index: 28,
    name: 'Filing Cabinet',
    category: 'Audit, Assets & Filing',
    keywords: ['file cabinet', 'drawers', 'records', 'folders', 'storage'],
    fixSummary: 'Balanced twin-drawer office steel cabinet with open top drawer revealing cleanly stepped tabbed folders.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 20, width: 30, height: 32, rx: 2 }, role: 'accent' },
      // Open top folder stack protruding
      { tag: 'path', attrs: { d: 'M20 20 V13 H30 L32 16 H44 V20 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 18, x2: 41, y2: 18 }, role: 'stroke' },
      // Drawer 1 & 2 faces with pulls
      { tag: 'rect', attrs: { x: 20, y: 23, width: 24, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 29, x2: 36, y2: 29 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 37, width: 24, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 43, x2: 36, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'cheque-book',
    index: 29,
    name: 'Cheque Book',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['checkbook', 'bank check', 'payment', 'signature', 'cheque'],
    fixSummary: 'Converted "Pay to / $" font labels inside cheque leaf into clean vector payee field, currency box, and cursive baseline.',
    primitives: [
      // Angled open checkbook cover behind
      { tag: 'polygon', attrs: { points: '12,24 49,13 52,22 14,26' }, role: 'accent' },
      // Front check leaf
      { tag: 'rect', attrs: { x: 11, y: 24, width: 42, height: 24, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 28, width: 10, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 38, x2: 36, y2: 38 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 44 Q38 41 42 44 T48 43' }, role: 'stroke' },
    ],
  },
  {
    id: 'deposit-slip',
    index: 30,
    name: 'Deposit Slip',
    category: 'Payables, Receivables & Banking',
    keywords: ['bank deposit', 'cashier slip', 'banking', 'currency', 'cheque'],
    fixSummary: 'Replaced "BANK / $" raster text with crisp layered deposit slip header bar and currency banknote stack.',
    primitives: [
      // Background deposit slip
      { tag: 'rect', attrs: { x: 11, y: 15, width: 34, height: 24, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 19, width: 14, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 27, x2: 28, y2: 27 }, role: 'stroke' },
      // Foreground cheque/deposit slip bottom-right
      { tag: 'rect', attrs: { x: 20, y: 29, width: 33, height: 20, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 33, width: 10, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 42, x2: 49, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 35, x2: 49, y2: 35 }, role: 'stroke' },
    ],
  },
  {
    id: 'bank-statement',
    index: 31,
    name: 'Bank Statement',
    category: 'Payables, Receivables & Banking',
    keywords: ['monthly statement', 'bank folder', 'ledger', 'banking', 'account'],
    fixSummary: 'Aligned tabbed account folder holding crisp classical columned bank statement sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 25 H25 L28 29 H52 V49 C52 50.6 50.6 52 49 52 H15 C13.4 52 12 50.6 12 49 V25 Z' }, role: 'surface' },
      // Statement page inside folder
      { tag: 'path', attrs: { d: 'M18 11 H40 L46 17 V34 H18 V11 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '23,21 29,16 35,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 21, x2: 25, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 21, x2: 29, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 21, x2: 33, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 26, x2: 35, y2: 26 }, role: 'stroke' },
      // Front angled folder flap
      { tag: 'rect', attrs: { x: 12, y: 31, width: 40, height: 21, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'payroll-journal',
    index: 32,
    name: 'Payroll Journal',
    category: 'Ledgers & Journals',
    keywords: ['payroll', 'wages', 'salaries', 'timesheet', 'register'],
    fixSummary: 'Eliminated garbled raster text ("Jlates / Namer / $1000") and replaced it with clean uniform salary register rows and payroll clock badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 42, height: 34, rx: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 15.5 C10 14.1 11.1 13 12.5 13 H49.5 C50.9 13 52 14.1 52 15.5 V20 H10 V15.5 Z' }, role: 'accent' },
      // Clean employee & salary register bars replacing garbled text
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 31, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 25, x2: 47, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 30, x2: 29, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 30, x2: 46, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 35, x2: 30, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 35, x2: 45, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 40, x2: 28, y2: 40 }, role: 'stroke' },
      // Pay period clock bottom right
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M45 39.5 V43 L47.5 44.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'tax-ledger',
    index: 33,
    name: 'Tax Ledger',
    category: 'Statements & Reporting',
    keywords: ['vat', 'gst', 'tax return', 'tax ledger', 'compliance'],
    fixSummary: 'Converted "% TAX" font text to a crisp pure vector "%" badge alongside layered tax calculation ledger sheets.',
    primitives: [
      // Back secondary sheet right
      { tag: 'rect', attrs: { x: 35, y: 15, width: 15, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 22, x2: 47, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 27, x2: 47, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 32, x2: 47, y2: 32 }, role: 'stroke' },
      // Main tax return sheet left
      { tag: 'path', attrs: { d: 'M13 11 H34 L41 18 V51 H13 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 11 V18 H41' }, role: 'stroke' },
      // Pure vector "%" top-left
      { tag: 'line', attrs: { x1: 18, y1: 24, x2: 24, y2: 17 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 17.5, r: 1.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 23.5, r: 1.3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 18, width: 9, height: 4, rx: 0.5 }, role: 'accent' },
      // Tax table
      { tag: 'rect', attrs: { x: 17, y: 28, width: 20, height: 18, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 34, x2: 37, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 40, x2: 37, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 28, x2: 27, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'closing-balance',
    index: 34,
    name: 'Closing Balance',
    category: 'Statements & Reporting',
    keywords: ['carry forward', 'c/f', 'period close', 'balance', 'scales'],
    fixSummary: 'Replaced "C/F" raster text with a clean carry-forward period bar on split ledger sheet paired with balanced scale emblem.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 11 H37 L44 18 V51 H14 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 11 V18 H44' }, role: 'stroke' },
      // Top carry-forward bar replacing "C/F"
      { tag: 'rect', attrs: { x: 19, y: 16, width: 16, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 24, width: 18, height: 18, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 24, x2: 27, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
      // Balanced scale overlapping lower right
      { tag: 'line', attrs: { x1: 42, y1: 31, x2: 42, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 35, x2: 51, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 50, x2: 47, y2: 50 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M33 35 L30 43 H36 L33 35 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M51 35 L48 43 H54 L51 35 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'fiscal-calendar',
    index: 35,
    name: 'Fiscal Calendar',
    category: 'Audit, Assets & Filing',
    keywords: ['fiscal year', 'fy', 'tax calendar', 'period end', 'schedule'],
    fixSummary: 'Replaced "FY" header text with clean fiscal period header band above uniform 4×3 calendar date squares.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 15, width: 38, height: 35, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13 18 C13 16.3 14.3 15 16 15 H48 C49.7 15 51 16.3 51 18 V25 H13 V18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 11, width: 3.5, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40.5, y: 11, width: 3.5, height: 7, rx: 1.5 }, role: 'surface' },
      // Grid cells
      { tag: 'rect', attrs: { x: 18, y: 29, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 29, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 29, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 29, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 36, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 36, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 36, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 36, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 43, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 43, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
    ],
  },
  {
    id: 'recon-checklist',
    index: 36,
    name: 'Recon Checklist',
    category: 'Audit, Assets & Filing',
    keywords: ['month end close', 'reconciliation checklist', 'audit', 'tasks', 'verified'],
    fixSummary: 'Aligned crisp 3-row checked verification clipboard boxes and matching close-task lines.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 14, width: 32, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 18, width: 24, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // 3 checked boxes + rows
      { tag: 'rect', attrs: { x: 23, y: 22, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 24.5 L25.2 25.7 L27.5 23.3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 24.5, x2: 41, y2: 24.5 }, role: 'stroke' },

      { tag: 'rect', attrs: { x: 23, y: 30, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 32.5 L25.2 33.7 L27.5 31.3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 32.5, x2: 41, y2: 32.5 }, role: 'stroke' },

      { tag: 'rect', attrs: { x: 23, y: 38, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 40.5 L25.2 41.7 L27.5 39.3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 40.5, x2: 39, y2: 40.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'approval-stamp',
    index: 37,
    name: 'Approval Stamp',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['approved', 'authorization', 'rubber stamp', 'audit sign-off', 'seal'],
    fixSummary: 'Converted "APPROVED" raster stamp text into a crisp angled approval seal plaque beneath centered upright rubber hand stamp.',
    primitives: [
      // Upright stamp handle
      { tag: 'path', attrs: { d: 'M27 17 C27 12.5 29 10 32 10 C35 10 37 12.5 37 17 C37 21 34.5 24.5 34.5 28 H29.5 C29.5 24.5 27 21 27 17 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 28, width: 24, height: 6, rx: 1.5 }, role: 'accent' },
      // Angled approved seal plaque replacing "APPROVED"
      { tag: 'rect', attrs: { x: 17, y: 38, width: 30, height: 11, rx: 1.5, transform: 'rotate(-8 32 43.5)' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 43.5 L24.5 46 L29 41', transform: 'rotate(-8 32 43.5)' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 43.5, x2: 43, y2: 43.5, transform: 'rotate(-8 32 43.5)' }, role: 'stroke' },
    ],
  },
  {
    id: 'receipt',
    index: 38,
    name: 'Receipt',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['thermal receipt', 'sales slip', 'expense', 'pos', 'voucher'],
    fixSummary: 'Converted "RECEIPT" header text into crisp vector pill above itemized ledger lines, curled bottom tail, and barcode lines.',
    primitives: [
      { tag: 'path', attrs: { d: 'M19 11 H45 V45 C45 48.5 43 51 39 51 H21 C19.5 51 19 49 19 46 V11 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 15, width: 16, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 33, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 24, x2: 41, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 31, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 29, x2: 41, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 35, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 34, x2: 41, y2: 34 }, role: 'stroke' },
      // Barcode stripes
      { tag: 'line', attrs: { x1: 25, y1: 40, x2: 25, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 40, x2: 29, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 40, x2: 33, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 40, x2: 37, y2: 46 }, role: 'stroke' },
      // Side curl
      { tag: 'path', attrs: { d: 'M45 35 H49 V46 C49 48.8 46.8 51 44 51' }, role: 'stroke' },
    ],
  },
  {
    id: 'doc-scanner',
    index: 39,
    name: 'Doc Scanner',
    category: 'Audit, Assets & Filing',
    keywords: ['document scanner', 'ocr', 'digitize', 'receipt feed', 'hardware'],
    fixSummary: 'Unified borderless desktop feed scanner profile with upright input document and lower scanned output tray.',
    primitives: [
      // Top upright feed paper
      { tag: 'rect', attrs: { x: 21, y: 11, width: 22, height: 18, rx: 1 }, role: 'surface' },
      // Scanner body
      { tag: 'path', attrs: { d: 'M14 29 H50 L53 38 V44 H11 V38 L14 29 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 39, width: 28, height: 13, rx: 1 }, role: 'surface' },
      // Scanned document lines on bottom tray
      { tag: 'line', attrs: { x1: 22, y1: 43, x2: 42, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 47, x2: 38, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'archive-box',
    index: 40,
    name: 'Archive Box',
    category: 'Audit, Assets & Filing',
    keywords: ['banker box', 'records archive', 'retention', 'storage box', 'files'],
    fixSummary: 'Removed stray background oval and converted "ARCHIVE" side text into a crisp isometric storage label plaque on folder-filled banker box.',
    primitives: [
      // Isometric banker box body
      { tag: 'polygon', attrs: { points: '12,24 34,15 52,23 30,32' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,24 30,32 30,52 12,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30,32 52,23 52,43 30,52' }, role: 'surface' },
      // Protruding hanging file folders inside open top
      { tag: 'polygon', attrs: { points: '18,22 36,14 45,18 27,26' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 24, x2: 40, y2: 16 }, role: 'stroke' },
      // Front handle slot & side label plaque replacing "ARCHIVE"
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 24, y2: 37.5 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '35,35 48,30 48,36 35,41' }, role: 'accent' },
    ],
  },
];
