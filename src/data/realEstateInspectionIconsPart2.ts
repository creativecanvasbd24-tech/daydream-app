import { IconDefinition } from '../types/icon';

export const REAL_ESTATE_INSPECTION_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'comparable-chart',
    index: 21,
    name: 'Comparable Chart',
    category: 'Valuation, Permits & Handover',
    keywords: ['comparable chart', 'comps', 'market value', 'bar chart', 'houses'],
    fixSummary: 'Stripped tile backdrop and aligned 3 comparative bar columns topped with house icons inside clean L-axes.',
    primitives: [
      { tag: 'polyline', attrs: { points: '12,13 12,50 52,50' }, role: 'stroke' },
      // Bar 1 (medium)
      { tag: 'rect', attrs: { x: 16, y: 37, width: 8, height: 9 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,27 15,31.5 25,31.5' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16.5, y: 31.5, width: 7, height: 4.5 }, role: 'surface' },
      // Bar 2 (tallest)
      { tag: 'rect', attrs: { x: 28, y: 27, width: 8, height: 19 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,16 26.5,21 37.5,21' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28.5, y: 21, width: 7, height: 5 }, role: 'surface' },
      // Bar 3 (short-medium)
      { tag: 'rect', attrs: { x: 40, y: 39, width: 8, height: 7 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '44,29 39,33.5 49,33.5' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 33.5, width: 7, height: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'measurement-plan',
    index: 22,
    name: 'Measurement Plan',
    category: 'Surveying & Floorplans',
    keywords: ['floorplan', 'measurement', 'tape measure', 'ruler', 'blueprint'],
    fixSummary: 'Stripped tile backdrop and aligned subdivided floorplan drawing with vertical/horizontal scale rulers and coiled tape measure.',
    primitives: [
      // Vertical ruler left
      { tag: 'rect', attrs: { x: 11, y: 12, width: 6, height: 32, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 17, x2: 17, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 17, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 27, x2: 17, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 17, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 17, y2: 37 }, role: 'stroke' },
      // Horizontal ruler bottom
      { tag: 'rect', attrs: { x: 19, y: 46, width: 29, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 46, x2: 24, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 46, x2: 29, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 46, x2: 34, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 46, x2: 39, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 46, x2: 44, y2: 49 }, role: 'stroke' },
      // Floorplan sheet
      { tag: 'rect', attrs: { x: 21, y: 13, width: 29, height: 26, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '31,13 31,26 21,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,13 40,26 50,26' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 26, x2: 35, y2: 39 }, role: 'stroke' },
      // Tape measure body bottom-right
      { tag: 'circle', attrs: { cx: 46, cy: 38, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 38, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'dimension-sketch',
    index: 23,
    name: 'Dimension Sketch',
    category: 'Surveying & Floorplans',
    keywords: ['dimension sketch', 'room size', 'floorplan', 'measurements', 'area'],
    fixSummary: 'Converted "25 / 25 / 240" rotated dimension text into crisp architectural dimension bars, tick arrows, and door swing arc.',
    primitives: [
      // Room walls with doorway gap bottom-right
      { tag: 'rect', attrs: { x: 19, y: 19, width: 26, height: 26 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 30, x2: 45, y2: 30 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 45 A5 5 0 0 1 37 40' }, role: 'stroke' },
      // Top horizontal dimension arrow + bar
      { tag: 'line', attrs: { x1: 19, y1: 12, x2: 19, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 12, x2: 45, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 14, x2: 28, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 14, x2: 44, y2: 14 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29.5, y: 12.5, width: 5, height: 3, rx: 0.6 }, role: 'accent' },
      // Left vertical dimension arrow + bar
      { tag: 'line', attrs: { x1: 11, y1: 19, x2: 16, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 45, x2: 16, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 20, x2: 13.5, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 36, x2: 13.5, y2: 44 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 12, y: 29.5, width: 3, height: 5, rx: 0.6 }, role: 'accent' },
      // Right vertical dimension arrow + bar
      { tag: 'line', attrs: { x1: 48, y1: 19, x2: 53, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 45, x2: 53, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50.5, y1: 20, x2: 50.5, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50.5, y1: 36, x2: 50.5, y2: 44 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 49, y: 29.5, width: 3, height: 5, rx: 0.6 }, role: 'accent' },
    ],
  },
  {
    id: 'condition-rating',
    index: 24,
    name: 'Condition Rating',
    category: 'MEP & Defect Diagnostics',
    keywords: ['condition rating', 'grade', 'scorecard', 'checklist', 'quality'],
    fixSummary: 'Converted "A / B / C / D" font letters into graduated geometric rating bars paired with checkmarks and checked grade boxes.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 40, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'accent' },
      // Tier 1
      { tag: 'polyline', attrs: { points: '19,23 20.5,24.5 23,21.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25.5, y: 21.5, width: 11, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 20.5, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      // Tier 2
      { tag: 'polyline', attrs: { points: '19,30 20.5,31.5 23,28.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25.5, y: 28.5, width: 9, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 27.5, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      // Tier 3
      { tag: 'polyline', attrs: { points: '19,37 20.5,38.5 23,35.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25.5, y: 35.5, width: 7, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 34.5, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      // Tier 4
      { tag: 'polyline', attrs: { points: '19,44 20.5,45.5 23,42.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25.5, y: 42.5, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 41.5, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'energy-certificate',
    index: 25,
    name: 'Energy Certificate',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['epc', 'energy certificate', 'rating', 'efficiency', 'building performance'],
    fixSummary: 'Stripped tile backdrop, fixed skipped "F" tier in source "A-E,G" chart, and converted energy rating chevrons to pure stepped vector bars.',
    primitives: [
      // House badge top-right
      { tag: 'polygon', attrs: { points: '44,12 35,19.5 53,19.5' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37.5, y: 19.5, width: 13, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 23, width: 4, height: 5.5 }, role: 'surface' },
      // 7 stepped EPC chevron bars (A through G)
      { tag: 'polygon', attrs: { points: '11,13 21,13 23,15 21,17 11,17' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,19 24,19 26,21 24,23 11,23' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,25 27,25 29,27 27,29 11,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '11,31 31,31 33,33 31,35 11,35' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '11,37 35,37 37,39 35,41 11,41' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,43 39,43 41,45 39,47 11,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '11,49 44,49 46,51 44,53 11,53' }, role: 'accent' },
    ],
  },
  {
    id: 'appraisal-stamp',
    index: 26,
    name: 'Appraisal Stamp',
    category: 'Valuation, Permits & Handover',
    keywords: ['appraisal', 'approved stamp', 'certified', 'valuation', 'seal'],
    fixSummary: 'Stripped tile backdrop and converted tilted "APPRAISED" stamp font text into crisp geometric rubber-stamp frame and bar seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 11 L40 11 L47 18 L47 52 L16 52 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,11 40,18 47,18' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 19, x2: 35, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 24, x2: 41, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 42, x2: 39, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 47, x2: 33, y2: 47 }, role: 'stroke' },
      // Tilted stamp frame
      { tag: 'rect', attrs: { x: 12, y: 26, width: 39, height: 12, rx: 1.5, transform: 'rotate(-14 31.5 32)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 29, width: 33, height: 6, rx: 0.8, transform: 'rotate(-14 31.5 32)' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 44, y2: 29 }, role: 'stroke' },
    ],
  },
  {
    id: 'building-age-record',
    index: 27,
    name: 'Building Age Record',
    category: 'Valuation, Permits & Handover',
    keywords: ['building age', 'history', 'scroll', 'year built', 'archive'],
    fixSummary: 'Stripped tile backdrop and converted "DATE / 1900" scroll font text into pure geometric header bar, year block, and rolled scroll curls.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 15 L47 15 L47 45 L17 45 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 11, width: 31, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 45, width: 31, height: 6, rx: 3 }, role: 'accent' },
      // Geometric date & year blocks replacing "DATE / 1900"
      { tag: 'line', attrs: { x1: 23, y1: 23, x2: 41, y2: 23 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 28, width: 18, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 39, x2: 42, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'renovation-estimate',
    index: 28,
    name: 'Renovation Estimate',
    category: 'Valuation, Permits & Handover',
    keywords: ['renovation estimate', 'cost sheet', 'budget', 'remodel', 'quote'],
    fixSummary: 'Converted "COST" label into geometric summary cost pill alongside itemized estimate table and vertical pencil.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 11 L37 11 L44 18 L44 52 L13 52 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '37,11 37,18 44,18' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 18, x2: 31, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 22, x2: 37, y2: 22 }, role: 'stroke' },
      // Cost table grid
      { tag: 'rect', attrs: { x: 17, y: 26, width: 23, height: 13 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 26, x2: 27, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 30.5, x2: 40, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 40, y2: 35 }, role: 'stroke' },
      // Cost summary pill replacing "COST"
      { tag: 'rect', attrs: { x: 17, y: 43, width: 9, height: 3.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 43, width: 11, height: 3.5, rx: 1.5 }, role: 'accent' },
      // Vertical pencil right
      { tag: 'rect', attrs: { x: 48, y: 17, width: 4.5, height: 26, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '48,43 52.5,43 50.25,50' }, role: 'surface' },
    ],
  },
  {
    id: 'defect-photo-board',
    index: 29,
    name: 'Defect Photo Board',
    category: 'MEP & Defect Diagnostics',
    keywords: ['defect board', 'photo evidence', 'cracks', 'snagging', 'pinboard'],
    fixSummary: 'Stripped tile backdrop, removed tiny garbled top-right photo text, and aligned 4 pinned inspection photos showing roof & crack defects.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 2 }, role: 'accent' },
      // 4 pinned evidence photos
      { tag: 'rect', attrs: { x: 15, y: 16, width: 14, height: 14, rx: 0.8, transform: 'rotate(-6 22 23)' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '18,24 22,19 26,23' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 34, y: 15, width: 14, height: 14, rx: 0.8, transform: 'rotate(8 41 22)' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 24.5, x2: 43, y2: 24.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 34, width: 14, height: 14, rx: 0.8, transform: 'rotate(5 23 41)' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '20,38 23,41 21,44' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 34, y: 34, width: 14, height: 14, rx: 0.8, transform: 'rotate(-7 41 41)' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '39,37 42,41 40,45' }, role: 'stroke' },
    ],
  },
  {
    id: 'inspection-access-key',
    index: 30,
    name: 'Inspection Access Key',
    category: 'Valuation, Permits & Handover',
    keywords: ['access key', 'house key', 'keyring', 'key tag', 'entry'],
    fixSummary: 'Stripped tile backdrop and converted "KEY" tag font text into clean tag indicator lines paired with house-head key on ring.',
    primitives: [
      { tag: 'circle', attrs: { cx: 31, cy: 19, r: 6.5 }, role: 'surface' },
      // House-shaped key angled bottom-left
      { tag: 'polygon', attrs: { points: '21,25 32,20 35,31 24,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '22,34 26,38 16,51 12,48 15,43 17,45 19,42 17,40' }, role: 'accent' },
      // Rectangular key fob tag angled bottom-right
      { tag: 'rect', attrs: { x: 34, y: 24, width: 12, height: 22, rx: 2, transform: 'rotate(-22 40 35)' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37, cy: 26, r: 1.3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38, y1: 32, x2: 42, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'roof-moisture-sensor',
    index: 31,
    name: 'Roof Moisture Sensor',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['roof sensor', 'moisture detector', 'wireless', 'shingle', 'leak'],
    fixSummary: 'Stripped tile backdrop and centered wireless roof moisture pod seated on corrugated roof tiles with upward signal waves.',
    primitives: [
      // Corrugated roof section
      { tag: 'polygon', attrs: { points: '12,39 29,29 52,37 35,49' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 43 L35 52 L52 40' }, role: 'stroke' },
      // Sensor unit
      { tag: 'rect', attrs: { x: 25, y: 25, width: 14, height: 13, rx: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 28 C30 31 29.5 32.5 29.5 33.8 C29.5 35.2 30.6 36 32 36 C33.4 36 34.5 35.2 34.5 33.8 C34.5 32.5 34 31 32 28 Z' }, role: 'accent' },
      // Wireless signal arcs above sensor
      { tag: 'path', attrs: { d: 'M25 20 A9 9 0 0 1 39 20' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 16 A14 14 0 0 1 43 16' }, role: 'stroke' },
    ],
  },
  {
    id: 'damp-proof-meter',
    index: 32,
    name: 'Damp Proof Meter',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['damp meter', 'puddle', 'moisture test', 'rising damp', 'wall'],
    fixSummary: 'Stripped tile backdrop and centered bar-graph dampness meter with twin top contact pins over floor puddle.',
    primitives: [
      // Floor damp puddle
      { tag: 'ellipse', attrs: { cx: 32, cy: 49, rx: 19, ry: 4 }, role: 'accent' },
      // Pins
      { tag: 'rect', attrs: { x: 25.5, y: 11, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35.5, y: 11, width: 3, height: 6 }, role: 'surface' },
      // Meter body
      { tag: 'rect', attrs: { x: 21, y: 17, width: 22, height: 31, rx: 3 }, role: 'accent' },
      // Bar graph screen
      { tag: 'rect', attrs: { x: 25, y: 21, width: 14, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 30, x2: 28, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 32, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 30, x2: 36, y2: 23 }, role: 'stroke' },
      // Control buttons
      { tag: 'circle', attrs: { cx: 28, cy: 36, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 36, r: 1.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 40, width: 6, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'ventilation-flow-meter',
    index: 33,
    name: 'Ventilation Flow Meter',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['anemometer', 'airflow', 'hvac', 'ventilation', 'louvers'],
    fixSummary: 'Stripped tile backdrop and built symmetrical vane anemometer impeller beneath louvered HVAC register grille.',
    primitives: [
      // HVAC vent register
      { tag: 'rect', attrs: { x: 14, y: 12, width: 36, height: 16, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 15, width: 30, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 18, x2: 45, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 22, x2: 45, y2: 22 }, role: 'stroke' },
      // Circular vane anemometer head & handle
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 8.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 2 }, role: 'accent' },
      // 4 symmetrical fan blades
      { tag: 'path', attrs: { d: 'M32 37 C29 33 31 30 34 32 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 39 C38 36 41 38 39 41 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 41 C35 45 33 48 30 46 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 39 C26 42 23 40 25 37 Z' }, role: 'accent' },
      // Upward airflow arrows
      { tag: 'line', attrs: { x1: 26, y1: 24, x2: 26, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 24, x2: 38, y2: 29 }, role: 'stroke' },
    ],
  },
  {
    id: 'insulation-gauge',
    index: 34,
    name: 'Insulation Gauge',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['insulation', 'r-value', 'thermal wall', 'dial gauge', 'cavity'],
    fixSummary: 'Stripped tile backdrop, smoothed irregular wall-cavity insulation zigzags into symmetrical chevron pattern, and centered thermal dial.',
    primitives: [
      // Insulated wall cavity left
      { tag: 'rect', attrs: { x: 12, y: 12, width: 10, height: 40 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '13,14 21,18 13,22 21,26 13,30 21,34 13,38 21,42 13,46 21,50' }, role: 'stroke' },
      // Wall bracket & circular dial gauge
      { tag: 'rect', attrs: { x: 22, y: 17, width: 28, height: 30, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37, cy: 32, r: 11.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 32, r: 8.5 }, role: 'surface' },
      // Gauge ticks & needle
      { tag: 'line', attrs: { x1: 37, y1: 24, x2: 37, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 32, x2: 43, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 32, x2: 31, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 32, x2: 42.5, y2: 27.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 32, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'rect', attrs: { x: 33, y: 37, width: 8, height: 2.5, rx: 0.6 }, role: 'accent' },
    ],
  },
  {
    id: 'handover-checklist',
    index: 35,
    name: 'Handover Checklist',
    category: 'Valuation, Permits & Handover',
    keywords: ['handover', 'closing', 'keys', 'signature', 'settlement'],
    fixSummary: 'Stripped tile backdrop and converted cursive "Sign" raster text into clean vector signature line beside property handover key.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 11 L38 11 L45 18 L45 52 L14 52 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '38,11 38,18 45,18' }, role: 'accent' },
      // Document lines
      { tag: 'line', attrs: { x1: 19, y1: 18, x2: 33, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 24, x2: 38, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 30, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 36, x2: 29, y2: 36 }, role: 'stroke' },
      // Signature scribble & line
      { tag: 'path', attrs: { d: 'M18 45 C20 42 22 47 25 44 C27 42 28 46 31 45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 48, x2: 34, y2: 48 }, role: 'stroke' },
      // Keyring & angled key right
      { tag: 'circle', attrs: { cx: 45, cy: 33, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 36, r: 4 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,39 42,42 33,51 30,48 33,44 35,46' }, role: 'accent' },
    ],
  },
  {
    id: 'building-permit',
    index: 36,
    name: 'Building Permit',
    category: 'Valuation, Permits & Handover',
    keywords: ['building permit', 'municipal', 'fee', 'code compliance', 'folder'],
    fixSummary: 'Stripped tile backdrop and converted "$" coin glyph inside permit seal into pure geometric dollar path on permit folder.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 22 L24 22 L27 26 L52 26 L52 49 C52 51 51 52 49 52 L15 52 C13 52 12 51 12 49 Z' }, role: 'accent' },
      // Emerging permit document
      { tag: 'path', attrs: { d: 'M18 11 L41 11 L47 17 L47 26 L18 26 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,17 47,17' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,14 34,18.5 44,18.5' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35.5, y: 18.5, width: 7, height: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 17, x2: 31, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 21, x2: 31, y2: 21 }, role: 'stroke' },
      // Circular fee seal on folder bottom-right
      { tag: 'circle', attrs: { cx: 38, cy: 39, r: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 39, r: 6.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40 36.5 C40 35 36 35 36 37 C36 39 40 39 40 41 C40 43 36 43 36 41.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 34.5, x2: 38, y2: 43.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'structural-beam',
    index: 37,
    name: 'Structural Beam',
    category: 'Structural & Roof',
    keywords: ['i-beam', 'steel girder', 'structural', 'inspection', 'magnifier'],
    fixSummary: 'Stripped tile backdrop and aligned isometric steel I-beam girder with foreground inspection magnifying glass.',
    primitives: [
      // Isometric steel I-beam
      { tag: 'polygon', attrs: { points: '12,24 38,12 50,18 24,30' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,24 24,30 24,35 19,32 19,44 24,46 24,51 12,45 12,40 16,42 16,30 12,28' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '24,30 50,18 50,22 24,35' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '24,35 45,25 45,38 24,46' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,46 50,34 50,39 24,51' }, role: 'accent' },
      // Inspection magnifying glass
      { tag: 'circle', attrs: { cx: 35, cy: 34, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 34, r: 6.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 41, x2: 51, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'site-photo-scale',
    index: 38,
    name: 'Site Photo Scale',
    category: 'Surveying & Floorplans',
    keywords: ['photo scale', 'l-scale', 'forensic ruler', 'reference', 'crime scene'],
    fixSummary: 'Stripped tile backdrop and constructed clean L-shaped forensic site photo scale ruler with alternating scale marks and corner target.',
    primitives: [
      { tag: 'polygon', attrs: { points: '14,12 24,12 24,42 52,42 52,52 14,52' }, role: 'accent' },
      // Corner registration crosshair target
      { tag: 'circle', attrs: { cx: 19, cy: 47, r: 3.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15.5, y1: 47, x2: 22.5, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 43.5, x2: 19, y2: 50.5 }, role: 'stroke' },
      // Vertical ticks
      { tag: 'line', attrs: { x1: 20, y1: 16, x2: 24, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 21, x2: 24, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 26, x2: 24, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 31, x2: 24, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 24, y2: 36 }, role: 'stroke' },
      // Horizontal ticks
      { tag: 'line', attrs: { x1: 28, y1: 48, x2: 28, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 48, x2: 33, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 48, x2: 38, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 48, x2: 43, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 48, x2: 48, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'survey-tripod',
    index: 39,
    name: 'Survey Tripod',
    category: 'Surveying & Floorplans',
    keywords: ['theodolite', 'total station', 'survey tripod', 'optics', 'level'],
    fixSummary: 'Stripped tile backdrop and centered total-station theodolite optics head atop symmetrical three-legged telescoping survey tripod.',
    primitives: [
      // Theodolite telescope & yoke
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 19.5, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 17, width: 3, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 17, width: 3, height: 5, rx: 0.8 }, role: 'surface' },
      // Tripod mounting head
      { tag: 'rect', attrs: { x: 24, y: 27, width: 16, height: 4, rx: 1 }, role: 'surface' },
      // 3 Tripod legs
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 20, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 32, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 31, x2: 44, y2: 52 }, role: 'stroke' },
      // Leg joint collars
      { tag: 'circle', attrs: { cx: 23.5, cy: 41.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 42, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 41.5, r: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'valuation-calculator',
    index: 40,
    name: 'Valuation Calculator',
    category: 'Valuation, Permits & Handover',
    keywords: ['calculator', 'appraisal math', 'mortgage', 'valuation', 'estimate'],
    fixSummary: 'Stripped tile backdrop and converted "12345" and keypad numerals into clean geometric LCD readout bars and uniform 4×4 keypad grid.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 11, width: 34, height: 42, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 15, width: 26, height: 9, rx: 1 }, role: 'surface' },
      // Clean geometric LCD bars replacing "12345"
      { tag: 'line', attrs: { x1: 28, y1: 19.5, x2: 42, y2: 19.5 }, role: 'stroke' },
      // Uniform 4x4 keypad grid
      { tag: 'rect', attrs: { x: 19, y: 27, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 27, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 27, width: 5, height: 4, rx: 0.8 }, role: 'surface' },

      { tag: 'rect', attrs: { x: 19, y: 33.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 33.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 33.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 33.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },

      { tag: 'rect', attrs: { x: 19, y: 40, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 40, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 40, width: 5, height: 4, rx: 0.8 }, role: 'surface' },

      { tag: 'rect', attrs: { x: 19, y: 46.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 46.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 46.5, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      // Tall equals/plus key right
      { tag: 'rect', attrs: { x: 40, y: 40, width: 5, height: 10.5, rx: 0.8 }, role: 'surface' },
    ],
  },
];
