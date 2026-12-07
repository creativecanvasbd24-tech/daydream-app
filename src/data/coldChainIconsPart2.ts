import { IconDefinition } from '../types/icon';

export const COLD_CHAIN_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'food-temp-label',
    index: 21,
    name: 'Food Temp Label',
    category: 'Pharma, Alerts & QC',
    keywords: ['temp tag', 'tti label', 'food safety', 'thermometer', 'sticker'],
    fixSummary: 'Converted "FOOD TEMP LABEL / Alert" font text into pure vector label header bars alongside clean exclamation triangle and scale thermometer.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 10, width: 36, height: 44, rx: 3 }, role: 'surface' },
      // Header pill replacing "FOOD TEMP LABEL"
      { tag: 'rect', attrs: { x: 19, y: 15, width: 26, height: 5, rx: 1 }, role: 'accent' },
      // Left warning triangle replacing "Alert"
      { tag: 'polygon', attrs: { points: '22,30 27,39 17,39' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 33.5, x2: 22, y2: 36 }, role: 'stroke' },
      // Center vertical thermometer
      { tag: 'rect', attrs: { x: 31, y: 24, width: 4, height: 17, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 33, cy: 43, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 29, x2: 33, y2: 39 }, role: 'stroke' },
      // Right temperature threshold ticks
      { tag: 'line', attrs: { x1: 39, y1: 27, x2: 44, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 32, x2: 43, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 37, x2: 44, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'excursion-alert',
    index: 22,
    name: 'Excursion Alert',
    category: 'Pharma, Alerts & QC',
    keywords: ['temp alert', 'excursion', 'warning', 'notification', 'alarm'],
    fixSummary: 'Converted "temperature warning!" raster text into pure vector alert notification lines beneath a bold ringing excursion alarm bell.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 38, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 16 C10 14.3 11.3 13 13 13 H51 C52.7 13 54 14.3 54 16 V21 H10 V16 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 17, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 19, cy: 17, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 23, cy: 17, r: 1 }, role: 'solid', noStroke: true },
      // Ringing alarm bell center
      { tag: 'path', attrs: { d: 'M26 34 C26 29.5 28.7 26 32 26 C35.3 26 38 29.5 38 34 L40 37 H24 L26 34 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 38.5, r: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 29 C19.5 31 19.5 34 21 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 29 C44.5 31 44.5 34 43 36' }, role: 'stroke' },
      // Alert lines replacing "temperature warning!"
      { tag: 'rect', attrs: { x: 20, y: 43, width: 24, height: 3.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'cold-room-door',
    index: 23,
    name: 'Cold Room Door',
    category: 'Facilities & Storage',
    keywords: ['sliding door', 'cold storage door', 'track rail', 'insulated bay', 'facility'],
    fixSummary: 'Aligned overhead sliding trolley track rail, heavy insulated door slab, digital panel, and clean hazard kickplate.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 42, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 16, width: 38, height: 36 }, role: 'surface' },
      // Heavy sliding leaf right
      { tag: 'rect', attrs: { x: 28, y: 16, width: 21, height: 36 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 23, width: 11, height: 7, rx: 1 }, role: 'surface' },
      // Threshold caution strip
      { tag: 'rect', attrs: { x: 13, y: 45, width: 15, height: 7 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 45, x2: 14, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 45, x2: 19, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 45, x2: 24, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'freezer-alarm',
    index: 24,
    name: 'Freezer Alarm',
    category: 'Pharma, Alerts & QC',
    keywords: ['siren', 'strobe', 'temp alarm', 'bell', 'alert'],
    fixSummary: 'Symmetrized top flashing strobe dome, centered alarm gong bell, dual-sided acoustic waves, and lower hazard box.',
    primitives: [
      // Top beacon strobe dome
      { tag: 'path', attrs: { d: 'M28 19 C28 15.5 29.8 13 32 13 C34.2 13 36 15.5 36 19 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 14, x2: 26, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 14, x2: 38, y2: 16 }, role: 'stroke' },
      // Circular alarm bell dome
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 2.2 }, role: 'surface' },
      // Sound waves left & right
      { tag: 'path', attrs: { d: 'M18 25 C16 28 16 32 18 35' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 22 C11 27 11 33 14 38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 25 C48 28 48 32 46 35' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 22 C53 27 53 33 50 38' }, role: 'stroke' },
      // Control box below with warning triangle
      { tag: 'rect', attrs: { x: 22, y: 40, width: 20, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,42 36.5,49 27.5,49' }, role: 'accent' },
    ],
  },
  {
    id: 'defrost-controller',
    index: 25,
    name: 'Defrost Controller',
    category: 'Chillers, Coils & HVAC',
    keywords: ['thermostat', 'digital controller', 'defrost', 'dixell', 'hvac panel'],
    fixSummary: 'Converted "LED" text on controller screen into crisp 7-segment style vector blocks paired with 3×2 keypad buttons.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 28, rx: 3 }, role: 'accent' },
      // Display bezel left with vector digital readout
      { tag: 'rect', attrs: { x: 14, y: 23, width: 20, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 26, width: 3.5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.2, y: 26, width: 3.5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 26, width: 3.5, height: 5, rx: 0.5 }, role: 'accent' },
      // Status indicator dots below LCD
      { tag: 'circle', attrs: { cx: 18, cy: 39, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 39, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 39, r: 1.8 }, role: 'surface' },
      // Keypad buttons right (2 rows x 3 cols)
      { tag: 'rect', attrs: { x: 38, y: 24, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 24, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 30, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 36, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44, y: 36, width: 4, height: 3.5, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'compressor',
    index: 26,
    name: 'Compressor',
    category: 'Chillers, Coils & HVAC',
    keywords: ['refrigeration compressor', 'hermetic pump', 'cooling loop', 'hvac', 'motor'],
    fixSummary: 'Aligned domed compressor canister, ribbed stator fins, top refrigerant discharge line, and terminal box.',
    primitives: [
      { tag: 'line', attrs: { x1: 16, y1: 50, x2: 46, y2: 50 }, role: 'stroke' },
      // Vertical hermetic canister & domed cap
      { tag: 'rect', attrs: { x: 18, y: 17, width: 24, height: 33, rx: 7 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 17 V12 H36 V17' }, role: 'surface' },
      // Side terminal box & suction loop pipe
      { tag: 'rect', attrs: { x: 11, y: 27, width: 7, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42 25 H48 V41 H42' }, role: 'stroke' },
      // Internal cooling coil ribs
      { tag: 'line', attrs: { x1: 23, y1: 28, x2: 37, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 33, x2: 37, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 38, x2: 37, y2: 38 }, role: 'stroke' },
    ],
  },
  {
    id: 'evaporator-coil',
    index: 27,
    name: 'Evaporator Coil',
    category: 'Chillers, Coils & HVAC',
    keywords: ['cooling coil', 'fin tube', 'evaporator', 'heat exchanger', 'serpentine'],
    fixSummary: 'Replaced overly dense noisy fin grid with crisp uniform vertical cooling fins linked by clean U-bend copper/steel return loops.',
    primitives: [
      // Serpentine U-bend return loops left & right
      { tag: 'path', attrs: { d: 'M18 16 C12 16 12 22 18 22' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 28 C12 28 12 34 18 34' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 40 C12 40 12 46 18 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 22 C52 22 52 28 46 28' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 34 C52 34 52 40 46 40' }, role: 'stroke' },
      // Main fin block
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 39, rx: 1.5 }, role: 'surface' },
      // Crisp uniform cooling fins
      { tag: 'line', attrs: { x1: 23.5, y1: 12, x2: 23.5, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 12, x2: 29, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 12, x2: 35, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 12, x2: 40.5, y2: 51 }, role: 'stroke' },
      // Horizontal passes
      { tag: 'line', attrs: { x1: 18, y1: 22, x2: 46, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 34, x2: 46, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 46, x2: 46, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'condenser-unit',
    index: 28,
    name: 'Condenser Unit',
    category: 'Chillers, Coils & HVAC',
    keywords: ['condenser', 'outdoor unit', 'hvac', 'chiller fan', 'heat rejection'],
    fixSummary: 'Symmetrized rotary condenser grille blades left, service panel & vent slats right, and chassis mounting feet.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 2 }, role: 'accent' },
      // Mounting feet
      { tag: 'line', attrs: { x1: 16, y1: 47, x2: 16, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 47, x2: 48, y2: 51 }, role: 'stroke' },
      // Fan grille circle left
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 10.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 3 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 21.5, x2: 25, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 25, y2: 42.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 32, x2: 22, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 35.5, y2: 32 }, role: 'stroke' },
      // Control panel & vent louver slots right
      { tag: 'rect', attrs: { x: 40, y: 21, width: 10, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41, y1: 36, x2: 50, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 40, x2: 50, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 44, x2: 50, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'cooling-fan',
    index: 29,
    name: 'Cooling Fan',
    category: 'Chillers, Coils & HVAC',
    keywords: ['axial fan', 'evaporator fan', 'blower', 'airflow', 'cooling'],
    fixSummary: 'Built 6-blade symmetrical axial blower inside flanged housing with clean corner bolt pins.',
    primitives: [
      { tag: 'rect', attrs: { x: 13, y: 13, width: 38, height: 38, rx: 4 }, role: 'surface' },
      // Corner bolt pins
      { tag: 'circle', attrs: { cx: 17, cy: 17, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 47, cy: 17, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 17, cy: 47, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 47, cy: 47, r: 1 }, role: 'solid', noStroke: true },
      // Fan ring & hub
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 14.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 11.5 }, role: 'surface' },
      // 6 Symmetrical fan blades
      { tag: 'path', attrs: { d: 'M32 32 C29 26 30 22 33 21.5 C35 24 34.5 28 32 32 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 32 C37.5 28 41.5 29 42.5 32 C40 34 36 33.5 32 32 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 32 C35 38 34 42 31 42.5 C29 40 29.5 36 32 32 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 32 C26.5 36 22.5 35 21.5 32 C24 30 28 30.5 32 32 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'surface' },
    ],
  },
  {
    id: 'insulated-pipe',
    index: 30,
    name: 'Insulated Pipe',
    category: 'Chillers, Coils & HVAC',
    keywords: ['insulated line', 'refrigerant pipe', 'cladding', 'manifold', 'flow'],
    fixSummary: 'Aligned thick thermal pipe insulation sleeves around 4-way refrigeration tee junction with crisp central direction arrow.',
    primitives: [
      // Vertical insulated pipe sleeve
      { tag: 'rect', attrs: { x: 25, y: 11, width: 14, height: 42 }, role: 'accent' },
      // Horizontal insulated pipe sleeve
      { tag: 'rect', attrs: { x: 11, y: 25, width: 42, height: 14 }, role: 'accent' },
      // Central insulated junction box
      { tag: 'rect', attrs: { x: 23, y: 23, width: 18, height: 18, rx: 1.5 }, role: 'surface' },
      // Cladding band ribs
      { tag: 'line', attrs: { x1: 17, y1: 25, x2: 17, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 25, x2: 47, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 17, x2: 39, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 47, x2: 39, y2: 47 }, role: 'stroke' },
      // Flow arrow inside junction
      { tag: 'line', attrs: { x1: 27, y1: 32, x2: 36, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '33,29 36,32 33,35' }, role: 'stroke' },
    ],
  },
  {
    id: 'manifold-gauge',
    index: 31,
    name: 'Manifold Gauge',
    category: 'Chillers, Coils & HVAC',
    keywords: ['hvac manifold', 'pressure gauges', 'charging hoses', 'refrigerant', 'service'],
    fixSummary: 'Symmetrized twin analog low/high-pressure dials, central sight glass bar, handwheels, and three lower charging hoses.',
    primitives: [
      // Left & right gauges
      { tag: 'circle', attrs: { cx: 21, cy: 19, r: 7.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 19, x2: 24.5, y2: 15.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 19, r: 7.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 19, x2: 46, y2: 15 }, role: 'stroke' },
      // Stems & manifold block
      { tag: 'line', attrs: { x1: 21, y1: 26.5, x2: 21, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 26.5, x2: 43, y2: 32 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 32, width: 28, height: 7, rx: 1.5 }, role: 'accent' },
      // Valve knobs left & right + center sight glass
      { tag: 'circle', attrs: { cx: 15, cy: 35.5, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 35.5, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 35.5, r: 1.8 }, role: 'surface' },
      // Three refrigerant hoses
      { tag: 'path', attrs: { d: 'M23 39 V46 C23 49 20 51 17 51' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 39, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M41 39 V46 C41 49 44 51 47 51' }, role: 'stroke' },
    ],
  },
  {
    id: 'cold-shelving',
    index: 32,
    name: 'Cold Shelving',
    category: 'Facilities & Storage',
    keywords: ['cold storage rack', 'cooler shelves', 'inventory', 'boxes', 'chiller room'],
    fixSummary: 'Aligned 3-tier stainless cold-room shelving uprights holding uniform chilled storage cartons.',
    primitives: [
      // Uprights
      { tag: 'line', attrs: { x1: 12, y1: 12, x2: 12, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 12, x2: 52, y2: 52 }, role: 'stroke' },
      // 3 horizontal shelf rails
      { tag: 'rect', attrs: { x: 12, y: 21, width: 40, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 34, width: 40, height: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 47, width: 40, height: 3 }, role: 'surface' },
      // Stored chilled crates on each shelf
      { tag: 'rect', attrs: { x: 17, y: 13, width: 9, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 26, width: 9, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 26, width: 9, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 39, width: 9, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 39, width: 9, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 39, width: 9, height: 8 }, role: 'accent' },
    ],
  },
  {
    id: 'pallet-temp-sensor',
    index: 33,
    name: 'Pallet Temp Sensor',
    category: 'Sensors & Telemetry',
    keywords: ['pallet tracker', 'wireless sensor', 'telemetry', 'boxes', 'monitor'],
    fixSummary: 'Aligned stacked cargo boxes on wooden pallet with wireless sensor gateway clipped on top corner emitting telemetry waves.',
    primitives: [
      // Stacked cartons on pallet
      { tag: 'rect', attrs: { x: 12, y: 17, width: 13, height: 10, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 17, width: 13, height: 10, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 13, height: 10, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 27, width: 13, height: 10, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 37, width: 13, height: 10, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 37, width: 13, height: 10, rx: 0.5 }, role: 'accent' },
      // Wooden pallet deck
      { tag: 'rect', attrs: { x: 10, y: 47, width: 32, height: 4, rx: 0.5 }, role: 'surface' },
      // Wireless sensor logger top-right
      { tag: 'rect', attrs: { x: 35, y: 20, width: 10, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 22, width: 6, height: 4, rx: 0.5 }, role: 'surface' },
      // Signal arcs top right
      { tag: 'path', attrs: { d: 'M46 17 C48.5 17 50 18.5 50 21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 13 C51 13 54 16 54 21' }, role: 'stroke' },
    ],
  },
  {
    id: 'power-connection',
    index: 34,
    name: 'Power Connection',
    category: 'Facilities & Storage',
    keywords: ['reefer plug', 'shore power', 'cee connector', 'cable', 'power'],
    fixSummary: 'Aligned heavy industrial reefer power plug and mating coupler socket with coiled strain-relief cords.',
    primitives: [
      // Left female socket & cord
      { tag: 'path', attrs: { d: 'M12 50 C12 43 16 39 20 35' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 26, width: 11, height: 11, rx: 2, transform: 'rotate(-45 23.5 31.5)' }, role: 'accent' },
      // Right male plug & cord loop
      { tag: 'path', attrs: { d: 'M36 22 L42 15 C47 10 53 16 49 23 L43 32' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 13, height: 11, rx: 2, transform: 'rotate(-45 36.5 36.5)' }, role: 'surface' },
      // Prong pins
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 31, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27, x2: 35, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'calibration-bath',
    index: 35,
    name: 'Calibration Bath',
    category: 'Sensors & Telemetry',
    keywords: ['thermal bath', 'probe calibration', 'metrology', 'lab bath', 'nist'],
    fixSummary: 'Balanced heated/chilled metrology calibration bath tank with immersed RTD probes and front temperature controller.',
    primitives: [
      // Controller head top-left & probes right
      { tag: 'rect', attrs: { x: 16, y: 12, width: 14, height: 16, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 15, width: 8, height: 4, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 38, y1: 12, x2: 38, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 12, x2: 45, y2: 28 }, role: 'stroke' },
      // Main insulated liquid bath tank
      { tag: 'rect', attrs: { x: 12, y: 28, width: 40, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 34, width: 24, height: 12, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 38, x2: 40, y2: 38 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 43, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 38, cy: 43, r: 1.2 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'tracking-tag',
    index: 36,
    name: 'Tracking Tag',
    category: 'Pharma, Alerts & QC',
    keywords: ['smart tag', 'rfid label', 'qr tag', 'cargo tracker', 'barcode'],
    fixSummary: 'Converted "CARGO" header text to clean tag strip and simplified micro-QR noise into scalable 3-corner finder squares alongside RFID arcs.',
    primitives: [
      // Hanging lanyard tie top
      { tag: 'path', attrs: { d: 'M32 16 C32 12 36 10 40 12' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 24, height: 36, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 1.8 }, role: 'accent' },
      // Clean top tag stripe replacing "CARGO"
      { tag: 'rect', attrs: { x: 25, y: 24, width: 14, height: 3.5, rx: 0.5 }, role: 'accent' },
      // Simplified QR finder blocks
      { tag: 'rect', attrs: { x: 25, y: 30, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 30, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 39, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 40, width: 3.5, height: 3.5 }, role: 'solid', noStroke: true },
      // Bottom barcode ticks
      { tag: 'line', attrs: { x1: 26, y1: 47, x2: 26, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 47, x2: 30, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 47, x2: 34, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 47, x2: 38, y2: 50 }, role: 'stroke' },
      // Symmetrical RFID waves
      { tag: 'path', attrs: { d: 'M15 30 C13 33 13 38 15 41' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 30 C51 33 51 38 49 41' }, role: 'stroke' },
    ],
  },
  {
    id: 'loading-dock',
    index: 37,
    name: 'Loading Dock',
    category: 'Facilities & Storage',
    keywords: ['reefer dock', 'cold dock', 'bay seal', 'truck loading', 'warehouse'],
    fixSummary: 'Aligned insulated dock shelter frame enclosing backed-in refrigerated delivery truck with crisp snowflake side badge.',
    primitives: [
      // Warehouse bay portal frame
      { tag: 'polygon', attrs: { points: '10,22 32,12 54,22 54,26 10,26' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 26, width: 38, height: 24 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 30, width: 28, height: 20 }, role: 'accent' },
      // Reefer truck docked inside bay
      { tag: 'rect', attrs: { x: 20, y: 32, width: 17, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 35 H45 L49 40 V46 H37 V35 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28.5, y1: 35, x2: 28.5, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 37, x2: 32, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 41, x2: 32, y2: 37 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 48, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 48, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'thermal-blanket',
    index: 38,
    name: 'Thermal Blanket',
    category: 'Reefer Transport & Boxes',
    keywords: ['insulated quilt', 'cargo blanket', 'thermal wrap', 'quilted', 'protect'],
    fixSummary: 'Clarified layered folded diamond-quilted thermal cargo blanket contour without excessive stitching clutter.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 14, width: 22, height: 34, rx: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 16, width: 24, height: 32, rx: 4 }, role: 'accent' },
      // Crisp quilted fold cross seams
      { tag: 'line', attrs: { x1: 14, y1: 23, x2: 36, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 41, x2: 36, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 50, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 38, x2: 50, y2: 20 }, role: 'stroke' },
    ],
  },
  {
    id: 'inventory-scanner',
    index: 39,
    name: 'Inventory Scanner',
    category: 'Sensors & Telemetry',
    keywords: ['barcode scanner', 'cold stock', 'handheld', 'scan', 'warehouse'],
    fixSummary: 'Aligned ergonomic handheld scanner trigger angle casting crisp horizontal laser lines onto tracked parcel label.',
    primitives: [
      // Handheld trigger scanner left
      { tag: 'path', attrs: { d: 'M14 17 H30 L27 25 H21 L18 46 H11 L14 25 L14 17 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 17, width: 5, height: 8, rx: 1 }, role: 'surface' },
      // Scan beam dashed lines
      { tag: 'line', attrs: { x1: 31, y1: 21, x2: 38, y2: 21, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      // Scanned box label right
      { tag: 'rect', attrs: { x: 37, y: 17, width: 15, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 40, y1: 21, x2: 40, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 43, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 21, x2: 46, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 21, x2: 49, y2: 28 }, role: 'stroke' },
    ],
  },
  {
    id: 'validation-report',
    index: 40,
    name: 'Validation Report',
    category: 'Pharma, Alerts & QC',
    keywords: ['gdp report', 'qualification', 'thermal mapping', 'audit', 'clipboard'],
    fixSummary: 'Balanced thermal mapping clipboard pairing left verification ticks with tabular log and bottom-right continuous temperature curve.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 14, width: 36, height: 38, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 28, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 10, width: 14, height: 6, rx: 1.5 }, role: 'surface' },
      // Left check rows
      { tag: 'path', attrs: { d: 'M21 24 L22.5 25.5 L25 23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 24.5, x2: 31, y2: 24.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 30 L22.5 31.5 L25 29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 30.5, x2: 31, y2: 30.5 }, role: 'stroke' },
      // Top-right mini log table
      { tag: 'rect', attrs: { x: 34, y: 21, width: 10, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 25, x2: 44, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 29, x2: 44, y2: 29 }, role: 'stroke' },
      // Bottom temperature trace chart
      { tag: 'rect', attrs: { x: 21, y: 36, width: 23, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M23 43 L28 39 L33 41 L42 38' }, role: 'stroke' },
    ],
  },
];
