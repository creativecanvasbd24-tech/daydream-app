import { IconDefinition } from '../types/icon';

export const RECYCLING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'mixed-recycling-bin',
    index: 1,
    name: 'Mixed Recycling Bin',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['recycling bin', 'wheely bin', 'mixed waste', 'curbside', 'trash'],
    fixSummary: 'Replaced warped raster recycling loop with crisp symmetrical 3-arrow emblem centered on wheeled curbside bin.',
    primitives: [
      // Hinged lid & handle
      { tag: 'rect', attrs: { x: 24, y: 11, width: 16, height: 3, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 14, width: 32, height: 4.5, rx: 1.5 }, role: 'accent' },
      // Tapered wheeled bin body
      { tag: 'polygon', attrs: { points: '18,18.5 46,18.5 43,50 21,50' }, role: 'accent' },
      // Wheels
      { tag: 'circle', attrs: { cx: 21, cy: 50, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 50, r: 1.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 50, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 50, r: 1.3 }, role: 'accent' },
      // Symmetrical 3-arrow recycling badge
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 8.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '29,29.5 32,27.5 35,29.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37.5,33.5 36.5,37 33,36.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,37 26.5,36.5 27,33' }, role: 'stroke' },
    ],
  },
  {
    id: 'paper-recycling-container',
    index: 2,
    name: 'Paper Recycling Container',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['paper recycling', 'cardboard', 'documents', 'envelopes', 'bin'],
    fixSummary: 'Aligned top-loading paper recycling bin with protruding paper sheets, envelope, and crisp 3-arrow recycling emblem.',
    primitives: [
      // Protruding paper sheets & envelope
      { tag: 'polygon', attrs: { points: '18,22 16,14 27,12 29,22' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '16.5,14.5 22,19 27,12.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '29,22 33,11 45,14 42,22' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 16, x2: 41, y2: 17.5 }, role: 'stroke' },
      // Bin rim & body
      { tag: 'rect', attrs: { x: 14, y: 22, width: 36, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 26, width: 32, height: 24, rx: 1.5 }, role: 'surface' },
      // Clean recycling mark
      { tag: 'circle', attrs: { cx: 32, cy: 38, r: 8 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '29.5,34 32,32 34.5,34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,37.5 35.5,40.5 32.5,40.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30.5,40.5 27.5,40.5 27.5,37.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'glass-recycling-container',
    index: 3,
    name: 'Glass Recycling Container',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['glass recycling', 'bottle bank', 'igloo', 'bottles', 'containers'],
    fixSummary: 'Centered dome-shaped bottle bank glass igloo with circular deposit port and 3 clean glass bottle silhouettes.',
    primitives: [
      // Igloo dome shell & base plinth
      { tag: 'path', attrs: { d: 'M14 50 L14 31 C14 19 22 12 32 12 C42 12 50 19 50 31 L50 50 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 49, width: 42, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 11, r: 2 }, role: 'accent' },
      // Top deposit chute port
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 2 }, role: 'surface' },
      // 3 bottles inside
      { tag: 'path', attrs: { d: 'M22 33 L24 33 L25 38 L25 49 L21 49 L21 38 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30.5 29 L33.5 29 L34.5 35 L34.5 49 L29.5 49 L29.5 35 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 33 L41 33 L42 38 L42 49 L38 49 L38 38 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'metal-recycling-container',
    index: 4,
    name: 'Metal Recycling Container',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['metal recycling', 'tin cans', 'aluminum', 'scrap', 'bin'],
    fixSummary: 'Balanced metal scrap bin filled with ribbed tin cans, beverage can, and bottle cap above clean recycling emblem.',
    primitives: [
      // Cans & bottle cap on top
      { tag: 'circle', attrs: { cx: 19, cy: 19, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 19, r: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 12, width: 10, height: 11, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 16, x2: 37, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 19.5, x2: 37, y2: 19.5 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '39,14 47,16 45,23 37,22' }, role: 'surface' },
      // Container rim & tapered bin
      { tag: 'rect', attrs: { x: 14, y: 22, width: 36, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,26 48,26 45,51 19,51' }, role: 'accent' },
      // Clean recycling badge
      { tag: 'circle', attrs: { cx: 32, cy: 38.5, r: 8 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '29.5,34.5 32,32.5 34.5,34.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,38 35.5,41 32.5,41' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30.5,41 27.5,41 27.5,38' }, role: 'stroke' },
    ],
  },
  {
    id: 'plastic-sorting-bin',
    index: 5,
    name: 'Plastic Sorting Bin',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['plastic bin', 'pet bottles', 'sorting', 'polymers', 'recycling'],
    fixSummary: 'Centered plastic sorting bucket with 3 distinct PET bottles and symmetrical recycling arrows emblem.',
    primitives: [
      // 3 protruding PET bottles
      { tag: 'path', attrs: { d: 'M18 14 L20.5 14 L22 18 L22 23 L17 23 L17 18 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M30.5 11 L33.5 11 L35.5 16 L35.5 23 L28.5 23 L28.5 16 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43.5 14 L46 14 L47 18 L47 23 L42 23 L42 18 Z' }, role: 'surface' },
      // Bucket rim & rounded-bottom bin
      { tag: 'rect', attrs: { x: 15, y: 22, width: 34, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17 26 L47 26 L45 45 C44 49 41 52 36 52 L28 52 C23 52 20 49 19 45 Z' }, role: 'accent' },
      // Recycling emblem
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 8 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '29.5,35 32,33 34.5,35' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,38.5 35.5,41.5 32.5,41.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30.5,41.5 27.5,41.5 27.5,38.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'organic-waste-caddy',
    index: 6,
    name: 'Organic Waste Caddy',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['organic waste', 'compost caddy', 'food scraps', 'apple core', 'bio'],
    fixSummary: 'Centered lidded kitchen food-waste caddy featuring crisp apple core and twin sprout leaf emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 11, width: 16, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M16 18 C16 14 20 13 24 13 L40 13 C44 13 48 14 48 18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 18, width: 34, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,22 47,22 44,52 20,52' }, role: 'surface' },
      // Apple core emblem
      { tag: 'path', attrs: { d: 'M28 28 C30 27 34 27 36 28 C34 31 34 35 36 38 C34 39 30 39 28 38 C30 35 30 31 28 28 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 28 }, role: 'stroke' },
      // Twin sprout leaves at bottom
      { tag: 'path', attrs: { d: 'M32 46 C28 46 25 43 25 40 C28 40 31 42 32 46 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 46 C36 46 39 43 39 40 C36 40 33 42 32 46 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'electronic-waste-drop-box',
    index: 7,
    name: 'Electronic Waste Drop Box',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['e-waste', 'electronics recycling', 'drop box', 'plug', 'monitor'],
    fixSummary: 'Balanced e-waste drop kiosk with monitor/PC deposit slot graphic, tethered AC plug, and crisp recycling emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 32, height: 39, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 16.5, width: 24, height: 15, rx: 1.5 }, role: 'surface' },
      // Monitor & tower icon inside screen
      { tag: 'rect', attrs: { x: 19.5, y: 19, width: 12, height: 8.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 29.5, x2: 28, y2: 29.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 34, y: 19, width: 4.5, height: 10, rx: 0.8 }, role: 'surface' },
      // Recycling emblem below
      { tag: 'circle', attrs: { cx: 29, cy: 41.5, r: 7.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '26.5,38 29,36 31.5,38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '33,41.5 32,44.5 29.5,44.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28,44.5 25.5,44.5 25.5,41.5' }, role: 'stroke' },
      // Tethered power cord & 2-prong plug right
      { tag: 'path', attrs: { d: 'M45 45 L49 45 C51 45 51 43 51 40 L51 28' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 47.5, y: 21, width: 7, height: 7, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 49.5, y1: 17, x2: 49.5, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52.5, y1: 17, x2: 52.5, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'battery-recycling-tube',
    index: 8,
    name: 'Battery Recycling Tube',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['battery recycling', 'collection tube', 'cells', 'lithium', 'drop-off'],
    fixSummary: 'Converted "+" and "-" battery polarity text glyphs into pure geometric cross and bar strokes inside transparent collection cylinder.',
    primitives: [
      { tag: 'rect', attrs: { x: 27, y: 10, width: 10, height: 3, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 13, width: 24, height: 39, rx: 4 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 17, rx: 12, ry: 3 }, role: 'accent' },
      // Recycling emblem upper cylinder
      { tag: 'polyline', attrs: { points: '29.5,24 32,22 34.5,24' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,27 35.5,30 32.5,30' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30.5,30 27.5,30 27.5,27' }, role: 'stroke' },
      // Two upright batteries at bottom
      { tag: 'rect', attrs: { x: 23, y: 36, width: 7.5, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25.2, y: 34, width: 3, height: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25.5, y1: 40, x2: 28, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.75, y1: 38.8, x2: 26.75, y2: 41.2 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 33.5, y: 36, width: 7.5, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35.7, y: 34, width: 3, height: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 40, x2: 38.5, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'fluorescent-lamp-box',
    index: 9,
    name: 'Fluorescent Lamp Box',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['fluorescent tube', 'lamp box', 'bulb recycling', 'cfl', 'mercury'],
    fixSummary: 'Aligned horizontal fluorescent tube shipping box with tube fixture resting on lid and crisp bulb emblem.',
    primitives: [
      // Fluorescent tube on top
      { tag: 'rect', attrs: { x: 14, y: 17, width: 36, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 17.5, width: 3, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 50, y: 17.5, width: 3, height: 4 }, role: 'accent' },
      // Cardboard box lid & body
      { tag: 'rect', attrs: { x: 11, y: 25, width: 42, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 30, width: 38, height: 18, rx: 1.5 }, role: 'surface' },
      // Bulb icon on box front
      { tag: 'path', attrs: { d: 'M32 33 C28.5 33 27 36 28.5 39 C29.5 40.5 30 41.5 30 43 L34 43 C34 41.5 34.5 40.5 35.5 39 C37 36 35.5 33 32 33 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30.5, y1: 45, x2: 33.5, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'textile-recycling-sack',
    index: 10,
    name: 'Textile Recycling Sack',
    category: 'Bins, Boxes & Drop-Off',
    keywords: ['textile sack', 'clothing donation', 'fabric', 'apparel', 'recycling'],
    fixSummary: 'Centered tied clothing donation sack overflowing with folded shirts and crisp recycling arrows emblem.',
    primitives: [
      // Protruding shirts top
      { tag: 'polygon', attrs: { points: '17,22 16,15 24,13 30,17 29,24' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '28,23 31,13 40,12 47,16 45,23' }, role: 'surface' },
      // Tied sack body
      { tag: 'path', attrs: { d: 'M18 22 C16 25 18 28 16 32 C13 39 11 45 14 49 C17 52 24 53 32 53 C40 53 47 52 50 49 C53 45 51 39 48 32 C46 28 48 25 46 22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 21, width: 28, height: 4, rx: 2 }, role: 'surface' },
      // Recycling emblem on sack front
      { tag: 'circle', attrs: { cx: 32, cy: 38, r: 8 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '29.5,34 32,32 34.5,34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,37.5 35.5,40.5 32.5,40.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30.5,40.5 27.5,40.5 27.5,37.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'cooking-oil-tank',
    index: 11,
    name: 'Cooking Oil Tank',
    category: 'Organics, Biogas & Landfill',
    keywords: ['cooking oil', 'biodiesel', 'fat oil grease', 'collection tank', 'drum'],
    fixSummary: 'Centered cylindrical waste cooking oil collection drum with top cap, ribbed bands, and oil-droplet circulation emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 26, y: 11, width: 12, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 36, rx: 7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 20, width: 40, height: 3, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 42, width: 40, height: 3, rx: 1 }, role: 'accent' },
      // Oil droplet inside circular circulation ring
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 7.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 28 C29.5 31.5 28.5 33.5 28.5 35 C28.5 37 30 38.2 32 38.2 C34 38.2 35.5 37 35.5 35 C35.5 33.5 34.5 31.5 32 28 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'used-tire-rack',
    index: 12,
    name: 'Used Tire Rack',
    category: 'Compaction, Balers & Yards',
    keywords: ['tire rack', 'rubber recycling', 'scrap tires', 'storage', 'yard'],
    fixSummary: 'Cleaned irregular tire tread hatching into crisp symmetrical ribbed tire stacks across two heavy-duty rack shelves.',
    primitives: [
      // Vertical rack uprights & shelves
      { tag: 'rect', attrs: { x: 13, y: 12, width: 3.5, height: 41 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47.5, y: 12, width: 3.5, height: 41 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 28, width: 38, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 48, width: 38, height: 3 }, role: 'accent' },
      // Upper row tires (4 upright tires + angled one)
      { tag: 'rect', attrs: { x: 17.5, y: 14, width: 6, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 14, width: 6, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30.5, y: 14, width: 6, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 14, width: 6, height: 14, rx: 2 }, role: 'accent' },
      // Lower row tires
      { tag: 'rect', attrs: { x: 17.5, y: 34, width: 6.5, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 34, width: 6.5, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31.5, y: 34, width: 6.5, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38.5,35 44,33 47,47 41.5,48' }, role: 'accent' },
      // Crisp uniform tread ticks
      { tag: 'line', attrs: { x1: 19, y1: 18, x2: 22, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 23, x2: 22, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 38, x2: 22, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 43, x2: 22, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'scrap-metal-baler',
    index: 13,
    name: 'Scrap Metal Baler',
    category: 'Compaction, Balers & Yards',
    keywords: ['metal baler', 'hydraulic press', 'scrap compactor', 'baling', 'yard'],
    fixSummary: 'Balanced hydraulic scrap metal baler press frame with descending platen, crushed scrap metal, and side discharge.',
    primitives: [
      // Hydraulic press frame & top ram cylinder
      { tag: 'rect', attrs: { x: 27, y: 12, width: 6, height: 12 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 18, width: 34, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 22, width: 4, height: 27 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 22, width: 4, height: 27 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 49, width: 38, height: 3.5, rx: 1 }, role: 'accent' },
      // Platen plate & crushed scrap inside
      { tag: 'rect', attrs: { x: 18, y: 27, width: 22, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,36 28,33 34,39 22,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27,42 40,36 41,47 18,47' }, role: 'surface' },
      // Ejected scrap bars right
      { tag: 'rect', attrs: { x: 46, y: 31, width: 6, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 38, width: 8, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 45, width: 6, height: 5 }, role: 'accent' },
    ],
  },
  {
    id: 'cardboard-baler',
    index: 14,
    name: 'Cardboard Baler',
    category: 'Compaction, Balers & Yards',
    keywords: ['cardboard baler', 'occ compactor', 'vertical baler', 'boxes', 'recycling'],
    fixSummary: 'Centered vertical cardboard baling press compressing stacked corrugated cartons with side bale output.',
    primitives: [
      { tag: 'rect', attrs: { x: 23, y: 11, width: 6, height: 12 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 18, width: 29, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 22, width: 4, height: 27 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 22, width: 4, height: 27 }, role: 'accent' },
      // Press platen & stacked boxes
      { tag: 'rect', attrs: { x: 16, y: 26, width: 19, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 32, width: 14, height: 9 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 42, width: 19, height: 7 }, role: 'accent' },
      // Side discharge chute & bundled cardboard
      { tag: 'rect', attrs: { x: 40, y: 30, width: 13, height: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 37, width: 12, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 44, width: 13, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 49, width: 43, height: 3.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'plastic-bottle-compactor',
    index: 15,
    name: 'Plastic Bottle Compactor',
    category: 'Compaction, Balers & Yards',
    keywords: ['bottle compactor', 'pet press', 'crusher', 'recycling', 'chamber'],
    fixSummary: 'Aligned enclosed PET bottle compactor chamber with top hydraulic ram, crushed bottles inside, and outlet chute.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 11, width: 6, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 20, width: 28, height: 28, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 23, width: 22, height: 22 }, role: 'surface' },
      // Compression ram & bottles inside
      { tag: 'rect', attrs: { x: 16, y: 26, width: 20, height: 3.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 22, cy: 39, rx: 4.5, ry: 2.5, transform: 'rotate(-20 22 39)' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 30, cy: 40, rx: 4.5, ry: 2.5, transform: 'rotate(15 30 40)' }, role: 'accent' },
      // Side discharge chute
      { tag: 'rect', attrs: { x: 40, y: 29, width: 13, height: 3.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 46, cy: 42, rx: 4, ry: 2.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 48, width: 44, height: 3.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'waste-sorting-conveyor',
    index: 16,
    name: 'Waste Sorting Conveyor',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['conveyor belt', 'mrf', 'sorting line', 'materials', 'bottles'],
    fixSummary: 'Centered roller conveyor belt carrying mixed box, upright bottle, and lying container with uniform belt rollers.',
    primitives: [
      // Items riding conveyor
      { tag: 'rect', attrs: { x: 15, y: 23, width: 9, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M28 16 L30.5 16 L32 21 L32 32 L26.5 32 L26.5 21 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 25, width: 12, height: 7, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 27, width: 2.5, height: 3 }, role: 'accent' },
      // Conveyor frame & rollers
      { tag: 'rect', attrs: { x: 10, y: 32, width: 44, height: 9, rx: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 36.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 36.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 36.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 36.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 36.5, r: 2 }, role: 'surface' },
      // Base frame
      { tag: 'rect', attrs: { x: 15, y: 41, width: 34, height: 10, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'optical-sorting-sensor',
    index: 17,
    name: 'Optical Sorting Sensor',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['optical sorter', 'nir sensor', 'infrared scan', 'conveyor', 'automation'],
    fixSummary: 'Centered overhead NIR optical scanner bar projecting symmetrical dashed scan beams onto items moving along belt.',
    primitives: [
      // Overhead beam & scanner head
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 15.5, width: 14, height: 6, rx: 1 }, role: 'accent' },
      // Scan cone rays
      { tag: 'line', attrs: { x1: 28, y1: 21.5, x2: 17, y2: 36, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 21.5, x2: 32, y2: 36, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 21.5, x2: 47, y2: 36, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      // Scanned items on belt
      { tag: 'rect', attrs: { x: 16, y: 37, width: 6, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 36, width: 10, height: 5, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 36.5, width: 7, height: 4.5, rx: 1 }, role: 'surface' },
      // Conveyor belt
      { tag: 'rect', attrs: { x: 10, y: 41, width: 44, height: 9, rx: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26.3, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.7, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 45.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'magnetic-separator',
    index: 18,
    name: 'Magnetic Separator',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['magnetic separator', 'ferrous', 'tin cans', 'overband magnet', 'sorting'],
    fixSummary: 'Centered conveyor belt with pulled ferrous metal cans floating upward toward magnetic attraction field.',
    primitives: [
      // Pulled tin cans rising above belt
      { tag: 'rect', attrs: { x: 29, y: 12, width: 7, height: 10, rx: 1.5, transform: 'rotate(24 32.5 17)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 27, width: 7, height: 9, rx: 1, transform: 'rotate(-15 22.5 31.5)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 26, width: 8, height: 8, rx: 1.5, transform: 'rotate(55 31 30)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 27, width: 7, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 25, width: 3, height: 2 }, role: 'accent' },
      // Conveyor belt
      { tag: 'rect', attrs: { x: 10, y: 38, width: 44, height: 11, rx: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 43.5, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 43.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 43.5, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'eddy-current-separator',
    index: 19,
    name: 'Eddy Current Separator',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['eddy current', 'non-ferrous', 'aluminum separator', 'drum rotor', 'sorting'],
    fixSummary: 'Centered tilted eddy-current rotary separator drum with rotation indicator arc and ejected non-ferrous metal fragments.',
    primitives: [
      // Pedestal stand
      { tag: 'polygon', attrs: { points: '25,35 33,35 37,51 21,51' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 50, width: 24, height: 3, rx: 1 }, role: 'accent' },
      // Tilted drum rotor housing
      { tag: 'polygon', attrs: { points: '17,15 44,24 38,41 11,32' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '14,17 18,18 13,31 9,30' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 23 C28 22 31 24 32 28' }, role: 'stroke' },
      // Repelled/ejected aluminum fragments right
      { tag: 'polygon', attrs: { points: '43,31 47,29 48,32 44,34' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '49,35 53,33 54,37 50,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '47,42 52,41 53,45 48,46' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,45 45,44 46,48 42,49' }, role: 'accent' },
    ],
  },
  {
    id: 'industrial-shredder',
    index: 20,
    name: 'Industrial Shredder',
    category: 'Sorting, Conveyors & Separation',
    keywords: ['shredder', 'dual shaft', 'granulator', 'crusher', 'industrial'],
    fixSummary: 'Cleaned irregular shredder teeth into crisp alternating counter-rotating cutter blades inside hopper frame.',
    primitives: [
      // Feed hopper top
      { tag: 'polygon', attrs: { points: '17,12 47,12 44,27 20,27' }, role: 'surface' },
      // Twin-shaft chamber frame & uprights
      { tag: 'rect', attrs: { x: 14, y: 27, width: 36, height: 18, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 31, width: 3, height: 9, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 50, y: 31, width: 3, height: 9, rx: 0.8 }, role: 'accent' },
      // Symmetrical alternating shredder teeth
      { tag: 'rect', attrs: { x: 17, y: 29, width: 30, height: 14 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '19,29 22,29 21,37 18,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,29 28,29 27,37 24,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '31,29 34,29 33,37 30,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '37,29 40,29 39,37 36,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '43,29 46,29 45,37 42,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '21,36 24,36 25,43 22,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27,36 30,36 31,43 28,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '33,36 36,36 37,43 34,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,36 42,36 43,43 40,43' }, role: 'accent' },
      // Base feet
      { tag: 'rect', attrs: { x: 13, y: 45, width: 6, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 45, width: 6, height: 7 }, role: 'accent' },
    ],
  },
];
