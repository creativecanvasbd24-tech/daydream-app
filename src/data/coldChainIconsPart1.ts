import { IconDefinition } from '../types/icon';

export const COLD_CHAIN_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'refrigerated-truck',
    index: 1,
    name: 'Refrigerated Truck',
    category: 'Reefer Transport & Boxes',
    keywords: ['reefer truck', 'cold chain', 'refrigerated transport', 'snowflake', 'delivery'],
    fixSummary: 'Removed soft rounded gray card background and centered a symmetric 6-arm vector snowflake inside the insulated reefer truck box beneath the cab-top condenser unit.',
    primitives: [
      // Roof refrigeration unit over box front
      { tag: 'rect', attrs: { x: 24, y: 16, width: 14, height: 6, rx: 1 }, role: 'surface' },
      // Insulated cargo box
      { tag: 'rect', attrs: { x: 10, y: 22, width: 29, height: 21, rx: 1.5 }, role: 'accent' },
      // 6-arm snowflake inside cargo box
      { tag: 'line', attrs: { x1: 24.5, y1: 26.5, x2: 24.5, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.3, y1: 29.5, x2: 29.7, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.3, y1: 35.5, x2: 29.7, y2: 29.5 }, role: 'stroke' },
      // Cab right
      { tag: 'path', attrs: { d: 'M39 27 H48 L54 34 V43 H39 V27 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '42,30 47,30 51,35 42,35' }, role: 'accent' },
      // Wheels
      { tag: 'circle', attrs: { cx: 18, cy: 45, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 45, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'insulated-box',
    index: 2,
    name: 'Insulated Box',
    category: 'Reefer Transport & Boxes',
    keywords: ['thermal box', 'foam mailer', 'cold parcel', 'eps cooler', 'packaging'],
    fixSummary: 'Aligned isometric thermal carton faces with clean orientation arrows on the left panel and 6-point snowflake badge on the right.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,12 52,21 32,30 12,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,21 32,30 32,51 12,42' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,30 52,21 52,42 32,51' }, role: 'accent' },
      // Lid sealing tape & center split
      { tag: 'line', attrs: { x1: 22, y1: 16.5, x2: 42, y2: 25.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 25.5, x2: 22, y2: 31 }, role: 'stroke' },
      // Up orientation arrows left face
      { tag: 'line', attrs: { x1: 16, y1: 35, x2: 16, y2: 41 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,37 16,35 17.5,37' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 37, x2: 20, y2: 43 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18.5,39 20,37 21.5,39' }, role: 'stroke' },
      // Snowflake right face
      { tag: 'line', attrs: { x1: 42, y1: 30, x2: 42, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 33, x2: 47, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 39, x2: 47, y2: 33 }, role: 'stroke' },
    ],
  },
  {
    id: 'cold-warehouse',
    index: 3,
    name: 'Cold Warehouse',
    category: 'Facilities & Storage',
    keywords: ['cold storage', 'freezer warehouse', 'facility', 'depot', 'refrigeration'],
    fixSummary: 'Refined roof-mounted industrial condenser rack above cold facility bay displaying centered snowflake crest and chilled pallet door.',
    primitives: [
      // Roof chiller deck
      { tag: 'rect', attrs: { x: 21, y: 12, width: 22, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 15, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 15, x2: 40, y2: 15 }, role: 'stroke' },
      // Warehouse gable roof & building
      { tag: 'polygon', attrs: { points: '9,28 32,18 55,28 55,31 9,31' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 31, width: 40, height: 20 }, role: 'surface' },
      // Snowflake emblem left
      { tag: 'line', attrs: { x1: 21, y1: 35, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 38, x2: 26, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 44, x2: 26, y2: 38 }, role: 'stroke' },
      // Insulated roll-up dock bay right
      { tag: 'rect', attrs: { x: 32, y: 35, width: 16, height: 16, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 39, x2: 48, y2: 39 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 45, width: 4.5, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40.5, y: 45, width: 4.5, height: 6 }, role: 'surface' },
    ],
  },
  {
    id: 'walk-in-freezer',
    index: 4,
    name: 'Walk-In Freezer',
    category: 'Facilities & Storage',
    keywords: ['walk-in cooler', 'cold room', 'insulated door', 'thermostat', 'freezer'],
    fixSummary: 'Aligned heavy walk-in cold-room frame hinges, safety latch cam handle, viewport window, and external digital thermostat keypad.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 12, width: 32, height: 40, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 16, width: 22, height: 34, rx: 1 }, role: 'accent' },
      // Door hinges left
      { tag: 'rect', attrs: { x: 16, y: 20, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 4, height: 5, rx: 0.5 }, role: 'surface' },
      // Viewport window & safety latch
      { tag: 'rect', attrs: { x: 25, y: 21, width: 8, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 34, width: 9, height: 3, rx: 1 }, role: 'surface' },
      // External digital thermostat panel right
      { tag: 'rect', attrs: { x: 43, y: 24, width: 10, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 27, width: 6, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 34.5, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 49.5, cy: 34.5, r: 0.9 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'blast-freezer',
    index: 5,
    name: 'Blast Freezer',
    category: 'Facilities & Storage',
    keywords: ['blast chiller', 'shock freezer', 'commercial cabinet', 'rapid cool', 'airflow'],
    fixSummary: 'Aligned twin-door blast chiller cabinet, top fan louver band, and crisp downward cold airflow arrows.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 12, width: 38, height: 38, rx: 2 }, role: 'accent' },
      // Top header compressor & display strip
      { tag: 'rect', attrs: { x: 13, y: 12, width: 38, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 14, width: 8, height: 3, rx: 0.5 }, role: 'accent' },
      // Left & right insulated doors
      { tag: 'rect', attrs: { x: 16, y: 22, width: 14, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 22, width: 14, height: 24, rx: 1 }, role: 'surface' },
      // Door pulls & downward blast arrows
      { tag: 'line', attrs: { x1: 27, y1: 32, x2: 27, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 32, x2: 37, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 25, x2: 22, y2: 31 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '20,29 22,31 24,29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 25, x2: 42, y2: 31 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,29 42,31 44,29' }, role: 'stroke' },
      // Cabinet feet
      { tag: 'line', attrs: { x1: 18, y1: 50, x2: 18, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 50, x2: 46, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'industrial-chiller',
    index: 6,
    name: 'Industrial Chiller',
    category: 'Chillers, Coils & HVAC',
    keywords: ['process chiller', 'glycol unit', 'coolant skid', 'hvac', 'gauge'],
    fixSummary: 'Cleaned skid-mounted industrial chiller piping, liquid coolant level droplet gauge, and lower pressure dial.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 22, width: 34, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 46, width: 38, height: 4, rx: 1 }, role: 'surface' },
      // Top expansion tank & loop pipe
      { tag: 'rect', attrs: { x: 18, y: 12, width: 12, height: 10, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 14, width: 11, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 26 H10 V42 H14' }, role: 'stroke' },
      // Refrigerant sight droplet circle left
      { tag: 'circle', attrs: { cx: 24, cy: 29, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 26 C24 26 22 28.5 22 30 C22 31.1 22.9 32 24 32 C25.1 32 26 31.1 26 30 C26 28.5 24 26 24 26 Z' }, role: 'accent' },
      // Lower analog pressure gauge right
      { tag: 'circle', attrs: { cx: 39, cy: 38, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 38, x2: 41.5, y2: 35.5 }, role: 'stroke' },
      // Louvers
      { tag: 'line', attrs: { x1: 18, y1: 40, x2: 30, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'reefer-container',
    index: 7,
    name: 'Reefer Container',
    category: 'Reefer Transport & Boxes',
    keywords: ['reefer', 'shipping container', 'thermometer', 'cold freight', 'iso'],
    fixSummary: 'Sharpened isometric reefer shipping box with crisp thermal gauge dial left and condenser grille faceplate right.',
    primitives: [
      { tag: 'polygon', attrs: { points: '30,14 52,23 34,32 12,23' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,23 34,32 34,48 12,39' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '34,32 52,23 52,39 34,48' }, role: 'surface' },
      // Thermometer stem emblem on sidewall
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 34, x2: 24, y2: 37 }, role: 'stroke' },
      // Corrugation ticks left
      { tag: 'line', attrs: { x1: 16, y1: 28, x2: 16, y2: 38 }, role: 'stroke' },
      // Condenser fan & control box right
      { tag: 'polygon', attrs: { points: '37,33 44,29.5 44,36.5 37,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '46,28.5 50,26.5 50,33.5 46,35.5' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 43, x2: 49, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'data-logger',
    index: 8,
    name: 'Data Logger',
    category: 'Sensors & Telemetry',
    keywords: ['temp logger', 'usb logger', 'recorder', 'cold chain telemetry', 'graph'],
    fixSummary: 'Converted "LCD" label text into pure vector temperature trace inside data logger housing connected to a side USB plug.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 35, height: 30, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 21, width: 27, height: 16, rx: 1.5 }, role: 'surface' },
      // Clean temperature curve on display
      { tag: 'path', attrs: { d: 'M17 32 L23 28 L28 31 L36 25' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 25, r: 1.3 }, role: 'solid', noStroke: true },
      // Control buttons
      { tag: 'circle', attrs: { cx: 19, cy: 42, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 42, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 42, r: 1.5 }, role: 'surface' },
      // Connected USB plug right
      { tag: 'path', attrs: { d: 'M45 35 H50 V28 H45' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 47, y: 22, width: 7, height: 8, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'wireless-probe',
    index: 9,
    name: 'Wireless Probe',
    category: 'Sensors & Telemetry',
    keywords: ['core probe', 'meat probe', 'bluetooth sensor', 'telemetry', 'thermometer'],
    fixSummary: 'Aligned stainless piercing shaft, digital probe handle, wireless signal arcs, mini monitor widget, and chill wave bars.',
    primitives: [
      // Waveform monitor widget top-left
      { tag: 'rect', attrs: { x: 11, y: 15, width: 17, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13.5 20.5 L16 18 L18.5 23 L21.5 18 L24 21 L25.5 20' }, role: 'stroke' },
      // Angled wireless core probe
      { tag: 'line', attrs: { x1: 12, y1: 50, x2: 29, y2: 33 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28, y: 25, width: 16, height: 7, rx: 2, transform: 'rotate(-45 36 28.5)' }, role: 'accent' },
      // Signal arcs upper right
      { tag: 'path', attrs: { d: 'M40 16 C44.5 16 48 19.5 48 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 11 C47.5 11 53 16.5 53 24' }, role: 'stroke' },
      // Air chill waves lower right
      { tag: 'path', attrs: { d: 'M32 39 Q36 37 40 39 T48 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 44 Q35 42 40 44 T50 44' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 49 Q35 47 40 49 T50 49' }, role: 'stroke' },
    ],
  },
  {
    id: 'humidity-logger',
    index: 10,
    name: 'Humidity Logger',
    category: 'Sensors & Telemetry',
    keywords: ['hygrometer', 'humidity', 'rh sensor', 'moisture', 'data logger'],
    fixSummary: 'Converted "%" character into pure geometric slash-and-circles beside symmetrical water droplet inside compact logger housing.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 14, width: 38, height: 36, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 18, width: 30, height: 22, rx: 2 }, role: 'surface' },
      // Vector "%" left inside LCD
      { tag: 'line', attrs: { x1: 21, y1: 34, x2: 30, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 24, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 33, r: 1.8 }, role: 'accent' },
      // Moisture drop right inside LCD
      { tag: 'path', attrs: { d: 'M39 23 C39 23 34.5 28.5 34.5 31.5 C34.5 34 36.5 36 39 36 C41.5 36 43.5 34 43.5 31.5 C43.5 28.5 39 23 39 23 Z' }, role: 'accent' },
      // Status pill button bottom right
      { tag: 'rect', attrs: { x: 37, y: 43, width: 7, height: 3, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'ir-thermometer',
    index: 11,
    name: 'IR Thermometer',
    category: 'Sensors & Telemetry',
    keywords: ['infrared gun', 'laser thermometer', 'surface temp', 'spot check', 'scanner'],
    fixSummary: 'Aligned ergonomic pistol-grip IR thermometer contours, optical emitter nozzle left, and rear LCD readout screen.',
    primitives: [
      // Ergonomic barrel & handle
      { tag: 'path', attrs: { d: 'M17 15 H46 C48 15 49 16.5 49 18.5 V26 C49 28 47.5 29 45.5 29 H33 L29 50 H20 L23 29 H17 C15.5 29 14.5 27.5 14.5 26 V18 C14.5 16.2 15.6 15 17 15 Z' }, role: 'accent' },
      // Top LCD temperature window
      { tag: 'rect', attrs: { x: 31, y: 18, width: 14, height: 8, rx: 1 }, role: 'surface' },
      // Trigger & emitter circle left
      { tag: 'circle', attrs: { cx: 19.5, cy: 22, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 29 H29 L28 35 H23' }, role: 'surface' },
    ],
  },
  {
    id: 'cold-chain-monitor',
    index: 12,
    name: 'Cold Chain Monitor',
    category: 'Sensors & Telemetry',
    keywords: ['alert monitor', 'telemetry', 'excursion', 'sensor pad', 'warning'],
    fixSummary: 'Removed garbled bottom "1979" noise digits and upper alert glitch; built crisp handheld monitor paired with exclamation alert triangle.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 15, width: 28, height: 34, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 19, width: 22, height: 24, rx: 2 }, role: 'surface' },
      // Status indicator dots & telemetry trace inside screen
      { tag: 'circle', attrs: { cx: 19, cy: 23, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 23, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 23, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 30, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 38 L22 34 L27 37 L32 33' }, role: 'stroke' },
      // Signal arcs & excursion warning triangle right
      { tag: 'path', attrs: { d: 'M43 22 C45.5 22 47.5 24 47.5 26.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 17.5 C48 17.5 52 21.5 52 26.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '47,33 55,47 39,47' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 47, y1: 38, x2: 47, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 44.5, r: 0.9 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'thermal-pouch',
    index: 13,
    name: 'Thermal Pouch',
    category: 'Reefer Transport & Boxes',
    keywords: ['insulated liner', 'cold mailer', 'pouch', 'envelope', 'snowflake'],
    fixSummary: 'Aligned insulated mailer fold flap, locking tape seal, and centered 6-branch thermal snowflake motif.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 12, width: 34, height: 40, rx: 2 }, role: 'surface' },
      // Top folded closure & tape lock
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 49, y2: 18 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29, y: 14, width: 6, height: 8, rx: 0.5 }, role: 'accent' },
      // Centered snowflake
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 39, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 39, x2: 39, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'gel-ice-pack',
    index: 14,
    name: 'Gel Ice Pack',
    category: 'Reefer Transport & Boxes',
    keywords: ['coolant pack', 'gel pack', 'ice brick', 'refrigerant', 'cold pack'],
    fixSummary: 'Aligned contoured sealed gel pack pouch housing dual clean snowflake frost marks and corner heat-seal notch.',
    primitives: [
      // Pillowed pouch silhouette
      { tag: 'path', attrs: { d: 'M16 14 C16 12.5 17.5 12 19 12 H45 C46.5 12 48 12.5 48 14 L46 29 L48 50 C48 51.5 46.5 52 45 52 H19 C17.5 52 16 51.5 16 50 L18 29 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 24, height: 32, rx: 3 }, role: 'accent' },
      // Hang hole top
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 1 }, role: 'solid', noStroke: true },
      // Upper-right snowflake
      { tag: 'line', attrs: { x1: 37, y1: 20, x2: 37, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.7, y1: 22.5, x2: 41.3, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.7, y1: 27.5, x2: 41.3, y2: 22.5 }, role: 'stroke' },
      // Lower-left snowflake
      { tag: 'line', attrs: { x1: 27, y1: 34, x2: 27, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.7, y1: 36.5, x2: 31.3, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.7, y1: 41.5, x2: 31.3, y2: 36.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'dry-ice-container',
    index: 15,
    name: 'Dry Ice Container',
    category: 'Reefer Transport & Boxes',
    keywords: ['dry ice', 'co2 chest', 'cryogenic cooler', 'sublimation', 'ultra cold'],
    fixSummary: 'Symmetrized dual sublimation vapor waves, twin lid safety hazard badges, heavy chest latches, and front cryo diamond.',
    primitives: [
      // Rising CO2 vapor lines & caution triangles top
      { tag: 'path', attrs: { d: 'M29 18 C28 15 31 13 29 10' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 18 C34 15 37 13 35 10' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '19,12 24,20 14,20' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '45,12 50,20 40,20' }, role: 'surface' },
      // Insulated lid & chest body
      { tag: 'rect', attrs: { x: 11, y: 22, width: 42, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13 28 H51 L48 50 H16 L13 28 Z' }, role: 'accent' },
      // Dual chest latches
      { tag: 'rect', attrs: { x: 18, y: 26, width: 5, height: 6, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 26, width: 5, height: 6, rx: 0.5 }, role: 'surface' },
      // Front cryo emblem
      { tag: 'polygon', attrs: { points: '32,33 38,44 26,44' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.8, y1: 38.3, x2: 34.2, y2: 40.7 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.8, y1: 40.7, x2: 34.2, y2: 38.3 }, role: 'stroke' },
    ],
  },
  {
    id: 'phase-change-pack',
    index: 16,
    name: 'Phase Change Pack',
    category: 'Reefer Transport & Boxes',
    keywords: ['pcm', 'eutectic plate', 'phase change', 'ice brick', 'thermal brick'],
    fixSummary: 'Replaced noisy cellular halftone textures inside PCM brick with crisp dual-phase crystalline eutectic pockets.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 12, width: 30, height: 40, rx: 3 }, role: 'surface' },
      // Top mold handle slot
      { tag: 'rect', attrs: { x: 26, y: 14, width: 12, height: 3, rx: 1 }, role: 'accent' },
      // Divided crystalline & liquid phase cells
      { tag: 'rect', attrs: { x: 21, y: 20, width: 22, height: 28, rx: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 35 Q27 32 32 35 T43 33' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 27, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 26, r: 1.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 42, x2: 39, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'pallet-cover',
    index: 17,
    name: 'Pallet Cover',
    category: 'Reefer Transport & Boxes',
    keywords: ['thermal shroud', 'pallet quilt', 'blanket', 'freight', 'insulation'],
    fixSummary: 'Constructed symmetrical isometric diamond-quilted thermal pallet shroud perched squarely atop wooden pallet slats.',
    primitives: [
      // Isometric shrouded pallet load
      { tag: 'polygon', attrs: { points: '32,12 52,19 32,26 12,19' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,19 32,26 32,45 12,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,26 52,19 52,38 32,45' }, role: 'surface' },
      // Clean quilted crosshatch lines
      { tag: 'line', attrs: { x1: 12, y1: 27, x2: 32, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 52, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 22.5, x2: 22, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22.5, x2: 42, y2: 41.5 }, role: 'stroke' },
      // Pallet base below
      { tag: 'polyline', attrs: { points: '10,41 32,49 54,41' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 45, x2: 32, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'refrig-display',
    index: 18,
    name: 'Refrig. Display',
    category: 'Facilities & Storage',
    keywords: ['chiller cabinet', 'display fridge', 'retail cooler', 'beverage', 'cold aisle'],
    fixSummary: 'Symmetrized twin glass-door refrigerated merchandiser stocked with tidy bottle silhouettes and lower compressor grille.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 16, width: 15, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 16, width: 15, height: 24, rx: 1 }, role: 'surface' },
      // Shelves & bottles left & right
      { tag: 'line', attrs: { x1: 15, y1: 28, x2: 30, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 28, x2: 49, y2: 28 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 21, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 21, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 21, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42.5, y: 21, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 33, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 33, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42.5, y: 33, width: 3.5, height: 7 }, role: 'accent' },
      // Bottom condenser vent
      { tag: 'rect', attrs: { x: 16, y: 44, width: 32, height: 5, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'vaccine-carrier',
    index: 19,
    name: 'Vaccine Carrier',
    category: 'Pharma, Alerts & QC',
    keywords: ['vaccine cooler', 'medical box', 'pharma carrier', 'biologics', 'cross'],
    fixSummary: 'Aligned rugged insulated vaccine carrier handle, twin lid clasps, and bold centered medical cross crest.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 17 V14 C24 12.3 25.3 11 27 11 H37 C38.7 11 40 12.3 40 14 V17' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 12, y: 17, width: 40, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 24, x2: 52, y2: 24 }, role: 'stroke' },
      // Twin latch clasps
      { tag: 'rect', attrs: { x: 19, y: 21, width: 5, height: 6, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 21, width: 5, height: 6, rx: 0.5 }, role: 'surface' },
      // Medical cross emblem
      { tag: 'path', attrs: { d: 'M29.5 30 H34.5 V34 H38.5 V39 H34.5 V43 H29.5 V39 H25.5 V34 H29.5 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'specimen-box',
    index: 20,
    name: 'Specimen Box',
    category: 'Pharma, Alerts & QC',
    keywords: ['sample box', 'biohazard cooler', 'lab transport', 'specimen', 'chest'],
    fixSummary: 'Symmetrized rugged lab sample transport chest with centered top latch clip and warning hazard triangle.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 17 V14 C24 12.3 25.3 11 27 11 H37 C38.7 11 40 12.3 40 14 V17' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 13, y: 17, width: 38, height: 32, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 22, width: 42, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 21, width: 6, height: 8, rx: 0.5 }, role: 'surface' },
      // Hazard exclamation triangle front
      { tag: 'polygon', attrs: { points: '32,33 39,45 25,45' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 41 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 43.2, r: 0.8 }, role: 'solid', noStroke: true },
    ],
  },
];
