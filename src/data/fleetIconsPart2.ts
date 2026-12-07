import { IconDefinition } from '../types/icon';

export const FLEET_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'cargo-manifest',
    index: 21,
    name: 'Cargo Manifest',
    category: 'Drivers & Compliance',
    keywords: ['manifest', 'bill of lading', 'cargo', 'freight', 'parcels'],
    fixSummary: 'Replaced raster "CARGO" and inconsistent "1, 2, 1" labels with a clean document title pill and three sequential parcel line entries.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 10, width: 34, height: 44, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 15, width: 22, height: 4.5, rx: 1 }, role: 'accent' },
      // Row 1 cargo box
      { tag: 'rect', attrs: { x: 20, y: 24, width: 7, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 26, x2: 44, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 29.5, x2: 40, y2: 29.5 }, role: 'stroke' },
      // Row 2 cargo box
      { tag: 'rect', attrs: { x: 20, y: 34, width: 7, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 36, x2: 44, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 39.5, x2: 42, y2: 39.5 }, role: 'stroke' },
      // Row 3 cargo box
      { tag: 'rect', attrs: { x: 20, y: 44, width: 7, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 45.5, x2: 44, y2: 45.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 48.5, x2: 38, y2: 48.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'proof-of-delivery',
    index: 22,
    name: 'Proof of Delivery',
    category: 'Dispatch & Tracking',
    keywords: ['pod', 'pda', 'signature', 'handheld scanner', 'courier'],
    fixSummary: 'Replaced raster "Sign" text inside PDA screen with a pure vector signature wave, crisp barcode scan corners, and symmetric keypad buttons.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 10, width: 28, height: 44, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 16, width: 20, height: 24, rx: 1.5 }, role: 'surface' },
      // Barcode frame inside upper screen
      { tag: 'rect', attrs: { x: 26, y: 19, width: 12, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 23, x2: 36, y2: 23 }, role: 'stroke' },
      // Pure vector signature curve + baseline
      { tag: 'path', attrs: { d: 'M25 34 Q28 30 30 34 T35 33 T39 34' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 37, x2: 40, y2: 37 }, role: 'stroke' },
      // Keypad below
      { tag: 'rect', attrs: { x: 24, y: 44, width: 4, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 44, width: 4, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 44, width: 4, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 50, x2: 37, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'dash-camera',
    index: 23,
    name: 'Dash Camera',
    category: 'Safety, Security & Yard',
    keywords: ['dashcam', 'recorder', 'windshield cam', 'video', 'safety'],
    fixSummary: 'Converted "• REC" raster text to a clean recording status dot, centered barrel lens rings, and symmetrized suction bracket.',
    primitives: [
      // Suction cup windshield mount
      { tag: 'line', attrs: { x1: 25, y1: 12, x2: 39, y2: 12 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 12 L29 19 H35 L37 12' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 19, width: 6, height: 5 }, role: 'accent' },
      // Camera housing
      { tag: 'rect', attrs: { x: 10, y: 24, width: 44, height: 24, rx: 4 }, role: 'accent' },
      // Central optical lens barrel
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 4 }, role: 'accent' },
      // Left button & right recording dot
      { tag: 'circle', attrs: { cx: 16, cy: 31, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 30, r: 1.8 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'fatigue-monitor',
    index: 24,
    name: 'Fatigue Monitor',
    category: 'Safety, Security & Yard',
    keywords: ['dms', 'drowsiness', 'driver monitoring', 'alert', 'fatigue'],
    fixSummary: 'Converted font-dependent "Z z z" letters into geometric pulse zig-zags alongside crisp DMS camera, warning badge, and driver bust.',
    primitives: [
      // In-cab DMS camera unit top-left
      { tag: 'rect', attrs: { x: 10, y: 18, width: 22, height: 15, rx: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 13, x2: 21, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 13, x2: 26, y2: 13 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 25.5, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 25.5, r: 1.5 }, role: 'solid', noStroke: true },
      // Alert triangle top-right
      { tag: 'polygon', attrs: { points: '44,12 52,25 36,25' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 16.5, x2: 44, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 22.5, r: 0.9 }, role: 'solid', noStroke: true },
      // Geometric Z-pulse alerts replacing font letters
      { tag: 'polyline', attrs: { points: '46,29 51,29 46,34 51,34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,36 45.5,36 42,39.5 45.5,39.5' }, role: 'stroke' },
      // Driver silhouette lower-right
      { tag: 'circle', attrs: { cx: 33, cy: 38, r: 5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 52 C24 46.5 28 43.5 33 43.5 C38 43.5 42 46.5 42 52' }, role: 'accent' },
    ],
  },
  {
    id: 'speed-limiter',
    index: 25,
    name: 'Speed Limiter',
    category: 'Safety, Security & Yard',
    keywords: ['governor', 'speed limit', 'lock', 'speedometer', 'safety'],
    fixSummary: 'Aligned symmetrical speedometer arc ticks, crisp indicator needle, and bottom-right speed lock padlock.',
    primitives: [
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 18 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17 39 A15 15 0 1 1 41 39' }, role: 'stroke' },
      // Dial tick marks
      { tag: 'line', attrs: { x1: 29, y1: 16, x2: 29, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 20.5, x2: 20.5, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39.5, y1: 20.5, x2: 37.5, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 17, y2: 31 }, role: 'stroke' },
      // Speed needle
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30.8, y1: 29.2, x2: 38, y2: 22 }, role: 'stroke' },
      // Overlapping padlock bottom-right
      { tag: 'path', attrs: { d: 'M40 37 V33 C40 30.2 42.2 28 45 28 C47.8 28 50 30.2 50 33 V37' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 37, width: 16, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 42.5, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 45, y1: 44, x2: 45, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'electronic-toll',
    index: 26,
    name: 'Electronic Toll',
    category: 'Fuel, EV & Costs',
    keywords: ['rfid', 'toll gate', 'etc', 'transponder', 'pass'],
    fixSummary: 'Replaced raster "RFID" text inside angled transponder tag with pure contactless signal bars beneath a clean toll gantry arm.',
    primitives: [
      // Toll gantry post & boom arm
      { tag: 'rect', attrs: { x: 46, y: 15, width: 6, height: 37, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 15, width: 42, height: 5, rx: 1 }, role: 'surface' },
      // Directional pass arrow sign
      { tag: 'rect', attrs: { x: 25, y: 10, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 12.5, x2: 33, y2: 12.5 }, role: 'stroke' },
      // Angled RFID transponder pass bottom-left
      { tag: 'rect', attrs: { x: 11, y: 35, width: 18, height: 12, rx: 2, transform: 'rotate(-35 20 41)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 41, x2: 23, y2: 41, transform: 'rotate(-35 20 41)' }, role: 'stroke' },
      // Contactless signal waves toward reader
      { tag: 'path', attrs: { d: 'M30 33 C33 33 35 35 35 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 28 C36 28 40 32 40 38' }, role: 'stroke' },
    ],
  },
  {
    id: 'immobilizer',
    index: 27,
    name: 'Immobilizer',
    category: 'Safety, Security & Yard',
    keywords: ['anti-theft', 'engine lock', 'immobilizer', 'vehicle security', 'padlock'],
    fixSummary: 'Aligned symmetrical front-facing vehicle grille, headlights, and upper-right security padlock.',
    primitives: [
      // Front car silhouette
      { tag: 'path', attrs: { d: 'M14 33 L18 23 H36 L40 33 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 33, width: 32, height: 12, rx: 2.5 }, role: 'accent' },
      // Headlights & grille
      { tag: 'circle', attrs: { cx: 16.5, cy: 38.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 38.5, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 38, x2: 32, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 41, x2: 32, y2: 41 }, role: 'stroke' },
      // Tires
      { tag: 'rect', attrs: { x: 14, y: 45, width: 6, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 45, width: 6, height: 4, rx: 1 }, role: 'surface' },
      // Padlock top right
      { tag: 'path', attrs: { d: 'M38 22 V17 C38 14.2 40.2 12 43 12 C45.8 12 48 14.2 48 17 V22' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 22, width: 16, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 27.5, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 29, x2: 43, y2: 31.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'charging-schedule',
    index: 28,
    name: 'Charging Schedule',
    category: 'Fuel, EV & Costs',
    keywords: ['ev fleet', 'smart charging', 'schedule', 'calendar', 'plug'],
    fixSummary: 'Aligned 3-ring schedule calendar, vertical EV plug connector, and clear charge progression lightning bolts.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 16, width: 36, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 19 C14 17.3 15.3 16 17 16 H47 C48.7 16 50 17.3 50 19 V24 H14 V19 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 12, x2: 22, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 12, x2: 42, y2: 18 }, role: 'stroke' },
      // EV plug on left
      { tag: 'line', attrs: { x1: 22, y1: 27, x2: 22, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 27, x2: 26, y2: 30 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 30 H28 V34 C28 36 26.5 37 24 37 C21.5 37 20 36 20 34 V30 Z' }, role: 'accent' },
      // Progression line & lightning bolt right
      { tag: 'path', attrs: { d: 'M24 37 V43 H37' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,40.5 37,43 34,45.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '35,28 32,33 35,33 34,37 38,31.5 35,31.5' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '43,35 40,41 43,41 42,46 46,39.5 43,39.5' }, role: 'accent' },
    ],
  },
  {
    id: 'downtime-report',
    index: 29,
    name: 'Downtime Report',
    category: 'Maintenance & Inspections',
    keywords: ['downtime', 'outage', 'delay', 'stopwatch', 'report'],
    fixSummary: 'Cleanly layered downtime report lines behind a symmetrical stopwatch dial and exclamation warning badge.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 12 H36 L43 19 V48 H12 V12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 12 V19 H43' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 22, x2: 33, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 27, x2: 30, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 32, x2: 28, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 37, x2: 26, y2: 37 }, role: 'stroke' },
      // Overlapping stopwatch bottom-right
      { tag: 'line', attrs: { x1: 34, y1: 23, x2: 40, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 23, x2: 37, y2: 26 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 37, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37, cy: 37, r: 8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 32 V37 L40.5 39' }, role: 'stroke' },
      // Warning triangle lower-right corner
      { tag: 'polygon', attrs: { points: '46,38 54,51 38,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46, y1: 42.5, x2: 46, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 48.5, r: 0.9 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'service-indicator',
    index: 30,
    name: 'Service Indicator',
    category: 'Maintenance & Inspections',
    keywords: ['maintenance alert', 'service gauge', 'dashboard light', 'wrench'],
    fixSummary: 'Balanced circular cluster gauge dial with tick marks, speed needle, and crossed tools service emblem.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17 37 A16 16 0 1 1 47 37' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 20, x2: 23, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 20, x2: 41, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 31, x2: 19, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 31, x2: 48, y2: 31 }, role: 'stroke' },
      // Needle
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33.8, y1: 30.2, x2: 41, y2: 23 }, role: 'stroke' },
      // Crossed wrench/screwdriver badge inside lower dial
      { tag: 'circle', attrs: { cx: 32, cy: 42.5, r: 5.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29.5, y1: 45, x2: 34.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 40, x2: 34.5, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'mileage-recorder',
    index: 31,
    name: 'Mileage Recorder',
    category: 'Fuel, EV & Costs',
    keywords: ['odometer', 'mileage', 'distance', 'trip counter', 'cluster'],
    fixSummary: 'Eliminated garbled rolling rightmost drum digit and "13 R3 mile" raster text, constructing 6 clean mechanical odometer drums and uniform sub-counter bars.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 19, width: 44, height: 26, rx: 3 }, role: 'accent' },
      // Top 6 uniform odometer digit drums
      { tag: 'rect', attrs: { x: 13.5, y: 23, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 23, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.5, y: 23, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 23, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 23, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 23, width: 4.5, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16.25, y1: 25.5, x2: 16.25, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.75, y1: 25.5, x2: 22.75, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.25, y1: 25.5, x2: 29.25, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.75, y1: 25.5, x2: 35.75, y2: 29.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.25, y1: 25.5, x2: 42.25, y2: 29.5 }, role: 'stroke' },
      // Bottom trip sub-counter & unit bar
      { tag: 'rect', attrs: { x: 17, y: 35, width: 5.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 35, width: 5.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 35, width: 5.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 38, x2: 47, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'cleaning-station',
    index: 32,
    name: 'Cleaning Station',
    category: 'Maintenance & Inspections',
    keywords: ['fleet wash', 'car wash', 'cleaning', 'spray', 'bubbles'],
    fixSummary: 'Normalized stray light-blue foam tint into the unified duotone palette and balanced spray nozzle streams over the front vehicle.',
    primitives: [
      // Overhead sprayer arm & nozzle
      { tag: 'path', attrs: { d: 'M52 24 C52 16 44 14 34 14 H28' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '24,14 32,14 35,19 21,19' }, role: 'accent' },
      // Water spray jets
      { tag: 'line', attrs: { x1: 24, y1: 21, x2: 22, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 21, x2: 28, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 34, y2: 25 }, role: 'stroke' },
      // Foam bubbles
      { tag: 'circle', attrs: { cx: 18, cy: 20, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 25, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 23, r: 2.5 }, role: 'surface' },
      // Front car silhouette below spray
      { tag: 'path', attrs: { d: 'M18 35 L22 27 H40 L44 35 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 35, width: 32, height: 11, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 40, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 40, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 46, width: 5, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 46, width: 5, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'parking-barrier',
    index: 33,
    name: 'Parking Barrier',
    category: 'Safety, Security & Yard',
    keywords: ['boom gate', 'yard access', 'depot gate', 'fleet parking', 'barrier'],
    fixSummary: 'Converted "P / FLEET" sign raster text into a crisp geometric yard-sign pillar above the striped boom gate and card reader pedestal.',
    primitives: [
      // Yard sign post back
      { tag: 'rect', attrs: { x: 36, y: 12, width: 16, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 26, x2: 44, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 17, x2: 48, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 21, x2: 48, y2: 21 }, role: 'stroke' },
      // Gate pedestal left
      { tag: 'rect', attrs: { x: 11, y: 32, width: 12, height: 19, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 51, x2: 53, y2: 51 }, role: 'stroke' },
      // Striped barrier boom arm
      { tag: 'rect', attrs: { x: 17, y: 30, width: 35, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 30, x2: 22, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 30, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 30, x2: 38, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 30, x2: 46, y2: 35 }, role: 'stroke' },
      // Access keypad lower center
      { tag: 'rect', attrs: { x: 29, y: 39, width: 9, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33.5, y1: 47, x2: 33.5, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'trailer-coupling',
    index: 34,
    name: 'Trailer Coupling',
    category: 'Maintenance & Inspections',
    keywords: ['hitch', 'coupling', 'drawbar', 'tow', 'trailer'],
    fixSummary: 'Symmetrized top-down heavy-duty tow hitch drawbar jaws, locking pin, and opposing trailer tongues.',
    primitives: [
      // Left drawbar beam
      { tag: 'rect', attrs: { x: 10, y: 27, width: 14, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 32, r: 1.5 }, role: 'surface' },
      // U-shaped clevis yoke
      { tag: 'path', attrs: { d: 'M24 23 H36 V27 H28 V37 H36 V41 H24 Z' }, role: 'surface' },
      // Right tongue insert
      { tag: 'rect', attrs: { x: 40, y: 27, width: 14, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 32, r: 1.5 }, role: 'surface' },
      // Vertical hitch pin lock
      { tag: 'rect', attrs: { x: 35, y: 21, width: 5, height: 22, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'recovery-hook',
    index: 35,
    name: 'Recovery Hook',
    category: 'Safety, Security & Yard',
    keywords: ['winch', 'tow hook', 'recovery', 'cable drum', 'roadside'],
    fixSummary: 'Aligned ribbed winch cable drum, steel cable drop line, and clean forged recovery hook with safety latch.',
    primitives: [
      // Winch mounting bracket & ribbed cable drum
      { tag: 'rect', attrs: { x: 12, y: 20, width: 5, height: 22, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 20, width: 5, height: 22, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 23, width: 16, height: 16 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 21, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 23, x2: 25, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 23, x2: 29, y2: 39 }, role: 'stroke' },
      // Winch line over to hook
      { tag: 'path', attrs: { d: 'M38 23 H46 V32' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 35, r: 3 }, role: 'surface' },
      // Forged recovery hook
      { tag: 'path', attrs: { d: 'M46 38 C51 38 52 44 48 48 C44 51 39 48 40 43 L43 44' }, role: 'stroke' },
    ],
  },
  {
    id: 'training-simulator',
    index: 36,
    name: 'Training Simulator',
    category: 'Safety, Security & Yard',
    keywords: ['simulator', 'driver training', 'steering wheel', 'cockpit', 'e-learning'],
    fixSummary: 'Balanced trapezoidal highway view monitor over circular training steering wheel and console instrument pod.',
    primitives: [
      // Perspective screen top
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 19, rx: 2 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,18 39,18 48,29 16,29' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 32, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 28 }, role: 'stroke' },
      // Console desk
      { tag: 'rect', attrs: { x: 14, y: 31, width: 36, height: 21, rx: 2 }, role: 'surface' },
      // Steering wheel left-center
      { tag: 'circle', attrs: { cx: 28, cy: 42, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 42, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 42, x2: 25.8, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.2, y1: 42, x2: 35, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 44.2, x2: 28, y2: 49.5 }, role: 'stroke' },
      // Control console pad right
      { tag: 'rect', attrs: { x: 40, y: 36, width: 7, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 39.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 43.5, cy: 44.5, r: 1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'compliance-check',
    index: 37,
    name: 'Compliance Check',
    category: 'Drivers & Compliance',
    keywords: ['audit', 'checklist', 'compliance', 'certification', 'inspection'],
    fixSummary: 'Converted "CHECKLIST" font label into clean vector header bar and aligned verified ticks alongside certification ribbon seal.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 32, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 24, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 12, height: 6, rx: 1.5 }, role: 'surface' },
      // Header bar replacing "CHECKLIST"
      { tag: 'rect', attrs: { x: 22, y: 21, width: 18, height: 3.5, rx: 1 }, role: 'accent' },
      // Check lines
      { tag: 'path', attrs: { d: 'M22 29 L23.5 30.5 L26.5 27.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 29, x2: 39, y2: 29 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 35 L23.5 36.5 L26.5 33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 35, x2: 36, y2: 35 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 41 L23.5 42.5 L26.5 39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 41, x2: 33, y2: 41 }, role: 'stroke' },
      // Compliance seal bottom-right
      { tag: 'polyline', attrs: { points: '40,42 39,51 43,49 47,51 46,42' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 38, r: 6 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40.5 38 L42.2 39.8 L45.5 36.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'condition-report',
    index: 38,
    name: 'Condition Report',
    category: 'Maintenance & Inspections',
    keywords: ['damage report', 'vehicle condition', 'clipboard', 'inspection', 'scratch'],
    fixSummary: 'Balanced clipboard comparing undamaged vehicle profile on top against lower profile showing impact damage marker.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 39, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 26, height: 31, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // Upper intact car profile
      { tag: 'path', attrs: { d: 'M22 28 L25 23 H37 L41 28 H43 V31 H21 V28 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 31.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 31.5, r: 1.8 }, role: 'surface' },
      // Lower car profile with damage star mark
      { tag: 'path', attrs: { d: 'M22 42 L25 37 H37 L41 42 H43 V45 H21 V42 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 45.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 45.5, r: 1.8 }, role: 'surface' },
      // Damage flash line
      { tag: 'path', attrs: { d: 'M30 40 L33 43 M33 40 L30 43' }, role: 'stroke' },
    ],
  },
  {
    id: 'dispatch-radio',
    index: 39,
    name: 'Dispatch Radio',
    category: 'Dispatch & Tracking',
    keywords: ['walkie talkie', 'two-way radio', 'ptt', 'fleet comms', 'radio'],
    fixSummary: 'Symmetrized dual wireless signal arcs, tall transceiver whip antenna, speaker slats, and clean keypad matrix.',
    primitives: [
      // Antenna & top channel knob
      { tag: 'line', attrs: { x1: 27, y1: 11, x2: 27, y2: 22 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 18, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      // Radio handset chassis
      { tag: 'rect', attrs: { x: 22, y: 22, width: 20, height: 30, rx: 3 }, role: 'accent' },
      // Speaker grille slits
      { tag: 'line', attrs: { x1: 26, y1: 26, x2: 38, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 29, x2: 38, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 32, x2: 38, y2: 32 }, role: 'stroke' },
      // Screen & keypad
      { tag: 'rect', attrs: { x: 26, y: 36, width: 12, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 45, x2: 29, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 45, x2: 33, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 45, x2: 37, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 48, x2: 29, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 48, x2: 33, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 48, x2: 37, y2: 48 }, role: 'stroke' },
      // Symmetrical broadcast arcs
      { tag: 'path', attrs: { d: 'M17 31 C15 33.5 15 37.5 17 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M13 28 C10 32.5 10 38.5 13 43' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 31 C49 33.5 49 37.5 47 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 28 C54 32.5 54 38.5 51 43' }, role: 'stroke' },
    ],
  },
  {
    id: 'operations-dashboard',
    index: 40,
    name: 'Operations Dashboard',
    category: 'Dispatch & Tracking',
    keywords: ['fleet analytics', 'control center', 'kpi dashboard', 'telemetry', 'monitor'],
    fixSummary: 'Refined multi-pane telemetry dashboard monitor containing map, gauge dial, line trend, and bar widgets on clean pixel alignment.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 12, width: 48, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 16, width: 40, height: 26, rx: 1.5 }, role: 'surface' },
      // Monitor stand & base
      { tag: 'rect', attrs: { x: 28, y: 46, width: 8, height: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 51, x2: 44, y2: 51 }, role: 'stroke' },
      // Grid dividers inside screen
      { tag: 'line', attrs: { x1: 21, y1: 16, x2: 21, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 16, x2: 39, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 31, x2: 52, y2: 31 }, role: 'stroke' },
      // Left sidebar metric lines
      { tag: 'line', attrs: { x1: 14, y1: 20, x2: 19, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 24, x2: 19, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 28, x2: 19, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 36, x2: 19, y2: 36 }, role: 'stroke' },
      // Center map lines & line chart
      { tag: 'path', attrs: { d: 'M21 21 L29 21 L35 28 L39 28' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 16, x2: 28, y2: 31 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 39 L27 35 L31 37 L37 33' }, role: 'stroke' },
      // Right top dial & right bottom bars
      { tag: 'path', attrs: { d: 'M42 26 A4 4 0 0 1 50 26' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 26, x2: 48.5, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 39, x2: 42, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 39, x2: 45, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 39, x2: 48, y2: 37 }, role: 'stroke' },
    ],
  },
];
