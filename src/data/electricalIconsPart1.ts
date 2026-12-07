import { IconDefinition } from '../types/icon';

export const ELECTRICAL_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'distribution-board',
    index: 1,
    name: 'Distribution Board',
    category: 'Switchgear & Protection',
    keywords: ['panelboard', 'breaker box', 'load center', 'din rail', 'mcb'],
    fixSummary: 'Removed outer tile border clipping the hinged cabinet door and aligned internal DIN-rail breakers and busbars.',
    primitives: [
      // Recessed cabinet body right
      { tag: 'rect', attrs: { x: 24, y: 12, width: 28, height: 39, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 15, width: 22, height: 33, rx: 1 }, role: 'surface' },
      // Top DIN rail row of 4 MCBs + main switch
      { tag: 'rect', attrs: { x: 29, y: 18, width: 18, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33.5, y1: 18, x2: 33.5, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 18, x2: 38, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 18, x2: 42.5, y2: 29 }, role: 'stroke' },
      // Bottom neutral/earth terminal bar
      { tag: 'rect', attrs: { x: 29, y: 34, width: 18, height: 6, rx: 1 }, role: 'accent' },
      // Open hinged cabinet door left (3D perspective)
      { tag: 'polygon', attrs: { points: '12,10 24,14 24,49 12,53' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 15, x2: 21, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 47, x2: 21, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'circuit-breaker',
    index: 2,
    name: 'Circuit Breaker',
    category: 'Switchgear & Protection',
    keywords: ['mccb', 'molded case', 'trip switch', 'main breaker', 'protection'],
    fixSummary: 'Symmetrized 3-pole top/bottom terminal barriers, central operating toggle, and trip test bezel.',
    primitives: [
      // Top & bottom 3-pole terminal blocks
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 47, width: 28, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 11, x2: 27, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 11, x2: 37, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 47, x2: 27, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 47, x2: 37, y2: 53 }, role: 'stroke' },
      // Molded case body
      { tag: 'rect', attrs: { x: 16, y: 17, width: 32, height: 30, rx: 2 }, role: 'accent' },
      // Recessed central switch escutcheon & toggle lever
      { tag: 'rect', attrs: { x: 22, y: 24, width: 20, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 27, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 36, r: 1.3 }, role: 'solid' },
    ],
  },
  {
    id: 'miniature-breaker',
    index: 3,
    name: 'Miniature Breaker',
    category: 'Switchgear & Protection',
    keywords: ['mcb', 'din rail', 'single pole', 'switchgear', 'breaker'],
    fixSummary: 'Removed outer tile box and centered DIN-rail profile, single-pole housing, toggle lever, and screw terminals.',
    primitives: [
      // Horizontal DIN rail behind unit
      { tag: 'rect', attrs: { x: 11, y: 25, width: 42, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 29, x2: 53, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 35, x2: 53, y2: 35 }, role: 'stroke' },
      // Vertical 1-pole MCB housing
      { tag: 'rect', attrs: { x: 23, y: 11, width: 16, height: 42, rx: 2 }, role: 'surface' },
      // Upper/lower screw clamp circles
      { tag: 'circle', attrs: { cx: 31, cy: 15.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 48.5, r: 2.2 }, role: 'accent' },
      // Protruding curved toggle actuator on front step
      { tag: 'path', attrs: { d: 'M33 23 H41 L43 34 H33 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 9, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'residual-current-device',
    index: 4,
    name: 'Residual Current Device',
    category: 'Switchgear & Protection',
    keywords: ['rcd', 'rccb', 'gfci', 'earth leakage', 'test button'],
    fixSummary: 'Converted font-dependent "T" test button text into a pure vector indicator and symmetrized 6 screw terminals.',
    primitives: [
      // 2-pole RCD modular housing
      { tag: 'rect', attrs: { x: 16, y: 11, width: 32, height: 42, rx: 2 }, role: 'surface' },
      // Top & bottom 3 screw terminals
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 15.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 15.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 48.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 48.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 48.5, r: 2.2 }, role: 'accent' },
      // Center face band with pure geometric T-test button & toggle switch
      { tag: 'rect', attrs: { x: 16, y: 21, width: 32, height: 22 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 24, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21.5, y1: 26, x2: 24.5, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 26, x2: 23, y2: 28.5 }, role: 'stroke' },
      // Rocker toggle right
      { tag: 'rect', attrs: { x: 34, y: 26, width: 10, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 8, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'electrical-isolator',
    index: 5,
    name: 'Electrical Isolator',
    category: 'Switchgear & Protection',
    keywords: ['rotary switch', 'disconnect', 'safety switch', 'ip65', 'lockout'],
    fixSummary: 'Symmetrized enclosure mounting lugs and centered rotary selector knob dial.',
    primitives: [
      // Mounting ears left & right
      { tag: 'rect', attrs: { x: 13, y: 18, width: 4, height: 7, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 39, width: 4, height: 7, rx: 0.8 }, role: 'surface' },
      // Main switch enclosure
      { tag: 'rect', attrs: { x: 17, y: 12, width: 30, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 15, width: 24, height: 34, rx: 1.5 }, role: 'surface' },
      // Central rotary selector dial & handle bar
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 24, width: 4, height: 16, rx: 1.2 }, role: 'surface' },
      // Corner screw dots
      { tag: 'circle', attrs: { cx: 23, cy: 18, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 18, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 23, cy: 46, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 46, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'contactor',
    index: 6,
    name: 'Contactor',
    category: 'Switchgear & Protection',
    keywords: ['magnetic relay', 'motor starter', 'coil', 'three phase', 'terminals'],
    fixSummary: 'Symmetrized top and bottom multi-tier screw terminals, center coil armature indicator, and side wings.',
    primitives: [
      // Top & bottom 3-phase power terminal tiers
      { tag: 'rect', attrs: { x: 19, y: 11, width: 26, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 42, width: 26, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 17, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 47, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 47, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 47, r: 2 }, role: 'surface' },
      // Center contactor body & side auxiliary lugs
      { tag: 'rect', attrs: { x: 13, y: 26, width: 38, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 22, width: 28, height: 20, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 29, width: 10, height: 6, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'overload-relay',
    index: 7,
    name: 'Overload Relay',
    category: 'Switchgear & Protection',
    keywords: ['thermal overload', 'motor protection', 'trip dial', 'reset', 'relay'],
    fixSummary: 'Aligned 3 top copper stab prongs, rotary FLA current adjustment dial, test/reset buttons, and 4 lower terminals.',
    primitives: [
      // 3 top stab prongs for mounting under contactor
      { tag: 'rect', attrs: { x: 21, y: 11, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 30.5, y: 11, width: 3, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 11, width: 3, height: 6 }, role: 'surface' },
      // Relay housing
      { tag: 'rect', attrs: { x: 16, y: 17, width: 32, height: 27, rx: 2 }, role: 'accent' },
      // Controls face (reset bar left, current dial right)
      { tag: 'rect', attrs: { x: 20, y: 21, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 25, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 25, x2: 41.5, y2: 22.5 }, role: 'stroke' },
      // Lower 4 terminal screws
      { tag: 'rect', attrs: { x: 18, y: 34, width: 28, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 40, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 40, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 40, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 40, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'fuse-holder',
    index: 8,
    name: 'Fuse Holder',
    category: 'Switchgear & Protection',
    keywords: ['din fuse', 'modular disconnect', 'carrier', '2-pole', 'panel'],
    fixSummary: 'Centered 2-pole DIN-rail fuse carrier doors over horizontal rail with clean top/bottom clamping terminals.',
    primitives: [
      // Horizontal DIN rail behind module
      { tag: 'rect', attrs: { x: 11, y: 26, width: 42, height: 12, rx: 1 }, role: 'surface' },
      // 2-pole modular housing
      { tag: 'rect', attrs: { x: 16, y: 12, width: 32, height: 40, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52 }, role: 'stroke' },
      // Twin pull-out fuse carrier drawers front
      { tag: 'rect', attrs: { x: 19, y: 22, width: 10, height: 19, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 22, width: 10, height: 19, rx: 1 }, role: 'accent' },
      // Upper & lower terminal screws
      { tag: 'circle', attrs: { cx: 24, cy: 16.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 16.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 47.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 47.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'cartridge-fuse',
    index: 9,
    name: 'Cartridge Fuse',
    category: 'Cables & Connectors',
    keywords: ['ceramic fuse', 'glass fuse', 'cylindrical', 'ferrule', 'overcurrent'],
    fixSummary: 'Aligned diagonal ceramic cartridge fuse barrel and symmetrical metallic end caps at 45 degrees.',
    primitives: [
      {
        tag: 'rect',
        attrs: { x: 11, y: 25, width: 42, height: 14, rx: 2.5, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
      {
        tag: 'rect',
        attrs: { x: 11, y: 25, width: 10, height: 14, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 43, y: 25, width: 10, height: 14, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
    ],
  },
  {
    id: 'terminal-block',
    index: 10,
    name: 'Terminal Block',
    category: 'Cables & Connectors',
    keywords: ['barrier strip', 'screw terminal', 'wiring block', '4-way', 'connectors'],
    fixSummary: 'Symmetrized 4-way barrier terminal strip bays with uniform top/bottom screw clamping recesses.',
    primitives: [
      // Outer barrier strip base
      { tag: 'rect', attrs: { x: 11, y: 21, width: 42, height: 22, rx: 1.5 }, role: 'surface' },
      // 4 clamping bays with barrier fins
      { tag: 'rect', attrs: { x: 13.5, y: 23, width: 7, height: 18, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 23, width: 7, height: 18, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.5, y: 23, width: 7, height: 18, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43.5, y: 23, width: 7, height: 18, rx: 0.8 }, role: 'accent' },
      // Centered terminal screw heads top & bottom
      { tag: 'circle', attrs: { cx: 17, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17, cy: 37, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 37, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 37, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 27, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 37, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'busbar',
    index: 11,
    name: 'Busbar',
    category: 'Cables & Connectors',
    keywords: ['copper bar', 'earth bar', 'neutral link', 'standoff insulator', 'distribution'],
    fixSummary: 'Normalized stray copper/bronze bar fill to unified duotone palette and spaced 3 mounting standoff studs evenly.',
    primitives: [
      // 3 insulated standoff posts top & bottom
      { tag: 'rect', attrs: { x: 16, y: 19, width: 6, height: 26, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 19, width: 6, height: 26, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 19, width: 6, height: 26, rx: 1 }, role: 'surface' },
      // Horizontal conductor busbar across middle
      { tag: 'rect', attrs: { x: 11, y: 27, width: 42, height: 10, rx: 1 }, role: 'accent' },
      // Hex clamping nuts & tap holes
      { tag: 'rect', attrs: { x: 15, y: 22, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 22, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 22, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 32, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 32, r: 1.3 }, role: 'surface' },
    ],
  },
  {
    id: 'cable-gland',
    index: 12,
    name: 'Cable Gland',
    category: 'Cables & Connectors',
    keywords: ['strain relief', 'pg gland', 'waterproof connector', 'locknut', 'seal'],
    fixSummary: 'Symmetrized domed compression cap, central hex flange nut, O-ring seal, and lower threaded entry barrel.',
    primitives: [
      // Top domed cable seal
      { tag: 'path', attrs: { d: 'M21 20 C21 13 43 13 43 20 V24 H21 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 17, rx: 7, ry: 2 }, role: 'surface' },
      // Upper hex compression nut
      { tag: 'rect', attrs: { x: 17, y: 24, width: 30, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 24, x2: 25, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 24, x2: 39, y2: 33 }, role: 'stroke' },
      // Body collar & center hex locknut
      { tag: 'rect', attrs: { x: 20, y: 33, width: 24, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 38, width: 30, height: 7, rx: 1.5 }, role: 'accent' },
      // Bottom threaded barrel
      { tag: 'rect', attrs: { x: 22, y: 45, width: 20, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 48.5, x2: 42, y2: 48.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'conduit-connector',
    index: 13,
    name: 'Conduit Connector',
    category: 'Cables & Connectors',
    keywords: ['emt coupling', 'threaded bushing', 'conduit fitting', 'hex gland', 'pipe'],
    fixSummary: 'Aligned angled cylindrical bore, centered hex wrench collar, and crisp external pipe threads.',
    primitives: [
      // Back threaded barrel right
      { tag: 'ellipse', attrs: { cx: 43, cy: 26, rx: 9, ry: 12 }, role: 'accent' },
      // Center hex flange
      { tag: 'polygon', attrs: { points: '30,17 40,21 40,39 30,45 22,39 22,23' }, role: 'surface' },
      // Front socket collar & inner dark bore left
      { tag: 'ellipse', attrs: { cx: 23, cy: 35, rx: 9, ry: 12 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 22, cy: 35, rx: 5.5, ry: 8 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 21.5, cy: 35, rx: 3, ry: 4.5 }, role: 'solid' },
    ],
  },
  {
    id: 'junction-box',
    index: 14,
    name: 'Junction Box',
    category: 'Grid & Grounding',
    keywords: ['ip65 enclosure', 'terminal box', 'wiring box', 'grommets', 'weatherproof'],
    fixSummary: 'Symmetrized square IP65 enclosure, 4 corner lid screws, and 4 cardinal rubber entry knockouts.',
    primitives: [
      // 4 side cable entry glands
      { tag: 'rect', attrs: { x: 27, y: 12, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 47, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 5, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 27, width: 5, height: 10, rx: 1 }, role: 'accent' },
      // Square junction box housing & lid
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 19, width: 26, height: 26, rx: 2 }, role: 'surface' },
      // 4 corner lid screws
      { tag: 'circle', attrs: { cx: 22.5, cy: 22.5, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 22.5, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 41.5, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 41.5, r: 1.4 }, role: 'solid' },
    ],
  },
  {
    id: 'cable-tray',
    index: 15,
    name: 'Cable Tray',
    category: 'Cables & Connectors',
    keywords: ['wireway', 'cable management', 'perforated tray', 'ladder', 'bundle'],
    fixSummary: 'Replaced busy uneven holes and stray border with clean isometric U-channel tray and bundled cables.',
    primitives: [
      // Isometric metal U-channel tray bottom-left to top-right
      { tag: 'polygon', attrs: { points: '12,34 40,12 52,18 24,42' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,34 12,41 24,49 24,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '24,42 52,18 52,25 24,49' }, role: 'accent' },
      // Thick bundled cables sweeping along channel
      { tag: 'path', attrs: { d: 'M18 37 L44 16' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 39 L47 18' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 41 L49 20' }, role: 'stroke' },
      // Uniform side ventilation slots
      { tag: 'circle', attrs: { cx: 31, cy: 40, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 34, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 28, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'wire-stripper',
    index: 16,
    name: 'Wire Stripper',
    category: 'Tools & Testing',
    keywords: ['cable stripper', 'pliers', 'insulation', 'gauge notches', 'electrician'],
    fixSummary: 'Symmetrized opposing notched stripping jaws, central pivot spring, and flared ergonomic handles.',
    primitives: [
      // Notched jaw blades top
      { tag: 'path', attrs: { d: 'M28 12 L25 26 L30 28 L31 12 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 12 L39 26 L34 28 L33 12 Z' }, role: 'surface' },
      // Central pivot screw
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 1.4 }, role: 'surface' },
      // Return spring
      { tag: 'path', attrs: { d: 'M28 33 L32 35 L36 33' }, role: 'stroke' },
      // Flared insulated handles bottom
      { tag: 'path', attrs: { d: 'M28 30 C23 36 20 43 19 51 C21 52 24 51 25 48 C26 42 28 36 30 31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 30 C41 36 44 43 45 51 C43 52 40 51 39 48 C38 42 36 36 34 31 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'crimping-tool',
    index: 17,
    name: 'Crimping Tool',
    category: 'Tools & Testing',
    keywords: ['ratchet crimper', 'lug crimper', 'ferrule', 'compound pliers', 'termination'],
    fixSummary: 'Symmetrized compound ratcheting crimp jaw head, die pivot pins, and contoured dual handles.',
    primitives: [
      // Heavy compound crimping jaw head top
      { tag: 'path', attrs: { d: 'M27 12 L23 26 L30 29 L31 12 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M37 12 L41 26 L34 29 L33 12 Z' }, role: 'accent' },
      // Crimp die nests
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 27, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 27, r: 2 }, role: 'surface' },
      // Ratchet link bar
      { tag: 'rect', attrs: { x: 27, y: 31, width: 10, height: 4, rx: 1 }, role: 'surface' },
      // Flared grip handles
      { tag: 'path', attrs: { d: 'M27 32 L18 51 C20 53 23 52 24 49 L30 35 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M37 32 L46 51 C44 53 41 52 40 49 L34 35 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'voltage-tester',
    index: 18,
    name: 'Voltage Tester',
    category: 'Tools & Testing',
    keywords: ['two-pole tester', 'continuity', 'probe', 'led bar', 'test lead'],
    fixSummary: 'Normalized stray red/green LED fills to unified duotone and aligned twin test probes & connecting cord.',
    primitives: [
      // Probe tips top
      { tag: 'line', attrs: { x1: 23, y1: 12, x2: 23, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 12, x2: 40, y2: 19 }, role: 'stroke' },
      // Left simple test handle & right LED indicator handle
      { tag: 'rect', attrs: { x: 19, y: 19, width: 8, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 19, width: 10, height: 25, rx: 2 }, role: 'surface' },
      // Stepped LED voltage scale segments
      { tag: 'rect', attrs: { x: 38, y: 22, width: 4, height: 11, rx: 0.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 37, r: 1.5 }, role: 'solid' },
      // U-connecting flexible test cord bottom
      { tag: 'path', attrs: { d: 'M23 43 V47 C23 52 40 52 40 47 V44' }, role: 'stroke' },
    ],
  },
  {
    id: 'multimeter',
    index: 19,
    name: 'Multimeter',
    category: 'Tools & Testing',
    keywords: ['digital multimeter', 'dmm', 'voltmeter', 'rotary dial', 'probes'],
    fixSummary: 'Replaced raster "0000" text on LCD with pure geometric digit bars and normalized red probe accent.',
    primitives: [
      // Multimeter housing left
      { tag: 'rect', attrs: { x: 15, y: 12, width: 26, height: 38, rx: 3 }, role: 'accent' },
      // LCD screen with pure geometric readout segments
      { tag: 'rect', attrs: { x: 19, y: 16, width: 18, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 20.5, x2: 24.5, y2: 20.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.5, y1: 20.5, x2: 29, y2: 20.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 20.5, x2: 33.5, y2: 20.5 }, role: 'stroke' },
      // Rotary range dial
      { tag: 'circle', attrs: { cx: 28, cy: 34, r: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 31, y2: 37 }, role: 'stroke' },
      // Input jacks bottom
      { tag: 'circle', attrs: { cx: 22, cy: 45, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 28, cy: 45, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 34, cy: 45, r: 1.5 }, role: 'solid' },
      // Dual test probes right
      { tag: 'rect', attrs: { x: 44, y: 20, width: 3.5, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 20, width: 3.5, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45.7, y1: 14, x2: 45.7, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50.7, y1: 14, x2: 50.7, y2: 20 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 45 V51 H48 V34' }, role: 'stroke' },
    ],
  },
  {
    id: 'clamp-meter',
    index: 20,
    name: 'Clamp Meter',
    category: 'Tools & Testing',
    keywords: ['amp clamp', 'ct jaw', 'current meter', 'ammeter', 'ac/dc'],
    fixSummary: 'Symmetrized upper hinged circular transformer jaws, side trigger lever, rotary range dial, and LCD window.',
    primitives: [
      // Hinged split CT clamp ring top
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 10.5, x2: 32, y2: 15 }, role: 'stroke' },
      // Trigger lever left & body handle bottom
      { tag: 'polygon', attrs: { points: '25,33 19,37 25,40' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 29, width: 16, height: 23, rx: 2.5 }, role: 'accent' },
      // Selector dial & rectangular LCD readout
      { tag: 'circle', attrs: { cx: 32, cy: 34.5, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 40, width: 10, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
];
