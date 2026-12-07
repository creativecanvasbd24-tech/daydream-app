import { IconDefinition } from '../types/icon';

export const EV_INFRA_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'load-controller',
    index: 21,
    name: 'Load Controller',
    category: 'Power, Safety & Tests',
    keywords: ['dlm', 'load balancing', 'smart panel', 'current limit', 'sliders'],
    fixSummary: 'Aligned dynamic load controller faceplate, top current curve monitor screen, and 3 vertical fader sliders.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 34, rx: 3 }, role: 'accent' },
      // Upper load profile graph window
      { tag: 'rect', attrs: { x: 18, y: 19, width: 28, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 26 Q24 20 28 25 T36 24 T44 25' }, role: 'stroke' },
      // Bottom 3 current allocation slider tracks
      { tag: 'rect', attrs: { x: 18, y: 34, width: 10, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33, y1: 34, x2: 33, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 34, x2: 39, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 34, x2: 45, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 33, cy: 38, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 36, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'smart-gateway',
    index: 22,
    name: 'Smart Gateway',
    category: 'Access, UX & Telemetry',
    keywords: ['ocpp gateway', 'cellular router', 'lte antenna', 'telemetry', 'hub'],
    fixSummary: 'Symmetrized dual cellular antennas with side wave arcs, center Wi-Fi arcs, and desktop gateway chassis.',
    primitives: [
      // Dual vertical antennas left & right
      { tag: 'rect', attrs: { x: 17, y: 18, width: 3, height: 18, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 18, width: 3, height: 18, rx: 1.5 }, role: 'accent' },
      // Concentric center broadcast waves
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 1.6 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M27 26 A7 7 0 0 1 37 26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 22 A12 12 0 0 1 41 22' }, role: 'stroke' },
      // Sloped OCPP router box & front LEDs
      { tag: 'polygon', attrs: { points: '17,36 47,36 52,42 12,42' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 42, width: 40, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 46, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 46, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 46, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'station-meter',
    index: 23,
    name: 'Station Meter',
    category: 'Access, UX & Telemetry',
    keywords: ['kwh submeter', 'utility meter', 'smart counter', 'billing', 'energy'],
    fixSummary: 'Replaced "8088" and "kWh" font text with crisp pure-vector digital register bars inside the dome dial.',
    primitives: [
      { tag: 'rect', attrs: { x: 22, y: 40, width: 20, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 16 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 12 }, role: 'surface' },
      // Pure vector odometer digital register bar
      { tag: 'rect', attrs: { x: 23, y: 21, width: 18, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 24.5, x2: 38, y2: 24.5 }, role: 'stroke' },
      // Pure vector sub-meter disk slot & indicator below
      { tag: 'rect', attrs: { x: 24, y: 31, width: 16, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 38, x2: 37, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'power-cabinet',
    index: 24,
    name: 'Power Cabinet',
    category: 'Power, Safety & Tests',
    keywords: ['switchboard', 'breaker enclosure', 'high voltage', 'lv cabinet', 'distribution'],
    fixSummary: 'Deduplicated twin #24 Power Cabinet cells into one clean floor cabinet with louvers and high-voltage triangle.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 13, width: 30, height: 36, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 17, width: 22, height: 28, rx: 1 }, role: 'surface' },
      // Top & bottom cabinet vent louvers
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 40, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 23, x2: 40, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 40, x2: 40, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 43, x2: 40, y2: 43 }, role: 'stroke' },
      // Center HV hazard warning triangle + bolt
      { tag: 'polygon', attrs: { points: '32,26 26,36 38,36' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 49, width: 34, height: 3, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'transformer',
    index: 25,
    name: 'Transformer',
    category: 'Power, Safety & Tests',
    keywords: ['pad-mount', 'substation', 'step down', 'medium voltage', 'cooling fins'],
    fixSummary: 'Symmetrized pad-mounted transformer doors, side cooling radiator fins, and HV warning hazard badge.',
    primitives: [
      // Outer cooling fin blocks left & right
      { tag: 'rect', attrs: { x: 11, y: 20, width: 6, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 20, width: 6, height: 24, rx: 1 }, role: 'surface' },
      // Pad-mount transformer main vault doors
      { tag: 'rect', attrs: { x: 17, y: 14, width: 30, height: 34, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 48 }, role: 'stroke' },
      // Hazard badge right door & louvers left door
      { tag: 'polygon', attrs: { points: '39.5,21 35,29 44,29' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 23, x2: 28, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 27, x2: 28, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 31, x2: 28, y2: 31 }, role: 'stroke' },
      // Concrete mounting pad
      { tag: 'rect', attrs: { x: 13, y: 48, width: 38, height: 4, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'safety-bollard',
    index: 26,
    name: 'Safety Bollard',
    category: 'Power, Safety & Tests',
    keywords: ['crash post', 'wheel guard', 'charger protector', 'stripes', 'parking post'],
    fixSummary: 'Removed outer tile border clipping top/bottom ends and sharpened diagonal reflective hazard stripes & base flange.',
    primitives: [
      // Base anchor flange
      { tag: 'rect', attrs: { x: 20, y: 47, width: 24, height: 5, rx: 1.5 }, role: 'accent' },
      // Cylindrical rounded-domed steel bollard post
      { tag: 'path', attrs: { d: 'M25 47 V20 A7 7 0 0 1 39 20 V47 Z' }, role: 'surface' },
      // Crisp parallel diagonal reflective bands
      { tag: 'polygon', attrs: { points: '25,21 39,16 39,22 25,27' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,33 39,28 39,34 25,39' }, role: 'accent' },
    ],
  },
  {
    id: 'cable-cooler',
    index: 27,
    name: 'Cable Cooler',
    category: 'Cables & Cooling',
    keywords: ['liquid chiller', 'hpc radiator', 'thermal unit', 'fan', 'coolant'],
    fixSummary: 'Deduplicated twin #27 Cable Cooler cells into one fan radiator heat exchanger with supply & return coolant ports.',
    primitives: [
      // Liquid cooler fan housing
      { tag: 'rect', attrs: { x: 14, y: 15, width: 28, height: 34, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 29, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28, cy: 29, r: 3 }, role: 'accent' },
      // Crossed fan blades
      { tag: 'line', attrs: { x1: 22, y1: 23, x2: 34, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 23, x2: 22, y2: 35 }, role: 'stroke' },
      // Lower louver vents
      { tag: 'line', attrs: { x1: 19, y1: 42, x2: 37, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 45, x2: 37, y2: 45 }, role: 'stroke' },
      // Supply & return coolant loop pipes right
      { tag: 'path', attrs: { d: 'M42 23 H50 V28 H42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M42 36 H50 V41 H42' }, role: 'stroke' },
    ],
  },
  {
    id: 'liquid-cooled-cable',
    index: 28,
    name: 'Liquid-Cooled Cable',
    category: 'Cables & Cooling',
    keywords: ['hpc cord', 'coolant sleeve', 'high amp', 'cryo drop', 'snowflake'],
    fixSummary: 'Removed circular outer border and aligned diagonal jacketed cord with liquid droplet top-left and frost crystal bottom-right.',
    primitives: [
      // Diagonal liquid-cooled power conduit across center
      {
        tag: 'rect',
        attrs: { x: 12, y: 27, width: 40, height: 10, rx: 2, transform: 'rotate(-45 32 32)' },
        role: 'accent',
      },
      {
        tag: 'rect',
        attrs: { x: 21, y: 29, width: 22, height: 6, rx: 1, transform: 'rotate(-45 32 32)' },
        role: 'surface',
      },
      // Coolant droplet top-left
      { tag: 'path', attrs: { d: 'M18 14 C22 19 22 23 18 23 C14 23 14 19 18 14 Z' }, role: 'surface' },
      // Crisp symmetric 6-spoke frost asterisk bottom-right
      { tag: 'line', attrs: { x1: 44, y1: 38, x2: 44, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38.8, y1: 41, x2: 49.2, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49.2, y1: 41, x2: 38.8, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'connector-lock',
    index: 29,
    name: 'Connector Lock',
    category: 'Cables & Cooling',
    keywords: ['cable lock', 'anti-theft', 'padlock', 'latch security', 'unplug guard'],
    fixSummary: 'Symmetrized heavy shackle padlock overlapping a mated round EV connector pin cap with keyhole.',
    primitives: [
      // Shackle & padlock body top-left
      { tag: 'path', attrs: { d: 'M20 27 V20 A9 9 0 0 1 38 20 V27' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 27, width: 26, height: 22, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 36, r: 2.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 29, y1: 38, x2: 29, y2: 43 }, role: 'stroke' },
      // Overlapping round EV connector lock bezel bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 8.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 38, r: 2 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 43, y1: 40, x2: 43, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'station-sign',
    index: 30,
    name: 'Station Sign',
    category: 'Chargers & Stations',
    keywords: ['ev parking', 'totem sign', 'wayfinding', 'bay marker', 'pole sign'],
    fixSummary: 'Converted font-dependent "P / V" glyphs on the parking bay sign into a crisp vector EV charger badge & parking block.',
    primitives: [
      // Vertical signboard post & ground footing
      { tag: 'rect', attrs: { x: 30, y: 42, width: 4, height: 9 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 51, x2: 41, y2: 51 }, role: 'stroke' },
      // Rectangular wayfinding pylon sign face
      { tag: 'rect', attrs: { x: 21, y: 12, width: 22, height: 30, rx: 3 }, role: 'accent' },
      // Top mini EV charger emblem
      { tag: 'rect', attrs: { x: 26, y: 16, width: 12, height: 10, rx: 1.5 }, role: 'surface' },
      // Pure vector parking symbol pillar (replacing font "P")
      { tag: 'line', attrs: { x1: 28, y1: 30, x2: 28, y2: 38 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28, y: 30, width: 7, height: 4.5, rx: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'parking-sensor',
    index: 31,
    name: 'Parking Sensor',
    category: 'Power, Safety & Tests',
    keywords: ['ultrasonic bay', 'wheel detector', 'occupancy sensor', 'puck', 'ev space'],
    fixSummary: 'Removed circular border clipping vehicle wheel well and centered alloy tire above 3 ground ultrasonic arcs.',
    primitives: [
      // Wheel arch hood & road horizon line
      { tag: 'path', attrs: { d: 'M14 14 H50 V26 H14 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 12 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 2 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 12, y1: 38, x2: 52, y2: 38 }, role: 'stroke' },
      // Ultrasonic sensor wave arcs below pavement
      { tag: 'path', attrs: { d: 'M25 42 A10 10 0 0 0 39 42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 46 A16 16 0 0 0 43 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 50 A22 22 0 0 0 46 50' }, role: 'stroke' },
    ],
  },
  {
    id: 'reservation-kiosk',
    index: 32,
    name: 'Reservation Kiosk',
    category: 'Access, UX & Telemetry',
    keywords: ['booking screen', 'slot scheduler', 'touchscreen', 'check-in', 'ui'],
    fixSummary: 'Deduplicated twin #32 Reservation Kiosk cells into one interactive booking terminal with check confirmation & hand.',
    primitives: [
      // Touchscreen booking pedestal frame
      { tag: 'rect', attrs: { x: 16, y: 12, width: 26, height: 36, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 16, width: 20, height: 22, rx: 1.5 }, role: 'surface' },
      // Checkmark confirmation circle on screen
      { tag: 'circle', attrs: { cx: 29, cy: 25, r: 6 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '26,25 28,27 32,23' }, role: 'stroke' },
      // Interactive finger tap gesture bottom-right
      { tag: 'path', attrs: { d: 'M36 33 L42 30 L50 40 L44 50 L33 44 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'maintenance-panel',
    index: 33,
    name: 'Maintenance Panel',
    category: 'Power, Safety & Tests',
    keywords: ['service bus', 'diagnostic module', 'test block', 'pcb carrier', 'repair'],
    fixSummary: 'Eliminated adjacent unnumbered extra panel and centered modular maintenance relay block with 3 side terminals.',
    primitives: [
      // Left inline input conduit & main module housing
      { tag: 'rect', attrs: { x: 12, y: 28, width: 7, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 16, width: 24, height: 32, rx: 2 }, role: 'surface' },
      // Central 3 relay breaker contact blocks
      { tag: 'rect', attrs: { x: 24, y: 20, width: 14, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 29, width: 14, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 38, width: 14, height: 6, rx: 1 }, role: 'accent' },
      // Right 3 protruding test stab blades
      { tag: 'rect', attrs: { x: 43, y: 21, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 30, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 39, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'test-adapter',
    index: 34,
    name: 'Test Adapter',
    category: 'Cables & Cooling',
    keywords: ['evse simulator', 'cp signal box', 'commissioning', 'type 2 test', 'plug'],
    fixSummary: 'Aligned EVSE simulation breakout box, pilot-state selector tree, 3 output jacks, and trailing mains test plug.',
    primitives: [
      // Breakout simulation adapter box left
      { tag: 'rect', attrs: { x: 14, y: 16, width: 22, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18 28 H32 M25 22 V34' }, role: 'stroke' },
      // 3 stepped test terminal turrets right
      { tag: 'rect', attrs: { x: 36, y: 19, width: 7, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 26, width: 7, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 33, width: 7, height: 4, rx: 1 }, role: 'surface' },
      // Connecting test cable bottom to mains plug left
      { tag: 'path', attrs: { d: 'M43 28 H49 V47 H25' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 44, width: 8, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 45.5, x2: 17, y2: 45.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 48.5, x2: 17, y2: 48.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'cable-tester',
    index: 35,
    name: 'Cable Tester',
    category: 'Power, Safety & Tests',
    keywords: ['multimeter', 'continuity check', 'ground loop', 'probes', 'evse test'],
    fixSummary: 'Aligned handheld continuity meter housing, LCD readout, rotary dial, and twin parked test probes.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 14, width: 24, height: 32, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 16, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 36, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 34, x2: 28, y2: 38 }, role: 'stroke' },
      // Twin test probe wands right & bottom lead loop
      { tag: 'rect', attrs: { x: 42, y: 21, width: 3.5, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47.5, y: 21, width: 3.5, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 43.7, y1: 14, x2: 43.7, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49.2, y1: 14, x2: 49.2, y2: 21 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M26 46 V51 H47 V35' }, role: 'stroke' },
    ],
  },
  {
    id: 'fleet-hub',
    index: 36,
    name: 'Fleet Hub',
    category: 'Chargers & Stations',
    keywords: ['ev depot', 'commercial fleet', 'twin vehicles', 'canopy', 'charging'],
    fixSummary: 'Eliminated garbled "C4E" roof signage and aligned two parked fleet EVs beneath twin wall-mounted bay chargers.',
    primitives: [
      // Depot awning arch & back bay wall
      { tag: 'path', attrs: { d: 'M14 22 C14 14 50 14 50 22 H14 Z' }, role: 'accent' },
      // Left & right bay wallbox chargers
      { tag: 'rect', attrs: { x: 17, y: 24, width: 7, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 24, width: 7, height: 9, rx: 1 }, role: 'surface' },
      // Left parked EV car & right delivery EV van silhouette
      { tag: 'rect', attrs: { x: 13, y: 38, width: 16, height: 9, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 35, width: 16, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 40, width: 12, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 37, width: 12, height: 5, rx: 0.8 }, role: 'surface' },
      // Wheel hubs
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 26, cy: 48, r: 2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38, cy: 48, r: 2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 48, cy: 48, r: 2 }, role: 'solid' },
    ],
  },
  {
    id: 'preconditioning',
    index: 37,
    name: 'Preconditioning',
    category: 'Cables & Cooling',
    keywords: ['battery thermal', 'heating cooling', 'bms', 'snow flame', 'ev battery'],
    fixSummary: 'Aligned horizontal EV battery cell frame dividing symmetric cold-side snowflake crystals left from thermal flame right.',
    primitives: [
      // Battery module container + right terminal cap
      { tag: 'rect', attrs: { x: 12, y: 21, width: 37, height: 22, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 27, width: 4, height: 10, rx: 1 }, role: 'accent' },
      // Center thermal divider
      { tag: 'line', attrs: { x1: 30.5, y1: 21, x2: 30.5, y2: 43 }, role: 'stroke' },
      // Left 6-spoke frost crystal (pure geometric)
      { tag: 'line', attrs: { x1: 21, y1: 26, x2: 21, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15.8, y1: 29, x2: 26.2, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.2, y1: 29, x2: 15.8, y2: 35 }, role: 'stroke' },
      // Right heating flame icon
      { tag: 'path', attrs: { d: 'M39 25 C43 29 44 33 41 37 C38 39 35 37 36 33 C37 30 39 28 39 25 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'emergency-stop',
    index: 38,
    name: 'Emergency Stop',
    category: 'Power, Safety & Tests',
    keywords: ['e-stop', 'mushroom switch', 'emergency shutoff', 'safety button', 'station'],
    fixSummary: 'Replaced font-dependent "STOP" label on button cap with a clean pure-vector octagonal E-stop mushroom plunger.',
    primitives: [
      // Bottom mounting collar pedestal & shaft
      { tag: 'ellipse', attrs: { cx: 32, cy: 46, rx: 14, ry: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 30, width: 14, height: 15 }, role: 'surface' },
      // Domed/octagonal E-stop mushroom cap top
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 16, ry: 9 }, role: 'accent' },
      // Inner pure-vector octagonal stop emblem (no text)
      { tag: 'polygon', attrs: { points: '28,18 36,18 40,21 40,25 36,28 28,28 24,25 24,21' }, role: 'surface' },
    ],
  },
  {
    id: 'queue-display',
    index: 39,
    name: 'Queue Display',
    category: 'Access, UX & Telemetry',
    keywords: ['charging queue', 'waiting bay', 'slot board', 'digital sign', 'ev status'],
    fixSummary: 'Deduplicated twin #39 Queue Display cells, fixed "MUEUE" sheet typo, and replaced 01/02/03/EV font text with crisp 3-bay slot cards.',
    primitives: [
      // Queue display screen bezel
      { tag: 'rect', attrs: { x: 13, y: 14, width: 38, height: 36, rx: 3 }, role: 'surface' },
      // 3 uniform queue slot status cards top (replacing MUEUE / 01 02 03 text)
      { tag: 'rect', attrs: { x: 17, y: 19, width: 8, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 19, width: 8, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 19, width: 8, height: 10, rx: 1 }, role: 'accent' },
      // Sleek EV vehicle silhouette bottom center
      { tag: 'path', attrs: { d: 'M18 41 L21 34 H43 L46 41 V46 H18 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 41.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 41.5, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'session-receipt',
    index: 40,
    name: 'Session Receipt',
    category: 'Access, UX & Telemetry',
    keywords: ['kwh invoice', 'charging bill', 'ticket', 'barcode', 'receipt'],
    fixSummary: 'Replaced garbled "TICKET BISEHINE / Mixrga 2,700" raster text with clean header badge, summary rows, and barcode lines.',
    primitives: [
      // Zigzag perforated paper receipt top & bottom
      { tag: 'polygon', attrs: { points: '18,12 46,12 46,52 41,49 36,52 32,49 28,52 23,49 18,52' }, role: 'surface' },
      // Header pill badge
      { tag: 'rect', attrs: { x: 24, y: 16, width: 16, height: 5, rx: 1 }, role: 'accent' },
      // 3 crisp itemized session line rows (kWh / Rate / Total)
      { tag: 'line', attrs: { x1: 23, y1: 26, x2: 33, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 26, x2: 41, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 31, x2: 31, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 31, x2: 41, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 36, x2: 41, y2: 36 }, role: 'stroke' },
      // Bottom pure-vector barcode lines
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 23, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.5, y1: 41, x2: 26.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 41, x2: 30, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 41, x2: 34, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37.5, y1: 41, x2: 37.5, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 41, x2: 41, y2: 46 }, role: 'stroke' },
    ],
  },
];
