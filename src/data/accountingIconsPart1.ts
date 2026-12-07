import { IconDefinition } from '../types/icon';

export const ACCOUNTING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'general-ledger',
    index: 1,
    name: 'General Ledger',
    category: 'Ledgers & Journals',
    keywords: ['general ledger', 'accounting book', 'gl', 'journal', 'binder'],
    fixSummary: 'Removed alternating square tile frame and converted font "L" cover text into a clean geometric spine bookmark crest on the bound ledger.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 39, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 11, x2: 22, y2: 45 }, role: 'stroke' },
      // Bottom page thickness slot
      { tag: 'path', attrs: { d: 'M16 45 H48 V49 C48 50.6 46.6 52 45 52 H19 C17.4 52 16 50.6 16 49 V45 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 48.5, x2: 45, y2: 48.5 }, role: 'stroke' },
      // Clean geometric ledger cover emblem replacing "L"
      { tag: 'rect', attrs: { x: 27, y: 18, width: 15, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 23, x2: 38, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27, x2: 38, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'journal-entry',
    index: 2,
    name: 'Journal Entry',
    category: 'Ledgers & Journals',
    keywords: ['double entry', 'debit credit', 'journal', 't-account', 'posting'],
    fixSummary: 'Removed circular outer border and replaced "Dr | Cr" font text with crisp T-account split column headers and debit/credit entry lines.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // T-account column headers replacing "Dr | Cr"
      { tag: 'rect', attrs: { x: 20, y: 19, width: 9, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 19, width: 9, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 26, x2: 45, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 46 }, role: 'stroke' },
      // Debit & Credit posting bars
      { tag: 'line', attrs: { x1: 21, y1: 31, x2: 29, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 36, x2: 28, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 36, x2: 43, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 41, x2: 42, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 45, x2: 29, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'trial-balance',
    index: 3,
    name: 'Trial Balance',
    category: 'Statements & Reporting',
    keywords: ['trial balance', 'equilibrium', 'scales', 'audit', 'verification'],
    fixSummary: 'Stripped outer circular border and centered symmetrical balance scales above twin verification checkmarks.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Symmetrical balance scale beam
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 23, x2: 42, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 37, x2: 37, y2: 37 }, role: 'stroke' },
      // Left & right pans
      { tag: 'path', attrs: { d: 'M22 23 L19 30 H25 L22 23 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M42 23 L39 30 H45 L42 23 Z' }, role: 'accent' },
      // Twin verification ticks below
      { tag: 'path', attrs: { d: 'M22 44 L24 46 L28 42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 44 L38 46 L42 42' }, role: 'stroke' },
    ],
  },
  {
    id: 'balance-sheet',
    index: 4,
    name: 'Balance Sheet',
    category: 'Statements & Reporting',
    keywords: ['assets', 'liabilities', 'equity', 'financial statement', 'balance sheet'],
    fixSummary: 'Removed outer rounded tile frame and replaced tiny "Assets | Liabilities" text with crisp symmetrical dual-column statement headers.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H39 L49 20 V52 H15 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V20 H49' }, role: 'stroke' },
      // Dual-column header bars replacing tiny text
      { tag: 'rect', attrs: { x: 19, y: 20, width: 10, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 20, width: 11, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 32, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      // Asset & Liability entry lines
      { tag: 'line', attrs: { x1: 20, y1: 32, x2: 29, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 37, x2: 28, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 32, x2: 44, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 43, y2: 37 }, role: 'stroke' },
      // Double bottom total rule
      { tag: 'line', attrs: { x1: 19, y1: 43, x2: 45, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 47, x2: 45, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'income-statement',
    index: 5,
    name: 'Income Statement',
    category: 'Statements & Reporting',
    keywords: ['p&l', 'profit and loss', 'revenue', 'income statement', 'trend'],
    fixSummary: 'Converted "P&L" raster header text into a clean vector statement title bar over a rising profit growth chart.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 10 H39 L48 19 V52 H16 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V19 H48' }, role: 'stroke' },
      // Title bar replacing "P&L"
      { tag: 'rect', attrs: { x: 22, y: 17, width: 20, height: 4.5, rx: 1 }, role: 'accent' },
      // Chart frame & rising profit trend arrow
      { tag: 'path', attrs: { d: 'M21 26 V45 H43' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 41 L29 34 L34 38 L42 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37,29 42,29 42,34' }, role: 'stroke' },
    ],
  },
  {
    id: 'cash-flow',
    index: 6,
    name: 'Cash Flow',
    category: 'Statements & Reporting',
    keywords: ['cash flow', 'inflow', 'outflow', 'liquidity', 'currency'],
    fixSummary: 'Converted "$" glyph into pure vector currency path flanked by symmetrical upward inflow and downward outflow block arrows.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 10 H39 L46 17 V51 H18 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V17 H46' }, role: 'stroke' },
      // Center pure vector "$" path
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 32, y2: 41 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 25 C36 22.8 28 22.8 28 26.5 C28 30.2 36 29.8 36 33.5 C36 37 28 37 28 34.5' }, role: 'stroke' },
      // Left up arrow & right down arrow
      { tag: 'polygon', attrs: { points: '17,22 22,28 19,28 19,38 15,38 15,28 12,28' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '45,24 49,24 49,34 52,34 47,40 42,34 45,34' }, role: 'accent' },
    ],
  },
  {
    id: 'chart-of-accounts',
    index: 7,
    name: 'Chart of Accounts',
    category: 'Ledgers & Journals',
    keywords: ['coa', 'hierarchy', 'accounts tree', 'folders', 'classification'],
    fixSummary: 'Symmetrized 3-level hierarchical account tree linking root general folder to 2 group folders and 4 account leaf folders.',
    primitives: [
      // Root folder top
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 8, rx: 1.5 }, role: 'accent' },
      // Tree connectors
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 32, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 24, x2: 44, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 24, x2: 20, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 24, x2: 44, y2: 28 }, role: 'stroke' },
      // Level 2 group folders
      { tag: 'rect', attrs: { x: 14, y: 28, width: 12, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 28, width: 12, height: 8, rx: 1.5 }, role: 'accent' },
      // Level 2 to 3 connectors
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 20, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 26, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 14, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 40, x2: 26, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 36, x2: 44, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 40, x2: 50, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 40, x2: 38, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 40, x2: 50, y2: 44 }, role: 'stroke' },
      // Level 3 leaf folders
      { tag: 'rect', attrs: { x: 9, y: 44, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 44, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 44, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 44, width: 10, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'accounts-payable',
    index: 8,
    name: 'Accounts Payable',
    category: 'Payables, Receivables & Banking',
    keywords: ['ap', 'vendor bills', 'payable', 'outgoing', 'folder'],
    fixSummary: 'Replaced "Bill" and "AP" raster text with clean incoming vendor bill slip, inbound directional arrow, and crisp folder badge strip.',
    primitives: [
      // Incoming arrow left
      { tag: 'line', attrs: { x1: 11, y1: 17, x2: 21, y2: 17 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,14 21,17 18,20' }, role: 'stroke' },
      // Back folder & rising bill sheet
      { tag: 'path', attrs: { d: 'M12 22 H26 L29 26 H52 V49 C52 50.6 50.6 52 49 52 H15 C13.4 52 12 50.6 12 49 V22 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 12, width: 20, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 17, x2: 40, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 21, x2: 38, y2: 21 }, role: 'stroke' },
      // Front folder flap
      { tag: 'rect', attrs: { x: 12, y: 28, width: 40, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 36, width: 20, height: 7, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'accounts-receivable',
    index: 9,
    name: 'Accounts Receivable',
    category: 'Payables, Receivables & Banking',
    keywords: ['ar', 'customer invoices', 'receivable', 'incoming', 'folder'],
    fixSummary: 'Replaced "AR" font text with crisp outward receivable arrow emerging from a standardized account dossier folder.',
    primitives: [
      // Up-right collection arrow top
      { tag: 'path', attrs: { d: 'M32 23 C32 17 37 13 44 13' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,10 44,13 40,16' }, role: 'stroke' },
      // Back folder & receivable slip
      { tag: 'path', attrs: { d: 'M12 22 H26 L29 26 H52 V49 C52 50.6 50.6 52 49 52 H15 C13.4 52 12 50.6 12 49 V22 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 24, height: 12, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 21, x2: 38, y2: 21 }, role: 'stroke' },
      // Front folder flap
      { tag: 'rect', attrs: { x: 12, y: 28, width: 40, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 36, width: 20, height: 7, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'invoice-register',
    index: 10,
    name: 'Invoice Register',
    category: 'Ledgers & Journals',
    keywords: ['invoice log', 'register book', 'sales book', 'ledger', 'records'],
    fixSummary: 'Replaced tiny "INVOICE" slip text with crisp pure vector invoice table inset overlapping open double-page register book.',
    primitives: [
      // Open register book pages
      { tag: 'path', attrs: { d: 'M9 16 H28 C30 16 31 17.5 31 19.5 V47 C29 45.5 26.5 45 23 45 H9 V16 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M53 16 H34 C32 16 31 17.5 31 19.5 V47 C33 45.5 35.5 45 39 45 H53 V16 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 22, x2: 27, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 27, x2: 27, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 32, x2: 27, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 37, x2: 25, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 22, x2: 49, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 27, x2: 49, y2: 27 }, role: 'stroke' },
      // Foreground invoice slip lower-right
      { tag: 'rect', attrs: { x: 35, y: 28, width: 19, height: 24, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 31, width: 13, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 37, width: 13, height: 9, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38, y1: 41.5, x2: 51, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44.5, y1: 37, x2: 44.5, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'purchase-ledger',
    index: 11,
    name: 'Purchase Ledger',
    category: 'Ledgers & Journals',
    keywords: ['purchase book', 'procurement', 'cart', 'vendor ledger', 'expenses'],
    fixSummary: 'Aligned hardcover bound purchase ledger with crisp shopping cart crest centered above tabular entry grid.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 11, width: 34, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 11, x2: 21, y2: 46 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 46 H49 V49 C49 50.6 47.6 52 46 52 H18 C16.4 52 15 50.6 15 49 V46 Z' }, role: 'surface' },
      // Shopping cart emblem upper cover
      { tag: 'polyline', attrs: { points: '25,18 28,18 30,27 41,27 43,21 29,21' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 31, cy: 30, r: 1.4 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 40, cy: 30, r: 1.4 }, role: 'solid', noStroke: true },
      // Ledger table lower cover
      { tag: 'rect', attrs: { x: 25, y: 34, width: 19, height: 9, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 38.5, x2: 44, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 34, x2: 33, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'sales-ledger',
    index: 12,
    name: 'Sales Ledger',
    category: 'Ledgers & Journals',
    keywords: ['sales book', 'revenue ledger', 'retail bag', 'orders', 'ledger'],
    fixSummary: 'Matched proportions identically with Purchase Ledger, featuring symmetrical retail bag crest over ledger grid.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 11, width: 34, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 11, x2: 21, y2: 46 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 46 H49 V49 C49 50.6 47.6 52 46 52 H18 C16.4 52 15 50.6 15 49 V46 Z' }, role: 'surface' },
      // Shopping bag emblem upper cover
      { tag: 'path', attrs: { d: 'M31 20 V17 C31 15.3 32.3 14 34 14 C35.7 14 37 15.3 37 17 V20' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '28,20 40,20 41,30 27,30' }, role: 'surface' },
      // Ledger table lower cover
      { tag: 'rect', attrs: { x: 25, y: 34, width: 19, height: 9, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 38.5, x2: 44, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 34, x2: 33, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'bank-reconciliation',
    index: 13,
    name: 'Bank Reconciliation',
    category: 'Payables, Receivables & Banking',
    keywords: ['bank rec', 'reconciliation', 'bank statement', 'matching', 'ticks'],
    fixSummary: 'Aligned classical 3-column bank pediment emblem atop reconciliation ledger lines paired with 3 matching checkmarks.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H40 L49 19 V52 H15 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 10 V19 H49' }, role: 'stroke' },
      // Bank temple facade top-left
      { tag: 'polygon', attrs: { points: '20,21 28,16 36,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 21, x2: 23, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 21, x2: 28, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 21, x2: 33, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 27, x2: 36, y2: 27 }, role: 'stroke' },
      // Matched transaction lines + checkmarks
      { tag: 'line', attrs: { x1: 20, y1: 33, x2: 36, y2: 33 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 33 L41 35 L44.5 31.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 39, x2: 36, y2: 39 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 39 L41 41 L44.5 37.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 45, x2: 36, y2: 45 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 45 L41 47 L44.5 43.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'petty-cash',
    index: 14,
    name: 'Petty Cash',
    category: 'Payables, Receivables & Banking',
    keywords: ['cash box', 'petty cash', 'till', 'coins', 'float'],
    fixSummary: 'Symmetrized open tabletop petty cash box lid, three tidy interior coin/note compartments, and front cylinder key.',
    primitives: [
      // Open steel lid
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 15, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 15, width: 28, height: 9, rx: 1 }, role: 'surface' },
      // Coin tray inside box
      { tag: 'polygon', attrs: { points: '12,35 16,27 48,27 52,35' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 31, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 31, r: 2.5 }, role: 'accent' },
      // Front box body & key lock
      { tag: 'rect', attrs: { x: 12, y: 35, width: 40, height: 13, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 41, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 43.5, x2: 32, y2: 51 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'cash-receipts',
    index: 15,
    name: 'Cash Receipts',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['cash receipt', 'banknote', 'till slip', 'pos', 'drawer'],
    fixSummary: 'Converted "RECEIPT" label text into a clean receipt header bar overlapping horizontal banknote frame.',
    primitives: [
      // Horizontal banknote behind
      { tag: 'rect', attrs: { x: 11, y: 20, width: 42, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 32, r: 2.5 }, role: 'surface' },
      // Vertical thermal cash receipt strip center
      { tag: 'path', attrs: { d: 'M24 11 H40 V52 L37 50 L34 52 L32 50 L30 52 L27 50 L24 52 V11 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 14, width: 10, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 22, x2: 37, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 27, x2: 37, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 32, x2: 35, y2: 32 }, role: 'stroke' },
      // Receipt barcode ticks bottom
      { tag: 'line', attrs: { x1: 28, y1: 42, x2: 28, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42, x2: 31, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 42, x2: 34, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 42, x2: 36, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'credit-note',
    index: 16,
    name: 'Credit Note',
    category: 'Payables, Receivables & Banking',
    keywords: ['credit memo', 'refund note', 'cr', 'return', 'adjustment'],
    fixSummary: 'Replaced "CREDIT NOTE / CR" font text with crisp voucher title header and clear bold return-credit arrow bottom-right.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 17, width: 42, height: 30, rx: 3 }, role: 'surface' },
      // Title bar replacing "CREDIT NOTE / CR"
      { tag: 'rect', attrs: { x: 16, y: 22, width: 20, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 22, width: 8, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 32, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 39, x2: 28, y2: 39 }, role: 'stroke' },
      // Leftward return credit arrow bottom-right
      { tag: 'polygon', attrs: { points: '35,38 41,33 41,36 48,36 48,40 41,40 41,43' }, role: 'accent' },
    ],
  },
  {
    id: 'debit-note',
    index: 17,
    name: 'Debit Note',
    category: 'Payables, Receivables & Banking',
    keywords: ['debit memo', 'dr', 'charge note', 'plus adjustment', 'voucher'],
    fixSummary: 'Replaced "DEBIT NOTE / DR" font text with matching voucher title header and bold "+" debit adjustment cross bottom-right.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 17, width: 42, height: 30, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 22, width: 20, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 22, width: 8, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 32, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 39, x2: 28, y2: 39 }, role: 'stroke' },
      // Bold "+" debit adjustment mark bottom-right
      { tag: 'path', attrs: { d: 'M41 33 H44 V36 H47 V39 H44 V42 H41 V39 H38 V36 H41 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'payment-voucher',
    index: 18,
    name: 'Payment Voucher',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['payment voucher', 'pv', 'authorize', 'signature', 'pen'],
    fixSummary: 'Replaced "PAY" font text with crisp header pill and aligned fountain pen signing onto voucher signature line.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 42, height: 30, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 22, width: 14, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 33, x2: 36, y2: 33 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 40 Q20 37 24 40 T33 39' }, role: 'stroke' },
      // Signing pen right
      { tag: 'path', attrs: { d: 'M49 17 L53 21 L39 39 L34 40 L35 35 L49 17 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 22, x2: 49, y2: 26 }, role: 'stroke' },
    ],
  },
  {
    id: 'journal-voucher',
    index: 19,
    name: 'Journal Voucher',
    category: 'Ledgers & Journals',
    keywords: ['jv', 'journal voucher', 'ledger slip', 'adjustment', 'table'],
    fixSummary: 'Converted "JV" raster badge text to clean voucher title block paired with dual-column ledger entry table.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 16, width: 44, height: 32, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 21, width: 13, height: 5, rx: 1 }, role: 'accent' },
      // Ledger lines & twin amount columns right
      { tag: 'line', attrs: { x1: 10, y1: 30, x2: 54, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 36, x2: 54, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 42, x2: 54, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 26, x2: 37, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 26, x2: 45, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'expense-claim',
    index: 20,
    name: 'Expense Claim',
    category: 'Vouchers, Receipts & Payments',
    keywords: ['reimbursement', 'expense report', 'receipt', 'claim form', 'travel'],
    fixSummary: 'Replaced repeated "CLAIM" font text with crisp reimbursement form header and angled attached receipt slip with barcode lines.',
    primitives: [
      // Expense claim form left
      { tag: 'path', attrs: { d: 'M13 12 H37 L43 18 V49 H13 V12 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 17, width: 18, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 36, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 31, x2: 34, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 30, y2: 36 }, role: 'stroke' },
      // Attached angled receipt slip bottom-right
      { tag: 'rect', attrs: { x: 32, y: 27, width: 17, height: 22, rx: 1, transform: 'rotate(12 40.5 38)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 36, y1: 32, x2: 45, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 44, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 42, x2: 43, y2: 44 }, role: 'stroke' },
    ],
  },
];
