import { IconDefinition } from '../types/icon';

export const ELECTRICAL_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'insulation-tester',
    index: 21,
    name: 'Insulation Tester',
    category: 'Tools & Testing',
    keywords: ['megger', 'megohmmeter', 'high voltage', 'continuity', 'resistance'],
    fixSummary: 'Aligned horizontal ruggedized Megger unit, backlit LCD window, pushbuttons, and dual parked test leads.',
    primitives: [
      // Parked horizontal test probes top
      { tag: 'rect', attrs: { x: 18, y: 14, width: 12, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 14, width: 12, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M46 15.7 H51 V34 H49' }, role: 'stroke' },
      // Rugged horizontal tester case
      { tag: 'rect', attrs: { x: 14, y: 23, width: 35, height: 26, rx: 2.5 }, role: 'accent' },
      // LCD readout screen & bottom pushbuttons
      { tag: 'rect', attrs: { x: 18, y: 26, width: 18, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 39, width: 16, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 31, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 41, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'earth-tester',
    index: 22,
    name: 'Earth Tester',
    category: 'Tools & Testing',
    keywords: ['ground resistance', 'fall of potential', 'spools', 'earth stake', 'tester'],
    fixSummary: 'Cleaned analog resistance dial, ground symbol, dual wire reels, and connected test earth stake.',
    primitives: [
      // Dual top wire spools
      { tag: 'rect', attrs: { x: 16, y: 14, width: 9, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 14, width: 9, height: 7, rx: 1 }, role: 'accent' },
      // Tester box bottom-left
      { tag: 'rect', attrs: { x: 12, y: 25, width: 28, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 28, width: 14, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 42, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 42, x2: 34.5, y2: 39.5 }, role: 'stroke' },
      // Ground symbol inside box
      { tag: 'line', attrs: { x1: 18, y1: 39, x2: 18, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 43, x2: 21, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 45, x2: 19.5, y2: 45 }, role: 'stroke' },
      // Lead & test earth spike right
      { tag: 'path', attrs: { d: 'M37 17.5 H48 V26' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 45, y: 26, width: 6, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '46.5,30 49.5,30 48,49' }, role: 'accent' },
    ],
  },
  {
    id: 'cable-lug',
    index: 23,
    name: 'Cable Lug',
    category: 'Cables & Connectors',
    keywords: ['ring terminal', 'copper lug', 'crimp palm', 'eyelet', 'heavy wire'],
    fixSummary: 'Aligned chamfered diagonal crimp sleeve collar and oversized ring bolt eyelet palm.',
    primitives: [
      // Tubular crimp barrel bottom-left to center
      {
        tag: 'rect',
        attrs: { x: 14, y: 31, width: 22, height: 12, rx: 2, transform: 'rotate(-45 25 37)' },
        role: 'accent',
      },
      // Chamfered neck ring & circular eyelet palm top-right
      { tag: 'circle', attrs: { cx: 40, cy: 24, r: 11 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 24, r: 5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 19, cy: 43, rx: 4.5, ry: 2.5, transform: 'rotate(-45 19 43)' }, role: 'surface' },
    ],
  },
  {
    id: 'grounding-rod',
    index: 24,
    name: 'Grounding Rod',
    category: 'Grid & Grounding',
    keywords: ['earth electrode', 'copperbond rod', 'soil', 'clamp', 'earthing'],
    fixSummary: 'Removed tile border clipping earth cross-section and centered vertical ground spike, top U-clamp, and bonding wire.',
    primitives: [
      // Soil horizon fill bottom
      { tag: 'path', attrs: { d: 'M12 37 Q22 34 32 37 T52 37 V49 H12 Z' }, role: 'accent' },
      // Vertical steel/copper earth rod piercing soil
      { tag: 'polygon', attrs: { points: '30,13 34,13 34,47 32,51 30,47' }, role: 'surface' },
      // Top bonding clamp bracket & earthing wire
      { tag: 'rect', attrs: { x: 25, y: 17, width: 14, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 19.5 H45 C49 19.5 49 27 52 29' }, role: 'stroke' },
    ],
  },
  {
    id: 'surge-protector',
    index: 25,
    name: 'Surge Protector',
    category: 'Switchgear & Protection',
    keywords: ['spd', 'arrester', 'transient', 'varistor', 'din rail'],
    fixSummary: 'Normalized stray green cartridge flag and aligned 2-pole Type-2 DIN-rail surge protection cartridges.',
    primitives: [
      // Base 2-pole SPD module
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 42, rx: 2 }, role: 'surface' },
      // Top & bottom terminals
      { tag: 'circle', attrs: { cx: 25, cy: 15.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 15.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 48.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 48.5, r: 2 }, role: 'accent' },
      // Two pluggable varistor cartridge modules
      { tag: 'rect', attrs: { x: 20, y: 20, width: 10, height: 24, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 20, width: 10, height: 24, rx: 1.5 }, role: 'accent' },
      // Status indicator windows
      { tag: 'rect', attrs: { x: 22.5, y: 23, width: 5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36.5, y: 23, width: 5, height: 3.5, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'transformer',
    index: 26,
    name: 'Transformer',
    category: 'Grid & Grounding',
    keywords: ['control transformer', 'laminated core', 'windings', 'step down', 'coil'],
    fixSummary: 'Normalized stray copper coil tints and aligned E-I laminated iron core, channel brackets, and symmetric winding bands.',
    primitives: [
      // Top & bottom terminal rail & mounting feet
      { tag: 'rect', attrs: { x: 16, y: 13, width: 32, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 46, width: 32, height: 5, rx: 1 }, role: 'surface' },
      // Steel frame brackets
      { tag: 'rect', attrs: { x: 20, y: 18, width: 24, height: 28, rx: 1 }, role: 'surface' },
      // Left & right insulated coil bobbins with clean turns
      { tag: 'rect', attrs: { x: 14, y: 22, width: 12, height: 20, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 22, width: 12, height: 20, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 27, x2: 26, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 26, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 37, x2: 26, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 27, x2: 50, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 32, x2: 50, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 37, x2: 50, y2: 37 }, role: 'stroke' },
      // Central laminated core stack
      { tag: 'rect', attrs: { x: 26, y: 20, width: 12, height: 24 }, role: 'surface' },
    ],
  },
  {
    id: 'distribution-pole',
    index: 27,
    name: 'Distribution Pole',
    category: 'Grid & Grounding',
    keywords: ['utility pole', 'power line', 'overhead', 'crossarm', 'pole transformer'],
    fixSummary: 'Removed outer border clipping overhead wires and symmetrized twin crossarms, pin insulators, and pole transformer.',
    primitives: [
      // Vertical concrete/wood pole
      { tag: 'rect', attrs: { x: 30, y: 11, width: 4, height: 42, rx: 1 }, role: 'accent' },
      // Upper & lower horizontal crossarms
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 49, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 26, x2: 46, y2: 26 }, role: 'stroke' },
      // Pin insulators on crossarms
      { tag: 'circle', attrs: { cx: 18, cy: 16.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 46, cy: 16.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 24.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43, cy: 24.5, r: 1.5 }, role: 'solid' },
      // Symmetrical sagging overhead line arcs
      { tag: 'path', attrs: { d: 'M11 19 Q14.5 22 18 17.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 17.5 Q49.5 22 53 19' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M11 28 Q16 31 21 25.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 25.5 Q48 31 53 28' }, role: 'stroke' },
      // Pole-mounted transformer can left & switch box right
      { tag: 'rect', attrs: { x: 21, y: 34, width: 8, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 7, height: 8, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'electrical-insulator',
    index: 28,
    name: 'Electrical Insulator',
    category: 'Grid & Grounding',
    keywords: ['ceramic insulator', 'sheds', 'pin insulator', 'high voltage', 'porcelain'],
    fixSummary: 'Symmetrized tapered porcelain shed discs, top tie cap, and bottom mounting pin.',
    primitives: [
      // Top conductor clamp cap
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 6, rx: 1.5 }, role: 'surface' },
      // Central ceramic core & 4 progressively wider sheds
      { tag: 'rect', attrs: { x: 27, y: 18, width: 10, height: 29 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 20, width: 22, height: 4.5, rx: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 26.5, width: 28, height: 4.5, rx: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 33, width: 24, height: 4.5, rx: 2.2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 39.5, width: 18, height: 4.5, rx: 2.2 }, role: 'accent' },
      // Bottom mounting collar & stud
      { tag: 'rect', attrs: { x: 25, y: 46, width: 14, height: 5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'power-socket',
    index: 29,
    name: 'Power Socket',
    category: 'Controls & Safety',
    keywords: ['wall outlet', 'schuko', 'receptacle', 'ac socket', 'plug point'],
    fixSummary: 'Symmetrized flush wall faceplate, circular recessed Schuko well, twin contact holes, and top/bottom ground clips.',
    primitives: [
      // Square faceplate
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 4 }, role: 'surface' },
      // Circular recessed socket well
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12.5 }, role: 'accent' },
      // Twin L/N contact holes
      { tag: 'circle', attrs: { cx: 27.5, cy: 32, r: 2.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 36.5, cy: 32, r: 2.2 }, role: 'solid' },
      // Top & bottom earth clips
      { tag: 'line', attrs: { x1: 32, y1: 19.5, x2: 32, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 41, x2: 32, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'industrial-plug',
    index: 30,
    name: 'Industrial Plug',
    category: 'Controls & Safety',
    keywords: ['power cord', '2-pin plug', 'coupler', 'connector', 'heavy duty'],
    fixSummary: 'Sharpened molded plug housing, dual prongs, crisp bolt emblem, U-cable, and inline female socket coupler.',
    primitives: [
      // Left 2-pin plug body & prongs
      { tag: 'line', attrs: { x1: 18, y1: 13, x2: 18, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 13, x2: 24, y2: 19 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '13,19 29,19 26,33 16,33' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 33, width: 6, height: 6 }, role: 'surface' },
      // Connecting curved power cord bottom
      { tag: 'path', attrs: { d: 'M21 39 V43 C21 50 43 50 43 43 V39' }, role: 'stroke' },
      // Right inline socket coupler
      { tag: 'rect', attrs: { x: 36, y: 19, width: 14, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '37,34 49,34 47,40 39,40' }, role: 'accent' },
    ],
  },
  {
    id: 'wall-switch',
    index: 31,
    name: 'Wall Switch',
    category: 'Controls & Safety',
    keywords: ['light switch', 'twin rocker', '2-gang', 'wall plate', 'toggle'],
    fixSummary: 'Symmetrized square bezel faceplate and balanced dual-gang rocker paddles.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 20, width: 24, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 32, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 39, x2: 30, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 39, x2: 42, y2: 39 }, role: 'stroke' },
    ],
  },
  {
    id: 'dimmer-controller',
    index: 32,
    name: 'Dimmer Controller',
    category: 'Controls & Safety',
    keywords: ['rotary dimmer', 'lighting control', 'knob', 'wall switch', 'level'],
    fixSummary: 'Symmetrized square flush bezel, circular control ring, rotary knob, and top indicator tick.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 13 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 8.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 32, y2: 28 }, role: 'stroke' },
    ],
  },
  {
    id: 'emergency-stop-switch',
    index: 33,
    name: 'Emergency Stop Switch',
    category: 'Controls & Safety',
    keywords: ['e-stop', 'mushroom button', 'safety stop', 'pushbutton', 'control box'],
    fixSummary: 'Normalized bright yellow enclosure box to the unified duotone palette and aligned mushroom plunger head.',
    primitives: [
      // Mushroom domed cap & collar shaft top
      { tag: 'path', attrs: { d: 'M19 22 C19 15 45 15 45 22 V25 H19 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 25, width: 10, height: 5 }, role: 'surface' },
      // Industrial control station box bottom
      { tag: 'rect', attrs: { x: 15, y: 30, width: 34, height: 19, rx: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M15 38 H49' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 33, width: 14, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'electrical-enclosure',
    index: 34,
    name: 'Electrical Enclosure',
    category: 'Grid & Grounding',
    keywords: ['nema cabinet', 'metal cabinet', 'high voltage', 'panel door', 'hazard'],
    fixSummary: 'Normalized stray green cabinet and yellow warning tints to unified duotone with crisp lightning bolt warning triangle.',
    primitives: [
      // Steel NEMA cabinet box & hinged door
      { tag: 'rect', attrs: { x: 14, y: 13, width: 36, height: 38, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 17, width: 28, height: 30, rx: 1 }, role: 'surface' },
      // Side latch & hinge pins
      { tag: 'rect', attrs: { x: 40, y: 29, width: 4, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 20, width: 3, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 39, width: 3, height: 5 }, role: 'surface' },
      // Warning triangle top & crisp lightning bolt center
      { tag: 'polygon', attrs: { points: '30,19 25,27 35,27' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '31,29 27,36 30,36 28,43 34,34 31,34' }, role: 'solid' },
    ],
  },
  {
    id: 'cable-reel',
    index: 35,
    name: 'Cable Reel',
    category: 'Grid & Grounding',
    keywords: ['extension reel', 'cord drum', '4 sockets', 'portable power', 'worksite'],
    fixSummary: 'Replaced noisy micro-sockets on the drum face with 4 clean symmetrical 2-pin receptacles and tubular stand frame.',
    primitives: [
      // Tubular carry frame & bottom feet
      { tag: 'path', attrs: { d: 'M24 20 V14 A2 2 0 0 1 26 12 H38 A2 2 0 0 1 40 14 V20' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 50, x2: 48, y2: 50 }, role: 'stroke' },
      // Circular cord reel drum
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 15 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 10 }, role: 'surface' },
      // 4 crisp receptacle squares on center hub
      { tag: 'rect', attrs: { x: 25, y: 28, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 28, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 36, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 36, width: 6, height: 6, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'wire-ferrule',
    index: 36,
    name: 'Wire Ferrule',
    category: 'Cables & Connectors',
    keywords: ['bootlace ferrule', 'cord-end terminal', 'crimp sleeve', 'collar', 'stranded wire'],
    fixSummary: 'Aligned twin stepped bootlace ferrules with flared insulated nylon collars and smooth tinned metal tips.',
    primitives: [
      // Tall left bootlace ferrule
      { tag: 'rect', attrs: { x: 18, y: 12, width: 7, height: 22, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,34 26,34 27,37 27,51 16,51 16,37' }, role: 'accent' },
      // Shorter right bootlace ferrule
      { tag: 'rect', attrs: { x: 36, y: 18, width: 9, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '35,34 46,34 47,37 47,51 34,51 34,37' }, role: 'accent' },
    ],
  },
  {
    id: 'electrical-panel-lock',
    index: 37,
    name: 'Electrical Panel Lock',
    category: 'Controls & Safety',
    keywords: ['cabinet lock', 'quarter-turn', 'triangular key', 'panel security', 'latch'],
    fixSummary: 'Aligned quarter-turn cam lock cylinder latch on left and triangular utility key alongside on right.',
    primitives: [
      // Vertical cam latch bar left
      { tag: 'rect', attrs: { x: 13, y: 21, width: 20, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 24, width: 12, height: 26, rx: 2 }, role: 'accent' },
      // Lock cylinder & keyhole
      { tag: 'circle', attrs: { cx: 21, cy: 36, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 33.5, x2: 21, y2: 38.5 }, role: 'stroke' },
      // Matching utility panel key right
      { tag: 'polygon', attrs: { points: '44,17 52,25 49,33 39,33 36,25' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '44,21 47,26 41,26' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 33, width: 4, height: 17, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'phase-indicator',
    index: 38,
    name: 'Phase Indicator',
    category: 'Controls & Safety',
    keywords: ['l1 l2 l3', 'pilot lights', 'three phase', 'panel lamps', 'monitor'],
    fixSummary: 'Converted font-dependent "L1 L2 L3" and "I II" text into crisp geometric 1/2/3 phase indicator bars above three pilot lamps.',
    primitives: [
      // Panel bezel
      { tag: 'rect', attrs: { x: 12, y: 17, width: 40, height: 30, rx: 2.5 }, role: 'surface' },
      // Pure vector phase indicator bars (1, 2, 3 ticks) top
      { tag: 'line', attrs: { x1: 20, y1: 22, x2: 20, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 22, x2: 30.5, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33.5, y1: 22, x2: 33.5, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.5, y1: 22, x2: 41.5, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 22, x2: 44, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 22, x2: 46.5, y2: 25 }, role: 'stroke' },
      // 3 symmetric circular pilot indicator lamps
      { tag: 'circle', attrs: { cx: 20, cy: 33, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 33, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 33, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 33, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'power-quality-analyzer',
    index: 39,
    name: 'Power Quality Analyzer',
    category: 'Tools & Testing',
    keywords: ['harmonics', 'oscilloscope', 'waveform', 'sine wave', 'meter'],
    fixSummary: 'Removed outer tile border and cleaned waveform oscilloscope screen, graticule axis, and function keys.',
    primitives: [
      // Rugged analyzer housing
      { tag: 'rect', attrs: { x: 12, y: 15, width: 40, height: 34, rx: 3 }, role: 'accent' },
      // Waveform display screen
      { tag: 'rect', attrs: { x: 16, y: 19, width: 32, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 28.5, x2: 46, y2: 28.5 }, role: 'stroke' },
      // Smooth continuous AC sine waveform
      { tag: 'path', attrs: { d: 'M18 28.5 Q21.5 21 25 28.5 T32 28.5 T39 28.5 T46 28.5' }, role: 'stroke' },
      // Bottom 4 softkeys
      { tag: 'rect', attrs: { x: 18, y: 41, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25.5, y: 41, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 41, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 41, width: 5, height: 4, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'electrical-maintenance-tag',
    index: 40,
    name: 'Electrical Maintenance Tag',
    category: 'Controls & Safety',
    keywords: ['lockout tagout', 'loto', 'danger tag', 'do not operate', 'safety'],
    fixSummary: 'Replaced raster "DANGER / DO NOT OPERATE" font text with a clean pure-vector danger lozenge badge and notice bars.',
    primitives: [
      // Chamfered top-corner maintenance hang tag
      { tag: 'polygon', attrs: { points: '22,12 42,12 47,17 47,52 17,52 17,17' }, role: 'surface' },
      // Brass/steel grommet hole top
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 2.2 }, role: 'accent' },
      // Top "DANGER" warning pill banner (pure vector rectangle)
      { tag: 'rect', attrs: { x: 21, y: 23, width: 22, height: 8, rx: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 27, x2: 39, y2: 27 }, role: 'stroke' },
      // Notice text lines bottom
      { tag: 'line', attrs: { x1: 23, y1: 37, x2: 41, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 41, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 47, x2: 38, y2: 47 }, role: 'stroke' },
    ],
  },
];
