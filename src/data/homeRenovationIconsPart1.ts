import { IconDefinition } from '../types/icon';

export const HOME_RENOVATION_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'cordless-drill',
    index: 1,
    name: 'Cordless Drill',
    category: 'Power Tools & Prep',
    keywords: ['cordless drill', 'driver', 'power tool', 'chuck', 'battery'],
    fixSummary: 'Stripped outer rounded-square border and centered cordless drill silhouette with keyless chuck, trigger, and battery pack.',
    primitives: [
      // Chuck left
      { tag: 'rect', attrs: { x: 10, y: 17, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 15.5, width: 8, height: 9, rx: 1 }, role: 'accent' },
      // Motor housing
      { tag: 'path', attrs: { d: 'M24 14 L46 14 C50 14 53 16.5 53 20 C53 23.5 50 26 46 26 L24 26 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 18, x2: 49, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22, x2: 49, y2: 22 }, role: 'stroke' },
      // Trigger & grip
      { tag: 'rect', attrs: { x: 35, y: 26, width: 5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 26 L46 26 L48 45 L35 45 L38 31 Z' }, role: 'accent' },
      // Battery pack base
      { tag: 'rect', attrs: { x: 30, y: 45, width: 20, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 47, width: 4, height: 3, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'circular-saw',
    index: 2,
    name: 'Circular Saw',
    category: 'Power Tools & Prep',
    keywords: ['circular saw', 'blade', 'cutting', 'carpentry', 'woodworking'],
    fixSummary: 'Stripped outer border and built symmetrical radial sawblade teeth beneath upper safety guard and shoe plate.',
    primitives: [
      // Sawblade & arbor
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 14 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 44 L19 47 L23 47 M28 49 L27 52 L31 50 M36 49 L38 52 L40 48 M43 44 L46 46 L45 41' }, role: 'stroke' },
      // Upper blade guard
      { tag: 'path', attrs: { d: 'M16 36 C16 25 23 19 33 19 C42 19 49 25 49 36 L39 36 C39 32 36 29 32 29 C28 29 25 32 25 36 Z' }, role: 'accent' },
      // Top handle & rear grip
      { tag: 'path', attrs: { d: 'M22 22 C24 14 31 12 36 16 L43 16 C46 16 48 18 46 21 L42 23' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 1.5 }, role: 'surface' },
      // Base shoe plate
      { tag: 'rect', attrs: { x: 12, y: 39, width: 40, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'jigsaw',
    index: 3,
    name: 'Jigsaw',
    category: 'Power Tools & Prep',
    keywords: ['jigsaw', 'scroll saw', 'blade', 'curve cut', 'woodworking'],
    fixSummary: 'Stripped outer border and centered top-handle jigsaw housing with reciprocating serrated blade and base shoe.',
    primitives: [
      // Top D-handle housing
      { tag: 'path', attrs: { d: 'M18 35 L18 20 C18 14 22 12 28 12 L42 12 C47 12 49 16 49 23 L49 36 L18 36 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 17, width: 14, height: 6, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 21, width: 5, height: 4, rx: 1 }, role: 'accent' },
      // Ventilation slots
      { tag: 'line', attrs: { x1: 39, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 31, x2: 46, y2: 31 }, role: 'stroke' },
      // Base shoe & blade clamp
      { tag: 'rect', attrs: { x: 14, y: 40, width: 32, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 36, width: 6, height: 4 }, role: 'accent' },
      // Vertical saw blade bottom
      { tag: 'polygon', attrs: { points: '22,44.5 25,44.5 25,53 22,51' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 32, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'orbital-sander',
    index: 4,
    name: 'Orbital Sander',
    category: 'Power Tools & Prep',
    keywords: ['orbital sander', 'sanding', 'dust bag', 'finishing', 'prep'],
    fixSummary: 'Stripped outer border and centered palm-grip random orbital sander with round sanding pad and rear dust canister.',
    primitives: [
      // Dust canister rear-right
      { tag: 'path', attrs: { d: 'M37 29 L50 27 C52 27 53 31 53 35 C53 38 51 40 48 40 L37 38 Z' }, role: 'accent' },
      // Palm grip hood
      { tag: 'path', attrs: { d: 'M15 26 C15 19 20 17 28 17 L41 17 C45 17 47 20 47 24 L37 28 L17 28 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 20, width: 5, height: 3, rx: 1 }, role: 'surface' },
      // Body & round sanding pad
      { tag: 'rect', attrs: { x: 16, y: 28, width: 21, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 44, rx: 14, ry: 4.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 42, rx: 13, ry: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 33.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'angle-grinder',
    index: 5,
    name: 'Angle Grinder',
    category: 'Power Tools & Prep',
    keywords: ['angle grinder', 'cutting disc', 'metalwork', 'grinding', 'power tool'],
    fixSummary: 'Stripped outer border and built symmetrical circular abrasive wheel, protective guard, gear housing, and side handle.',
    primitives: [
      // Motor body diagonal
      { tag: 'polygon', attrs: { points: '31,31 46,16 52,22 37,37' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '47,15 51,12 54,15 51,19' }, role: 'surface' },
      // Side handle left
      { tag: 'polygon', attrs: { points: '24,29 14,22 16,19 26,26' }, role: 'accent' },
      // Gear head & wheel guard
      { tag: 'path', attrs: { d: 'M16 42 C16 34 22 29 30 29 C36 29 39 34 39 42 L34 42 C34 36 30 34 25 34 C21 34 19 37 19 42 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 41, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 41, r: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'nail-gun',
    index: 6,
    name: 'Nail Gun',
    category: 'Power Tools & Prep',
    keywords: ['nail gun', 'brad nailer', 'framing', 'pneumatic', 'fastener'],
    fixSummary: 'Stripped outer border and balanced framing nailer with cylinder magazine, angled nail strip track, and nose safety tip.',
    primitives: [
      // Top cylinder cap & body
      { tag: 'rect', attrs: { x: 13, y: 12, width: 11, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 12, width: 9, height: 6, rx: 1 }, role: 'accent' },
      // Horizontal handle
      { tag: 'rect', attrs: { x: 24, y: 18, width: 22, height: 8, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 19.5, width: 5, height: 5, rx: 1 }, role: 'surface' },
      // Nose & trigger
      { tag: 'rect', attrs: { x: 16, y: 34, width: 6, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 49, x2: 19, y2: 53 }, role: 'stroke' },
      // Angled nail magazine
      { tag: 'polygon', attrs: { points: '22,42 48,40 48,46 22,48' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 41, y1: 26, x2: 44, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 26, x2: 47, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'caulking-gun',
    index: 7,
    name: 'Caulking Gun',
    category: 'Painting, Plastering & Tiling',
    keywords: ['caulking gun', 'silicone', 'sealant', 'dispenser', 'trim'],
    fixSummary: 'Stripped outer border and centered diagonal skeleton caulking gun with cartridge barrel, nozzle, push rod, and trigger.',
    primitives: [
      // Push rod rear-top
      { tag: 'line', attrs: { x1: 40, y1: 20, x2: 47, y2: 13 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 11.5, r: 2.2 }, role: 'surface' },
      // Trigger & handle
      { tag: 'polygon', attrs: { points: '34,26 42,41 38,43 30,29' }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '37,23 50,33 48,36 39,28' }, role: 'stroke' },
      // Cartridge barrel & nozzle
      { tag: 'polygon', attrs: { points: '17,41 35,23 41,29 23,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,40 33,27 37,31 24,44' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,41 21,45 13,51 11,49' }, role: 'accent' },
    ],
  },
  {
    id: 'paint-roller',
    index: 8,
    name: 'Paint Roller',
    category: 'Painting, Plastering & Tiling',
    keywords: ['paint roller', 'painting', 'wall coat', 'decorating', 'brush'],
    fixSummary: 'Stripped outer border and centered classic paint roller cylinder with bent wire frame and ergonomic handle.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 12, width: 34, height: 13, rx: 3.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M47 18.5 L52 18.5 L52 28 L32 33 L32 39' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28.5, y: 39, width: 7, height: 14, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 42, x2: 34, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'paint-scraper',
    index: 9,
    name: 'Paint Scraper',
    category: 'Painting, Plastering & Tiling',
    keywords: ['putty knife', 'paint scraper', 'spackle', 'drywall knife', 'blade'],
    fixSummary: 'Stripped outer border and aligned diagonal wide putty scraper blade with bolster collar and riveted handle.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,31 38,11 52,25 32,38' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 15, x2: 48, y2: 28 }, role: 'stroke' },
      // Riveted handle
      { tag: 'path', attrs: { d: 'M25 31 L32 38 L18 51 C16 53 13 53 12 51 C10 49 10 47 12 45 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 46.5, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'wallpaper-smoother',
    index: 10,
    name: 'Wallpaper Smoother',
    category: 'Painting, Plastering & Tiling',
    keywords: ['wallpaper smoother', 'finishing tool', 'broad knife', 'hanging', 'trim'],
    fixSummary: 'Stripped outer border and centered symmetrical bell-profile wallpaper smoothing squeegee with hanging hole.',
    primitives: [
      { tag: 'path', attrs: { d: 'M27 17 C27 13 29 11 32 11 C35 11 37 13 37 17 C37 22 46 27 49 34 L51 44 L13 44 L15 34 C18 27 27 22 27 17 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 16.5, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 44, width: 40, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 38, x2: 47, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'tile-cutter',
    index: 11,
    name: 'Tile Cutter',
    category: 'Painting, Plastering & Tiling',
    keywords: ['tile cutter', 'manual snap', 'ceramic', 'porcelain', 'scoring'],
    fixSummary: 'Stripped outer border and pulled manual rail tile cutter safely inside 64×64 margins with lever arm and scoring wheel.',
    primitives: [
      // Base rail & rubber pads
      { tag: 'rect', attrs: { x: 10, y: 42, width: 44, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 34, width: 6, height: 8, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 34, width: 6, height: 8, rx: 0.8 }, role: 'surface' },
      // Guide rails
      { tag: 'line', attrs: { x1: 16, y1: 35, x2: 48, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 38.5, x2: 48, y2: 38.5 }, role: 'stroke' },
      // Sliding carriage & lever handle
      { tag: 'rect', attrs: { x: 24, y: 30, width: 9, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 36, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28.5, y1: 31, x2: 46, y2: 19 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43, y: 15, width: 8, height: 4.5, rx: 2, transform: 'rotate(-30 47 17.25)' }, role: 'accent' },
    ],
  },
  {
    id: 'grout-float',
    index: 12,
    name: 'Grout Float',
    category: 'Painting, Plastering & Tiling',
    keywords: ['grout float', 'rubber float', 'tiling', 'mortar', 'masonry'],
    fixSummary: 'Stripped outer border and aligned diagonal rubber-faced grout float with arched D-handle.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,39 39,12 52,25 25,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,39 39,16 48,25 25,48' }, role: 'surface' },
      // Arched top handle
      { tag: 'path', attrs: { d: 'M24 34 L34 24 C36 22 39 22 40 24 C41 25 41 28 39 30 L29 40 C27 42 24 41 23 40 C22 38 22 36 24 34 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'notched-trowel',
    index: 13,
    name: 'Notched Trowel',
    category: 'Painting, Plastering & Tiling',
    keywords: ['notched trowel', 'adhesive comb', 'tile mortar', 'serrated', 'spreader'],
    fixSummary: 'Stripped outer border and built evenly spaced uniform square adhesive notches along the diagonal trowel edge.',
    primitives: [
      // Serrated diagonal trowel blade
      {
        tag: 'path',
        attrs: {
          d: 'M12 37 L38 11 L51 24 L48 27 L45 24 L43 26 L46 29 L42 33 L39 30 L37 32 L40 35 L36 39 L33 36 L31 38 L34 41 L30 45 L27 42 L25 44 L28 47 L25 50 Z',
        },
        role: 'surface',
      },
      // Handle bracket & grip top-left
      { tag: 'path', attrs: { d: 'M28 31 L18 21 C16 19 16 16 18 15 C19 14 22 14 24 16 L34 26 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 29, x2: 33, y2: 23 }, role: 'stroke' },
    ],
  },
  {
    id: 'spirit-level',
    index: 14,
    name: 'Spirit Level',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['spirit level', 'bubble level', 'plumb', 'carpentry', 'alignment'],
    fixSummary: 'Stripped outer border and aligned 45° diagonal box-beam spirit level with 3 crisp bubble vials.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,45 45,11 53,19 19,53' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 43, r: 3.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 41, x2: 23, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30, y: 30.5, width: 4, height: 3, rx: 1, transform: 'rotate(-45 32 32)' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 21, r: 3.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41, y1: 19, x2: 45, y2: 23 }, role: 'stroke' },
    ],
  },
  {
    id: 'stud-detector',
    index: 15,
    name: 'Stud Detector',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['stud detector', 'wall scanner', 'joist finder', 'sensor', 'drywall'],
    fixSummary: 'Stripped outer border and centered handheld electronic stud detector with top target crosshair and grip buttons.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 11, width: 24, height: 42, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 15, width: 16, height: 13, rx: 1.5 }, role: 'surface' },
      // Target crosshair
      { tag: 'circle', attrs: { cx: 32, cy: 21.5, r: 3.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 21.5, x2: 38, y2: 21.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16.5, x2: 32, y2: 26.5 }, role: 'stroke' },
      // Control buttons & palm pad
      { tag: 'rect', attrs: { x: 25, y: 31, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 31, width: 5, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 37, width: 8, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 45, width: 18, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'drywall-panel',
    index: 16,
    name: 'Drywall Panel',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['drywall', 'gypsum board', 'plasterboard', 'sheetrock', 'wall'],
    fixSummary: 'Stripped outer border and layered 3 stacked gypsum drywall panels with beveled edge sheen.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 12, width: 32, height: 32, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 32, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 20, width: 32, height: 32, rx: 1 }, role: 'surface' },
      // Corner crease lines
      { tag: 'line', attrs: { x1: 16, y1: 28, x2: 20, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 33, x2: 24, y2: 25 }, role: 'stroke' },
    ],
  },
  {
    id: 'plastering-hawk',
    index: 17,
    name: 'Plastering Hawk',
    category: 'Painting, Plastering & Tiling',
    keywords: ['plastering hawk', 'mortar board', 'skimming', 'render', 'trowel'],
    fixSummary: 'Stripped outer border and centered isometric square plastering hawk plate with underside hand grip.',
    primitives: [
      // Isometric hawk plate
      { tag: 'polygon', attrs: { points: '32,14 54,26 32,38 10,26' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '10,26 32,38 32,41 10,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,38 54,26 54,29 32,41' }, role: 'accent' },
      // Underside cylindrical handle
      { tag: 'rect', attrs: { x: 29.5, y: 39, width: 5, height: 13, rx: 1.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 38, rx: 5, ry: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'plastering-trowel',
    index: 18,
    name: 'Plastering Trowel',
    category: 'Painting, Plastering & Tiling',
    keywords: ['plastering trowel', 'finishing trowel', 'smooth', 'cement', 'render'],
    fixSummary: 'Stripped outer border and centered diagonal flat finishing trowel with arched shank and wooden handle.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,41 40,13 52,25 24,53' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 33, x2: 39, y2: 22 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 33 L36 21 C38 19 41 19 42 21 C43 22 43 25 41 27 L29 39 C27 41 24 40 23 39 C22 37 22 35 24 33 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'underlay-roll',
    index: 19,
    name: 'Underlay Roll',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['underlay roll', 'subfloor', 'foam membrane', 'flooring', 'acoustic'],
    fixSummary: 'Stripped outer border and centered spiral rolled flooring underlay membrane with unrolled tail.',
    primitives: [
      // Unrolled flat sheet tail right
      { tag: 'polygon', attrs: { points: '22,30 53,30 43,48 16,48' }, role: 'accent' },
      // Cylindrical roll
      { tag: 'ellipse', attrs: { cx: 24, cy: 36, rx: 11, ry: 12 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 24 L42 16 C48 16 52 22 50 30 L34 30' }, role: 'accent' },
      // Spiral core lines
      { tag: 'path', attrs: { d: 'M24 36 C24 34 26 33 27 35 C28 38 25 41 22 40 C18 39 18 32 22 29 C27 26 32 30 32 36' }, role: 'stroke' },
    ],
  },
  {
    id: 'laminate-plank',
    index: 20,
    name: 'Laminate Plank',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['laminate plank', 'flooring', 'hardwood', 'tongue groove', 'click lock'],
    fixSummary: 'Stripped outer border and rendered crisp isometric interlocking tongue-and-groove laminate planks with clean woodgrain strokes.',
    primitives: [
      // Back overlapping plank
      { tag: 'polygon', attrs: { points: '12,42 38,14 48,14 22,42' }, role: 'surface' },
      // Foreground beveled plank
      { tag: 'polygon', attrs: { points: '18,46 44,18 53,18 27,46' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '18,46 27,46 27,50 18,50' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27,46 53,18 53,22 27,50' }, role: 'accent' },
      // Subtle grain lines
      { tag: 'line', attrs: { x1: 24, y1: 42, x2: 39, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 39, x2: 46, y2: 23 }, role: 'stroke' },
    ],
  },
];
