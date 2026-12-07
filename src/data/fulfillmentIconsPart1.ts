import { IconDefinition } from '../types/icon';
import { isoCubeFaces } from './svgGeometry';

const cartonIso = isoCubeFaces(32, 32, 20);

export const FULFILLMENT_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'online-storefront',
    index: 1,
    name: 'Online Storefront',
    category: 'Storefront & Checkout',
    keywords: ['ecommerce', 'laptop shop', 'awning', 'store', 'webshop'],
    fixSummary: 'Removed heavy outer tile border and aligned symmetrical 5-scallop awning over crisp laptop storefront screen.',
    primitives: [
      // Laptop screen & base
      { tag: 'rect', attrs: { x: 14, y: 20, width: 36, height: 24, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17.5, y: 23.5, width: 29, height: 17, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,44 53,44 56,50 8,50' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 47, x2: 37, y2: 47 }, role: 'stroke' },
      // Product preview & cursor inside screen
      { tag: 'rect', attrs: { x: 20, y: 27, width: 8, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 28, x2: 43, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 32, x2: 40, y2: 32 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '40,34 40,40 42,38.5 44,41 45,40 43,37.5 45,37' }, role: 'solid' },
      // Striped shop awning across top
      { tag: 'polygon', attrs: { points: '13,12 51,12 54,19 10,19' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M10 19 A4.4 4 0 0 0 18.8 19 A4.4 4 0 0 0 27.6 19 A4.4 4 0 0 0 36.4 19 A4.4 4 0 0 0 45.2 19 A4.4 4 0 0 0 54 19' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 12, x2: 18.8, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 12, x2: 27.6, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 12, x2: 36.4, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 12, x2: 45.2, y2: 19 }, role: 'stroke' },
    ],
  },
  {
    id: 'product-listing',
    index: 2,
    name: 'Product Listing',
    category: 'Storefront & Checkout',
    keywords: ['catalog', 'product page', 'browser', 'item detail', 'card'],
    fixSummary: 'Aligned browser window chrome, product thumbnail, specification bars, and bottom action CTA button.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7.5, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 15.75, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 15.75, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 15.75, r: 1.2 }, role: 'surface' },
      // Product thumbnail & details
      { tag: 'rect', attrs: { x: 14, y: 23.5, width: 14, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 50, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 29.5, x2: 47, y2: 29.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 32, y: 33.5, width: 5, height: 4, rx: 0.8 }, role: 'accent' },
      // Bottom action row
      { tag: 'rect', attrs: { x: 14, y: 41.5, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '15.5,44.5 16.8,45.8 19,43.2' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 41.5, width: 27, height: 6, rx: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'shopping-cart',
    index: 3,
    name: 'Shopping Cart',
    category: 'Storefront & Checkout',
    keywords: ['add to cart', 'basket', 'checkout', 'plus', 'retail'],
    fixSummary: 'Aligned wire cart grid lines and centered plus-action circular badge cleanly.',
    primitives: [
      { tag: 'path', attrs: { d: 'M9 14 H16 L22 39 H47 L52 21 H18' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '18,21 52,21 47,39 22,39' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 27, x2: 50, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 33, x2: 48.5, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 21, x2: 29.5, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 21, x2: 37, y2: 39 }, role: 'stroke' },
      // Wheels
      { tag: 'line', attrs: { x1: 22, y1: 43, x2: 47, y2: 43 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 49, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 49, r: 3.5 }, role: 'accent' },
      // Plus badge overlapping top-right
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42.5, y1: 19, x2: 49.5, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 15.5, x2: 46, y2: 22.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'checkout-terminal',
    index: 4,
    name: 'Checkout Terminal',
    category: 'Storefront & Checkout',
    keywords: ['pos', 'card reader', 'payment terminal', 'tap card', 'pinpad'],
    fixSummary: 'Normalized stray blue tint on card reader stripe to unified duotone fill and aligned crisp 3x4 keypad grid.',
    primitives: [
      // Receipt slot top
      { tag: 'rect', attrs: { x: 19, y: 11, width: 16, height: 6, rx: 1 }, role: 'surface' },
      // POS terminal chassis
      { tag: 'rect', attrs: { x: 14, y: 16, width: 26, height: 37, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 19.5, width: 19, height: 9.5, rx: 1 }, role: 'surface' },
      // 3x4 Keypad keys
      { tag: 'rect', attrs: { x: 18, y: 32, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.7, y: 32, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31.5, y: 32, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 37.5, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.7, y: 37.5, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31.5, y: 37.5, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 43, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.7, y: 43, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31.5, y: 43, width: 4.5, height: 3.5, rx: 0.7 }, role: 'surface' },
      // Swiped payment card on right
      { tag: 'rect', attrs: { x: 40, y: 20, width: 12, height: 22, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 20, width: 4, height: 22 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48.5, y: 25, width: 2, height: 5, rx: 0.5 }, role: 'accent' },
    ],
  },
  {
    id: 'order-confirmation',
    index: 5,
    name: 'Order Confirmation',
    category: 'Storefront & Checkout',
    keywords: ['invoice', 'approved', 'receipt', 'verified order', 'checklist'],
    fixSummary: 'Replaced raster INVOICE header text with clean duotone header bar beside aligned item checkmarks and seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 11 H47 V49 C47 51.5 45 53 42.5 53 H14 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M47 17 H52 V24 H47' }, role: 'accent' },
      // Pure-vector invoice header bar (zero <text>)
      { tag: 'rect', attrs: { x: 19, y: 16, width: 23, height: 4.5, rx: 1.5 }, role: 'accent' },
      // Line items + ticks
      { tag: 'line', attrs: { x1: 19, y1: 26, x2: 34, y2: 26 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37.5,25.5 39,27 42,24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 32, x2: 34, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37.5,31.5 39,33 42,30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 38, x2: 31, y2: 38 }, role: 'stroke' },
      // Signature wave & confirmation badge
      { tag: 'path', attrs: { d: 'M19 46 Q21 42 23 46 T27 45' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 44, r: 5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '36.8,44 38.3,45.6 41.5,42.3' }, role: 'stroke' },
    ],
  },
  {
    id: 'barcode-scanner',
    index: 6,
    name: 'Barcode Scanner',
    category: 'Warehouse & Sorting',
    keywords: ['handheld scanner', 'laser', 'sku', 'barcode reader', 'pos'],
    fixSummary: 'Normalized stray red scan laser glow into clean duotone scan rays from handheld barcode gun.',
    primitives: [
      // Scan beam rays
      { tag: 'polygon', attrs: { points: '10,16 25,19 25,29 10,32' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 24, x2: 23, y2: 24 }, role: 'stroke' },
      // Scanner head & trigger handle
      { tag: 'path', attrs: { d: 'M24 14 L46 13 C50 13 52 17 50 22 L43 27 L47 46 C47.5 49 44 51 40 50 L36 47 L34 31 L24 29 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 17.5, width: 19, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 31 L31 35 L35 37' }, role: 'stroke' },
      // Power cord tail
      { tag: 'path', attrs: { d: 'M43 50 C43 53 46 54 49 54' }, role: 'stroke' },
    ],
  },
  {
    id: 'qr-payment',
    index: 7,
    name: 'QR Payment',
    category: 'Storefront & Checkout',
    keywords: ['qr code', 'standee', 'scan to pay', 'countertop', 'checkout'],
    fixSummary: 'Replaced blurry noisy QR texture with sharp geometric finder squares and alignment blocks on countertop stand.',
    primitives: [
      // Countertop stand & tablet screen
      { tag: 'polygon', attrs: { points: '18,46 46,46 50,52 14,52' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 35, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19.5, y: 15, width: 25, height: 26, rx: 1.5 }, role: 'surface' },
      // Genuine 3-finder QR blocks (zero blurry specks)
      { tag: 'rect', attrs: { x: 22.5, y: 18, width: 7, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.8, y: 20.3, width: 2.4, height: 2.4 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 34.5, y: 18, width: 7, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36.8, y: 20.3, width: 2.4, height: 2.4 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 22.5, y: 31, width: 7, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.8, y: 33.3, width: 2.4, height: 2.4 }, role: 'solid', noStroke: true },
      // Data modules bottom-right
      { tag: 'rect', attrs: { x: 32, y: 27, width: 3, height: 3 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 36.5, y: 31, width: 5, height: 3 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 33, y: 35.5, width: 3, height: 2.5 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 38.5, y: 35.5, width: 3, height: 2.5 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'packing-bench',
    index: 8,
    name: 'Packing Bench',
    category: 'Packing & Labeling',
    keywords: ['workstation', 'fulfillment table', 'tape', 'boxes', 'station'],
    fixSummary: 'Aligned workbench legs, shelf drawer, shipping cartons, and tabletop tape dispenser cleanly.',
    primitives: [
      // Bench frame & lower shelf
      { tag: 'rect', attrs: { x: 10, y: 27, width: 44, height: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 31, x2: 13, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 31, x2: 51, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 45, x2: 51, y2: 45 }, role: 'stroke' },
      // Right under-bench drawer
      { tag: 'rect', attrs: { x: 34, y: 31, width: 15, height: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39.5, y1: 34, x2: 43.5, y2: 34 }, role: 'stroke' },
      // Box on tabletop & lower shelf
      { tag: 'rect', attrs: { x: 14, y: 13, width: 16, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 13, x2: 22, y2: 27 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 35, width: 12, height: 10, rx: 1 }, role: 'surface' },
      // Tape dispenser on right bench top
      { tag: 'circle', attrs: { cx: 40, cy: 20, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 20, r: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 25 H50 V27 H36 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'shipping-carton',
    index: 9,
    name: 'Shipping Carton',
    category: 'Packing & Labeling',
    keywords: ['cardboard box', 'parcel', 'package', 'isometric', 'label'],
    fixSummary: 'Constructed exact isometric cardboard box via isoCubeFaces with normalized duotone fill and barcode shipping label.',
    primitives: [
      { tag: 'path', attrs: { d: cartonIso.top }, role: 'surface' },
      { tag: 'path', attrs: { d: cartonIso.left }, role: 'accent' },
      { tag: 'path', attrs: { d: cartonIso.right }, role: 'accent' },
      // Top tape strip
      { tag: 'polygon', attrs: { points: '23,17 28,14.5 41,22 36,24.5' }, role: 'accent' },
      // Shipping label on right face
      { tag: 'polygon', attrs: { points: '37,31 45,27 45,38 37,42' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 33, x2: 43, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 36, x2: 43, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'parcel-scale',
    index: 10,
    name: 'Parcel Scale',
    category: 'Packing & Labeling',
    keywords: ['weighing', 'weight', 'shipping scale', 'parcel', 'digital'],
    fixSummary: 'Converted blurry LCD "000" readout digits into crisp digital gauge bars beside weighted shipping box.',
    primitives: [
      // Scale platform base & pole
      { tag: 'rect', attrs: { x: 11, y: 42, width: 34, height: 5.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 47.5, width: 28, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 23, x2: 42, y2: 42 }, role: 'stroke' },
      // Digital readout head (pure-vector LCD segments)
      { tag: 'rect', attrs: { x: 34, y: 12, width: 18, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36.5, y: 14.5, width: 13, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38.5, y1: 17.5, x2: 41, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 17.5, x2: 45, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 17.5, x2: 48, y2: 17.5 }, role: 'stroke' },
      // Box on scale platform
      { tag: 'rect', attrs: { x: 15, y: 23, width: 21, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 23, width: 4, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 33, width: 7, height: 6, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'label-printer',
    index: 11,
    name: 'Label Printer',
    category: 'Packing & Labeling',
    keywords: ['thermal printer', 'shipping label', 'barcode', 'roll', 'tag'],
    fixSummary: 'Aligned desktop thermal printer chassis, upper label feed roll, and protruding barcode sticker strip.',
    primitives: [
      // Top blank label roll feed
      { tag: 'path', attrs: { d: 'M24 11 H42 V22 H24 Z' }, role: 'surface' },
      // Printer body
      { tag: 'rect', attrs: { x: 11, y: 21, width: 42, height: 22, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 29, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 29, r: 1.6 }, role: 'surface' },
      // Ejected barcode label sheet
      { tag: 'polygon', attrs: { points: '17,36 39,36 36,52 14,52' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 40, x2: 18.5, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 40, x2: 22.5, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 26.5, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 40, x2: 30.5, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'receipt-printer',
    index: 12,
    name: 'Receipt Printer',
    category: 'Packing & Labeling',
    keywords: ['pos printer', 'thermal', 'bill', 'slip', 'kitchen printer'],
    fixSummary: 'Smoothed isometric desktop receipt printer housing and aligned top zigzag paper slip.',
    primitives: [
      // Ejected receipt paper from top slot
      { tag: 'polygon', attrs: { points: '25,11 41,11 39,27 23,27' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 15, x2: 37, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.5, y1: 19, x2: 36, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 23, x2: 33, y2: 23 }, role: 'stroke' },
      // Isometric printer body
      { tag: 'polygon', attrs: { points: '12,31 28,22 52,27 36,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '12,31 36,37 36,51 12,44' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '36,37 52,27 52,41 36,51' }, role: 'accent' },
      // Status indicator dot
      { tag: 'circle', attrs: { cx: 18, cy: 38, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'tape-dispenser',
    index: 13,
    name: 'Tape Dispenser',
    category: 'Packing & Labeling',
    keywords: ['packing tape', 'gun', 'tape roller', 'carton sealer', 'tool'],
    fixSummary: 'Balanced angled handheld carton tape gun, circular tape spool, roller wheel, and cutter blade.',
    primitives: [
      // Pistol grip handle
      { tag: 'polygon', attrs: { points: '28,35 37,33 43,50 34,52' }, role: 'accent' },
      // Dispenser frame & cutter lip
      { tag: 'polygon', attrs: { points: '12,24 38,20 38,34 15,34' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 24, x2: 13, y2: 16 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 19, cy: 30, r: 3.5 }, role: 'surface' },
      // Large circular tape roll
      { tag: 'circle', attrs: { cx: 42, cy: 23, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 23, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 23, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'sealing-machine',
    index: 14,
    name: 'Sealing Machine',
    category: 'Packing & Labeling',
    keywords: ['carton sealer', 'automated', 'tape head', 'conveyor', 'packaging'],
    fixSummary: 'Symmetrized automated carton sealing gantry tower, top tape reel, and roller conveyor bed.',
    primitives: [
      // Conveyor frame & legs
      { tag: 'rect', attrs: { x: 10, y: 35, width: 44, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 15, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 42, x2: 49, y2: 52 }, role: 'stroke' },
      // Conveyor rollers
      { tag: 'circle', attrs: { cx: 15.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 38.5, r: 1.5 }, role: 'accent' },
      // Vertical taping gantry & arm
      { tag: 'rect', attrs: { x: 33, y: 12, width: 6, height: 34, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M33 23 H19 L14 27' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'bubble-mailer',
    index: 15,
    name: 'Bubble Mailer',
    category: 'Packing & Labeling',
    keywords: ['padded envelope', 'bubble wrap', 'mailer', 'cushion', 'shipping bag'],
    fixSummary: 'Replaced muddy raster noise inside mailer pouch with an evenly spaced tactile bubble dot grid.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 10, width: 32, height: 44, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19.5, y: 14, width: 25, height: 36, rx: 1 }, role: 'accent' },
      // Clean grid of protective air bubbles
      { tag: 'circle', attrs: { cx: 24, cy: 19, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29.3, cy: 19, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34.7, cy: 19, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 19, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 25.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29.3, cy: 25.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34.7, cy: 25.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 25.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 32, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29.3, cy: 32, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34.7, cy: 32, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 32, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 38.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29.3, cy: 38.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34.7, cy: 38.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 38.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29.3, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34.7, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 45, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'foam-insert',
    index: 16,
    name: 'Foam Insert',
    category: 'Packing & Labeling',
    keywords: ['protective packaging', 'open box', 'foam', 'cushioning', 'fragile'],
    fixSummary: 'Symmetrized isometric open carton flaps framing crisp interlocking protective foam cradle inside.',
    primitives: [
      // Open box lower body
      { tag: 'polygon', attrs: { points: '14,29 32,37 32,53 14,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,37 50,29 50,44 32,53' }, role: 'accent' },
      // Inner cavity & sculpted foam insert
      { tag: 'polygon', attrs: { points: '14,26 32,18 50,26 32,34' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '22,26 27,24 30,25.5 34,23.5 41,26.5 37,28.5 34,27 29,29.5' }, role: 'accent' },
      // Four open carton flaps
      { tag: 'polygon', attrs: { points: '14,26 32,18 25,13 8,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,18 50,26 56,21 39,13' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '14,26 32,34 26,39 8,31' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,34 50,26 56,31 38,39' }, role: 'surface' },
    ],
  },
  {
    id: 'picking-trolley',
    index: 17,
    name: 'Picking Trolley',
    category: 'Warehouse & Sorting',
    keywords: ['warehouse cart', 'order picking', 'trolley', 'boxes', 'wheelbarrow'],
    fixSummary: 'Aligned tilted order picking cart basket, handle rail, stacked parcels, and dual caster wheels.',
    primitives: [
      // Handle & undercarriage frame
      { tag: 'path', attrs: { d: 'M10 15 H16 L21 44 H51 L53 38' }, role: 'stroke' },
      // Stacked packages peeking over rim
      { tag: 'rect', attrs: { x: 25, y: 18, width: 13, height: 11, rx: 1, transform: 'rotate(-5 31 23)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 20, width: 10, height: 9, rx: 1, transform: 'rotate(-5 42 24)' }, role: 'surface' },
      // Trolley tub body
      { tag: 'polygon', attrs: { points: '20,27 49,24 47,41 22,43' }, role: 'accent' },
      // Wheels
      { tag: 'circle', attrs: { cx: 24, cy: 48.5, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 48.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 46.5, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 46.5, r: 1.4 }, role: 'surface' },
    ],
  },
  {
    id: 'warehouse-shelf',
    index: 18,
    name: 'Warehouse Shelf',
    category: 'Warehouse & Sorting',
    keywords: ['pallet rack', 'storage', 'inventory', 'shelving', 'stock'],
    fixSummary: 'Symmetrized 3-tier industrial warehouse shelving uprights and stacked parcel cartons.',
    primitives: [
      // Left & right rack uprights
      { tag: 'rect', attrs: { x: 11, y: 11, width: 3.5, height: 42 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49.5, y: 11, width: 3.5, height: 42 }, role: 'accent' },
      // Three horizontal shelf beams
      { tag: 'line', attrs: { x1: 14.5, y1: 23, x2: 49.5, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 36, x2: 49.5, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 49, x2: 49.5, y2: 49 }, role: 'stroke' },
      // Cartons on shelf 1
      { tag: 'rect', attrs: { x: 25, y: 13, width: 10, height: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 13, width: 10, height: 10 }, role: 'surface' },
      // Cartons on shelf 2
      { tag: 'rect', attrs: { x: 17, y: 26, width: 10, height: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 26, width: 9, height: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 26, width: 8, height: 10 }, role: 'surface' },
      // Cartons on shelf 3
      { tag: 'rect', attrs: { x: 32, y: 39, width: 15, height: 10 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39.5, y1: 39, x2: 39.5, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'conveyor-belt',
    index: 19,
    name: 'Conveyor Belt',
    category: 'Warehouse & Sorting',
    keywords: ['belt', 'sorting line', 'parcels', 'factory', 'automation'],
    fixSummary: 'Aligned five circular conveyor rollers inside horizontal track beneath two shipping boxes.',
    primitives: [
      // Boxes riding on belt
      { tag: 'rect', attrs: { x: 17, y: 18, width: 15, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24.5, y1: 18, x2: 24.5, y2: 23 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 22, width: 11, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42.5, y1: 22, x2: 42.5, y2: 26 }, role: 'stroke' },
      // Conveyor belt pill & rollers
      { tag: 'rect', attrs: { x: 10, y: 32, width: 44, height: 10, rx: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 37, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.8, cy: 37, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40.3, cy: 37, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 37, r: 2 }, role: 'accent' },
      // Support legs
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 18, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 42, x2: 46, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'sorting-chute',
    index: 20,
    name: 'Sorting Chute',
    category: 'Warehouse & Sorting',
    keywords: ['slide chute', 'distribution', 'parcels', 'dispatch', 'ramp'],
    fixSummary: 'Aligned diagonal parcel slide chute with staggered isometric cartons descending smoothly.',
    primitives: [
      // Diagonal slide ramp
      { tag: 'polygon', attrs: { points: '11,14 21,14 54,48 42,51 11,20' }, role: 'accent' },
      // Top parcel
      { tag: 'polygon', attrs: { points: '20,12 29,12 31,18 22,18' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 18, width: 9, height: 7 }, role: 'accent' },
      // Middle parcel
      { tag: 'polygon', attrs: { points: '31,23 40,23 42,29 33,29' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 29, width: 9, height: 7 }, role: 'accent' },
      // Bottom delivered parcel
      { tag: 'rect', attrs: { x: 12, y: 40, width: 12, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 40, x2: 18, y2: 45 }, role: 'stroke' },
    ],
  },
];
