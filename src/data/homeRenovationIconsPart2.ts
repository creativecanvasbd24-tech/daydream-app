import { IconDefinition } from '../types/icon';

export const HOME_RENOVATION_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'skirting-board',
    index: 21,
    name: 'Skirting Board',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['skirting board', 'baseboard', 'molding', 'trim', 'profile'],
    fixSummary: 'Stripped outer border and aligned isometric molded baseboard profile showing contoured top edge and stepped face.',
    primitives: [
      // Long molded face
      { tag: 'polygon', attrs: { points: '16,28 45,12 52,18 52,36 23,52' }, role: 'accent' },
      // Left cross-section end profile
      { tag: 'path', attrs: { d: 'M12 31 L16 28 C18 29 19 32 18 35 C21 36 22 39 22 42 L23 52 L12 46 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 37, x2: 52, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 42, x2: 52, y2: 25 }, role: 'stroke' },
    ],
  },
  {
    id: 'door-hinge-jig',
    index: 22,
    name: 'Door Hinge Jig',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['door hinge', 'template', 'mortise', 'hardware', 'carpentry'],
    fixSummary: 'Stripped outer border and symmetrized 3-knuckle door hinge jig plate with 4 balanced countersunk screw holes.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 15, width: 38, height: 34, rx: 1.5 }, role: 'accent' },
      // Central hinge barrel knuckles
      { tag: 'rect', attrs: { x: 29, y: 12, width: 6, height: 40, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 22, x2: 35, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 32, x2: 35, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 42, x2: 35, y2: 42 }, role: 'stroke' },
      // Symmetrical 4 mounting holes
      { tag: 'circle', attrs: { cx: 20, cy: 22, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 42, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 22, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'cabinet-clamp',
    index: 23,
    name: 'Cabinet Clamp',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['cabinet clamp', 'bar clamp', 'f-clamp', 'joinery', 'woodworking'],
    fixSummary: 'Stripped outer border and centered vertical F-style bar clamp with fixed top jaw, sliding lower jaw, and screw spindle.',
    primitives: [
      // Vertical steel bar
      { tag: 'rect', attrs: { x: 21, y: 12, width: 5, height: 40, rx: 0.8 }, role: 'surface' },
      // Fixed upper jaw
      { tag: 'path', attrs: { d: 'M18 12 L40 12 C42 12 43 13 43 15 L43 19 L37 19 L37 16 L18 16 Z' }, role: 'accent' },
      // Sliding lower jaw
      { tag: 'rect', attrs: { x: 18, y: 29, width: 25, height: 6, rx: 1 }, role: 'accent' },
      // Screw spindle & T-handle
      { tag: 'rect', attrs: { x: 38.5, y: 21, width: 3.5, height: 22 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37.5, y: 20, width: 5.5, height: 2.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 43, width: 4.5, height: 9, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'countertop-template',
    index: 24,
    name: 'Countertop Template',
    category: 'Layout, Surfaces & Measuring',
    keywords: ['speed square', 'countertop template', 'rafter square', 'layout', 'measure'],
    fixSummary: 'Stripped outer border and centered corner miter square template with graduation ticks and cutout triangle.',
    primitives: [
      { tag: 'polygon', attrs: { points: '15,13 49,13 49,25 38,25 26,39 26,51 15,51' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,22 36,22 24,35' }, role: 'accent' },
      // Ruler graduation ticks along top
      { tag: 'line', attrs: { x1: 21, y1: 13, x2: 21, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 13, x2: 26, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 13, x2: 31, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 13, x2: 36, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 13, x2: 41, y2: 16.5 }, role: 'stroke' },
      // Vertical ticks
      { tag: 'line', attrs: { x1: 15, y1: 20, x2: 18.5, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 26, x2: 19.5, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 18.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 38, x2: 19.5, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 44, x2: 18.5, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'sink-clip',
    index: 25,
    name: 'Sink Clip',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['sink clip', 'undermount', 'wing nut', 'plumbing bracket', 'clamp'],
    fixSummary: 'Stripped outer border and centered symmetrical sink mounting clip with threaded bolt, clamping flange, and wing-nut brace.',
    primitives: [
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 17, width: 4, height: 35, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 20, width: 14, height: 3.5, rx: 1 }, role: 'accent' },
      // Horizontal saddle plate
      { tag: 'polygon', attrs: { points: '12,28 52,28 49,33 15,33' }, role: 'surface' },
      // Lower wing-clip bracket
      { tag: 'polygon', attrs: { points: '17,33 28,38 36,38 47,33' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 38, width: 10, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'shower-fitting',
    index: 26,
    name: 'Shower Fitting',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['shower bracket', 'glass clamp', 'hinge', 'bathroom', 'enclosure'],
    fixSummary: 'Stripped outer border and aligned 3D glass-panel shower clamp bracket with dual hex mounting fasteners.',
    primitives: [
      // Back wall mount plate
      { tag: 'polygon', attrs: { points: '16,18 32,12 36,14 36,42 20,48 16,46' }, role: 'accent' },
      // Front glass clamp plate
      { tag: 'polygon', attrs: { points: '25,22 48,14 48,44 25,52' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '28,24 46,18 46,42 28,48' }, role: 'accent' },
      // Dual recessed mounting screws
      { tag: 'circle', attrs: { cx: 39, cy: 25, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 39, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'curtain-track',
    index: 27,
    name: 'Curtain Track',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['curtain track', 'rail', 'gliders', 'hooks', 'drapery'],
    fixSummary: 'Stripped outer border and centered horizontal ceiling curtain track rail with 4 balanced glider hooks and end bracket.',
    primitives: [
      // Track rail & end wall bracket
      { tag: 'rect', attrs: { x: 11, y: 18, width: 11, height: 11, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 20, width: 31, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 23, x2: 53, y2: 23 }, role: 'stroke' },
      // 4 evenly spaced gliders
      { tag: 'rect', attrs: { x: 23, y: 26, width: 5, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 36, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 26, width: 5, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33.5, cy: 34, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 26, width: 5, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 34, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 26, width: 5, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 34, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'blind-bracket',
    index: 28,
    name: 'Blind Bracket',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['blind bracket', 'window shade', 'l-bracket', 'mount', 'hardware'],
    fixSummary: 'Stripped outer border and centered isometric C-channel window blind mounting bracket with twin oval slots.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,13 38,11 41,15 31,18 31,47 41,45 41,49 28,53 25,51' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,13 31,18 31,52 25,50' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 28, cy: 27, rx: 1.5, ry: 3 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 28, cy: 38, rx: 1.5, ry: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 14.5, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'recessed-light',
    index: 29,
    name: 'Recessed Light',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['recessed light', 'downlight', 'can light', 'ceiling', 'led'],
    fixSummary: 'Stripped outer border and centered symmetrical concentric bevel rings of recessed ceiling LED downlight trim.',
    primitives: [
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 22, ry: 15 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 17.5, ry: 11.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 12.5, ry: 8 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 9.5, ry: 6 }, role: 'surface' },
    ],
  },
  {
    id: 'ceiling-fan-bracket',
    index: 30,
    name: 'Ceiling Fan Bracket',
    category: 'Fixtures, Clamps & Jigs',
    keywords: ['ceiling fan bracket', 'blade arm', 'mount', 'tri-spoke', 'hardware'],
    fixSummary: 'Stripped outer border and constructed exact 120° three-arm symmetrical fan blade hub bracket with balanced screw holes.',
    primitives: [
      // Symmetrical tri-lobe hub plate
      {
        tag: 'path',
        attrs: {
          d: 'M28 16 C28 12 36 12 36 16 L38 28 L49 38 C52 41 48 47 44 45 L32 40 L20 45 C16 47 12 41 15 38 L26 28 Z',
        },
        role: 'accent',
      },
      // Center hub ring
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 5 }, role: 'surface' },
      // 3 symmetric arm fastener holes
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 41, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 41, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'wall-anchors',
    index: 31,
    name: 'Wall Anchors',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['wall anchors', 'rawlplug', 'drywall toggle', 'expansion plug', 'fastener'],
    fixSummary: 'Stripped outer border and balanced 3 distinct drywall/masonry wall anchor plugs with symmetrical ribbed fins.',
    primitives: [
      // Left ribbed masonry anchor
      { tag: 'rect', attrs: { x: 11, y: 12, width: 10, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,15 19,15 18,48 16,52 14,48' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 11, y1: 21, x2: 21, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 27, x2: 21, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 33, x2: 21, y2: 33 }, role: 'stroke' },
      // Center toggle anchor
      { tag: 'rect', attrs: { x: 27, y: 12, width: 10, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,15 35,15 35,28 38,34 35,40 34,51 30,51 29,40 26,34 29,28' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 47 }, role: 'stroke' },
      // Right self-drilling spiral drywall anchor
      { tag: 'rect', attrs: { x: 43, y: 12, width: 10, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '45,15 51,15 50,43 48,51 46,43' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44, y1: 21, x2: 52, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 27, x2: 52, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 33, x2: 52, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 39, x2: 51, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'screw-assortment',
    index: 32,
    name: 'Screw Assortment',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['screws', 'wood screw', 'drywall screw', 'hardware', 'fasteners'],
    fixSummary: 'Stripped outer border and built 3 graduated wood/drywall screws with crisp uniform pitched helical threads.',
    primitives: [
      // Long screw left
      { tag: 'polygon', attrs: { points: '12,12 22,12 20,16 14,16' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '15,16 19,16 19,46 17,53 15,46' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 20, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 27, x2: 20, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 20, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 20, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 20, y2: 40 }, role: 'stroke' },
      // Medium screw center
      { tag: 'polygon', attrs: { points: '27,14 37,14 35,18 29,18' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '30,18 34,18 34,43 32,49 30,43' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 24, x2: 35, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 29, x2: 35, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 34, x2: 35, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 39, x2: 35, y2: 37 }, role: 'stroke' },
      // Short screw right
      { tag: 'polygon', attrs: { points: '42,16 52,16 50,20 44,20' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '45,20 49,20 49,38 47,44 45,38' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 25, x2: 50, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 30, x2: 50, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 35, x2: 50, y2: 33 }, role: 'stroke' },
    ],
  },
  {
    id: 'expansion-bolt',
    index: 33,
    name: 'Expansion Bolt',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['expansion bolt', 'wedge anchor', 'concrete anchor', 'masonry', 'bolt'],
    fixSummary: 'Stripped outer border and centered diagonal heavy-duty masonry sleeve anchor bolt with hex nut, washer, and expansion cone.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,46 39,19 45,25 18,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,44 35,25 39,29 20,48' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 33, y2: 29 }, role: 'stroke' },
      // Washer & hex nut top-right
      { tag: 'polygon', attrs: { points: '38,16 48,26 46,28 36,18' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,13 46,11 53,18 51,23' }, role: 'surface' },
      // Tapered cone bottom-left
      { tag: 'polygon', attrs: { points: '12,46 18,52 13,53 11,51' }, role: 'accent' },
    ],
  },
  {
    id: 'insulation-cutter',
    index: 34,
    name: 'Insulation Cutter',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['shears', 'tin snips', 'insulation cutter', 'scissors', 'cutting'],
    fixSummary: 'Stripped outer border and centered diagonal heavy-duty compound cutting snips with curved jaws and ergonomic handles.',
    primitives: [
      // Handles bottom-left & top-right
      { tag: 'polygon', attrs: { points: '12,48 28,32 32,36 16,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,39 30,28 33,31 20,42' }, role: 'accent' },
      // Pivot joint
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 1.5 }, role: 'accent' },
      // Heavy curved cutting jaws top-right
      { tag: 'path', attrs: { d: 'M36 26 L44 12 C48 13 51 16 50 21 L40 28 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 30 L52 24 C53 28 50 33 45 34 L38 34 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'sealant-cartridge',
    index: 35,
    name: 'Sealant Cartridge',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['sealant cartridge', 'silicone tube', 'caulk', 'adhesive', 'nozzle'],
    fixSummary: 'Stripped outer border and aligned diagonal silicone sealant cartridge tube with tapered applicator tip.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,45 35,22 42,29 19,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '18,41 33,26 38,31 23,46' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 35, x2: 33, y2: 35 }, role: 'stroke' },
      // Shoulder & tapered nozzle top-right
      { tag: 'polygon', attrs: { points: '35,22 42,29 45,24 40,19' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '40,19 45,24 52,12' }, role: 'surface' },
    ],
  },
  {
    id: 'tile-spacers',
    index: 36,
    name: 'Tile Spacers',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['tile spacers', 'cross spacer', 'grout line', 'tiling', 'floor'],
    fixSummary: 'Stripped outer border and balanced 3 crisp uniform-arm cross tile spacers for accurate grout joints.',
    primitives: [
      // Large cross left
      { tag: 'polygon', attrs: { points: '21,19 27,19 27,29 37,29 37,35 27,35 27,45 21,45 21,35 11,35 11,29 21,29' }, role: 'surface' },
      // Medium cross bottom-right
      { tag: 'polygon', attrs: { points: '41,31 46,31 46,39 54,39 54,44 46,44 46,52 41,52 41,44 33,44 33,39 41,39' }, role: 'accent' },
      // Small cross top-right
      { tag: 'polygon', attrs: { points: '41,12 45,12 45,18 51,18 51,22 45,22 45,28 41,28 41,22 35,22 35,18 41,18' }, role: 'accent' },
    ],
  },
  {
    id: 'grout-cleaner',
    index: 37,
    name: 'Grout Cleaner',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['grout brush', 'scrubber', 'cleaning', 'bristles', 'tiling'],
    fixSummary: 'Stripped outer border and centered angled grout scrubbing brush with hanging handle and evenly spaced bristle tufts.',
    primitives: [
      // Handle & brush head
      { tag: 'path', attrs: { d: 'M12 41 L28 33 L47 13 C49 11 51 11 52 13 C54 14 54 17 52 19 L34 37 L15 46 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 15.5, r: 1.5 }, role: 'surface' },
      // Bristle block
      { tag: 'polygon', attrs: { points: '13,44 33,37 36,44 17,53' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 44, x2: 21, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 26, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 31, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'masking-dispenser',
    index: 38,
    name: 'Masking Dispenser',
    category: 'Fasteners, Sealants & Finish',
    keywords: ['masking tape', 'tape gun', 'painter tape', 'dispenser', 'trim'],
    fixSummary: 'Stripped outer border and centered handheld painter masking tape dispenser with circular tape spool, cutter blade, and roller.',
    primitives: [
      // Ergonomic grip handle
      { tag: 'polygon', attrs: { points: '34,36 42,31 53,46 46,52' }, role: 'accent' },
      // Main dispenser frame & tape roll
      { tag: 'circle', attrs: { cx: 34, cy: 24, r: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 24, r: 5 }, role: 'accent' },
      // Guide arm & feed roller left
      { tag: 'polygon', attrs: { points: '25,22 14,31 23,41 34,36' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 27, r: 3.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 35, x2: 17, y2: 41 }, role: 'stroke' },
    ],
  },
  {
    id: 'dust-extractor',
    index: 39,
    name: 'Dust Extractor',
    category: 'Power Tools & Prep',
    keywords: ['dust extractor', 'shop vac', 'hepa vacuum', 'cleanup', 'sander vac'],
    fixSummary: 'Stripped outer border and balanced rolling workshop HEPA dust extractor canister with ribbed suction hose and nozzle.',
    primitives: [
      // Canister body & top motor head
      { tag: 'rect', attrs: { x: 22, y: 15, width: 20, height: 8, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 23, width: 24, height: 22, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 28, width: 14, height: 11, rx: 1.5 }, role: 'accent' },
      // Wheeled base
      { tag: 'rect', attrs: { x: 18, y: 45, width: 28, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 50.5, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 50.5, r: 3 }, role: 'accent' },
      // Suction hose wrapping right to nozzle left
      { tag: 'path', attrs: { d: 'M36 18 C46 10 53 16 53 28 C53 41 48 45 44 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 34 L13 34 C11 34 11 38 13 38 L20 38' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 31, width: 5, height: 10, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'tool-belt',
    index: 40,
    name: 'Tool Belt',
    category: 'Power Tools & Prep',
    keywords: ['tool belt', 'pouch', 'carpenter belt', 'apron', 'storage'],
    fixSummary: 'Stripped outer border and constructed symmetrical carpenter work tool belt with central buckle strap and dual multi-pocket pouches.',
    primitives: [
      // Waist belt strap & side clips
      { tag: 'rect', attrs: { x: 11, y: 18, width: 42, height: 8, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 17, width: 8, height: 10, rx: 1 }, role: 'surface' },
      // Left pouch
      { tag: 'rect', attrs: { x: 13, y: 26, width: 14, height: 21, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 32, width: 10, height: 11, rx: 1 }, role: 'surface' },
      // Right pouch
      { tag: 'rect', attrs: { x: 37, y: 26, width: 14, height: 21, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 32, width: 10, height: 11, rx: 1 }, role: 'surface' },
      // Center hammer loop / pocket
      { tag: 'rect', attrs: { x: 27, y: 27, width: 10, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 22, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 49, cy: 22, r: 1 }, role: 'solid', noStroke: true },
    ],
  },
];
