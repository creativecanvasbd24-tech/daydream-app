import { IconDefinition } from '../types/icon';

export const PERSONAL_FINANCE_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'monthly-budget',
    index: 1,
    name: 'Monthly Budget',
    category: 'Budgets, Wallets & Cash',
    keywords: ['monthly budget', 'calendar', 'planner', 'coin', 'savings'],
    fixSummary: 'Stripped outer beige tile box, normalized green/gold colors to unified duotone, and aligned clean 4×3 checkable budget grid with coin badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 36, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 17 C11 15.3 12.3 14 14 14 L44 14 C45.7 14 47 15.3 47 17 L47 22 L11 22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      // Budget day cells
      { tag: 'rect', attrs: { x: 15, y: 26, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 26, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 26, width: 5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37.5, y: 26, width: 5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 33, width: 5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.5, y: 33, width: 5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 33, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 40, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 40, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      // Coin badge bottom-right (vector $ bar)
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 40.5 V47.5 M46 42 C45.5 41.3 42.5 41.3 42.5 42.7 C42.5 44 46 44 46 45.3 C46 46.7 42.5 46.7 42 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'expense-ledger',
    index: 2,
    name: 'Expense Ledger',
    category: 'Budgets, Wallets & Cash',
    keywords: ['expense ledger', 'household notebook', 'spiral pad', 'pencil', 'home budget'],
    fixSummary: 'Aligned even left spiral rings on ledger pad alongside a clean home emblem, entry rules, and vertical pencil.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 12, width: 29, height: 40, rx: 2 }, role: 'surface' },
      // Spiral rings left
      { tag: 'rect', attrs: { x: 11.5, y: 16, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 22, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 28, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 34, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 40, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11.5, y: 46, width: 5.5, height: 2, rx: 1 }, role: 'accent' },
      // House badge & ledger rows
      { tag: 'polygon', attrs: { points: '29.5,17 21,24 23,24 23,31 36,31 36,24 38,24' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 26, width: 3, height: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 39, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 41, x2: 39, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 46, x2: 34, y2: 46 }, role: 'stroke' },
      // Pencil right
      { tag: 'rect', attrs: { x: 48, y: 15, width: 4.5, height: 28, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '48,43 52.5,43 50.25,50' }, role: 'surface' },
    ],
  },
  {
    id: 'savings-envelope',
    index: 3,
    name: 'Savings Envelope',
    category: 'Budgets, Wallets & Cash',
    keywords: ['savings envelope', 'cash stuffing', 'banknotes', 'envelope', 'cash'],
    fixSummary: 'Converted dollar bills inside envelope from raster text into pure vector currency medallions and clean open envelope folds.',
    primitives: [
      // Envelope back flap
      { tag: 'polygon', attrs: { points: '12,26 32,12 52,26 52,50 12,50' }, role: 'accent' },
      // Two fanned banknotes
      { tag: 'rect', attrs: { x: 18, y: 16, width: 15, height: 22, rx: 1, transform: 'rotate(-14 25 27)' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 23, r: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 15, width: 15, height: 22, rx: 1, transform: 'rotate(12 37 26)' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 22, r: 3 }, role: 'accent' },
      // Front envelope pocket
      { tag: 'polygon', attrs: { points: '12,26 32,39 52,26 52,50 12,50' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 50 L26 36 M52 50 L38 36' }, role: 'stroke' },
    ],
  },
  {
    id: 'emergency-fund',
    index: 4,
    name: 'Emergency Fund',
    category: 'Budgets, Wallets & Cash',
    keywords: ['emergency fund', 'savings jar', 'coins', 'rainy day', 'reserve'],
    fixSummary: 'Removed "EMERGENCY" font text from the jar label and replaced with a crisp emergency cross emblem above neatly stacked coins.',
    primitives: [
      // Lid & jar silhouette
      { tag: 'rect', attrs: { x: 20, y: 11, width: 24, height: 5.5, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 19 C16 21 15 24 15 28 L15 48 C15 51 17 53 20 53 L44 53 C47 53 49 51 49 48 L49 28 C49 24 48 21 45 19 Z' }, role: 'surface' },
      // Top floating coin & stacked bottom coins
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 3.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 48, rx: 7, ry: 2.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 44.5, rx: 7, ry: 2.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 38, cy: 48, rx: 7, ry: 2.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 38, cy: 44.5, rx: 7, ry: 2.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 38, cy: 41, rx: 7, ry: 2.3 }, role: 'accent' },
      // Center emergency label with crisp plus cross
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 30.5 V35.5 M21.5 33 H26.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 31.5, x2: 42, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 34.5, x2: 39, y2: 34.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'coin-counter',
    index: 5,
    name: 'Coin Counter',
    category: 'Budgets, Wallets & Cash',
    keywords: ['coin counter', 'sorting machine', 'digital display', 'change', 'teller'],
    fixSummary: 'Replaced garbled "00000" LCD text with clean 4-bar digital counter readout, top coin hopper, and sorted tray coins.',
    primitives: [
      // Top coin dropping into hopper
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 17, width: 18, height: 4, rx: 1 }, role: 'surface' },
      // Machine upper console & counter screen
      { tag: 'rect', attrs: { x: 16, y: 21, width: 32, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 24, width: 24, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 26, width: 3, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 26, width: 3, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 26, width: 3, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 26, width: 3, height: 3 }, role: 'accent' },
      // Lower sorting base & coin stacks
      { tag: 'rect', attrs: { x: 13, y: 35, width: 38, height: 17, rx: 2 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 24, cy: 46, rx: 5.5, ry: 2 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 24, cy: 43, rx: 5.5, ry: 2 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 36, cy: 46, rx: 5, ry: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 39, width: 6, height: 4, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'deposit-envelope',
    index: 6,
    name: 'Deposit Envelope',
    category: 'Budgets, Wallets & Cash',
    keywords: ['deposit envelope', 'bank deposit', 'cash deposit', 'teller', 'branch'],
    fixSummary: 'Replaced "$" bill glyph and normalized green/blue tints into crisp banknotes tucked inside an envelope with bank column badge.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,24 32,12 52,24 52,49 12,49' }, role: 'surface' },
      // Banknote sticking out
      { tag: 'rect', attrs: { x: 18, y: 17, width: 28, height: 15, rx: 1.5, transform: 'rotate(-6 32 24)' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 3.5 }, role: 'surface' },
      // Envelope front fold
      { tag: 'polygon', attrs: { points: '12,24 32,37 52,24 52,49 12,49' }, role: 'surface' },
      // Mini bank emblem bottom-right
      { tag: 'polygon', attrs: { points: '44,36 39,39 49,39' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 39, x2: 41, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 39, x2: 44, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 39, x2: 47, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 44.5, x2: 49, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'cash-wallet',
    index: 7,
    name: 'Cash Wallet',
    category: 'Budgets, Wallets & Cash',
    keywords: ['cash wallet', 'leather wallet', 'banknotes', 'clasp', 'money'],
    fixSummary: 'Normalized dark navy and emerald bill tints into clean duotone leather wallet with crisp snap strap and fanned banknotes.',
    primitives: [
      // Two banknotes peeking out top
      { tag: 'rect', attrs: { x: 18, y: 13, width: 14, height: 16, rx: 1, transform: 'rotate(-10 25 21)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 13, width: 14, height: 16, rx: 1, transform: 'rotate(10 36 21)' }, role: 'surface' },
      // Wallet body
      { tag: 'rect', attrs: { x: 12, y: 23, width: 38, height: 27, rx: 3 }, role: 'accent' },
      // Clasp strap right
      { tag: 'rect', attrs: { x: 37, y: 31, width: 15, height: 11, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 36.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'cardholder',
    index: 8,
    name: 'Cardholder',
    category: 'Budgets, Wallets & Cash',
    keywords: ['cardholder', 'card wallet', 'slim wallet', 'credit cards', 'sleeve'],
    fixSummary: 'Normalized navy and orange card tabs into unified duotone card sleeve with crisp stepped card slots and snap tab.',
    primitives: [
      // Cards peeking from top sleeve
      { tag: 'rect', attrs: { x: 14, y: 16, width: 36, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 20, width: 32, height: 10, rx: 1.5 }, role: 'surface' },
      // Front cardholder body & snap flap
      { tag: 'rect', attrs: { x: 12, y: 25, width: 40, height: 25, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 33, width: 14, height: 9, rx: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 37.5, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 45, x2: 48, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'debit-card',
    index: 9,
    name: 'Debit Card',
    category: 'Cards, Payments & Transfers',
    keywords: ['debit card', 'contactless', 'bank card', 'emv chip', 'tap to pay'],
    fixSummary: 'Normalized navy/red/amber card brand circles into crisp duotone contactless debit card with segmented EMV chip and tap waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 3 }, role: 'accent' },
      // EMV chip
      { tag: 'rect', attrs: { x: 15, y: 25, width: 8, height: 6.5, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 25, x2: 19, y2: 31.5 }, role: 'stroke' },
      // Contactless waves top-right
      { tag: 'path', attrs: { d: 'M44 23 C45.5 24.5 45.5 27.5 44 29' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46.5 21.5 C49 24 49 28 46.5 30.5' }, role: 'stroke' },
      // Card number bars
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 26, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 41.5, x2: 31, y2: 41.5 }, role: 'stroke' },
      // Network circles bottom-right
      { tag: 'circle', attrs: { cx: 42, cy: 40, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 40, r: 3.5 }, role: 'surface' },
    ],
  },
  {
    id: 'credit-card',
    index: 10,
    name: 'Credit Card',
    category: 'Cards, Payments & Transfers',
    keywords: ['credit card', 'payment card', 'emv chip', 'account number', 'plastic'],
    fixSummary: 'Stripped "CREDIT" label and garbled micro-digit strings ("111111 / 00000"), replacing with clean vector card label bar and grouped number dashes.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 21, width: 12, height: 3.5, rx: 0.8 }, role: 'surface' },
      // EMV chip
      { tag: 'rect', attrs: { x: 15, y: 25, width: 8, height: 6.5, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 28.25, x2: 23, y2: 28.25 }, role: 'stroke' },
      // 4 grouped card number segments
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 21, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 37, x2: 30, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 37, x2: 39, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 37, x2: 48, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 28, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'prepaid-card',
    index: 11,
    name: 'Prepaid Card',
    category: 'Cards, Payments & Transfers',
    keywords: ['prepaid card', 'gift card', 'reloadable card', 'balance', 'voucher'],
    fixSummary: 'Removed "PREPAID" text and faint background bill scribbles, adding clean reload badge bar beside EMV chip and dual network circles.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 9, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 21.5, x2: 29, y2: 21.5 }, role: 'stroke' },
      // EMV chip
      { tag: 'rect', attrs: { x: 15, y: 30, width: 7.5, height: 6, rx: 1 }, role: 'accent' },
      // Mini bill badge center
      { tag: 'rect', attrs: { x: 27, y: 31, width: 12, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 34.5, r: 1.5 }, role: 'surface' },
      // Bottom card bar + network circles
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 31, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 42, cy: 41, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 41, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'payment-terminal',
    index: 12,
    name: 'Payment Terminal',
    category: 'Cards, Payments & Transfers',
    keywords: ['payment terminal', 'pos machine', 'card reader', 'checkout', 'pinpad'],
    fixSummary: 'Normalized bright green screen tint and aligned crisp keypad buttons, top paper receipt tape, and swiped card edge.',
    primitives: [
      // Receipt emerging top
      { tag: 'rect', attrs: { x: 22, y: 10, width: 14, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 13.5, x2: 33, y2: 13.5 }, role: 'stroke' },
      // Card swiping on right side
      { tag: 'rect', attrs: { x: 40, y: 20, width: 12, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 24, x2: 44, y2: 40 }, role: 'stroke' },
      // POS body
      { tag: 'rect', attrs: { x: 16, y: 17, width: 26, height: 36, rx: 3 }, role: 'accent' },
      // Screen with check
      { tag: 'rect', attrs: { x: 20, y: 21, width: 18, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M25.5 26.5 L28 29 L33 24' }, role: 'stroke' },
      // 3x3 keypad dots
      { tag: 'rect', attrs: { x: 20, y: 36, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 36, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 36, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 41, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 41, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 41, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 46, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 46, width: 11, height: 3, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'qr-payment',
    index: 13,
    name: 'QR Payment',
    category: 'Cards, Payments & Transfers',
    keywords: ['qr payment', 'scan to pay', 'mobile wallet', 'qr code', 'checkout'],
    fixSummary: 'Simplified overly dense QR pixel noise on phone and counter placard into crisp 3-corner QR finder blocks for instant clarity.',
    primitives: [
      // Smartphone left
      { tag: 'rect', attrs: { x: 12, y: 12, width: 22, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 16, width: 16, height: 30, rx: 1 }, role: 'surface' },
      // Clean QR 3-corner finder inside phone
      { tag: 'rect', attrs: { x: 17.5, y: 23, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 23, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 29.5, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 30.5, width: 3.5, height: 3.5 }, role: 'solid', noStroke: true },
      // Counter QR placard right
      { tag: 'rect', attrs: { x: 36, y: 22, width: 17, height: 19, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 25, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45.5, y: 25, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 31.5, width: 4.5, height: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 32, width: 4, height: 4 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'bank-transfer',
    index: 14,
    name: 'Bank Transfer',
    category: 'Cards, Payments & Transfers',
    keywords: ['bank transfer', 'wire transfer', 'receipt', 'send receive', 'remittance'],
    fixSummary: 'Stripped "RECEIPT" font text and paired crisp serrated transfer slip with balanced left/right directional transfer arrows.',
    primitives: [
      // Serrated transfer receipt
      { tag: 'path', attrs: { d: 'M14 12 L42 12 L42 52 L37 49 L32 52 L28 49 L23 52 L19 49 L14 52 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 17, width: 17, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 25, x2: 36, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 30, x2: 33, y2: 30 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 37, width: 16, height: 5, rx: 2 }, role: 'accent' },
      // Right bidirectional transfer arrows
      { tag: 'polygon', attrs: { points: '38,24 46,24 46,20.5 53,26 46,31.5 46,28 38,28' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '52,37 44,37 44,33.5 37,39 44,44.5 44,41 52,41' }, role: 'surface' },
    ],
  },
  {
    id: 'standing-order',
    index: 15,
    name: 'Standing Order',
    category: 'Cards, Payments & Transfers',
    keywords: ['standing order', 'recurring payment', 'autopay', 'calendar schedule', 'clock'],
    fixSummary: 'Aligned crisp 4×3 recurring payment calendar grid with circular clock badge bottom-right in unified duotone.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 36, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 17 C11 15.3 12.3 14 14 14 L44 14 C45.7 14 47 15.3 47 17 L47 22 L11 22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 10, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      // Calendar grid
      { tag: 'rect', attrs: { x: 15, y: 26, width: 28, height: 17, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 31.5, x2: 43, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 37, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 26, x2: 24, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 26, x2: 34, y2: 37 }, role: 'stroke' },
      // Recurring clock badge
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 39 V43 L46 45' }, role: 'stroke' },
    ],
  },
  {
    id: 'direct-debit',
    index: 16,
    name: 'Direct Debit',
    category: 'Cards, Payments & Transfers',
    keywords: ['direct debit', 'bank authorization', 'ach', 'auto draft', 'mandate'],
    fixSummary: 'Removed "AUTHORIZED" and "BANK" font text, building twin bank icons, transfer arrows, and verified checkmark seal.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 36, height: 40, rx: 2.5 }, role: 'surface' },
      // Twin bank icons at top
      { tag: 'polygon', attrs: { points: '21,16 16,19 26,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 19, width: 8, height: 4 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,16 34,19 44,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 19, width: 8, height: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M28 19 H32' }, role: 'stroke' },
      // Authorization bar
      { tag: 'rect', attrs: { x: 17, y: 28, width: 22, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 35, y2: 35 }, role: 'stroke' },
      // Verified badge bottom-left
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 44 L20.5 45.5 L23 42.5' }, role: 'stroke' },
      // Bidirectional arrows right edge
      { tag: 'polygon', attrs: { points: '40,34 48,34 48,31 54,36 48,41 48,38 40,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '53,44 45,44 45,41 39,46 45,51 45,48 53,48' }, role: 'surface' },
    ],
  },
  {
    id: 'goal-tracker',
    index: 17,
    name: 'Goal Tracker',
    category: 'Goals, Interest & Planning',
    keywords: ['goal tracker', 'savings thermometer', 'milestone', 'target', 'star'],
    fixSummary: 'Normalized thermometer gradient into crisp duotone savings gauge rising beside an upward milestone arrow and 5-point star.',
    primitives: [
      // Thermometer outer shell & bulb
      { tag: 'path', attrs: { d: 'M21 15 C21 12.5 23 11 25.5 11 C28 11 30 12.5 30 15 L30 37.5 C32.5 39 34 41.5 34 44.5 C34 49 30 53 25.5 53 C21 53 17 49 17 44.5 C17 41.5 18.5 39 21 37.5 Z' }, role: 'surface' },
      // Liquid column & bulb fill
      { tag: 'circle', attrs: { cx: 25.5, cy: 44.5, r: 4.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 23, width: 3, height: 19, rx: 1.5 }, role: 'accent' },
      // Upward progress arrow & star top-right
      { tag: 'path', attrs: { d: 'M40 34 V23 M36.5 26.5 L40 23 L43.5 26.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '40,10 42.2,14.6 47.2,15.3 43.6,18.8 44.5,23.8 40,21.4 35.5,23.8 36.4,18.8 32.8,15.3 37.8,14.6' }, role: 'accent' },
    ],
  },
  {
    id: 'interest-calc',
    index: 18,
    name: 'Interest Calc',
    category: 'Goals, Interest & Planning',
    keywords: ['interest calculator', 'apr', 'compound interest', 'percentage', 'calculator'],
    fixSummary: 'Replaced raster "%" font glyphs inside screen and green badge with pure geometric circle-and-slash percent emblems beside coin.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 15, width: 28, height: 36, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 19, width: 20, height: 7, rx: 1 }, role: 'surface' },
      // Keypad 3x3
      { tag: 'rect', attrs: { x: 17, y: 30, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.5, y: 30, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 30, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 36.5, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.5, y: 36.5, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 36.5, width: 4.5, height: 10.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 43, width: 12, height: 4, rx: 0.6 }, role: 'surface' },
      // Percentage badge top-right (pure vector)
      { tag: 'circle', attrs: { cx: 44, cy: 23, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 20.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 25.5, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46.5, y1: 20, x2: 41.5, y2: 26 }, role: 'stroke' },
      // Coin bottom-right
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 7.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 40.5 V47.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'interest-chart',
    index: 19,
    name: 'Interest Chart',
    category: 'Goals, Interest & Planning',
    keywords: ['interest chart', 'compound growth', 'yield', 'bar chart', 'investment'],
    fixSummary: 'Converted "%" glyph into crisp pure vector percent emblem and normalized green/orange bars into balanced growth chart with coin badge.',
    primitives: [
      // Axes
      { tag: 'path', attrs: { d: 'M13 13 V51 H51' }, role: 'stroke' },
      // Growth bars
      { tag: 'rect', attrs: { x: 17, y: 39, width: 6, height: 12, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 33, width: 6, height: 18, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 26, width: 6, height: 25, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 20, width: 6, height: 31, rx: 0.8 }, role: 'surface' },
      // Rising trend arrow
      { tag: 'path', attrs: { d: 'M16 34 L28 24 L35 28 L49 14' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '49,14 43,14.5 48.5,20' }, role: 'solid', noStroke: true },
      // Pure vector % sign top-left
      { tag: 'circle', attrs: { cx: 19, cy: 17, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 22, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 16.5, x2: 19, y2: 22.5 }, role: 'stroke' },
      // Coin bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'mortgage',
    index: 20,
    name: 'Mortgage',
    category: 'Bills, Housing & Utilities',
    keywords: ['mortgage', 'home loan', 'deed', 'property finance', 'signature'],
    fixSummary: 'Normalized teal/brown house emblem into unified duotone mortgage deed with signature line and crisp home silhouette.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // House top-left
      { tag: 'polygon', attrs: { points: '27,17 19,23 21,23 21,30 33,30 33,23 35,23' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 25, width: 3, height: 5 }, role: 'surface' },
      // Agreement lines
      { tag: 'line', attrs: { x1: 37, y1: 23, x2: 44, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 28, x2: 44, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 44, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 41, x2: 44, y2: 41 }, role: 'stroke' },
      // Signature line & sign curve
      { tag: 'path', attrs: { d: 'M34 46 Q37 43.5 39.5 46 T44 45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 48.5, x2: 45, y2: 48.5 }, role: 'stroke' },
    ],
  },
];
