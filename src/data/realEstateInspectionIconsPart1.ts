import { IconDefinition } from '../types/icon';

export const REAL_ESTATE_INSPECTION_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'inspection-clipboard',
    index: 1,
    name: 'Inspection Clipboard',
    category: 'MEP & Defect Diagnostics',
    keywords: ['inspection', 'clipboard', 'checklist', 'home', 'audit'],
    fixSummary: 'Stripped light-gray tile backdrop and centered home inspection clipboard with crisp house emblem and 3 checked report rows.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 14, width: 34, height: 40, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 28, height: 33, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 12.5, r: 1 }, role: 'surface' },
      // House mark at top
      { tag: 'polygon', attrs: { points: '32,20 26,25 38,25' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 25, width: 9, height: 5.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30.8, y: 27.2, width: 2.4, height: 3.3 }, role: 'accent' },
      // Check rows
      { tag: 'polyline', attrs: { points: '22,35 23.5,36.5 26,33.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 35, x2: 42, y2: 35 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,40.5 23.5,42 26,39' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 40.5, x2: 42, y2: 40.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,46 23.5,47.5 26,44.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 46, x2: 40, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'crack-gauge',
    index: 2,
    name: 'Crack Gauge',
    category: 'Structural & Roof',
    keywords: ['crack gauge', 'fracture', 'structural', 'ruler', 'wall crack'],
    fixSummary: 'Stripped tile backdrop, pulled jagged crack paths safely inside 64×64 margin, and aligned vertical millimeter crack-width gauge.',
    primitives: [
      // Main diagonal wall crack & branch
      { tag: 'polyline', attrs: { points: '14,52 19,44 17,39 24,33 23,28 29,22' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,35 18,28 20,22 16,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,28 43,23 44,17 49,12' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36,33 44,36 47,42' }, role: 'stroke' },
      // Vertical ruler gauge center
      { tag: 'rect', attrs: { x: 28, y: 11, width: 8, height: 42, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 14.5, r: 1.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 49.5, r: 1.3 }, role: 'accent' },
      // Graduations
      { tag: 'line', attrs: { x1: 28, y1: 20, x2: 32, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 24, x2: 31, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 28, x2: 32.5, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 31, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 36, x2: 32.5, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 31, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 44, x2: 32, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'laser-distance-meter',
    index: 3,
    name: 'Laser Distance Meter',
    category: 'Surveying & Floorplans',
    keywords: ['laser meter', 'distance', 'rangefinder', 'measure', 'survey'],
    fixSummary: 'Stripped tile backdrop, eliminated clipped corner target noise, and centered angled laser rangefinder with dashed beam and target dot.',
    primitives: [
      {
        tag: 'polygon',
        attrs: { points: '12,42 30,22 39,30 21,50' },
        role: 'accent',
      },
      {
        tag: 'polygon',
        attrs: { points: '25,31 30,26 35,30 30,35' },
        role: 'surface',
      },
      { tag: 'line', attrs: { x1: 18, y1: 40, x2: 23, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 37, x2: 26, y2: 42 }, role: 'stroke' },
      // Dashed laser beam
      { tag: 'line', attrs: { x1: 36, y1: 24, x2: 49, y2: 14, 'stroke-dasharray': '3 2.5' }, role: 'stroke' },
      // Clean target reticle top-right
      { tag: 'circle', attrs: { cx: 51, cy: 12.5, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 51, cy: 12.5, r: 1.3 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'moisture-meter',
    index: 4,
    name: 'Moisture Meter',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['moisture meter', 'pin probe', 'humidity', 'damp', 'water'],
    fixSummary: 'Stripped tile backdrop and converted "00" LCD raster digits into crisp geometric segment blocks with twin top test pins.',
    primitives: [
      // Twin top metal test pins
      { tag: 'polygon', attrs: { points: '24,10 26.5,10 27.5,16 23,16' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '37.5,10 40,10 41,16 36.5,16' }, role: 'surface' },
      // Meter body
      { tag: 'path', attrs: { d: 'M19 16 L45 16 L45 38 C45 48 41 53 32 53 C23 53 19 48 19 38 Z' }, role: 'accent' },
      // LCD readout screen
      { tag: 'rect', attrs: { x: 23, y: 20, width: 18, height: 11, rx: 1.2 }, role: 'surface' },
      // Geometric "00" readout bars
      { tag: 'rect', attrs: { x: 26, y: 22.5, width: 4.5, height: 6, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 22.5, width: 4.5, height: 6, rx: 0.8 }, role: 'surface' },
      // Control buttons
      { tag: 'rect', attrs: { x: 24, y: 34.5, width: 6, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 34.5, width: 6, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27.5, y: 42.5, width: 9, height: 5, rx: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'thermal-camera',
    index: 5,
    name: 'Thermal Camera',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['thermal camera', 'infrared', 'heat loss', 'flir', 'thermography'],
    fixSummary: 'Stripped tile backdrop and centered pistol-grip thermal imager displaying infrared house outline and keypad buttons.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 26, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 37, width: 10, height: 16, rx: 2.5 }, role: 'accent' },
      // Screen
      { tag: 'rect', attrs: { x: 20, y: 14.5, width: 24, height: 14, rx: 1.5 }, role: 'surface' },
      // House silhouette inside thermal view
      { tag: 'polygon', attrs: { points: '32,17 26,22 38,22' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 22, width: 9, height: 5 }, role: 'accent' },
      // Keypad buttons below screen
      { tag: 'rect', attrs: { x: 24, y: 31, width: 4, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 4, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 31, width: 4, height: 3, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'wall-stud-finder',
    index: 6,
    name: 'Wall Stud Finder',
    category: 'Structural & Roof',
    keywords: ['stud finder', 'wall scanner', 'beam', 'sensor', 'drywall'],
    fixSummary: 'Stripped tile backdrop, bounded vertical stud column safely inside viewBox, and symmetrized left/right radar detection waves.',
    primitives: [
      // Vertical stud channel behind scanner
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 44 }, role: 'surface' },
      // Handheld stud scanner
      { tag: 'rect', attrs: { x: 22, y: 15, width: 20, height: 35, rx: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 18.5, width: 12, height: 7.5, rx: 1 }, role: 'surface' },
      // Signal arcs on mini screen
      { tag: 'path', attrs: { d: 'M29.5 23.5 A4 4 0 0 1 34.5 23.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 24.5, r: 1 }, role: 'solid', noStroke: true },
      // Thumb grip button
      { tag: 'rect', attrs: { x: 30, y: 31, width: 4, height: 7, rx: 2 }, role: 'surface' },
      // Side detection waves
      { tag: 'path', attrs: { d: 'M17 27 A7 7 0 0 0 17 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M13 24 A11 11 0 0 0 13 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 27 A7 7 0 0 1 47 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 24 A11 11 0 0 1 51 40' }, role: 'stroke' },
    ],
  },
  {
    id: 'roof-ladder',
    index: 7,
    name: 'Roof Ladder',
    category: 'Structural & Roof',
    keywords: ['roof ladder', 'attic', 'gable', 'access', 'inspection'],
    fixSummary: 'Stripped tile backdrop and pulled pitched gable roof safely inside margins with centered access ladder.',
    primitives: [
      // Gable shadow backdrop
      { tag: 'polygon', attrs: { points: '14,27 32,14 50,27 50,51 14,51' }, role: 'surface' },
      // Pitched roof rafters
      { tag: 'polyline', attrs: { points: '10,30 32,13 54,30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 51, x2: 53, y2: 51 }, role: 'stroke' },
      // Tilted roof access ladder
      { tag: 'line', attrs: { x1: 23, y1: 51, x2: 28, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 51, x2: 40, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.3, y1: 27, x2: 39.3, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.3, y1: 32.5, x2: 38.3, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.3, y1: 38, x2: 37.3, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.3, y1: 43.5, x2: 36.3, y2: 43.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'roof-tile-sample',
    index: 8,
    name: 'Roof Tile Sample',
    category: 'Structural & Roof',
    keywords: ['roof tile', 'shingle', 'clay tile', 'roofing', 'sample'],
    fixSummary: 'Stripped tile backdrop, removed noisy raster grain stippling, and rebuilt symmetrical curved S-profile roofing tile stack.',
    primitives: [
      // Left back tile
      { tag: 'path', attrs: { d: 'M12 18 C16 16 19 20 23 18 L23 42 C19 44 16 40 12 42 Z' }, role: 'accent' },
      // Right back tile
      { tag: 'path', attrs: { d: 'M41 18 C45 16 48 20 52 18 L52 42 C48 44 45 40 41 42 Z' }, role: 'accent' },
      // Upper center overlapping tile
      { tag: 'path', attrs: { d: 'M24 14 C28 12 36 16 40 14 L40 34 C36 36 28 32 24 34 Z' }, role: 'surface' },
      // Lower foreground sample tile
      { tag: 'path', attrs: { d: 'M23 30 C27 28 37 32 41 30 L41 50 C37 52 27 48 23 50 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 1.2 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'foundation-probe',
    index: 9,
    name: 'Foundation Probe',
    category: 'Structural & Roof',
    keywords: ['foundation probe', 'soil auger', 'penetrometer', 'geotechnical', 'footing'],
    fixSummary: 'Stripped tile backdrop and centered T-handle soil penetrometer probing layered ground strata.',
    primitives: [
      // Ground soil layer
      { tag: 'rect', attrs: { x: 11, y: 37, width: 42, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 43 C20 40 28 45 36 42 C43 40 48 44 53 42' }, role: 'stroke' },
      // T-handle & shaft
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 4, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 16, width: 5, height: 34 }, role: 'surface' },
      // Auger helical wings & tip
      { tag: 'line', attrs: { x1: 24, y1: 45, x2: 40, y2: 45 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '29.5,50 34.5,50 32,54' }, role: 'accent' },
    ],
  },
  {
    id: 'drainage-camera',
    index: 10,
    name: 'Drainage Camera',
    category: 'MEP & Defect Diagnostics',
    keywords: ['drainage camera', 'pipe scope', 'sewer', 'push rod', 'plumbing'],
    fixSummary: 'Stripped tile backdrop and balanced coiled push-rod reel, monitor screen, and waterproof camera probe.',
    primitives: [
      // Coiled cable reel
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 4 }, role: 'accent' },
      // Monitor screen top-right
      { tag: 'path', attrs: { d: 'M24 22 C24 16 28 15 35 15' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 13, width: 17, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 15.5, width: 11, height: 7, rx: 0.8 }, role: 'surface' },
      // Push cable & probe bottom-right
      { tag: 'path', attrs: { d: 'M24 50 L43 50' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43, y: 47.5, width: 9, height: 5, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 50, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'electrical-tester',
    index: 11,
    name: 'Electrical Tester',
    category: 'MEP & Defect Diagnostics',
    keywords: ['electrical tester', 'multimeter', 'voltage', 'circuit', 'panel'],
    fixSummary: 'Stripped tile backdrop and centered digital multimeter with LCD display, rotary dial, and twin probe leads.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 14, width: 24, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 18, width: 16, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 28.5, width: 3.5, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28.5, y: 28.5, width: 3.5, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21.5, y1: 38.5, x2: 26.5, y2: 33.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 44, r: 1.6 }, role: 'surface' },
      // Probe leads & pens right
      { tag: 'path', attrs: { d: 'M21 48 C21 53 38 54 44 46 L44 31' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 48 C27 51 50 52 50 44 L50 31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42.5, y: 21, width: 3, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48.5, y: 21, width: 3, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 15, x2: 44, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 15, x2: 50, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'plumbing-scope',
    index: 12,
    name: 'Plumbing Scope',
    category: 'MEP & Defect Diagnostics',
    keywords: ['plumbing scope', 'borescope', 'p-trap', 'endoscope', 'pipe'],
    fixSummary: 'Stripped tile backdrop and aligned U-bend plumbing trap with flexible borescope probe feeding through pipe.',
    primitives: [
      // P-trap pipe
      { tag: 'rect', attrs: { x: 11, y: 15, width: 10, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M13 18.5 L13 36 C13 44 19 49 26 49 C33 49 39 44 39 36 L39 32 L33 32 L33 36 C33 40 30 43 26 43 C22 43 19 40 19 36 L19 18.5 Z' }, role: 'accent' },
      // Flexible borescope cable & camera tip
      { tag: 'path', attrs: { d: 'M16 18.5 L16 36 C16 42 20.5 46 26 46 C31.5 46 36 42 36 36 L36 27 C36 20 40 17 45 17 C50 17 51 22 51 29 L51 40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 48.5, y: 40, width: 5, height: 9, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 51, cy: 46, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'window-seal-tester',
    index: 13,
    name: 'Window Seal Tester',
    category: 'Moisture, Thermal & HVAC',
    keywords: ['window seal', 'glazing', 'draft', 'weatherstrip', 'probe'],
    fixSummary: 'Stripped tile backdrop and aligned framed window glazing pane with handheld seal-gap feeler gauge.',
    primitives: [
      // Window frame
      { tag: 'rect', attrs: { x: 12, y: 12, width: 32, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '17,12 17,39 44,39' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 44, x2: 47, y2: 44 }, role: 'stroke' },
      // Glass reflection ticks
      { tag: 'line', attrs: { x1: 23, y1: 26, x2: 33, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 26, x2: 36, y2: 19 }, role: 'stroke' },
      // Feeler probe tool bottom-right
      { tag: 'polygon', attrs: { points: '31,34 40,39 38,42 30,36' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,38 53,50 49,54 37,41' }, role: 'accent' },
    ],
  },
  {
    id: 'door-alignment-gauge',
    index: 14,
    name: 'Door Alignment Gauge',
    category: 'Structural & Roof',
    keywords: ['door alignment', 'plumb', 'frame', 'latch', 'carpentry'],
    fixSummary: 'Stripped tile backdrop and centered ajar door panel inside jamb frame with alignment latch gauge.',
    primitives: [
      { tag: 'line', attrs: { x1: 10, y1: 52, x2: 54, y2: 52 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 12, width: 28, height: 40 }, role: 'surface' },
      // Slightly angled door panel
      { tag: 'polygon', attrs: { points: '19,15 39,12 39,52 19,52' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 33, r: 1.5 }, role: 'surface' },
      // Latch alignment gauge right
      { tag: 'rect', attrs: { x: 42, y: 29, width: 6, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 31.5, width: 2, height: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'floor-level-laser',
    index: 15,
    name: 'Floor Level Laser',
    category: 'Surveying & Floorplans',
    keywords: ['floor laser', 'spirit level', 'self-leveling', 'flatness', 'line'],
    fixSummary: 'Stripped tile backdrop and centered self-leveling floor laser unit projecting crisp horizontal reference beam.',
    primitives: [
      { tag: 'line', attrs: { x1: 10, y1: 45, x2: 54, y2: 45 }, role: 'stroke' },
      // Laser unit housing
      { tag: 'path', attrs: { d: 'M14 28 C14 25 16 23 19 23 L26 23 C28 23 29 25 29 27 L30 39 L13 39 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 27, width: 7, height: 4, rx: 0.8 }, role: 'surface' },
      // Emitter turret & horizontal laser line
      { tag: 'rect', attrs: { x: 27, y: 28, width: 5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 54, y2: 31 }, role: 'stroke' },
      // Leveling base plate & feet
      { tag: 'rect', attrs: { x: 12, y: 39, width: 19, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 43, width: 3.5, height: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.5, y: 43, width: 3.5, height: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'elevation-drawing',
    index: 16,
    name: 'Elevation Drawing',
    category: 'Surveying & Floorplans',
    keywords: ['elevation', 'architectural', 'height', 'blueprint', 'facade'],
    fixSummary: 'Stripped tile backdrop and aligned house facade elevation with left ridge height, right eave height, and width dimension arrows.',
    primitives: [
      // House elevation
      { tag: 'line', attrs: { x1: 12, y1: 46, x2: 54, y2: 46 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 17, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,29 32,14 47,29' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 29, width: 24, height: 17 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 34, width: 6, height: 12 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 33, width: 6, height: 5 }, role: 'accent' },
      // Ridge height dimension left
      { tag: 'line', attrs: { x1: 13, y1: 14, x2: 28, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 15, x2: 15, y2: 45 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13,17.5 15,15 17,17.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13,42.5 15,45 17,42.5' }, role: 'stroke' },
      // Eave height dimension right
      { tag: 'line', attrs: { x1: 46, y1: 30, x2: 53, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 31, x2: 50, y2: 45 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '48,33.5 50,31 52,33.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '48,42.5 50,45 52,42.5' }, role: 'stroke' },
      // Bottom width arrow
      { tag: 'line', attrs: { x1: 21, y1: 51, x2: 43, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 48, x2: 20, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 48, x2: 44, y2: 53 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '24,49.5 21,51 24,52.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,49.5 43,51 40,52.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'boundary-marker',
    index: 17,
    name: 'Boundary Marker',
    category: 'Surveying & Floorplans',
    keywords: ['boundary marker', 'monument', 'property line', 'parcel', 'post'],
    fixSummary: 'Stripped tile backdrop and built 3D isometric property boundary monument pillar with embedded survey medallion.',
    primitives: [
      { tag: 'line', attrs: { x1: 11, y1: 46, x2: 24, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 46, x2: 53, y2: 46 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 49 C26 53 38 53 46 49' }, role: 'stroke' },
      // Isometric concrete monument pillar
      { tag: 'polygon', attrs: { points: '32,11 41,16 32,21 23,16' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '23,16 32,21 32,51 23,46' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,21 41,16 41,46 32,51' }, role: 'surface' },
      // Embedded survey crest
      { tag: 'circle', attrs: { cx: 27.5, cy: 28, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 28, r: 1.2 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'land-survey-peg',
    index: 18,
    name: 'Land Survey Peg',
    category: 'Surveying & Floorplans',
    keywords: ['survey peg', 'stake', 'ribbon', 'property pin', 'land'],
    fixSummary: 'Stripped tile backdrop and aligned pointed land survey stake driven into earth mound with fluttering surveyor flag ribbon.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 45 C20 43 27 47 32 45 C38 43 44 46 52 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 48 C28 51 36 51 42 48' }, role: 'stroke' },
      // Stake shaft & tapered tip
      { tag: 'polygon', attrs: { points: '30,12 36,12 36,41 33,52 30,41' }, role: 'surface' },
      // Flag ribbon tied on stake
      { tag: 'path', attrs: { d: 'M30 14 C27 18 25 26 25 35 L29 33 L30 22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 12, width: 8, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'cadastral-map',
    index: 19,
    name: 'Cadastral Map',
    category: 'Surveying & Floorplans',
    keywords: ['cadastral map', 'parcel', 'land plot', 'gis', 'lots'],
    fixSummary: 'Stripped any tile noise and converted "20/25/15" plot numerals & squiggles into crisp subdivided parcel polygons with survey plot markers.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 1.5 }, role: 'surface' },
      // Highlighted central parcel
      { tag: 'polygon', attrs: { points: '25,18 41,25 36,41 20,34' }, role: 'accent' },
      // Subdivision boundary lines
      { tag: 'line', attrs: { x1: 12, y1: 28, x2: 20, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 12, x2: 25, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 21, x2: 41, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 41, x2: 52, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 52, x2: 36, y2: 41 }, role: 'stroke' },
      // Survey node markers per lot
      { tag: 'circle', attrs: { cx: 19, cy: 19, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 43, cy: 17, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 30.5, cy: 29.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 44, r: 1.5 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 44, cy: 35, r: 1.5 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'valuation-report',
    index: 20,
    name: 'Valuation Report',
    category: 'Valuation, Permits & Handover',
    keywords: ['valuation report', 'appraisal', 'property value', 'folder', 'finance'],
    fixSummary: 'Stripped tile backdrop and converted "$" folder glyph into pure geometric dollar emblem on folder containing house valuation sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 22 L24 22 L27 26 L52 26 L52 49 C52 51 51 52 49 52 L15 52 C13 52 12 51 12 49 Z' }, role: 'accent' },
      // Emerging report sheet with house
      { tag: 'path', attrs: { d: 'M18 11 L41 11 L47 17 L47 26 L18 26 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,17 47,17' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27,13 21.5,18 32.5,18' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 18, width: 7, height: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 19, x2: 43, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 22.5, x2: 43, y2: 22.5 }, role: 'stroke' },
      // Pure vector "$" symbol on folder front
      { tag: 'path', attrs: { d: 'M35.5 34.5 C35.5 32.5 28.5 32.5 28.5 35.5 C28.5 38.5 35.5 38.5 35.5 41.5 C35.5 44.5 28.5 44.5 28.5 42' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 32, y2: 46 }, role: 'stroke' },
    ],
  },
];
