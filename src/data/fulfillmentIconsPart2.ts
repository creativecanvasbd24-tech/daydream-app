import { IconDefinition } from '../types/icon';

function rosettePath(cx: number, cy: number, rOuter: number, rInner: number, lobes: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / lobes;
  for (let i = 0; i < lobes; i++) {
    const aMid = -Math.PI / 2 + i * step;
    const aNext = -Math.PI / 2 + (i + 0.5) * step;
    const aEnd = -Math.PI / 2 + (i + 1) * step;
    const xOut = Math.round((cx + rOuter * Math.cos(aNext)) * 10) / 10;
    const yOut = Math.round((cy + rOuter * Math.sin(aNext)) * 10) / 10;
    const xIn1 = Math.round((cx + rInner * Math.cos(aMid)) * 10) / 10;
    const yIn1 = Math.round((cy + rInner * Math.sin(aMid)) * 10) / 10;
    const xIn2 = Math.round((cx + rInner * Math.cos(aEnd)) * 10) / 10;
    const yIn2 = Math.round((cy + rInner * Math.sin(aEnd)) * 10) / 10;
    if (i === 0) pts.push(`M${xIn1} ${yIn1}`);
    pts.push(`Q${xOut} ${yOut} ${xIn2} ${yIn2}`);
  }
  return `${pts.join(' ')} Z`;
}

function starPath(cx: number, cy: number, rOuter: number, rInner: number): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const r = i % 2 === 0 ? rOuter : rInner;
    const x = Math.round((cx + r * Math.cos(a)) * 10) / 10;
    const y = Math.round((cy + r * Math.sin(a)) * 10) / 10;
    pts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
  }
  return `${pts.join(' ')} Z`;
}

export const FULFILLMENT_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'parcel-locker',
    index: 21,
    name: 'Parcel Locker',
    category: 'Warehouse & Sorting',
    keywords: ['smart locker', 'pickup kiosk', 'drop box', 'compartment', 'terminal'],
    fixSummary: 'Aligned modular smart locker doors, compartment handle slots, and numeric kiosk keypad cleanly.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 11, width: 44, height: 42, rx: 2 }, role: 'accent' },
      // Left 3 columns of locker bays
      { tag: 'rect', attrs: { x: 13.5, y: 14.5, width: 12, height: 11 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13.5, y: 27.5, width: 12, height: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13.5, y: 39.5, width: 12, height: 10 }, role: 'surface' },
      // Middle column
      { tag: 'rect', attrs: { x: 27, y: 14.5, width: 11, height: 7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 23.5, width: 11, height: 7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 32.5, width: 11, height: 8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 42.5, width: 11, height: 7 }, role: 'surface' },
      // Right column & control kiosk keypad
      { tag: 'rect', attrs: { x: 39.5, y: 14.5, width: 11, height: 9 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 25.5, width: 11, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 28, width: 6, height: 3.5, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 34, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 34, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47, cy: 34, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 39.5, y: 40.5, width: 11, height: 9 }, role: 'surface' },
    ],
  },
  {
    id: 'delivery-handoff',
    index: 22,
    name: 'Delivery Handoff',
    category: 'Delivery & Tracking',
    keywords: ['courier', 'handover', 'package delivery', 'receive', 'hands'],
    fixSummary: 'Symmetrized opposing courier and recipient hands cradling isometric shipping box.',
    primitives: [
      // Isometric box center
      { tag: 'polygon', attrs: { points: '32,14 46,21 32,28 18,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '18,21 32,28 32,43 18,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,28 46,21 46,36 32,43' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 17.5, x2: 39, y2: 24.5 }, role: 'stroke' },
      // Left hand cradling
      { tag: 'path', attrs: { d: 'M9 31 L18 33 L26 39 C28 41 27 44 24 44 L14 42 L9 43 Z' }, role: 'surface' },
      // Right hand cradling
      { tag: 'path', attrs: { d: 'M55 31 L46 33 L38 39 C36 41 37 44 40 44 L50 42 L55 43 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'return-authorization',
    index: 23,
    name: 'Return Authorization',
    category: 'Returns & Claims',
    keywords: ['rma', 'return package', 'reverse logistics', 'return label', 'arrow'],
    fixSummary: 'Replaced raster RMA tag letters with crisp pure-vector ribbon tag beside package and circular return arrow.',
    primitives: [
      // Isometric parcel box
      { tag: 'polygon', attrs: { points: '28,12 43,19 28,26 13,19' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,19 28,26 28,46 13,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '28,26 43,19 43,38 28,46' }, role: 'accent' },
      // Hanging return tag (pure-vector bar, zero <text>)
      { tag: 'polygon', attrs: { points: '28,20 39,14 44,19 33,25' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 38, y2: 17 }, role: 'stroke' },
      // Curved return arrow bottom-right
      { tag: 'path', attrs: { d: 'M39 31 A10 10 0 1 1 35 48 L32 45 A6 6 0 1 0 39 36 L36 33 L46 30 L43 39 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'refund-receipt',
    index: 24,
    name: 'Refund Receipt',
    category: 'Returns & Claims',
    keywords: ['credit memo', 'money back', 'refund', 'slip', 'return'],
    fixSummary: 'Replaced raster CREDIT header text with crisp document header strip beside curved refund arrow and minus badge.',
    primitives: [
      // Zigzag receipt slip
      { tag: 'path', attrs: { d: 'M14 12 H45 V49 L40 46 L35 49 L30 46 L25 49 L20 46 L14 49 Z' }, role: 'surface' },
      // Pure-vector header badge (zero <text>)
      { tag: 'rect', attrs: { x: 20, y: 17, width: 19, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 26.5, x2: 37, y2: 26.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 31.5, x2: 33, y2: 31.5 }, role: 'stroke' },
      // Return arrow
      { tag: 'path', attrs: { d: 'M20 39 L26 35 V37.5 H31 C33.5 37.5 35 39 35 41.5 H31.5 C31.5 40.5 30.5 40 29.5 40 H26 V42.5 Z' }, role: 'accent' },
      // Minus refund circle badge
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 7 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41.5, y1: 43, x2: 48.5, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'exchange-package',
    index: 25,
    name: 'Exchange Package',
    category: 'Returns & Claims',
    keywords: ['swap parcel', 'replacement', 'exchange', 'return', 'arrows'],
    fixSummary: 'Aligned isometric shipping parcel with balanced dual exchange arrows on right face.',
    primitives: [
      { tag: 'polygon', attrs: { points: '27,13 42,20 27,27 12,20' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,20 27,27 27,46 12,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27,27 42,20 42,38 27,46' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 16.5, x2: 35, y2: 23.5 }, role: 'stroke' },
      // Bidirectional curved swap arrows
      { tag: 'path', attrs: { d: 'M36 28 C43 27 49 30 50 35 L53 34 L49 41 L43 36 L46 35.5 C45 32.5 41 31 36 31.5 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M49 44 C42 46 36 44 35 39 L32 40 L36 33 L42 38 L39 38.5 C40 41.5 44 42.5 49 42 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'customer-review',
    index: 26,
    name: 'Customer Review',
    category: 'Storefront & Checkout',
    keywords: ['stars', 'feedback', 'rating', 'testimonial', 'browser'],
    fixSummary: 'Symmetrized 3 review stars inside browser frame overlapping 3-dot feedback speech bubble.',
    primitives: [
      // Browser window
      { tag: 'rect', attrs: { x: 10, y: 17, width: 41, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 17, width: 41, height: 6.5, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 20.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 20.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 20.25, r: 1.1 }, role: 'surface' },
      // Three rating stars
      { tag: 'path', attrs: { d: starPath(19, 34, 5, 2.2) }, role: 'accent' },
      { tag: 'path', attrs: { d: starPath(30.5, 34, 5, 2.2) }, role: 'accent' },
      { tag: 'path', attrs: { d: starPath(42, 34, 5, 2.2) }, role: 'accent' },
      // Text lines
      { tag: 'line', attrs: { x1: 21, y1: 44, x2: 40, y2: 44 }, role: 'stroke' },
      // Overlapping feedback bubble top-right
      { tag: 'path', attrs: { d: 'M34 11 H52 A3 3 0 0 1 55 14 V24 A3 3 0 0 1 52 27 H40 L35 31 V27 H34 A3 3 0 0 1 31 24 V14 A3 3 0 0 1 34 11 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 19, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43, cy: 19, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 19, r: 1.3 }, role: 'solid' },
    ],
  },
  {
    id: 'rating-badge',
    index: 27,
    name: 'Rating Badge',
    category: 'Storefront & Checkout',
    keywords: ['quality seal', 'award', 'rosette', 'top rated', 'star'],
    fixSummary: 'Constructed exact 10-lobe rosette badge and centered 5-point star above symmetrical ribbon tails.',
    primitives: [
      { tag: 'polygon', attrs: { points: '23,38 19,53 26,49 29,54 31,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,38 45,53 38,49 35,54 33,40' }, role: 'accent' },
      { tag: 'path', attrs: { d: rosettePath(32, 26, 16, 12.5, 10) }, role: 'accent' },
      { tag: 'path', attrs: { d: starPath(32, 26, 8.5, 3.8) }, role: 'surface' },
    ],
  },
  {
    id: 'discount-voucher',
    index: 28,
    name: 'Discount Voucher',
    category: 'Storefront & Checkout',
    keywords: ['coupon', 'promo code', 'percent off', 'ticket', 'deal'],
    fixSummary: 'Converted font-dependent % glyph into pure geometric circles and slash inside notched perforated voucher.',
    primitives: [
      { tag: 'path', attrs: { d: 'M10 20 H54 V28 A4 4 0 0 0 54 36 V44 H10 V36 A4 4 0 0 0 10 28 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 22, x2: 24, y2: 42, 'stroke-dasharray': '2.5 2.5' }, role: 'stroke' },
      // Pure-vector percentage glyph (zero <text>)
      { tag: 'circle', attrs: { cx: 34, cy: 27.5, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33.5, y1: 37.5, x2: 44.5, y2: 26.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 36.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'subscription-box',
    index: 29,
    name: 'Subscription Box',
    category: 'Delivery & Tracking',
    keywords: ['recurring order', 'monthly box', 'auto ship', 'cycle', 'parcel'],
    fixSummary: 'Centered isometric parcel carton and recycling arrows inside twin circular orbit arcs.',
    primitives: [
      // Outer subscription orbit arrows
      { tag: 'path', attrs: { d: 'M14 29 A18 18 0 0 1 48 22' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45,17 49,22.5 43,24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 35 A18 18 0 0 1 16 42' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '19,47 15,41.5 21,40' }, role: 'stroke' },
      // Centered mini isometric parcel
      { tag: 'polygon', attrs: { points: '32,20 42,25 32,30 22,25' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '22,25 32,30 32,43 22,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,30 42,25 42,38 32,43' }, role: 'accent' },
      // Mini cycle mark on right face
      { tag: 'path', attrs: { d: 'M35 33 A2.5 2.5 0 1 1 39 36' }, role: 'stroke' },
    ],
  },
  {
    id: 'gift-wrapping',
    index: 30,
    name: 'Gift Wrapping',
    category: 'Packing & Labeling',
    keywords: ['gift box', 'present', 'ribbon bow', 'wrapping', 'gift'],
    fixSummary: 'Cleaned confusing slatted bench background into a crisp wrapped gift box with symmetrical ribbon bow and vertical stripes.',
    primitives: [
      // Wrapped box & lid
      { tag: 'rect', attrs: { x: 16, y: 27, width: 32, height: 24, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 21, width: 36, height: 6.5, rx: 1.5 }, role: 'accent' },
      // Vertical ribbon band
      { tag: 'rect', attrs: { x: 29, y: 21, width: 6, height: 30 }, role: 'accent' },
      // Side gift wrap stripes
      { tag: 'line', attrs: { x1: 21, y1: 31, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 25, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 31, x2: 39, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 31, x2: 43, y2: 47 }, role: 'stroke' },
      // Symmetrical ribbon bow
      { tag: 'path', attrs: { d: 'M32 21 C26 12 18 14 21 21 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 21 C38 12 46 14 43 21 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 2.3 }, role: 'surface' },
    ],
  },
  {
    id: 'tracking-screen',
    index: 31,
    name: 'Tracking Screen',
    category: 'Delivery & Tracking',
    keywords: ['live map', 'shipment tracking', 'route', 'mobile app', 'gps'],
    fixSummary: 'Aligned smartphone map display with curved delivery route connecting origin and destination pins.',
    primitives: [
      // Smartphone bezel
      { tag: 'rect', attrs: { x: 17, y: 10, width: 30, height: 44, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 15, width: 24, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 50.5, r: 1.5 }, role: 'solid' },
      // Map route curve
      { tag: 'path', attrs: { d: 'M25 38 Q33 38 33 30 T40 24', 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      // Origin pin bottom-left
      { tag: 'path', attrs: { d: 'M22 33 A3.5 3.5 0 1 1 29 33 C29 36 25.5 39.5 25.5 39.5 C25.5 39.5 22 36 22 33 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 33, r: 1.1 }, role: 'surface' },
      // Destination pin top-right
      { tag: 'path', attrs: { d: 'M36 22 A3.5 3.5 0 1 1 43 22 C43 25 39.5 28.5 39.5 28.5 C39.5 28.5 36 25 36 22 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 22, r: 1.1 }, role: 'surface' },
    ],
  },
  {
    id: 'dispatch-clipboard',
    index: 32,
    name: 'Dispatch Clipboard',
    category: 'Warehouse & Sorting',
    keywords: ['picking list', 'checklist', 'clipboard', 'dispatch', 'qr'],
    fixSummary: 'Aligned clipboard metal clip, checklist boxes with crisp checkmarks, and bottom-left mini tag glyph.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18.5, y: 18, width: 27, height: 32.5, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 11, width: 14, height: 5.5, rx: 1.5 }, role: 'accent' },
      // Row 1 checkbox
      { tag: 'rect', attrs: { x: 21.5, y: 22.5, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '22.8,25.5 24,26.8 26.5,24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 25.5, x2: 42.5, y2: 25.5 }, role: 'stroke' },
      // Row 2 checkbox
      { tag: 'rect', attrs: { x: 21.5, y: 31.5, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '22.8,34.5 24,35.8 26.5,33' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 34.5, x2: 42.5, y2: 34.5 }, role: 'stroke' },
      // Row 3 mini QR / square
      { tag: 'rect', attrs: { x: 21.5, y: 40.5, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 43.5, r: 1.1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 30.5, y1: 43.5, x2: 40, y2: 43.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'shipment-manifest',
    index: 33,
    name: 'Shipment Manifest',
    category: 'Warehouse & Sorting',
    keywords: ['parcel grid', 'manifest', 'portal', 'dashboard', 'shipments'],
    fixSummary: 'Aligned browser manifest grid housing 4 neatly compartmentalized parcel cartons.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7.5, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 15.75, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.75, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 15.75, r: 1.1 }, role: 'surface' },
      // Inner grid & parcel boxes
      { tag: 'rect', attrs: { x: 14, y: 23, width: 36, height: 24 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 35, x2: 50, y2: 35 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 26, width: 8, height: 6.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 26, width: 8, height: 6.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 38, width: 8, height: 6.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 38, width: 9, height: 6.5, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'courier-scanner',
    index: 34,
    name: 'Courier Scanner',
    category: 'Delivery & Tracking',
    keywords: ['pda', 'handheld terminal', 'barcode pda', 'driver device', 'scanner'],
    fixSummary: 'Symmetrized rugged handheld PDA chassis, scan reticle screen, and 3x3 tactile keypad.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 10, width: 28, height: 44, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 15, width: 20, height: 17, rx: 2 }, role: 'surface' },
      // Scan reticle inside screen
      { tag: 'polyline', attrs: { points: '25.5,20 25.5,18 28,18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36,18 38.5,18 38.5,20' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38.5,27 38.5,29 36,29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28,29 25.5,29 25.5,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 23.5, x2: 36, y2: 23.5 }, role: 'stroke' },
      // Keypad trigger bar & buttons
      { tag: 'rect', attrs: { x: 26, y: 34.5, width: 12, height: 3.5, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 40.5, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.8, y: 40.5, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 40.5, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 46, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.8, y: 46, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 46, width: 4.5, height: 3.5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'address-verified',
    index: 35,
    name: 'Address Verified',
    category: 'Delivery & Tracking',
    keywords: ['pin verified', 'location check', 'address', 'mobile confirm', 'gps'],
    fixSummary: 'Centered checkmark location pin inside mobile screen bezel.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 10, width: 30, height: 44, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 15, width: 24, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 50.5, r: 1.5 }, role: 'solid' },
      // Verified pin
      { tag: 'path', attrs: { d: 'M24 27 A8 8 0 1 1 40 27 C40 32.5 32 41 32 41 C32 41 24 32.5 24 27 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '29.8,27 31.3,28.5 34.5,25.2' }, role: 'stroke' },
    ],
  },
  {
    id: 'stock-reserved',
    index: 36,
    name: 'Stock Reserved',
    category: 'Warehouse & Sorting',
    keywords: ['hold', 'allocated stock', 'reserved parcel', 'inventory tag', 'tag'],
    fixSummary: 'Replaced raster RESERVED banner text with a crisp duotone allocation tag ribbon tied over shipping box.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 16, width: 36, height: 36, rx: 2 }, role: 'accent' },
      // Top box tape seam & hanging strings
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 24, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 40, y2: 28 }, role: 'stroke' },
      // Pure-vector angled allocation tag (zero <text>)
      { tag: 'rect', attrs: { x: 16, y: 29, width: 32, height: 11, rx: 2, transform: 'rotate(-8 32 34.5)' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 35.5, x2: 43, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 38.5, x2: 38, y2: 36.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'damaged-report',
    index: 37,
    name: 'Damaged Report',
    category: 'Returns & Claims',
    keywords: ['claim', 'crushed box', 'damaged goods', 'inspection', 'checklist'],
    fixSummary: 'Clarified crushed carton crease lines beside crisp claim inspection clipboard.',
    primitives: [
      // Crushed/dented carton left
      { tag: 'polygon', attrs: { points: '10,21 24,16 32,20 30,27 32,33 28,45 11,39 13,30' }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '17,24 22,29 18,35 23,41' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 16, x2: 19, y2: 21 }, role: 'stroke' },
      // Damage inspection clipboard right
      { tag: 'rect', attrs: { x: 31, y: 17, width: 23, height: 34, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 14, width: 9, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 24, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 26, x2: 50, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 32, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 34, x2: 50, y2: 34 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 40, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 42, x2: 48, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'click-and-collect',
    index: 38,
    name: 'Click & Collect',
    category: 'Storefront & Checkout',
    keywords: ['bopis', 'pickup counter', 'shopping bag', 'store pickup', 'collection'],
    fixSummary: 'Aligned pickup counter, shopping bag emblem on wall sign, and ready-for-pickup counter bag.',
    primitives: [
      // Wall pickup plaque with mini bag icon
      { tag: 'rect', attrs: { x: 16, y: 11, width: 13, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 16, width: 7, height: 7, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20.5 16 V14.5 A2 2 0 0 1 24.5 14.5 V16' }, role: 'stroke' },
      // Shopping bag waiting on counter
      { tag: 'rect', attrs: { x: 34, y: 17, width: 13, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37.5 17 V14 A3 3 0 0 1 43.5 14 V17' }, role: 'stroke' },
      // Store pickup counter
      { tag: 'rect', attrs: { x: 10, y: 31, width: 44, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 36, width: 38, height: 16, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'dimension-gauge',
    index: 39,
    name: 'Dimension Gauge',
    category: 'Packing & Labeling',
    keywords: ['caliper', 'parcel measurement', 'size check', 'ruler', 'dimensions'],
    fixSummary: 'Aligned bottom measurement scale ticks with vertical caliper jaws measuring shipping box height.',
    primitives: [
      // Parcel box left
      { tag: 'rect', attrs: { x: 11, y: 23, width: 22, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 23, width: 4, height: 7 }, role: 'surface' },
      // Precision caliper right
      { tag: 'rect', attrs: { x: 40, y: 11, width: 5, height: 34, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '40,14 31,17 31,20 40,20' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,29 33,29 33,32 40,34' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 17, x2: 45, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 23, x2: 45, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 35, x2: 45, y2: 35 }, role: 'stroke' },
      // Bottom ruler scale
      { tag: 'rect', attrs: { x: 10, y: 48, width: 44, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 48, x2: 16, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 48, x2: 22, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 48, x2: 28, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 48, x2: 34, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 48, x2: 40, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 48, x2: 46, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'delivery-signature',
    index: 40,
    name: 'Delivery Signature',
    category: 'Delivery & Tracking',
    keywords: ['proof of delivery', 'pod', 'e-sign', 'stylus', 'tablet'],
    fixSummary: 'Eliminated garbled []ECEKPT tablet header text and replaced with crisp proof-of-delivery header bar, lines, signature curve, and stylus.',
    primitives: [
      // Tablet chassis
      { tag: 'rect', attrs: { x: 11, y: 12, width: 34, height: 40, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14.5, y: 16.5, width: 27, height: 31, rx: 1.5 }, role: 'surface' },
      // Pure-vector header bar & lines (zero garbled text)
      { tag: 'rect', attrs: { x: 17.5, y: 19.5, width: 21, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 28, x2: 37, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 32.5, x2: 33, y2: 32.5 }, role: 'stroke' },
      // Signature curve
      { tag: 'path', attrs: { d: 'M17.5 42 Q20 37 22.5 42 T27.5 41 T32 42' }, role: 'stroke' },
      // Stylus pen top-right
      { tag: 'polygon', attrs: { points: '51,18 55,22 38,39 33,40 34,35' }, role: 'accent' },
    ],
  },
];
