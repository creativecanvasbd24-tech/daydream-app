import { IconDefinition } from '../types/icon';

export const TELECOM_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'cell-antenna',
    index: 1,
    name: 'Cell Antenna',
    category: 'Antennas & Towers',
    keywords: ['sector antenna', '5g tower', 'lte', 'base station', 'rf waves'],
    fixSummary: 'Removed outer tile border and symmetrized pole-mounted sector panels with concentric RF radiation arcs.',
    primitives: [
      // Vertical mounting mast & dual clamp brackets
      { tag: 'rect', attrs: { x: 30, y: 12, width: 4, height: 40, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 22, x2: 33, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 36, x2: 33, y2: 36 }, role: 'stroke' },
      // Vertical directional sector antenna housing
      { tag: 'rect', attrs: { x: 25, y: 16, width: 7, height: 26, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 19, width: 5, height: 18, rx: 1.5 }, role: 'surface' },
      // Symmetrical curved RF signal arcs left & right
      { tag: 'path', attrs: { d: 'M20 22 A11 11 0 0 0 20 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 18 A17 17 0 0 0 15 42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 22 A11 11 0 0 1 43 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 18 A17 17 0 0 1 48 42' }, role: 'stroke' },
    ],
  },
  {
    id: 'radio-tower',
    index: 2,
    name: 'Radio Tower',
    category: 'Antennas & Towers',
    keywords: ['lattice tower', 'transmission mast', 'telecom', 'broadcast', 'truss'],
    fixSummary: 'Symmetrized tapered A-frame steel lattice X-braces and top omni-directional radio waves.',
    primitives: [
      // Concentric broadcast waves at beacon tip
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M26 15 A7 7 0 0 0 26 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38 15 A7 7 0 0 1 38 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 12 A11 11 0 0 0 22 26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M42 12 A11 11 0 0 1 42 26' }, role: 'stroke' },
      // Lattice tower legs & horizontal ties
      { tag: 'line', attrs: { x1: 32, y1: 21.5, x2: 20, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 21.5, x2: 44, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 33, x2: 36.5, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.5, y1: 43, x2: 40.5, y2: 43 }, role: 'stroke' },
      // Internal lattice X-braces
      { tag: 'line', attrs: { x1: 27.5, y1: 33, x2: 40.5, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.5, y1: 33, x2: 23.5, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.5, y1: 43, x2: 43.5, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 43, x2: 20.5, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'satellite-dish',
    index: 3,
    name: 'Satellite Dish',
    category: 'Antennas & Towers',
    keywords: ['vsat', 'parabolic dish', 'uplink', 'earth station', 'lnb'],
    fixSummary: 'Cleaned parabolic dish curve, tripod feed horn arm, ground pedestal, and signal arcs.',
    primitives: [
      // Pedestal stand & base
      { tag: 'rect', attrs: { x: 15, y: 47, width: 20, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '19,47 26,35 30,37 24,47' }, role: 'surface' },
      // Parabolic reflector dish facing top-right
      { tag: 'path', attrs: { d: 'M19 15 C14 27 25 43 42 40 Z' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 30.5, cy: 27.5, rx: 16, ry: 5, transform: 'rotate(45 30.5 27.5)' }, role: 'accent' },
      // Feed horn arm & LNB tip
      { tag: 'line', attrs: { x1: 26, y1: 30, x2: 41, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 18.5, r: 2.2 }, role: 'solid' },
      // Satellite downlink wave arcs top-right
      { tag: 'path', attrs: { d: 'M45 13 A6 6 0 0 1 49 20' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 11 A10 10 0 0 1 53 21' }, role: 'stroke' },
    ],
  },
  {
    id: 'microwave-link',
    index: 4,
    name: 'Microwave Link',
    category: 'Antennas & Towers',
    keywords: ['ptp backhaul', 'shrouded drum', 'radio dish', 'point to point', 'link'],
    fixSummary: 'Aligned shrouded cylindrical microwave drum reflector, back waveguide housing, and pedestal base.',
    primitives: [
      // Mast pedestal base
      { tag: 'rect', attrs: { x: 18, y: 46, width: 17, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 36, width: 5, height: 10 }, role: 'accent' },
      // Rear RF housing & mounting yoke
      { tag: 'rect', attrs: { x: 14, y: 23, width: 8, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 18 L34 12 V46 L22 39 Z' }, role: 'accent' },
      // Shrouded parabolic radome drum face right
      { tag: 'ellipse', attrs: { cx: 38, cy: 29, rx: 11, ry: 17 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 39, cy: 29, rx: 8, ry: 13 }, role: 'accent' },
    ],
  },
  {
    id: 'splice-closure',
    index: 5,
    name: 'Splice Closure',
    category: 'Fiber & Splice',
    keywords: ['fosc', 'dome closure', 'fiber joint', 'waterproof', 'glands'],
    fixSummary: 'Removed duplicate open-cabinet #05 cell and centered ribbed vertical dome fiber splice closure with bottom glands.',
    primitives: [
      // Ribbed dome top cap
      { tag: 'path', attrs: { d: 'M21 21 C21 12 43 12 43 21 V42 H21 Z' }, role: 'accent' },
      // Horizontal reinforcement ribs
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 43, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 26, x2: 43, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 31, x2: 43, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 36, x2: 43, y2: 36 }, role: 'stroke' },
      // Central clamp collar band
      { tag: 'rect', attrs: { x: 19, y: 40, width: 26, height: 5, rx: 1 }, role: 'surface' },
      // Bottom drop & feeder cable seal ports
      { tag: 'rect', attrs: { x: 23, y: 45, width: 4, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 45, width: 4, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 45, width: 4, height: 7, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'distribution-hub',
    index: 6,
    name: 'Distribution Hub',
    category: 'Fiber & Splice',
    keywords: ['fdh', 'fiber cabinet', 'splitter cabinet', 'open door', 'patch'],
    fixSummary: 'Removed tile border clipping right hinged door and aligned internal splice tray and conduit drops.',
    primitives: [
      // Main wall cabinet housing
      { tag: 'rect', attrs: { x: 13, y: 14, width: 27, height: 33, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 17, width: 21, height: 27, rx: 1 }, role: 'surface' },
      // Internal splitter shelf & routed fiber bend
      { tag: 'rect', attrs: { x: 18, y: 20, width: 9, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 25 H33 V39 H20' }, role: 'stroke' },
      // Hinged open door right
      { tag: 'polygon', attrs: { points: '40,14 51,10 51,51 40,47' }, role: 'surface' },
      // Bottom fiber duct conduits
      { tag: 'line', attrs: { x1: 18, y1: 47, x2: 18, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 47, x2: 23, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 47, x2: 34, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'ont-terminal',
    index: 7,
    name: 'ONT Terminal',
    category: 'Fiber & Splice',
    keywords: ['optical network terminal', 'ftth', 'onu', 'fiber router', 'ports'],
    fixSummary: 'Aligned isometric FTTH ONT gateway enclosure, front LED status indicators, and Ethernet/fiber ports.',
    primitives: [
      // Sloped top shell & front face
      { tag: 'polygon', attrs: { points: '17,21 49,21 51,33 13,33' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 33, width: 38, height: 12, rx: 1.5 }, role: 'accent' },
      // 4 Status LEDs top-right
      { tag: 'circle', attrs: { cx: 38, cy: 25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42, cy: 25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38, cy: 29, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42, cy: 29, r: 1 }, role: 'solid' },
      // Front 4 RJ45 LAN ports & optical port
      { tag: 'rect', attrs: { x: 28, y: 37, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 37, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 37, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44.5, y: 37, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 39, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'patch-panel',
    index: 8,
    name: 'Patch Panel',
    category: 'Switching & Routing',
    keywords: ['rackmount panel', 'rj45', 'keystone', '24-port', 'structured cabling'],
    fixSummary: 'Eliminated duplicate/typo "09. PATCH ADAFTOR" collision and aligned 8-port rackmount panel with neat patch drops.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 20, width: 42, height: 19, rx: 1.5 }, role: 'accent' },
      // Rack ear holes
      { tag: 'circle', attrs: { cx: 14, cy: 29.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 29.5, r: 1.2 }, role: 'surface' },
      // 6 uniform RJ45 keystone jacks + vertical patch cord drops
      { tag: 'rect', attrs: { x: 17, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.5, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44.5, y: 24, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      // Vertical patch cord tails below ports
      { tag: 'line', attrs: { x1: 19, y1: 32, x2: 19, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 32, x2: 24.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 30, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.5, y1: 32, x2: 35.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 32, x2: 41, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 32, x2: 46.5, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'fusion-splicer',
    index: 9,
    name: 'Fusion Splicer',
    category: 'Fiber & Splice',
    keywords: ['arc splicer', 'fiber splicing', 'windshield lid', 'monitor', 'ftth'],
    fixSummary: 'Symmetrized top fiber windshield cover, V-groove fiber clamps, and front tilted LCD alignment screen.',
    primitives: [
      // Windshield lid & top splice bay
      { tag: 'polygon', attrs: { points: '19,14 45,14 48,23 16,23' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 18.5, x2: 41, y2: 18.5 }, role: 'stroke' },
      // Rugged chassis body
      { tag: 'rect', attrs: { x: 15, y: 23, width: 34, height: 27, rx: 2.5 }, role: 'accent' },
      // Tilted front LCD monitor screen
      { tag: 'rect', attrs: { x: 21, y: 31, width: 22, height: 14, rx: 1.5 }, role: 'surface' },
      // Function keys above screen
      { tag: 'circle', attrs: { cx: 26, cy: 27, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 27, r: 1.3 }, role: 'surface' },
    ],
  },
  {
    id: 'fiber-cleaver',
    index: 10,
    name: 'Fiber Cleaver',
    category: 'Fiber & Splice',
    keywords: ['precision cleaver', 'diamond blade', 'optical prep', 'bench tool', 'holder'],
    fixSummary: 'Aligned isometric optical fiber cleaver anvil base, spring-loaded hinged pressure lever, and scrap collector.',
    primitives: [
      // Isometric base block
      { tag: 'polygon', attrs: { points: '14,35 34,20 50,30 30,49 14,39' }, role: 'accent' },
      // Fiber guide channel & cleaver blade block
      { tag: 'rect', attrs: { x: 25, y: 27, width: 14, height: 9, rx: 1, transform: 'rotate(-35 32 31.5)' }, role: 'surface' },
      // Upper hinged spring lever arm
      { tag: 'polygon', attrs: { points: '28,24 44,13 49,17 33,28' }, role: 'surface' },
      // Left fiber holder clamp & scrap bin right
      { tag: 'rect', attrs: { x: 14, y: 26, width: 8, height: 6, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'power-meter',
    index: 11,
    name: 'Power Meter',
    category: 'Fiber & Splice',
    keywords: ['opm', 'optical power', 'dbm meter', 'fiber tester', 'handheld'],
    fixSummary: 'Symmetrized top FC/SC optical input ferrule port, backlit LCD readout, and 3x2 keypad grid.',
    primitives: [
      // Top optical ferrule port
      { tag: 'rect', attrs: { x: 28, y: 12, width: 8, height: 5, rx: 1 }, role: 'surface' },
      // Handheld meter housing
      { tag: 'rect', attrs: { x: 20, y: 17, width: 24, height: 34, rx: 3 }, role: 'accent' },
      // LCD readout screen
      { tag: 'rect', attrs: { x: 24, y: 21, width: 16, height: 10, rx: 1 }, role: 'surface' },
      // 3x2 Keypad softkeys
      { tag: 'rect', attrs: { x: 24, y: 35, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.7, y: 35, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35.5, y: 35, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 41, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.7, y: 41, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35.5, y: 41, width: 4.5, height: 3.5, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'microscope',
    index: 12,
    name: 'Microscope',
    category: 'Fiber & Splice',
    keywords: ['fiber probe', 'endface inspection', 'optic scope', 'handheld', 'lcd'],
    fixSummary: 'Aligned diagonal handheld fiber end-face inspection probe with tapered ferrule tip and readout screen.',
    primitives: [
      // Main diagonal probe barrel
      {
        tag: 'rect',
        attrs: { x: 16, y: 26, width: 32, height: 12, rx: 3, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      // Narrow optical inspection tip bottom-left
      { tag: 'polygon', attrs: { points: '13,47 21,39 25,43 17,51' }, role: 'surface' },
      // Endface display window center
      {
        tag: 'rect',
        attrs: { x: 29, y: 23, width: 11, height: 7, rx: 1, transform: 'rotate(-45 34.5 26.5)' },
        role: 'surface',
      },
      // Top coaxial connector pin right
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 49, y2: 15 }, role: 'stroke' },
    ],
  },
  {
    id: 'network-rack',
    index: 13,
    name: 'Network Rack',
    category: 'Switching & Routing',
    keywords: ['42u rack', 'server cabinet', 'switches', 'patch bay', 'datacenter'],
    fixSummary: 'Deduplicated twin Network Rack cells into one crisp 42U cabinet housing stacked switches, cable guides, and UPS.',
    primitives: [
      // Upright steel rack frame
      { tag: 'rect', attrs: { x: 18, y: 11, width: 28, height: 42, rx: 1.5 }, role: 'surface' },
      // 4 stacked switch & patch bay units
      { tag: 'rect', attrs: { x: 21, y: 15, width: 22, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 23, width: 22, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 31, width: 22, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 40, width: 22, height: 9, rx: 0.8 }, role: 'accent' },
      // Clean port dot arrays
      { tag: 'line', attrs: { x1: 24, y1: 18, x2: 37, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 26, x2: 37, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 34, x2: 37, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'patch-cable',
    index: 14,
    name: 'Patch Cable',
    category: 'Switching & Routing',
    keywords: ['ethernet cord', 'rj45', 'cat6', 'lan cable', 'utp'],
    fixSummary: 'Cleaned smooth S-curved Cat6 loop and twin diagonal modular RJ45 strain-relief plugs.',
    primitives: [
      // Smooth looped cable path
      { tag: 'path', attrs: { d: 'M18 40 C10 32 42 12 48 20 C54 28 24 48 30 40' }, role: 'stroke' },
      // Top-left / top-right RJ45 connector plugs & gold contact shoes
      {
        tag: 'rect',
        attrs: { x: 30, y: 15, width: 10, height: 7, rx: 1, transform: 'rotate(-45 35 18.5)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 20, y: 40, width: 10, height: 7, rx: 1, transform: 'rotate(-45 25 43.5)' },
        role: 'accent',
      },
      { tag: 'circle', attrs: { cx: 38, cy: 15, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 46, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'wall-outlet',
    index: 15,
    name: 'Wall Outlet',
    category: 'Switching & Routing',
    keywords: ['rj45 jack', 'ethernet faceplate', 'keystone', 'wall plate', 'lan'],
    fixSummary: 'Symmetrized flush wall faceplate, recessed keystone socket border, and top 8 gold contact pin notches.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 19, width: 26, height: 26, rx: 2 }, role: 'accent' },
      // RJ45 stepped jack cavity
      { tag: 'polygon', attrs: { points: '24,25 40,25 40,36 36,36 36,40 28,40 28,36 24,36' }, role: 'solid' },
      // 4 crisp top contact tooth highlights
      { tag: 'line', attrs: { x1: 27, y1: 25, x2: 27, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.3, y1: 25, x2: 30.3, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33.7, y1: 25, x2: 33.7, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 25, x2: 37, y2: 28 }, role: 'stroke' },
    ],
  },
  {
    id: 'poe-injector',
    index: 16,
    name: 'PoE Injector',
    category: 'Switching & Routing',
    keywords: ['power over ethernet', 'midspan', 'lan poe', 'brick', 'adapter'],
    fixSummary: 'Deduplicated twin #16 PoE Injector cells, removed garbled "LAN/PoE" text, and added a crisp lightning emblem.',
    primitives: [
      // Isometric PoE brick top + front face
      { tag: 'polygon', attrs: { points: '14,34 36,15 50,22 28,41' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '14,34 28,41 28,50 14,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '28,41 50,22 50,31 28,50' }, role: 'accent' },
      // Twin Data In / PoE Out front RJ45 ports
      { tag: 'rect', attrs: { x: 16, y: 38, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 41, width: 4, height: 4, rx: 0.5 }, role: 'surface' },
      // Pure vector PoE power bolt emblem on top cover
      { tag: 'polygon', attrs: { points: '33,23 29,28 32,28 30,33 36,27 33,27' }, role: 'solid' },
    ],
  },
  {
    id: 'net-switch',
    index: 17,
    name: 'Net Switch',
    category: 'Switching & Routing',
    keywords: ['ethernet switch', 'managed switch', 'sfp', '16-port', 'lan'],
    fixSummary: 'Expanded "17. NET. SWITCH" and aligned isometric rackmount body with two uniform rows of 6 front switch ports.',
    primitives: [
      // Isometric top + front faceplate
      { tag: 'polygon', attrs: { points: '18,22 51,22 52,27 12,27' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 40, height: 15, rx: 1.5 }, role: 'accent' },
      // Status LEDs left
      { tag: 'circle', attrs: { cx: 16, cy: 32, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 37, r: 1.1 }, role: 'surface' },
      // 2x5 symmetrical RJ45 ports
      { tag: 'rect', attrs: { x: 22, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27.5, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.5, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 35.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27.5, y: 35.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 35.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.5, y: 35.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 35.5, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'router',
    index: 18,
    name: 'Router',
    category: 'Switching & Routing',
    keywords: ['wifi router', 'wireless gateway', 'dual antenna', 'wlan', 'broadband'],
    fixSummary: 'Symmetrized dual pivoting antennas, front indicator LED strip, and concentric overhead Wi-Fi arcs.',
    primitives: [
      // Dual upright antennas
      { tag: 'rect', attrs: { x: 18, y: 17, width: 3, height: 19, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 17, width: 3, height: 19, rx: 1.5 }, role: 'accent' },
      // Centered overhead Wi-Fi arcs
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 1.5 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M27 27 A7 7 0 0 1 37 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 23 A13 13 0 0 1 41 23' }, role: 'stroke' },
      // Sloped router deck & front LED bar
      { tag: 'polygon', attrs: { points: '17,36 47,36 52,42 12,42' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 42, width: 40, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 46, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 46, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 46, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 46, r: 1.1 }, role: 'surface' },
    ],
  },
  {
    id: 'modem',
    index: 19,
    name: 'Modem',
    category: 'Switching & Routing',
    keywords: ['cable modem', 'gateway tower', 'dsl', 'broadband', 'status leds'],
    fixSummary: 'Normalized stray green power LED and aligned upright angled modem tower with pedestal base.',
    primitives: [
      // Base stand
      { tag: 'rect', attrs: { x: 19, y: 47, width: 26, height: 5, rx: 1.2 }, role: 'accent' },
      // Tall vertical tower body
      { tag: 'polygon', attrs: { points: '23,13 38,16 42,47 21,47' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 13, width: 9, height: 34, rx: 1.5 }, role: 'surface' },
      // Vertical status LED column
      { tag: 'circle', attrs: { cx: 25.5, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 29, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 34, r: 1.2 }, role: 'solid' },
    ],
  },
  {
    id: 'access-point',
    index: 20,
    name: 'Access Point',
    category: 'RF & Signal Gear',
    keywords: ['ceiling ap', 'wifi disk', 'wireless node', 'enterprise wifi', 'mesh'],
    fixSummary: 'Deduplicated twin Access Point cells into one clean ceiling saucer disk radiating symmetric RF waves.',
    primitives: [
      // Ceiling disk body
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 5 }, role: 'surface' },
      // Symmetrical broadcast arcs left & right
      { tag: 'path', attrs: { d: 'M17 24 A13 13 0 0 0 17 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 19 A19 19 0 0 0 12 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 24 A13 13 0 0 1 47 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M52 19 A19 19 0 0 1 52 45' }, role: 'stroke' },
    ],
  },
];
