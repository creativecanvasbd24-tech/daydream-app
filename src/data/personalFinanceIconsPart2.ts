import { IconDefinition } from '../types/icon';

export const PERSONAL_FINANCE_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'rent-receipt',
    index: 21,
    name: 'Rent Receipt',
    category: 'Bills, Housing & Utilities',
    keywords: ['rent receipt', 'lease', 'house key', 'landlord', 'payment'],
    fixSummary: 'Cleaned serrated bottom receipt edge and unified green house + gold key tints into crisp duotone housing receipt.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L43 11 L43 52 L38 49 L33 52 L29 49 L24 52 L20 49 L15 52 Z' }, role: 'surface' },
      // House badge
      { tag: 'polygon', attrs: { points: '29,16 21,22 23,22 23,29 35,29 35,22 37,22' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 24.5, width: 3, height: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 35, x2: 37, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      // House key overlapping right
      { tag: 'circle', attrs: { cx: 44, cy: 31, r: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 31, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 36 V49 M44 43 H48 M44 47 H47' }, role: 'stroke' },
    ],
  },
  {
    id: 'utility-folder',
    index: 22,
    name: 'Utility Folder',
    category: 'Bills, Housing & Utilities',
    keywords: ['utility bills', 'electricity', 'wifi', 'folder', 'bills'],
    fixSummary: 'Normalized golden folder, lightning bolt, and cyan Wi-Fi waves into cohesive duotone folder containing crisp utility bill page.',
    primitives: [
      // Back folder & protruding utility sheet
      { tag: 'path', attrs: { d: 'M12 22 C12 20 13.5 19 15.5 19 L27 19 L30 23 L49 23 C50.5 23 52 24 52 25.5 L52 49 L12 49 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 13, width: 29, height: 18, rx: 1.2 }, role: 'surface' },
      // Lightning bolt on protruding bill
      { tag: 'polygon', attrs: { points: '24,15 20,21 23,21 22,25 27,19 24,19' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 18, x2: 41, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 22, x2: 39, y2: 22 }, role: 'stroke' },
      // Front folder flap
      { tag: 'rect', attrs: { x: 11, y: 27, width: 42, height: 23, rx: 2.5 }, role: 'accent' },
      // Power bolt & Wi-Fi emblem on front
      { tag: 'polygon', attrs: { points: '23,32 19,38.5 22,38.5 21,44 26,37 23,37' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M33 36 Q39 32 45 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35.5 39 Q39 36.5 42.5 39' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 42.5, r: 1.5 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'electric-meter',
    index: 23,
    name: 'Electric Meter',
    category: 'Bills, Housing & Utilities',
    keywords: ['electric meter', 'kwh', 'power usage', 'utility gauge', 'billing'],
    fixSummary: 'Replaced garbled "02158" dial drums with clean 4-digit meter counter blocks inside symmetrical circular utility meter housing.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 17 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 13 }, role: 'surface' },
      // Counter drum window
      { tag: 'rect', attrs: { x: 22, y: 23, width: 20, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 23, x2: 27, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 23, x2: 37, y2: 30 }, role: 'stroke' },
      // Usage scale & spinning disc bar
      { tag: 'rect', attrs: { x: 24, y: 34, width: 16, height: 3, rx: 1 }, role: 'accent' },
      // Lower terminal block
      { tag: 'rect', attrs: { x: 22, y: 45, width: 20, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 48, x2: 28, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 48, x2: 36, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'water-bill',
    index: 24,
    name: 'Water Bill',
    category: 'Bills, Housing & Utilities',
    keywords: ['water bill', 'water drop', 'utility statement', 'municipal', 'invoice'],
    fixSummary: 'Normalized cyan droplet tints into crisp dog-eared utility bill with symmetric primary water drop and confirmation badge.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // Main water droplet
      { tag: 'path', attrs: { d: 'M32 18 C32 18 25 26 25 30.5 C25 34.4 28.1 37.5 32 37.5 C35.9 37.5 39 34.4 39 30.5 C39 26 32 18 32 18 Z' }, role: 'accent' },
      // Statement lines & mini drop bottom-right
      { tag: 'line', attrs: { x1: 20, y1: 43, x2: 35, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 48, x2: 31, y2: 48 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M42 41 C42 41 38.5 45 38.5 47.2 C38.5 49.1 40.1 50.7 42 50.7 C43.9 50.7 45.5 49.1 45.5 47.2 C45.5 45 42 41 42 41 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'internet-receipt',
    index: 25,
    name: 'Internet Receipt',
    category: 'Bills, Housing & Utilities',
    keywords: ['internet bill', 'wifi receipt', 'broadband', 'telecom bill', 'statement'],
    fixSummary: 'Aligned symmetrical 3-arc Wi-Fi signal emblem above crisp itemized broadband billing rows and uniform barcode on serrated slip.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 11 L48 11 L48 53 L43 50 L38 53 L32 50 L26 53 L21 50 L16 53 Z' }, role: 'surface' },
      // Centered Wi-Fi emblem
      { tag: 'path', attrs: { d: 'M23 20 Q32 14 41 20' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 23.5 Q32 19 38 23.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 1.8 }, role: 'accent' },
      // Receipt rows & barcode
      { tag: 'line', attrs: { x1: 21, y1: 33, x2: 43, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 38, x2: 39, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 43, x2: 23, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 43, x2: 27, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 43, x2: 31, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 43, x2: 35, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 43, x2: 39, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'grocery-list',
    index: 26,
    name: 'Grocery List',
    category: 'Bills, Housing & Utilities',
    keywords: ['grocery list', 'food shopping', 'paper bag', 'receipt', 'household'],
    fixSummary: 'Normalized craft paper bag & produce greens into unified duotone grocery checklist paired cleanly with full grocery sack.',
    primitives: [
      // Serrated grocery receipt left
      { tag: 'path', attrs: { d: 'M13 13 L35 13 L35 50 L31 47.5 L27 50 L23 47.5 L19 50 L13 47.5 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 20, x2: 30, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 26, x2: 28, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 32, x2: 26, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 38, x2: 26, y2: 38 }, role: 'stroke' },
      // Groceries peeking top-right
      { tag: 'path', attrs: { d: 'M33 27 L33 19 C33 17 36 16 37.5 18 L39 27' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 27 L41 16 C43 15 46 16 45.5 19 L44 27' }, role: 'surface' },
      // Grocery bag right
      { tag: 'polygon', attrs: { points: '30,27 51,27 49,52 32,52' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 31, x2: 51, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'spending-chart',
    index: 27,
    name: 'Spending Chart',
    category: 'Goals, Interest & Planning',
    keywords: ['spending chart', 'donut chart', 'budget breakdown', 'expenses', 'housing'],
    fixSummary: 'Normalized multi-colored ring slices into crisp 4-quadrant duotone donut chart surrounding a centered home budget emblem.',
    primitives: [
      // Outer donut ring divided into 4 clean arcs
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 32, x2: 44, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 52, x2: 32, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 32, x2: 20, y2: 32 }, role: 'stroke' },
      // Centered home icon
      { tag: 'polygon', attrs: { points: '32,25 25,31 27,31 27,38 37,38 37,31 39,31' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30.5, y: 33, width: 3, height: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'expense-tags',
    index: 28,
    name: 'Expense Tags',
    category: 'Receipts, Banking & Debt',
    keywords: ['expense tags', 'categories', 'food bill rent', 'labels', 'budget'],
    fixSummary: 'Stripped "FOOD", "BILL", and "RENT" text and normalized red/green/navy tag colors into 3 evenly fanned category tags on a top keyring.',
    primitives: [
      // Top ring
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 4 }, role: 'surface' },
      // Left angled tag
      { tag: 'polygon', attrs: { points: '25,18 33,21 22,49 14,46' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 37, x2: 25, y2: 28 }, role: 'stroke' },
      // Right angled tag
      { tag: 'polygon', attrs: { points: '31,21 39,18 50,46 42,49' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 28, x2: 43, y2: 37 }, role: 'stroke' },
      // Center vertical tag in front
      { tag: 'rect', attrs: { x: 26, y: 19, width: 12, height: 32, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 32, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'withdrawal-slip',
    index: 29,
    name: 'Withdrawal Slip',
    category: 'Receipts, Banking & Debt',
    keywords: ['withdrawal slip', 'cash out', 'bank teller', 'form', 'voucher'],
    fixSummary: 'Replaced "WITHDRAWAL" font text with bold slip header bar, crisp bank amount boxes, and clean signature line.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 28, rx: 2 }, role: 'surface' },
      // Header band
      { tag: 'rect', attrs: { x: 14, y: 22, width: 22, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 22, width: 10, height: 4, rx: 0.8 }, role: 'accent' },
      // Form rules & signature box
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 42, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 44, y: 29, width: 6, height: 5, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 36, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 30, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'atm-receipt',
    index: 30,
    name: 'ATM Receipt',
    category: 'Receipts, Banking & Debt',
    keywords: ['atm receipt', 'cash machine', 'transaction slip', 'barcode', 'balance'],
    fixSummary: 'Removed "ATM RECEIPT" text and aligned crisp serrated top/bottom edges, balance summary lines, and evenly spaced barcode.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 11 L21 13 L26 11 L32 13 L38 11 L43 13 L47 11 L47 53 L43 51 L38 53 L32 51 L26 53 L21 51 L17 53 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 17, width: 20, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 26, x2: 42, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 31, x2: 42, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 36, x2: 36, y2: 36 }, role: 'stroke' },
      // Even barcode at bottom
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 23, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 42, x2: 27, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42, x2: 31, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 35, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 42, x2: 39, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'check-register',
    index: 31,
    name: 'Check Register',
    category: 'Receipts, Banking & Debt',
    keywords: ['checkbook', 'bank check', 'pen', 'signature', 'checking'],
    fixSummary: 'Aligned landscape bank checkbook with payee bar, amount box, and crisp diagonal fountain pen overlapping right.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 20, width: 42, height: 26, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 24, width: 16, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 24, width: 12, height: 5, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 34, x2: 38, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 32, y2: 40 }, role: 'stroke' },
      // Angled fountain pen right
      { tag: 'polygon', attrs: { points: '50,15 54,18 40,42 36,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '36,39 40,42 35,45' }, role: 'surface' },
    ],
  },
  {
    id: 'repayment-schedule',
    index: 32,
    name: 'Repayment Schedule',
    category: 'Receipts, Banking & Debt',
    keywords: ['repayment schedule', 'loan payoff', 'installments', 'timeline', 'calendar'],
    fixSummary: 'Removed duplicate "LOAN / I LOAN" typo text and normalized green header into crisp loan schedule card with milestone payoff arrow.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 14, width: 38, height: 35, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13 17 C13 15.3 14.3 14 16 14 L48 14 C49.7 14 51 15.3 51 17 L51 23 L13 23 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      // Installment milestone timeline
      { tag: 'line', attrs: { x1: 20, y1: 32, x2: 44, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20, cy: 32, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 32, r: 2.5 }, role: 'surface' },
      // Bottom timeline progression arrow
      { tag: 'path', attrs: { d: 'M19 42 H44 M40.5 38.5 L44 42 L40.5 45.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'debt-tracker',
    index: 33,
    name: 'Debt Tracker',
    category: 'Receipts, Banking & Debt',
    keywords: ['debt payoff', 'debt reduction', 'downward chart', 'balance paydown', 'progress'],
    fixSummary: 'Removed "DEBT" font text and rebuilt crisp 4-step descending paydown bar chart with parallel downward trend arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 13 V50 H51' }, role: 'stroke' },
      // Descending bars
      { tag: 'rect', attrs: { x: 17, y: 20, width: 6.5, height: 30, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 6.5, height: 23, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 34, width: 6.5, height: 16, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 41, width: 6.5, height: 9, rx: 0.8 }, role: 'surface' },
      // Downward arrow
      { tag: 'path', attrs: { d: 'M24 15 L48 35' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '48,35 42,35.5 47.5,29.5' }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'goal-calendar',
    index: 34,
    name: 'Goal Calendar',
    category: 'Goals, Interest & Planning',
    keywords: ['goal calendar', 'target date', 'bullseye', 'savings milestone', 'deadline'],
    fixSummary: 'Normalized bullseye target red and amber date cells into crisp duotone target rings overlapping recurring calendar card.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 14, width: 32, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 17 C20 15.3 21.3 14 23 14 L49 14 C50.7 14 52 15.3 52 17 L52 22 L20 22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      // Calendar date blocks right
      { tag: 'rect', attrs: { x: 32, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 26, width: 5, height: 4.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 34, width: 5, height: 4.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 34, width: 5, height: 4.5, rx: 0.6 }, role: 'accent' },
      // Bullseye target overlapping bottom-left
      { tag: 'circle', attrs: { cx: 20, cy: 38, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 38, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 38, r: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 11, y1: 29, x2: 19, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'retirement-plan',
    index: 35,
    name: 'Retirement Plan',
    category: 'Goals, Interest & Planning',
    keywords: ['retirement plan', 'pension', 'umbrella protection', 'nest egg', 'long term'],
    fixSummary: 'Unified split AI sub-tiles (certificate scroll + umbrella/coin) into one balanced Retirement Plan icon showing protective umbrella over pension certificate and coin.',
    primitives: [
      // Open protective umbrella canopy top
      { tag: 'path', attrs: { d: 'M12 28 C12 17 21 12 32 12 C43 12 52 17 52 28 Q45 25 39 28 Q32 25 25 28 Q18 25 12 28 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 10 V12' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 28 V48 C32 51 28 52 27 49.5' }, role: 'stroke' },
      // Pension certificate scroll lower-left
      { tag: 'rect', attrs: { x: 14, y: 34, width: 14, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 39, r: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 45, x2: 25, y2: 45 }, role: 'stroke' },
      // Sun / nest-egg coin lower-right
      { tag: 'circle', attrs: { cx: 43, cy: 42, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 42, r: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'edu-savings',
    index: 36,
    name: 'Edu Savings',
    category: 'Goals, Interest & Planning',
    keywords: ['education savings', '529 plan', 'college fund', 'tuition', 'graduation cap'],
    fixSummary: 'Normalized navy/green/gold tints into unified duotone graduation cap resting over stacked textbooks and savings coin.',
    primitives: [
      // Mortarboard cap top
      { tag: 'polygon', attrs: { points: '32,12 13,20 32,28 51,20' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 24 V31 C21 34 26 36 32 36 C38 36 43 34 43 31 V24' }, role: 'accent' },
      // Tassel cord right
      { tag: 'path', attrs: { d: 'M48 21 V31' }, role: 'stroke' },
      // Stacked books bottom
      { tag: 'rect', attrs: { x: 16, y: 37, width: 28, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 44, width: 28, height: 6, rx: 1.5 }, role: 'accent' },
      // Coin bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'insurance',
    index: 37,
    name: 'Insurance',
    category: 'Goals, Interest & Planning',
    keywords: ['insurance policy', 'protection', 'shield', 'alert bell', 'coverage'],
    fixSummary: 'Removed floating exclamation badge glitch and normalized green/gold colors into clean shield policy sheet with coverage alert bell.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 12 L38 12 L46 20 L46 51 L14 51 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '38,12 38,20 46,20' }, role: 'accent' },
      // Policy shield emblem
      { tag: 'path', attrs: { d: 'M22 22 L30 19 L38 22 V30 C38 35.5 30 39 30 39 C30 39 22 35.5 22 30 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M26.5 29 L29 31.5 L34 26.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 44, x2: 33, y2: 44 }, role: 'stroke' },
      // Alert bell bottom-right
      { tag: 'path', attrs: { d: 'M45 34 C41.5 34 39 37 39 41 L37 47 H53 L51 41 C51 37 48.5 34 45 34 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 49, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'reconciliation',
    index: 38,
    name: 'Reconciliation',
    category: 'Receipts, Banking & Debt',
    keywords: ['account reconciliation', 'audit', 'checklist', 'calculator', 'matching'],
    fixSummary: 'Normalized green checkmarks and calculator palette into unified spiral reconciliation ledger with mini calculator and coin.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 12, width: 28, height: 39, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10.5, y: 17, width: 5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10.5, y: 24, width: 5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10.5, y: 31, width: 5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10.5, y: 38, width: 5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10.5, y: 45, width: 5, height: 2, rx: 1 }, role: 'accent' },
      // 3 checked audit rows
      { tag: 'rect', attrs: { x: 18, y: 18, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 20.5, x2: 37, y2: 20.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 27, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 29.5, x2: 37, y2: 29.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 36, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 38.5, x2: 33, y2: 38.5 }, role: 'stroke' },
      // Top coin & mini calculator bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 19, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 19, r: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 17, height: 21, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 34, width: 11, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 41, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42.5, y: 41, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 41, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 46, width: 3, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42.5, y: 46, width: 7.5, height: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'doc-folder',
    index: 39,
    name: 'Doc Folder',
    category: 'Bills, Housing & Utilities',
    keywords: ['doc folder', 'financial records', 'tax documents', 'manila folder', 'archive'],
    fixSummary: 'Normalized golden tan folder tint into clean duotone document folder holding neatly layered statement sheets.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 20 C12 18 13.5 17 15.5 17 L27 17 L30 21 L50 21 C51.5 21 52 22 52 23.5 L52 49 L12 49 Z' }, role: 'accent' },
      // Layered sheets inside
      { tag: 'rect', attrs: { x: 16, y: 13, width: 29, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 17, x2: 40, y2: 17 }, role: 'stroke' },
      // Front pocket
      { tag: 'rect', attrs: { x: 11, y: 25, width: 42, height: 25, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 34, width: 16, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'piggy-bank',
    index: 40,
    name: 'Piggy Bank',
    category: 'Goals, Interest & Planning',
    keywords: ['piggy bank', 'savings', 'coin slot', 'nest egg', 'stash'],
    fixSummary: 'Normalized pink piggy fill into crisp duotone piggy bank silhouette with centered top coin slot, dropping coin, ear, snout, and curly tail.',
    primitives: [
      // Coin dropping into slot
      { tag: 'circle', attrs: { cx: 31, cy: 17, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 17, r: 3 }, role: 'surface' },
      // Piggy body facing left: snout left, ear top-left, legs bottom, tail right
      { tag: 'path', attrs: { d: 'M16 32 C16 29 18 25 22 23 L21 18 L26 21 C28 20.3 30 20 32 20 C42 20 49 25 49 33 C49 37 47 40 44 42 L44 49 H39 V44 H27 V49 H22 V42 C19 41 17 39 16 37 L12 36.5 C11 36 11 33 12 32.5 Z' }, role: 'surface' },
      // Coin slot bar on back
      { tag: 'rect', attrs: { x: 29, y: 22.5, width: 8, height: 2, rx: 1 }, role: 'accent' },
      // Eye & curly tail right
      { tag: 'circle', attrs: { cx: 20.5, cy: 29.5, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'path', attrs: { d: 'M49 31 C52 29 53.5 32 51.5 33.5 C50 34.5 52 36.5 54 35' }, role: 'stroke' },
    ],
  },
];
