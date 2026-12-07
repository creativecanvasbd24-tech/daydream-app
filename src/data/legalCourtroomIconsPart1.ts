import { IconDefinition } from '../types/icon';

export const LEGAL_COURTROOM_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'witness-stand',
    index: 1,
    name: 'Witness Stand',
    category: 'Courtroom & Seating',
    keywords: ['witness stand', 'podium', 'testimony', 'lectern', 'courtroom'],
    fixSummary: 'Normalized brown wood fill into unified duotone geometry with centered beveled witness podium and arched microphone.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 17, width: 28, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 21, width: 24, height: 29 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 24, width: 18, height: 23, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 50, width: 32, height: 4, rx: 1 }, role: 'accent' },
      // Curved gooseneck microphone
      { tag: 'path', attrs: { d: 'M32 17 C32 11 38 9 41 11' }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 42, cy: 11.5, rx: 2, ry: 1.3 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'judges-bench',
    index: 2,
    name: "Judge's Bench",
    category: 'Courtroom & Seating',
    keywords: ['judge bench', 'courtroom', 'magistrate', 'gavel', 'chair'],
    fixSummary: 'Normalized mixed wood and navy chair tones into unified duotone, aligning 3 symmetric front bench panels and judge chair.',
    primitives: [
      // Judge chair behind bench
      { tag: 'path', attrs: { d: 'M24 27 L24 16 C24 13.5 27 12 32 12 C37 12 40 13.5 40 16 L40 27 Z' }, role: 'accent' },
      // Gavel on left & book on right
      { tag: 'line', attrs: { x1: 14, y1: 23, x2: 19, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 12.5, y: 20.5, width: 5, height: 2.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 23.5, width: 8, height: 3.5, rx: 0.6 }, role: 'surface' },
      // Bench top & front 3-panel body
      { tag: 'rect', attrs: { x: 10, y: 27, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 31, width: 40, height: 19 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 34, width: 10, height: 13, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 34, width: 10, height: 13, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 34, width: 10, height: 13, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 50, width: 44, height: 3.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'jury-seating',
    index: 3,
    name: 'Jury Seating',
    category: 'Courtroom & Seating',
    keywords: ['jury', 'jury box', 'jurors', 'seating', 'courtroom'],
    fixSummary: 'Replaced raster "JURY" text with clean centered nameplate bar and aligned 4 symmetric juror seats in tiered jury box.',
    primitives: [
      // Back row 4 chairs
      { tag: 'rect', attrs: { x: 14, y: 14, width: 7, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 14, width: 7, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 14, width: 7, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 14, width: 7, height: 10, rx: 1 }, role: 'surface' },
      // Middle rail & lower row seats
      { tag: 'rect', attrs: { x: 11, y: 24, width: 42, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 26, width: 8, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 26, width: 8, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 26, width: 8, height: 7, rx: 0.8 }, role: 'surface' },
      // Front jury box & plaque
      { tag: 'rect', attrs: { x: 10, y: 33, width: 44, height: 18 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 38, width: 16, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 41.5, x2: 37, y2: 41.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 9, y: 51, width: 46, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'court-gallery',
    index: 4,
    name: 'Court Gallery',
    category: 'Courtroom & Seating',
    keywords: ['court gallery', 'spectator benches', 'pews', 'bar gate', 'public'],
    fixSummary: 'Aligned 3 tiered spectator gallery pews and centered symmetrical vertical-bar swinging court gate.',
    primitives: [
      // Top row pew
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 7, rx: 1 }, role: 'accent' },
      // Middle row pews
      { tag: 'rect', attrs: { x: 12, y: 23, width: 19, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 23, width: 19, height: 8, rx: 1 }, role: 'accent' },
      // Front partition walls & central gate
      { tag: 'rect', attrs: { x: 10, y: 33, width: 16, height: 18, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 33, width: 16, height: 18, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 35, width: 12, height: 14 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 35, x2: 29, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 32, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 35, x2: 35, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 51, x2: 54, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'legal-robe',
    index: 5,
    name: 'Legal Robe',
    category: 'Judicial Gear & Seals',
    keywords: ['legal robe', 'barrister gown', 'judge robe', 'attire', 'collar bands'],
    fixSummary: 'Normalized heavy navy robe into clean duotone gown with coat hanger hook, draped sleeve folds, and white twin collar tabs.',
    primitives: [
      // Hanger hook & shoulders
      { tag: 'path', attrs: { d: 'M32 10 C34 10 34.5 13 32 14' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M25 17 L32 14 L39 17' }, role: 'stroke' },
      // Draped robe silhouette
      { tag: 'path', attrs: { d: 'M24 17 L15 26 L16 41 L21 41 L21 53 L43 53 L43 41 L48 41 L49 26 L40 17 Z' }, role: 'accent' },
      // Twin white barrister collar tabs
      { tag: 'polygon', attrs: { points: '31,19 29,19 28,26 31,26' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '33,19 35,19 36,26 33,26' }, role: 'surface' },
      // Gown drape lines
      { tag: 'line', attrs: { x1: 32, y1: 28, x2: 32, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 28, x2: 21, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 28, x2: 43, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'barrister-wig',
    index: 6,
    name: 'Barrister Wig',
    category: 'Judicial Gear & Seals',
    keywords: ['barrister wig', 'judge wig', 'court attire', 'horsehair wig', 'stand'],
    fixSummary: 'Converted irregular organic curl edges into clean symmetrical side curl tiers resting on geometric pedestal stand.',
    primitives: [
      // Pedestal stand base & post
      { tag: 'rect', attrs: { x: 24, y: 50, width: 16, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 4, height: 19 }, role: 'accent' },
      // Crown dome of wig
      { tag: 'path', attrs: { d: 'M21 21 C21 13 43 13 43 21 L43 30 C43 32 39 33 32 33 C25 33 21 32 21 30 Z' }, role: 'surface' },
      // Horizontal crown ridges
      { tag: 'path', attrs: { d: 'M23 19 Q32 16 41 19' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 23 Q32 20 42 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 27 Q32 24 42 27' }, role: 'stroke' },
      // Left & right curled queues
      { tag: 'rect', attrs: { x: 16, y: 20, width: 6, height: 22, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 20, width: 6, height: 22, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 22, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 22, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 27, x2: 48, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 34, x2: 48, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'gavel-block',
    index: 7,
    name: 'Gavel Block',
    category: 'Judicial Gear & Seals',
    keywords: ['gavel', 'sound block', 'verdict', 'judge', 'court'],
    fixSummary: 'Cleaned beveled mallet head, angled handle, and symmetrical elliptical sound block base in unified duotone.',
    primitives: [
      // Sound block
      { tag: 'ellipse', attrs: { cx: 24, cy: 48, rx: 13, ry: 4.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 24, cy: 45, rx: 11, ry: 3.5 }, role: 'surface' },
      // Angled gavel handle
      { tag: 'polygon', attrs: { points: '32,26 53,45 50.5,48 29.5,29' }, role: 'accent' },
      // Gavel head with end bands
      { tag: 'polygon', attrs: { points: '25,13 36,24 27,33 16,22' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '23,15 34,26 32,28 21,17' }, role: 'surface' },
    ],
  },
  {
    id: 'docket-board',
    index: 8,
    name: 'Docket Board',
    category: 'Evidence, Dockets & Research',
    keywords: ['docket board', 'court schedule', 'case list', 'display', 'calendar'],
    fixSummary: 'Removed garbled AI display text ("CASE DATE TIME", "EY.KSFQ", "EJ.493[]") and rebuilt clean vector docket schedule columns.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 44, height: 34, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 18, width: 38, height: 28, rx: 1 }, role: 'surface' },
      // Header bar
      { tag: 'rect', attrs: { x: 13, y: 18, width: 38, height: 5, rx: 0.5 }, role: 'accent' },
      // Column dividers
      { tag: 'line', attrs: { x1: 28, y1: 18, x2: 28, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 18, x2: 39, y2: 46 }, role: 'stroke' },
      // Structured docket rows
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 25, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27, x2: 36, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 27, x2: 48, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 32, x2: 24, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 32, x2: 36, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 32, x2: 48, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 37, x2: 25, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 37, x2: 36, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 37, x2: 48, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 42, x2: 23, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42, x2: 36, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 42, x2: 48, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'filing-trolley',
    index: 9,
    name: 'Filing Trolley',
    category: 'Case Files, Books & Archives',
    keywords: ['filing trolley', 'book cart', 'binders', 'case files', 'rolling cart'],
    fixSummary: 'Aligned symmetrical rolling frame, evenly spaced upright top binders, and crisp stacked volumes on lower shelf.',
    primitives: [
      // Frame side rails & handles
      { tag: 'path', attrs: { d: 'M12 16 L16 18 L16 49' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M52 16 L48 18 L48 49' }, role: 'stroke' },
      // Top & bottom shelf trays
      { tag: 'rect', attrs: { x: 16, y: 29, width: 32, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 45, width: 32, height: 3 }, role: 'accent' },
      // Top binders
      { tag: 'rect', attrs: { x: 18, y: 15, width: 5, height: 14, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 16, width: 5, height: 13, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 15, width: 5, height: 14, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 16, width: 5, height: 13, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 15, width: 4, height: 14, rx: 0.6 }, role: 'accent' },
      // Bottom binders + stacked papers
      { tag: 'rect', attrs: { x: 18, y: 34, width: 4.5, height: 11, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 34, width: 4.5, height: 11, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 36, width: 16, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 39, width: 16, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 42, width: 16, height: 3 }, role: 'surface' },
      // Wheels
      { tag: 'circle', attrs: { cx: 18, cy: 52, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 52, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'exhibit-tag',
    index: 10,
    name: 'Exhibit Tag',
    category: 'Evidence, Dockets & Research',
    keywords: ['exhibit tag', 'label', 'evidence marker', 'tie tag', 'trial'],
    fixSummary: 'Removed "EXHIBIT A" raster text and normalized brown kraft tint into crisp angled evidence tag with eyelet and wire loop.',
    primitives: [
      // Wire tie loop top-right
      { tag: 'path', attrs: { d: 'M38 22 C43 12 52 10 51 17 C50 22 43 24 38 22' }, role: 'stroke' },
      // Angled exhibit tag body
      { tag: 'polygon', attrs: { points: '35,18 45,28 24,49 14,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '34,21 42,29 24,47 16,39' }, role: 'surface' },
      // Eyelet hole
      { tag: 'circle', attrs: { cx: 38, cy: 23, r: 2 }, role: 'accent' },
      // Label lines & exhibit badge bar inside tag
      { tag: 'line', attrs: { x1: 23, y1: 35, x2: 31, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 39, x2: 34, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 41, r: 1.5 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'evidence-bag',
    index: 11,
    name: 'Evidence Bag',
    category: 'Evidence, Dockets & Research',
    keywords: ['evidence bag', 'chain', 'tamper evident', 'barcode', 'forensic'],
    fixSummary: 'Stripped "EVIDENCE" and garbled micro-barcode numbers, normalized red zip stripe into unified duotone tamper seal and barcode.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 41, rx: 1.5 }, role: 'surface' },
      // Zip-seal header stripe
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 3 }, role: 'accent' },
      // Label box
      { tag: 'rect', attrs: { x: 20, y: 23, width: 24, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 27, x2: 41, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 31, x2: 38, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 35, x2: 34, y2: 35 }, role: 'stroke' },
      // Evenly spaced barcode lines
      { tag: 'rect', attrs: { x: 20, y: 41, width: 24, height: 8, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 42.5, x2: 23, y2: 47.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 42.5, x2: 26, y2: 47.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 42.5, x2: 30, y2: 47.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 42.5, x2: 33, y2: 47.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 42.5, x2: 37, y2: 47.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 42.5, x2: 41, y2: 47.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'custody-chain',
    index: 12,
    name: 'Custody Chain',
    category: 'Pleadings, Writs & Orders',
    keywords: ['chain of custody', 'evidence log', 'signatures', 'handoff', 'form'],
    fixSummary: 'Removed "CHAIN OF CUSTODY" text and messy signature scribbles, replacing them with clean log grid and twin signature strokes.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // Title bar
      { tag: 'rect', attrs: { x: 20, y: 17, width: 17, height: 3.5, rx: 0.6 }, role: 'accent' },
      // Custody transfer log table
      { tag: 'rect', attrs: { x: 19, y: 24, width: 26, height: 15, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 29, x2: 45, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 34, x2: 45, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 39 }, role: 'stroke' },
      // Twin signature baselines & sign waves
      { tag: 'path', attrs: { d: 'M20 46 Q23 43 26 46 T30 45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 48.5, x2: 30, y2: 48.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 46 Q38 43 41 46 T45 45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 48.5, x2: 45, y2: 48.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'courtroom-mic',
    index: 13,
    name: 'Courtroom Mic',
    category: 'Courtroom & Seating',
    keywords: ['microphone', 'gooseneck', 'courtroom audio', 'testimony', 'desktop mic'],
    fixSummary: 'Smoothed gooseneck stalk curve and centered weighted elliptical desktop console with status indicator.',
    primitives: [
      // Weighted desktop base
      { tag: 'path', attrs: { d: 'M17 48 C17 42 23 39 30 39 C37 39 43 42 43 48 L43 51 C43 53 37 54 30 54 C23 54 17 53 17 51 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 30, cy: 44, rx: 9, ry: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 50, r: 1.5 }, role: 'surface' },
      // Gooseneck curved stem
      { tag: 'path', attrs: { d: 'M29 41 C28 28 36 18 46 14' }, role: 'stroke' },
      // Mic capsule head
      { tag: 'ellipse', attrs: { cx: 48, cy: 13, rx: 4, ry: 2.3, transform: 'rotate(-25 48 13)' }, role: 'accent' },
    ],
  },
  {
    id: 'oath-book',
    index: 14,
    name: 'Oath Book',
    category: 'Judicial Gear & Seals',
    keywords: ['oath book', 'bible', 'swearing in', 'hand', 'testimony'],
    fixSummary: 'Normalized leather brown and gold colors into unified duotone volume with crisp cross emblem and swearing-in hand.',
    primitives: [
      // Bound hardcover volume
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 39, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 12, x2: 22, y2: 51 }, role: 'stroke' },
      // Bottom page edge cutout
      { tag: 'rect', attrs: { x: 19, y: 47, width: 28, height: 3.5, rx: 0.8 }, role: 'surface' },
      // Cross emblem
      { tag: 'path', attrs: { d: 'M32 18 V33 M27 23 H37' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30.5, y: 18, width: 3, height: 15, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.5, y: 21.5, width: 11, height: 3, rx: 0.5 }, role: 'surface' },
      // Swearing-in palm icon
      { tag: 'path', attrs: { d: 'M36 42 L36 33 C36 31.5 38 31.5 38 33 L38 37 L38 31.5 C38 30 40 30 40 31.5 L40 37 L40 32 C40 30.5 42 30.5 42 32 L42 37 L42 34 C42 32.8 44 32.8 44 34 L44 42 C44 44.5 41.5 45.5 39 45.5 C37 45.5 36 44 36 42 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'subpoena',
    index: 15,
    name: 'Subpoena',
    category: 'Pleadings, Writs & Orders',
    keywords: ['subpoena', 'summons', 'writ', 'court order', 'seal'],
    fixSummary: 'Replaced "SUBPOENA" font text and noisy scalloped seal blob with clean vector title bar, text rules, and 12-point rosette seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // Bold title bar
      { tag: 'rect', attrs: { x: 20, y: 17, width: 18, height: 3.5, rx: 0.6 }, role: 'accent' },
      // Document lines
      { tag: 'line', attrs: { x1: 20, y1: 25, x2: 44, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 29.5, x2: 44, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 34, x2: 40, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 33, y2: 42 }, role: 'stroke' },
      // Court seal bottom-right
      { tag: 'circle', attrs: { cx: 41, cy: 44, r: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 44, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'deposition',
    index: 16,
    name: 'Deposition',
    category: 'Pleadings, Writs & Orders',
    keywords: ['deposition', 'transcript', 'spiral notebook', 'testimony', 'notes'],
    fixSummary: 'Stripped "DEPOSITION" text and aligned 9 evenly spaced spiral rings along the left spine of the transcript notebook.',
    primitives: [
      // Cover & stacked page edge
      { tag: 'rect', attrs: { x: 18, y: 12, width: 32, height: 39, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 49, width: 30, height: 3.5, rx: 0.8 }, role: 'surface' },
      // Title plaque
      { tag: 'rect', attrs: { x: 24, y: 19, width: 20, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 22, x2: 41, y2: 22 }, role: 'stroke' },
      // Evenly spaced spiral rings
      { tag: 'rect', attrs: { x: 14, y: 15, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 19, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 23, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 27, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 31, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 35, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 39, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 43, width: 6, height: 2, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 47, width: 6, height: 2, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'affidavit-stamp',
    index: 17,
    name: 'Affidavit Stamp',
    category: 'Judicial Gear & Seals',
    keywords: ['affidavit', 'notary stamp', 'sworn statement', 'seal', 'certification'],
    fixSummary: 'Removed "AFFIDAVIT" font text and noisy circular stamp mark, crafting clean hand stamp, bordered stamp bar, and crisp seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M20 11 L44 11 L52 19 L52 51 L20 51 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '44,11 44,19 52,19' }, role: 'accent' },
      // Document lines & seal
      { tag: 'rect', attrs: { x: 25, y: 18, width: 17, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 26, x2: 47, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 47, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 36, x2: 38, y2: 36 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 4.5 }, role: 'accent' },
      // Stamp impression box bottom-left
      { tag: 'rect', attrs: { x: 15, y: 46, width: 20, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 49, x2: 32, y2: 49 }, role: 'stroke' },
      // Wooden rubber stamp overlapping left
      { tag: 'path', attrs: { d: 'M14 27 C14 24 16 22 18 22 C20 22 22 24 22 27 L20.5 36 L15.5 36 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 36, width: 14, height: 6, rx: 1.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 42, width: 14, height: 2.5, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'legal-brief',
    index: 18,
    name: 'Legal Brief',
    category: 'Case Files, Books & Archives',
    keywords: ['legal brief', 'case folder', 'manila folder', 'pleadings', 'documents'],
    fixSummary: 'Stripped "LEGAL BRIEF" text and normalized tan folder into unified duotone tabbed folder with protruding document edges.',
    primitives: [
      // Back folder tab & protruding document pages
      { tag: 'path', attrs: { d: 'M12 18 C12 16 13.5 15 15.5 15 L28 15 L31 19 L50 19 C51.5 19 52 20 52 21.5 L52 48 L12 48 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 20, width: 34, height: 5 }, role: 'surface' },
      // Front folder flap
      { tag: 'rect', attrs: { x: 11, y: 24, width: 42, height: 26, rx: 2 }, role: 'accent' },
      // Centered title plaque
      { tag: 'rect', attrs: { x: 20, y: 31, width: 24, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 41, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'case-citation',
    index: 19,
    name: 'Case Citation',
    category: 'Evidence, Dockets & Research',
    keywords: ['case citation', 'law book', 'precedent', 'scales of justice', 'reporter'],
    fixSummary: 'Replaced "CASE CITATIONS" font text with crisp title bar and built symmetrical scales of justice on hardcover volume.',
    primitives: [
      // Book body & page block
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 12, x2: 22, y2: 48 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 47, width: 29, height: 4, rx: 0.8 }, role: 'surface' },
      // Title bar
      { tag: 'rect', attrs: { x: 26, y: 17, width: 17, height: 4.5, rx: 0.8 }, role: 'surface' },
      // Symmetrical scales of justice
      { tag: 'line', attrs: { x1: 34.5, y1: 26, x2: 34.5, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 29, x2: 42, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 41, x2: 39, y2: 41 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M25 36 L27 29 L29 36 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 36 L42 29 L44 36 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'statute-volume',
    index: 20,
    name: 'Statute Volume',
    category: 'Evidence, Dockets & Research',
    keywords: ['statutes', 'law code', 'legislation', 'hardcover', 'bookmark'],
    fixSummary: 'Removed "STATUTES" text and filigree clutter, converting book cover to clean geometric inset frame, title bar, and bookmark ribbon.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 39, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 11, x2: 22, y2: 46 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 16, width: 19, height: 26, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 24, width: 13, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 41, y2: 32 }, role: 'stroke' },
      // Bottom page edge & ribbon bookmark
      { tag: 'rect', attrs: { x: 18, y: 46, width: 29, height: 3.5, rx: 0.8 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,49.5 29,49.5 29,55 27,53 25,55' }, role: 'accent' },
    ],
  },
];
