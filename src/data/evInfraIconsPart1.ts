import { IconDefinition } from '../types/icon';

export const EV_INFRA_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'ac-wall-charger',
    index: 1,
    name: 'AC Wall Charger',
    category: 'Chargers & Stations',
    keywords: ['wallbox', 'level 2', 'home charger', 'j1772', 'evse'],
    fixSummary: 'Removed outer tile border and aligned compact AC wallbox, center holster dock, and U-loop charging cord.',
    primitives: [
      // Wallbox charger cabinet
      { tag: 'rect', attrs: { x: 16, y: 12, width: 24, height: 28, rx: 3 }, role: 'accent' },
      // Status light & center connector cradle
      { tag: 'line', attrs: { x1: 22, y1: 18, x2: 34, y2: 18 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 24, y: 24, width: 8, height: 10, rx: 1.5 }, role: 'surface' },
      // Hanging J-loop charge cable & plug right
      { tag: 'path', attrs: { d: 'M28 40 V45 C28 52 46 52 46 44 V32' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42, y: 22, width: 7, height: 10, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'dc-fast-charger',
    index: 2,
    name: 'DC Fast Charger',
    category: 'Chargers & Stations',
    keywords: ['hpc', 'supercharger', 'level 3', 'ccs', 'kiosk'],
    fixSummary: 'Symmetrized upright DC fast-charging monolith, recessed HMI screen, pedestal plinth, and twin side holstered cords.',
    primitives: [
      // Bottom floor plinth
      { tag: 'rect', attrs: { x: 18, y: 47, width: 28, height: 5, rx: 1 }, role: 'accent' },
      // Tall charger kiosk column
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 35, rx: 2 }, role: 'accent' },
      // Top illuminated HMI screen & payment window
      { tag: 'rect', attrs: { x: 24, y: 16, width: 16, height: 11, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 31, width: 12, height: 8, rx: 1 }, role: 'surface' },
      // Left & right draped HPC liquid-cooled cables
      { tag: 'path', attrs: { d: 'M20 23 C13 24 13 42 20 44' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44 23 C51 24 51 42 44 44' }, role: 'stroke' },
    ],
  },
  {
    id: 'ultra-fast-cabinet',
    index: 3,
    name: 'Ultra Fast Cabinet',
    category: 'Chargers & Stations',
    keywords: ['power cabinet', '350kw', 'rectifier stack', 'hv warning', 'substation'],
    fixSummary: 'Removed outer tile border clipping vents and aligned double rectifier doors, louver intake grills, and HV warning emblem.',
    primitives: [
      // Base plinth & heavy twin-door power cabinet
      { tag: 'rect', attrs: { x: 13, y: 47, width: 38, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 14, width: 28, height: 33, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 14, x2: 28, y2: 47 }, role: 'stroke' },
      // Cooling louvers on left door
      { tag: 'line', attrs: { x1: 17, y1: 20, x2: 25, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 24, x2: 25, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 28, x2: 25, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 38, x2: 25, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 42, x2: 25, y2: 42 }, role: 'stroke' },
      // Warning triangle + bolt on right door
      { tag: 'polygon', attrs: { points: '35,20 30,29 40,29' }, role: 'accent' },
      // Side cable rack box right
      { tag: 'rect', attrs: { x: 42, y: 18, width: 8, height: 29, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'type-1-plug',
    index: 4,
    name: 'Type 1 Plug',
    category: 'Plugs & Adapters',
    keywords: ['sae j1772', 'level 2 plug', 'release latch', 'north america', 'ac coupler'],
    fixSummary: 'Eliminated mislabeled duplicate #05 Type 1 cell and aligned ergonomic J1772 barrel, release latch lever, and pistol grip.',
    primitives: [
      // Front cylindrical mating barrel left
      { tag: 'rect', attrs: { x: 12, y: 22, width: 8, height: 11, rx: 1 }, role: 'surface' },
      // Ergonomic Type-1 body + top thumb release latch
      { tag: 'path', attrs: { d: 'M20 20 H33 L49 38 L44 43 L30 33 H20 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 20 L25 16 H35 L39 21' }, role: 'stroke' },
      // Cable strain boot bottom-right
      { tag: 'line', attrs: { x1: 46, y1: 40, x2: 52, y2: 46, 'stroke-width': 3 }, role: 'stroke' },
    ],
  },
  {
    id: 'type-2-plug',
    index: 5,
    name: 'Type 2 Plug',
    category: 'Plugs & Adapters',
    keywords: ['mennekes', 'iec 62196', '7-pin', 'europe ac', 'ev coupler'],
    fixSummary: 'Centered 7-pin chamfered cylindrical Mennekes barrel left with angled pistol grip handle and cable boot right.',
    primitives: [
      // Ergonomic grip handle curving down-right
      { tag: 'path', attrs: { d: 'M27 20 H41 L51 39 L44 44 L34 33 H27 Z' }, role: 'accent' },
      // 7-pin circular D-profile connector barrel face left
      { tag: 'circle', attrs: { cx: 21, cy: 27, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 27, r: 6.5 }, role: 'surface' },
      // 7 clean symmetric IEC contact pin dots (1 center + 6 surrounding)
      { tag: 'circle', attrs: { cx: 21, cy: 27, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18, cy: 24, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 24, cy: 24, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 28.5, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 28.5, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 31, r: 1.1 }, role: 'solid' },
    ],
  },
  {
    id: 'ccs-plug',
    index: 6,
    name: 'CCS Plug',
    category: 'Plugs & Adapters',
    keywords: ['combo 1', 'combo 2', 'dc fast', 'figure 8', 'high power'],
    fixSummary: 'Symmetrized figure-8 CCS combo connector face with upper AC signal pins and twin heavy lower HVDC pins.',
    primitives: [
      // Upper AC round lobe & lower rounded DC lobe joined cleanly
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 40, rx: 14 }, role: 'accent' },
      // Upper circular AC port well + 5 pins
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 21, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 21, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 27, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 27, r: 1.2 }, role: 'solid' },
      // Bottom horizontal HV DC+ / DC- pin bay
      { tag: 'rect', attrs: { x: 21, y: 36, width: 22, height: 11, rx: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 41.5, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 41.5, r: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'chademo-plug',
    index: 7,
    name: 'CHAdeMO Plug',
    category: 'Plugs & Adapters',
    keywords: ['chademo', 'circular dc', 'fast charge', '4-quadrant', 'japan'],
    fixSummary: 'Symmetrized outer circular shroud and 4 evenly spaced quadrant power & CAN-bus pin wells.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 19 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 15 }, role: 'surface' },
      // Top/bottom signal well & left/right HV power wells
      { tag: 'circle', attrs: { cx: 32, cy: 23.5, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 40.5, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 32, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 32, r: 4.5 }, role: 'accent' },
      // Center contact pins inside wells
      { tag: 'circle', attrs: { cx: 23.5, cy: 32, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 32, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 23.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 40.5, r: 1.3 }, role: 'solid' },
    ],
  },
  {
    id: 'nacs-plug',
    index: 8,
    name: 'NACS Plug',
    category: 'Plugs & Adapters',
    keywords: ['j3400', 'tesla connector', 'slim handle', 'supercharger', 'ev plug'],
    fixSummary: 'Removed mislabeled duplicate (1,10) copy and refined sleek ergonomic NACS streamlined pistol handle.',
    primitives: [
      // Sleek streamlined pistol connector curve
      {
        tag: 'path',
        attrs: { d: 'M12 22 H26 C35 22 41 25 47 36 L52 44 L47 47 L38 35 C34 31 28 31 23 33 H12 Z' },
        role: 'surface',
      },
      // Thumb push button & cable relief boot
      { tag: 'rect', attrs: { x: 14, y: 24, width: 6, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 49, y1: 45, x2: 53, y2: 50, 'stroke-width': 3 }, role: 'stroke' },
    ],
  },
  {
    id: 'portable-charger',
    index: 9,
    name: 'Portable Charger',
    category: 'Plugs & Adapters',
    keywords: ['iccb', 'mobile connector', 'travel evse', 'granny charger', 'brick'],
    fixSummary: 'Eliminated mislabeled NACS copy (1,10) and retained true diagonal ICCB portable charger brick with dual wall & EV cords.',
    primitives: [
      // Center portable EVSE control brick angled
      {
        tag: 'rect',
        attrs: { x: 23, y: 22, width: 14, height: 24, rx: 2.5, transform: 'rotate(20 30 34)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 26, y: 26, width: 8, height: 6, rx: 1, transform: 'rotate(20 30 29)' },
        role: 'surface',
      },
      // Left cord to Type-1 plug & right cord to wall plug
      { tag: 'path', attrs: { d: 'M24 44 C20 51 15 48 15 40 V25' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 12, y: 17, width: 6, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 22 C41 14 48 18 48 26 V37' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 44, y: 37, width: 8, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 44, x2: 46, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 44, x2: 50, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'cable-reel',
    index: 10,
    name: 'Cable Reel',
    category: 'Cables & Cooling',
    keywords: ['retractor', 'hose reel', 'winding drum', 'extension', 'garage'],
    fixSummary: 'Symmetrized circular coiled cord drum, central hub cap, and mounting crank brackets.',
    primitives: [
      // Concentric cable reel drum
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 17 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 5 }, role: 'accent' },
      // Top-left & bottom-right pivot/plug handles
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 21, y2: 24, 'stroke-width': 3 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 40, x2: 49, y2: 46, 'stroke-width': 3 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 47, width: 26, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'pedestal-charger',
    index: 11,
    name: 'Pedestal Charger',
    category: 'Chargers & Stations',
    keywords: ['bollard charger', 'single post', 'commercial evse', 'street charger', 'column'],
    fixSummary: 'Aligned slim commercial pedestal column, HMI status readout, holster dock, and base plate.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 48, width: 24, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 36, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 16, width: 10, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 26, width: 10, height: 13, rx: 1.5 }, role: 'surface' },
      // Side hanging cord loop
      { tag: 'path', attrs: { d: 'M40 28 C47 28 47 45 40 45' }, role: 'stroke' },
    ],
  },
  {
    id: 'dual-port-charger',
    index: 12,
    name: 'Dual-Port Charger',
    category: 'Chargers & Stations',
    keywords: ['two-vehicle', 'double evse', 'commercial wallbox', 'twin cord', 'parking'],
    fixSummary: 'Deduplicated twin #12 Dual-Port Charger cells into one balanced double-bay EVSE housing with twin cords.',
    primitives: [
      // Wide dual-port charger cabinet
      { tag: 'rect', attrs: { x: 17, y: 13, width: 30, height: 27, rx: 3 }, role: 'accent' },
      // Twin recessed display/socket modules
      { tag: 'rect', attrs: { x: 21, y: 18, width: 9, height: 11, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 18, width: 9, height: 11, rx: 1.2 }, role: 'surface' },
      // Twin balanced hanging U-cords bottom
      { tag: 'path', attrs: { d: 'M25.5 29 V45 C25.5 51 14 51 14 44 V26 H17' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38.5 29 V45 C38.5 51 50 51 50 44 V26 H47' }, role: 'stroke' },
    ],
  },
  {
    id: 'station-canopy',
    index: 13,
    name: 'Station Canopy',
    category: 'Chargers & Stations',
    keywords: ['solar carport', 'charging hub', 'roof shade', 'shelter', 'pv canopy'],
    fixSummary: 'Removed outer tile border clipping roof overhang and aligned sloped solar array canopy over twin pillars & charger.',
    primitives: [
      // Angled cantilevered solar array canopy roof top
      { tag: 'polygon', attrs: { points: '12,24 22,13 52,13 44,24' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 33, y2: 13 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 24, x2: 43, y2: 13 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 18.5, x2: 48, y2: 18.5 }, role: 'stroke' },
      // Support posts & ground slab
      { tag: 'line', attrs: { x1: 19, y1: 24, x2: 19, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 24, x2: 45, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 50, x2: 52, y2: 50 }, role: 'stroke' },
      // Standing pedestal charger under canopy
      { tag: 'rect', attrs: { x: 27, y: 31, width: 10, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 34, width: 6, height: 5, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'cable-holder',
    index: 14,
    name: 'Cable Holder',
    category: 'Cables & Cooling',
    keywords: ['wall hook', 'cord hanger', 'coil mount', 'organizer', 'saddle'],
    fixSummary: 'Symmetrized top wall-mount anchor saddle, thick coiled charging cable rings, and bottom plug tail.',
    primitives: [
      // Top wall mounting saddle bracket
      { tag: 'rect', attrs: { x: 23, y: 12, width: 18, height: 10, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 16, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 37, cy: 16, r: 1.2 }, role: 'solid' },
      // Thick coiled cable ring hanging from bracket
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 15 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 10 }, role: 'surface' },
      // Trailing plug head left bottom
      { tag: 'line', attrs: { x1: 17, y1: 44, x2: 14, y2: 50, 'stroke-width': 3 }, role: 'stroke' },
    ],
  },
  {
    id: 'connector-holster',
    index: 15,
    name: 'Connector Holster',
    category: 'Plugs & Adapters',
    keywords: ['dummy socket', 'plug dock', 'wall holder', 'j1772 dock', 'parked'],
    fixSummary: 'Aligned square wall mounting plate, sloped protective holster pocket, and docked vertical EV gun handle.',
    primitives: [
      // Back square holster wall plate
      { tag: 'rect', attrs: { x: 15, y: 13, width: 34, height: 30, rx: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 17, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 17, r: 1.2 }, role: 'solid' },
      // Dock pocket & inserted EV connector handle
      { tag: 'rect', attrs: { x: 24, y: 17, width: 16, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 24, width: 9, height: 15, rx: 2 }, role: 'surface' },
      // Exiting J-loop cable bottom
      { tag: 'path', attrs: { d: 'M32 39 V46 C32 52 46 52 46 46 V43' }, role: 'stroke' },
    ],
  },
  {
    id: 'cable-adapter',
    index: 16,
    name: 'Cable Adapter',
    category: 'Plugs & Adapters',
    keywords: ['nacs to ccs', 'j1772 adapter', 'coupler', 'converter', 'extension'],
    fixSummary: 'Deduplicated twin #16 Cable Adapter cells into one diagonal heavy-duty inline coupler barrel.',
    primitives: [
      // Outer center cylindrical coupler barrel at 45 deg
      {
        tag: 'rect',
        attrs: { x: 16, y: 25, width: 32, height: 14, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
      // End locking sleeve collars
      {
        tag: 'rect',
        attrs: { x: 11, y: 27, width: 11, height: 10, rx: 1.5, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 42, y: 27, width: 11, height: 10, rx: 1.5, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
    ],
  },
  {
    id: 'rfid-access-card',
    index: 17,
    name: 'RFID Access Card',
    category: 'Access, UX & Telemetry',
    keywords: ['tap card', 'nfc', 'member fob', 'authentication', 'contactless'],
    fixSummary: 'Aligned scanner receiver pad, held RFID access keycard, and crisp concentric contactless NFC wave arcs.',
    primitives: [
      // Dark receiver scanner pad left
      { tag: 'rect', attrs: { x: 13, y: 21, width: 22, height: 22, rx: 3 }, role: 'accent' },
      // Tilted RFID keycard being tapped
      {
        tag: 'rect',
        attrs: { x: 20, y: 24, width: 19, height: 13, rx: 2, transform: 'rotate(-20 29.5 30.5)' },
        role: 'surface',
      },
      { tag: 'rect', attrs: { x: 23, y: 27, width: 5, height: 4, rx: 0.8, transform: 'rotate(-20 25.5 29)' }, role: 'accent' },
      // Hand silhouette bottom-right tapping card
      { tag: 'path', attrs: { d: 'M32 36 L44 33 L51 42 L43 50 L31 44 Z' }, role: 'accent' },
      // Contactless RFID arcs top-right
      { tag: 'path', attrs: { d: 'M37 18 A8 8 0 0 1 44 25' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 14 A13 13 0 0 1 48 24' }, role: 'stroke' },
    ],
  },
  {
    id: 'payment-terminal',
    index: 18,
    name: 'Payment Terminal',
    category: 'Access, UX & Telemetry',
    keywords: ['pos reader', 'credit card', 'tap to pay', 'kiosk pay', 'keypad'],
    fixSummary: 'Symmetrized rugged outdoor payment reader housing, upper contactless NFC screen, and 3x3 numeric keypad.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 40, rx: 3 }, role: 'accent' },
      // Top contactless tap display screen
      { tag: 'rect', attrs: { x: 22, y: 16, width: 20, height: 13, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 22.5, r: 1.5 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M32 19 A5 5 0 0 1 32 26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 17 A8 8 0 0 1 35 28' }, role: 'stroke' },
      // Lower numeric keypad grid
      { tag: 'rect', attrs: { x: 22, y: 33, width: 12, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 33, x2: 26, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 33, x2: 30, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 38, x2: 34, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 42.5, x2: 34, y2: 42.5 }, role: 'stroke' },
      // Side card tap/insert slot
      { tag: 'rect', attrs: { x: 37, y: 35, width: 5, height: 10, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'status-display',
    index: 19,
    name: 'Status Display',
    category: 'Access, UX & Telemetry',
    keywords: ['charging dashboard', 'soc monitor', 'battery progress', 'screen', 'kiosk'],
    fixSummary: 'Deduplicated twin #19 Status Display cells into one crisp monitor showing battery SOC meter and fast-charge bolt.',
    primitives: [
      // Monitor bezel & pedestal stand
      { tag: 'rect', attrs: { x: 12, y: 15, width: 40, height: 27, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 18, width: 34, height: 21, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 42, width: 6, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 48, width: 20, height: 3, rx: 1 }, role: 'accent' },
      // Top-left battery charge level bar inside display
      { tag: 'rect', attrs: { x: 18, y: 21, width: 17, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 23, width: 10, height: 4, rx: 0.6 }, role: 'surface' },
      // Bottom charge progress bar & lightning icon right
      { tag: 'rect', attrs: { x: 18, y: 32, width: 28, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,20 39,25 41.5,25 40,29 45,24 42.5,24' }, role: 'solid' },
    ],
  },
  {
    id: 'charging-app',
    index: 20,
    name: 'Charging App',
    category: 'Access, UX & Telemetry',
    keywords: ['mobile ev app', 'station locator', 'map pin', 'remote start', 'smartphone'],
    fixSummary: 'Converted font-dependent "START" button label into a pure vector power-play trigger pill under clean EV location pin.',
    primitives: [
      // Smartphone bezel outline
      { tag: 'rect', attrs: { x: 20, y: 11, width: 24, height: 42, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 15, width: 18, height: 34, rx: 1.5 }, role: 'surface' },
      // Map locator pin top center
      { tag: 'path', attrs: { d: 'M32 19 C28 19 26 22 26 25.5 C26 30 32 36 32 36 C32 36 38 30 38 25.5 C38 22 36 19 32 19 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 2.3 }, role: 'surface' },
      // Pure vector "START" pill CTA button bottom (no <text>)
      { tag: 'rect', attrs: { x: 25, y: 40, width: 14, height: 6, rx: 3 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30.5,41.5 34,43 30.5,44.5' }, role: 'surface' },
    ],
  },
];
