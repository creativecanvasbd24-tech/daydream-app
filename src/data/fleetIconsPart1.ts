import { IconDefinition } from '../types/icon';

export const FLEET_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'dispatch-console',
    index: 1,
    name: 'Dispatch Console',
    category: 'Dispatch & Tracking',
    keywords: ['dispatch', 'monitor', 'map', 'control room', 'routing'],
    fixSummary: 'Removed outer rounded tile frame, aligned widescreen monitor bezel and base, and rendered clean route line, waypoint pin, and voice mic inside the screen.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 12, width: 48, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 16, width: 40, height: 24, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 22 L28 22 L38 30 L52 30' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 16 L24 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 22 C30 19.8 31.8 18 34 18 C36.2 18 38 19.8 38 22 C38 25.2 34 28 34 28 C34 28 30 25.2 30 22 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34, cy: 22, r: 1.2 }, role: 'solid', noStroke: true },
      // Dispatch mic glyph lower right
      { tag: 'rect', attrs: { x: 43, y: 31, width: 4, height: 6, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 37, x2: 45, y2: 39 }, role: 'stroke' },
      // Monitor stand & base
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 28, y: 46, width: 8, height: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 51, x2: 44, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'telematics-unit',
    index: 2,
    name: 'Telematics Unit',
    category: 'Dispatch & Tracking',
    keywords: ['black box', 'obd', 'iot', 'transceiver', 'antenna'],
    fixSummary: 'Symmetrized rugged telematics chassis, side mounting ears, bottom connector plugs, and top antenna signal arcs.',
    primitives: [
      // Top antenna & signal arcs
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 24 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 14.5, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'path', attrs: { d: 'M27 18 C25.2 16 25.2 13 27 11' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37 18 C38.8 16 38.8 13 37 11' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 20.5 C21 17.2 21 11.8 24 8.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 20.5 C43 17.2 43 11.8 40 8.5' }, role: 'stroke' },
      // Side mounting flanges
      { tag: 'rect', attrs: { x: 10, y: 31, width: 6, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 48, y: 31, width: 6, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 13, cy: 36, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 51, cy: 36, r: 1 }, role: 'solid', noStroke: true },
      // Main chassis
      { tag: 'rect', attrs: { x: 16, y: 24, width: 32, height: 22, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 24, x2: 22, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 24, x2: 42, y2: 46 }, role: 'stroke' },
      // Bottom 3 wiring ports
      { tag: 'rect', attrs: { x: 20, y: 46, width: 5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 46, width: 5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 46, width: 5, height: 6, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'gps-tracker',
    index: 3,
    name: 'GPS Tracker',
    category: 'Dispatch & Tracking',
    keywords: ['gps', 'satellite', 'navigator', 'handheld', 'location'],
    fixSummary: 'Aligned handheld GPS terminal, centered location pin inside display, and sharpened orbiting satellite and signal waves.',
    primitives: [
      // Satellite top-left
      { tag: 'rect', attrs: { x: 12, y: 12, width: 6, height: 6, rx: 1, transform: 'rotate(-45 15 15)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 7, y: 18, width: 5, height: 4, rx: 0.5, transform: 'rotate(-45 9.5 20)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 7, width: 5, height: 4, rx: 0.5, transform: 'rotate(-45 20.5 9)' }, role: 'surface' },
      // Signal arcs top-right
      { tag: 'path', attrs: { d: 'M44 18 C47.5 18 50 20.5 50 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44 13 C50 13 55 18 55 24' }, role: 'stroke' },
      // Handheld GPS housing
      { tag: 'rect', attrs: { x: 23, y: 18, width: 20, height: 34, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 22, width: 14, height: 17, rx: 2 }, role: 'surface' },
      // Map pin in display
      { tag: 'path', attrs: { d: 'M33 25 C30.5 25 29 26.8 29 29 C29 32.5 33 36 33 36 C33 36 37 32.5 37 29 C37 26.8 35.5 25 33 25 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 29, r: 1.3 }, role: 'solid', noStroke: true },
      // Keypad buttons
      { tag: 'circle', attrs: { cx: 33, cy: 45, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 43, x2: 29, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 43, x2: 39, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'driver-id-card',
    index: 4,
    name: 'Driver ID Card',
    category: 'Drivers & Compliance',
    keywords: ['badge', 'driver', 'license', 'identification', 'barcode'],
    fixSummary: 'Balanced lanyard clip, card frame, driver portrait silhouette, and crisp uniform barcode bars.',
    primitives: [
      { tag: 'rect', attrs: { x: 28, y: 10, width: 8, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 32, rx: 3 }, role: 'surface' },
      // Portrait box left
      { tag: 'rect', attrs: { x: 14, y: 24, width: 14, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 30, r: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 40 C16 36.8 18.2 35 21 35 C23.8 35 26 36.8 26 40' }, role: 'surface' },
      // Details lines top right
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 50, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 46, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 48, y2: 35 }, role: 'stroke' },
      // Vector barcode bars bottom right
      { tag: 'line', attrs: { x1: 32, y1: 40, x2: 32, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 40, x2: 35, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 40, x2: 38, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 40, x2: 41, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 40, x2: 44, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 40, x2: 47, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 40, x2: 50, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'digital-tachograph',
    index: 5,
    name: 'Digital Tachograph',
    category: 'Fuel, EV & Costs',
    keywords: ['tachograph', 'eld', 'hours of service', 'driver card', 'compliance'],
    fixSummary: 'Converted blurry "00:00" and tiny illegible button markings into pure geometric digital time blocks and crisp ejected card slot.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 26, rx: 3 }, role: 'accent' },
      // LCD readout window with pure vector time blocks
      { tag: 'rect', attrs: { x: 14, y: 22, width: 20, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16.5, y: 25, width: 3, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 25, width: 3, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24.75, cy: 26.2, r: 0.7 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 24.75, cy: 28.2, r: 0.7 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 26, y: 25, width: 3, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 25, width: 2.5, height: 4, rx: 0.5 }, role: 'accent' },
      // Driver mode buttons
      { tag: 'circle', attrs: { cx: 18, cy: 38, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 38, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 38, x2: 34, y2: 38 }, role: 'stroke' },
      // Card slot buttons right & ejected tachograph card
      { tag: 'rect', attrs: { x: 37, y: 22, width: 13, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38, y1: 34, x2: 49, y2: 34 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 38, y: 34, width: 11, height: 18, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41, y1: 38, x2: 41, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 38, x2: 44, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 38, x2: 47, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'fuel-card',
    index: 6,
    name: 'Fuel Card',
    category: 'Fuel, EV & Costs',
    keywords: ['fuel card', 'expense', 'fleet card', 'payment', 'diesel'],
    fixSummary: 'Aligned rounded card body, EMV chip contacts, embossed number bars, and crisp mini fuel dispenser badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 4 }, role: 'accent' },
      // EMV Chip
      { tag: 'rect', attrs: { x: 15, y: 23, width: 9, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 26.5, x2: 24, y2: 26.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.5, y1: 23, x2: 19.5, y2: 30 }, role: 'stroke' },
      // Mini fuel pump badge top-right
      { tag: 'rect', attrs: { x: 39, y: 22, width: 8, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 24, width: 4, height: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M47 24 H49.5 V30.5 C49.5 31.5 47.5 31.5 47.5 30.5' }, role: 'stroke' },
      // Card digit & holder lines
      { tag: 'line', attrs: { x1: 15, y1: 36, x2: 22, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 36, x2: 33, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 36, x2: 44, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 41, x2: 34, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'fuel-bowser',
    index: 7,
    name: 'Fuel Bowser',
    category: 'Fuel, EV & Costs',
    keywords: ['fuel pump', 'dispenser', 'diesel', 'refueling', 'depot'],
    fixSummary: 'Converted "8888" digital counter text into clean vector register blocks and refined nozzle hose curvature and fuel droplet badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 12, width: 24, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 50, x2: 43, y2: 50 }, role: 'stroke' },
      // Volume readout window & vector counter blocks
      { tag: 'rect', attrs: { x: 20, y: 16, width: 16, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 19, x2: 34, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 23, x2: 29, y2: 23 }, role: 'stroke' },
      // Droplet emblem inside body
      { tag: 'path', attrs: { d: 'M28 31 C28 31 24 35.5 24 38.2 C24 40.4 25.8 42 28 42 C30.2 42 32 40.4 32 38.2 C32 35.5 28 31 28 31 Z' }, role: 'surface' },
      // Right hose & fuel nozzle
      { tag: 'path', attrs: { d: 'M40 38 H44 C47 38 48 35.5 48 32 V21 L44 16' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43, y: 18, width: 4, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'inspection-tablet',
    index: 8,
    name: 'Inspection Tablet',
    category: 'Maintenance & Inspections',
    keywords: ['walkaround', 'dvir', 'checklist', 'tablet', 'inspection'],
    fixSummary: 'Replaced raster "INSPECTION" text with clean vector header pill and aligned 3 verified inspection check rows on tablet screen.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 10, width: 34, height: 44, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 15, width: 26, height: 32, rx: 1.5 }, role: 'surface' },
      // Header bar replacing text
      { tag: 'rect', attrs: { x: 22, y: 18, width: 20, height: 4, rx: 1 }, role: 'accent' },
      // 3 inspection checkmarks + lines
      { tag: 'path', attrs: { d: 'M22 27 L24 29 L27.5 25.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27.5, x2: 42, y2: 27.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 34 L24 36 L27.5 32.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 34.5, x2: 42, y2: 34.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 41 L24 43 L27.5 39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 41.5, x2: 42, y2: 41.5 }, role: 'stroke' },
      // Home button
      { tag: 'line', attrs: { x1: 29, y1: 50.5, x2: 35, y2: 50.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'driver-logbook',
    index: 9,
    name: 'Driver Logbook',
    category: 'Drivers & Compliance',
    keywords: ['logbook', 'hours', 'journal', 'pen', 'time log'],
    fixSummary: 'Cleaned two-page spine curvature, aligned left page duty clock dial with checklist lines on right page, and sharpened side pen.',
    primitives: [
      // Open book pages
      { tag: 'path', attrs: { d: 'M10 15 H27 C29 15 30 16.5 30 18.5 V49 C28.5 47.5 26 47 23 47 H10 V15 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M50 15 H33 C31 15 30 16.5 30 18.5 V49 C31.5 47.5 34 47 37 47 H50 V15 Z' }, role: 'accent' },
      // Left page duty clock & entries
      { tag: 'circle', attrs: { cx: 20, cy: 25, r: 5.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 22 V25 L22.5 26.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 35, x2: 26, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 39, x2: 26, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 43, x2: 24, y2: 43 }, role: 'stroke' },
      // Right page rows
      { tag: 'line', attrs: { x1: 35, y1: 22, x2: 46, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 32, x2: 46, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 37, x2: 46, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 43, y2: 42 }, role: 'stroke' },
      // Ballpoint pen on right
      { tag: 'path', attrs: { d: 'M54 16 V42 L56 48 L58 42 V16 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 54, y1: 21, x2: 58, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'allocation-board',
    index: 10,
    name: 'Allocation Board',
    category: 'Dispatch & Tracking',
    keywords: ['schedule', 'matrix', 'fleet assignment', 'trucks', 'planner'],
    fixSummary: 'Unified scheduling grid columns and aligned three uniform assigned truck tokens along the allocation diagonal.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 44, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 19, width: 36, height: 26, rx: 1 }, role: 'surface' },
      // Header bar & left column divider
      { tag: 'line', attrs: { x1: 14, y1: 24, x2: 50, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 19, x2: 22, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 19, x2: 31, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 19, x2: 40, y2: 45 }, role: 'stroke' },
      // Stepped truck tokens in schedule cells
      { tag: 'rect', attrs: { x: 24, y: 26, width: 6, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 30.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 28.5, cy: 30.5, r: 1 }, role: 'solid', noStroke: true },

      { tag: 'rect', attrs: { x: 33, y: 32, width: 6, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34.5, cy: 36.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 37.5, cy: 36.5, r: 1 }, role: 'solid', noStroke: true },

      { tag: 'rect', attrs: { x: 42, y: 38, width: 6, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 42.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 46.5, cy: 42.5, r: 1 }, role: 'solid', noStroke: true },
      // Left driver slot indicators
      { tag: 'line', attrs: { x1: 16, y1: 28, x2: 20, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 20, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 40, x2: 20, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'route-sheet',
    index: 11,
    name: 'Route Sheet',
    category: 'Dispatch & Tracking',
    keywords: ['waybill', 'waypoints', 'route plan', 'clipboard', 'itinerary'],
    fixSummary: 'Eliminated duplicate (B) endpoint text label and built a pure vector origin-waypoint-destination diagram beside stop checkboxes.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 14, width: 32, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 18, width: 24, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // Top origin -> waypoint bar
      { tag: 'circle', attrs: { cx: 25, cy: 25, r: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27.5, y1: 25, x2: 36.5, y2: 25 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,22.5 36.5,25 34,27.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 25, r: 2.5 }, role: 'accent' },
      // Vertical stop checklist & curved destination branch
      { tag: 'rect', attrs: { x: 23, y: 31, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 37, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 42, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 27.5 C39 33 32 33 32 37 C32 41 37 40 38 42.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 43, r: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'utilization-chart',
    index: 12,
    name: 'Utilization Chart',
    category: 'Fuel, EV & Costs',
    keywords: ['utilization', 'kpi', 'growth', 'fleet efficiency', 'truck'],
    fixSummary: 'Balanced upward zig-zag trend arrow above delivery truck profile on a clean axis baseline.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 48 H52' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 36 L24 23 L32 31 L48 15' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,15 48,15 48,23' }, role: 'stroke' },
      // Fleet cargo truck lower half
      { tag: 'rect', attrs: { x: 21, y: 32, width: 18, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 35 H45 L49 39 V44 H39 V35 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 46, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 46, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'service-calendar',
    index: 13,
    name: 'Service Calendar',
    category: 'Maintenance & Inspections',
    keywords: ['maintenance schedule', 'preventive service', 'calendar', 'wrench'],
    fixSummary: 'Aligned 4×3 calendar matrix with twin binder rings and centered diagnostic wrench badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 15, width: 38, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 18 C12 16.3 13.3 15 15 15 H47 C48.7 15 50 16.3 50 18 V24 H12 V18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 11, width: 3.5, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.5, y: 11, width: 3.5, height: 7, rx: 1.5 }, role: 'surface' },
      // Day grid cells
      { tag: 'rect', attrs: { x: 17, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39.5, y: 28, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 35, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 35, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 42, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 42, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
      // Overlapping wrench badge bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 9.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39.5 46.5 L44.5 41.5 C44 40 44.8 38.4 46.2 38 C47 37.8 47.8 38 48.2 38.5 L46.2 40.5 L47.2 41.5 L49.2 39.5 C49.7 40 49.9 40.8 49.6 41.6 C49.1 42.9 47.6 43.6 46.2 43.1 L41.2 48.1 C40.7 48.6 39.9 48.6 39.4 48.1 C38.9 47.6 39 46.9 39.5 46.5 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'tire-record',
    index: 14,
    name: 'Tire Record',
    category: 'Maintenance & Inspections',
    keywords: ['tire log', 'tread wear', 'service', 'clipboard', 'wrench'],
    fixSummary: 'Aligned clipboard tire tread wheel on left, double-ended wrench on right, and wear history lines beneath.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 39, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 26, height: 31, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // Tire icon left
      { tag: 'circle', attrs: { cx: 27.5, cy: 29.5, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 29.5, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27.5, y1: 23, x2: 27.5, y2: 25.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 33.5, x2: 27.5, y2: 36 }, role: 'stroke' },
      // Vertical spanner wrench right
      { tag: 'path', attrs: { d: 'M40 24.5 C38.2 24.5 37.5 22.8 38.2 21.5 L40 23 L41.5 21.5 C42.2 22.8 41.5 24.5 40 24.5 V34.5 C41.5 34.5 42.2 36.2 41.5 37.5 L40 36 L38.2 37.5 C37.5 36.2 38.2 34.5 40 34.5 Z' }, role: 'accent' },
      // Log entry lines
      { tag: 'line', attrs: { x1: 22, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 44, x2: 34, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'vehicle-registration',
    index: 15,
    name: 'Vehicle Registration',
    category: 'Drivers & Compliance',
    keywords: ['registration', 'title', 'folder', 'certificate', 'plate'],
    fixSummary: 'Replaced raster "REG." label with crisp vector header block above front vehicle badge and official ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 16 H25 L28 20 H53 V47 C53 48.6 51.6 50 50 50 H14 C12.4 50 11 48.6 11 47 V16 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 23, width: 36, height: 24, rx: 1.5 }, role: 'surface' },
      // Header bar replacing "REG." text
      { tag: 'rect', attrs: { x: 22, y: 26, width: 20, height: 3.5, rx: 1 }, role: 'accent' },
      // Front car profile bottom-left
      { tag: 'path', attrs: { d: 'M17 38 L19 34 H28 L30 38 H17 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 38, width: 15, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 40.5, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 28, cy: 40.5, r: 0.9 }, role: 'solid', noStroke: true },
      // Ribbon seal bottom-right
      { tag: 'polyline', attrs: { points: '38,44 37,51 41,49 45,51 44,44' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 40, r: 5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 40 L40.5 41.5 L43.5 38.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'insurance-folder',
    index: 16,
    name: 'Insurance Folder',
    category: 'Drivers & Compliance',
    keywords: ['insurance', 'policy', 'coverage', 'shield', 'folder'],
    fixSummary: 'Converted "INSURANCE" font text into a clean document title bar centered over the protective shield emblem.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 16 H25 L28 20 H53 V47 C53 48.6 51.6 50 50 50 H14 C12.4 50 11 48.6 11 47 V16 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 23, width: 36, height: 24, rx: 1.5 }, role: 'surface' },
      // Title bar replacing "INSURANCE"
      { tag: 'rect', attrs: { x: 20, y: 26, width: 24, height: 3.5, rx: 1 }, role: 'accent' },
      // Security shield badge
      { tag: 'path', attrs: { d: 'M32 32 L41 34.5 V40 C41 44.5 37.2 48 32 49.5 C26.8 48 23 44.5 23 40 V34.5 L32 32 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 32, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'driver-scorecard',
    index: 17,
    name: 'Driver Scorecard',
    category: 'Drivers & Compliance',
    keywords: ['rating', 'driver behavior', 'scorecard', 'performance', 'stars'],
    fixSummary: 'Rendered 5 crisp trigonometric stars across the card header, balanced metric bars on left/right, and lower safety gauge.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 36, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 17 C10 15.3 11.3 14 13 14 H51 C52.7 14 54 15.3 54 17 V24 H10 V17 Z' }, role: 'accent' },
      // 5 geometric star points top bar
      { tag: 'polygon', attrs: { points: '16,16.5 16.8,18.2 18.6,18.5 17.3,19.7 17.6,21.5 16,20.6 14.4,21.5 14.7,19.7 13.4,18.5 15.2,18.2' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,16.5 24.8,18.2 26.6,18.5 25.3,19.7 25.6,21.5 24,20.6 22.4,21.5 22.7,19.7 21.4,18.5 23.2,18.2' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,16.5 32.8,18.2 34.6,18.5 33.3,19.7 33.6,21.5 32,20.6 30.4,21.5 30.7,19.7 29.4,18.5 31.2,18.2' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,16.5 40.8,18.2 42.6,18.5 41.3,19.7 41.6,21.5 40,20.6 38.4,21.5 38.7,19.7 37.4,18.5 39.2,18.2' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '48,16.5 48.8,18.2 50.6,18.5 49.3,19.7 49.6,21.5 48,20.6 46.4,21.5 46.7,19.7 45.4,18.5 47.2,18.2' }, role: 'surface' },
      // Metric bars left
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 27, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 35, x2: 24, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 26, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 45, x2: 22, y2: 45 }, role: 'stroke' },
      // Equalizer top right
      { tag: 'line', attrs: { x1: 33, y1: 33, x2: 33, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 33, x2: 37, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 33, x2: 41, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 33, x2: 45, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 33, x2: 49, y2: 28 }, role: 'stroke' },
      // Score dial bottom right
      { tag: 'path', attrs: { d: 'M32 45 A9 9 0 0 1 50 45 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 45, x2: 45.5, y2: 39.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'key-cabinet',
    index: 18,
    name: 'Key Cabinet',
    category: 'Safety, Security & Yard',
    keywords: ['keys', 'dispatch cabinet', 'vehicle keys', 'locker', 'yard'],
    fixSummary: 'Cleaned 3×3 symmetrical fleet key hooks inside open locker door with clear cylinder lock detail.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 14, width: 28, height: 36, rx: 2 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,14 52,18 52,48 40,50' }, role: 'accent' },
      // Cabinet door lock
      { tag: 'circle', attrs: { cx: 46, cy: 32, r: 1.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 33.8, x2: 46, y2: 36 }, role: 'stroke' },
      // 3x3 Key hooks inside cabinet
      { tag: 'circle', attrs: { cx: 18, cy: 20, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 21.8, x2: 18, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 20, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 21.8, x2: 26, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 20, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 21.8, x2: 34, y2: 25 }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 18, cy: 30, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 31.8, x2: 18, y2: 35 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 30, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 31.8, x2: 26, y2: 35 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 31.8, x2: 34, y2: 35 }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 18, cy: 40, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 41.8, x2: 18, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 40, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 41.8, x2: 26, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 40, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 41.8, x2: 34, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'handover-form',
    index: 19,
    name: 'Handover Form',
    category: 'Drivers & Compliance',
    keywords: ['shift change', 'handover', 'custody', 'agreement', 'handshake'],
    fixSummary: 'Clarified checklist document corner fold and symmetrical driver shift handover handshake emblem.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 12 H36 L43 19 V50 H12 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 12 V19 H43' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 19, x2: 31, y2: 19 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 26, width: 4, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 28, x2: 34, y2: 28 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 34, width: 4, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 36, x2: 29, y2: 36 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 42, width: 4, height: 4, rx: 0.5 }, role: 'accent' },
      // Overlapping handover handshake badge bottom right
      { tag: 'path', attrs: { d: 'M27 39 L34 32 L40 36 L47 32 L54 39 L47 46 L40 43 L34 46 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 37, y1: 42, x2: 41, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 40, x2: 44, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'trip-authorization',
    index: 20,
    name: 'Trip Authorization',
    category: 'Drivers & Compliance',
    keywords: ['permit', 'approved', 'dispatch pass', 'authorization', 'clearance'],
    fixSummary: 'Replaced "PERMIT" and "APPROVED" raster text with pure vector header strip and angled verified stamp badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 10, width: 36, height: 44, rx: 3 }, role: 'surface' },
      // Header pill replacing "PERMIT"
      { tag: 'rect', attrs: { x: 20, y: 15, width: 24, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 25, x2: 44, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 44, y2: 30 }, role: 'stroke' },
      // Angled approval stamp with checkmark replacing "APPROVED"
      { tag: 'rect', attrs: { x: 21, y: 36, width: 24, height: 10, rx: 1.5, transform: 'rotate(-10 33 41)' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 42 L30 44.5 L37 38.5', transform: 'rotate(-10 33 41)' }, role: 'stroke' },
    ],
  },
];
