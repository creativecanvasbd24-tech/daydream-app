import { IconDefinition } from '../types/icon';

export const AGRICULTURE_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'grain-silo',
    index: 21,
    name: 'Grain Silo',
    category: 'Grain & Produce',
    keywords: ['silo tower', 'hopper bin', 'ladder', 'grain storage', 'farm'],
    fixSummary: 'Aligned conical roof cap, ribbed cylindrical silo wall, vertical side ladder, and hopper legs cleanly.',
    primitives: [
      // Conical roof
      { tag: 'polygon', attrs: { points: '32,10 17,21 47,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 26, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 38, y2: 21 }, role: 'stroke' },
      // Silo body & ribs
      { tag: 'rect', attrs: { x: 18, y: 21, width: 28, height: 22 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 33, x2: 46, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 39, x2: 46, y2: 39 }, role: 'stroke' },
      // Side ladder
      { tag: 'line', attrs: { x1: 38, y1: 22, x2: 38, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22, x2: 42, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 26, x2: 42, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 31, x2: 42, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 36, x2: 42, y2: 36 }, role: 'stroke' },
      // Hopper cone & support legs
      { tag: 'polygon', attrs: { points: '18,43 46,43 32,52' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 19, y1: 43, x2: 19, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 43, x2: 45, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'feed-mixer',
    index: 22,
    name: 'Feed Mixer',
    category: 'Livestock & Dairy',
    keywords: ['tmr mixer', 'livestock feed', 'wagon', 'auger tub', 'dairy'],
    fixSummary: 'Normalized wide tile proportion cleanly into flared TMR mixing tub on tandem axle trailer.',
    primitives: [
      { tag: 'polygon', attrs: { points: '10,20 47,20 43,39 14,39' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 17, width: 37, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 12, y1: 41, x2: 53, y2: 41 }, role: 'stroke' },
      // Tandem wheels
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 44, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 44, r: 1.5 }, role: 'accent' },
      // Front hitch & jack stand right
      { tag: 'line', attrs: { x1: 48, y1: 41, x2: 48, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 49, x2: 51, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'milking-machine',
    index: 23,
    name: 'Milking Machine',
    category: 'Livestock & Dairy',
    keywords: ['dairy milker', 'teat cups', 'milk bucket', 'vacuum hoses', 'claw'],
    fixSummary: 'Aligned twin vacuum hoses connecting 4-cup milking cluster cleanly beside stainless milk pail.',
    primitives: [
      // Milking claw cluster left
      { tag: 'rect', attrs: { x: 14, y: 16, width: 12, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 21, width: 4, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 21, width: 4, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 21, width: 4, height: 14, rx: 1.5 }, role: 'surface' },
      // Twin vacuum hoses
      { tag: 'path', attrs: { d: 'M18 16 C22 10 38 10 42 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 16 C27 12 36 14 39 24' }, role: 'stroke' },
      // Milk pail bucket right
      { tag: 'polygon', attrs: { points: '34,27 52,27 49,49 37,49' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 43, cy: 27, rx: 9, ry: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 27 C34 21 52 21 52 27' }, role: 'stroke' },
    ],
  },
  {
    id: 'dairy-cooling-tank',
    index: 24,
    name: 'Dairy Cooling Tank',
    category: 'Livestock & Dairy',
    keywords: ['milk chiller', 'bulk tank', 'stainless tank', 'refrigeration', 'dairy'],
    fixSummary: 'Symmetrized horizontal stainless bulk milk chiller drum, top manhole lid, and outlet spigot.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 14, width: 16, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 18, width: 42, height: 24, rx: 8 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 18, cy: 30, rx: 4, ry: 11.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 46, cy: 30, rx: 4, ry: 11.5 }, role: 'surface' },
      // Legs & drain outlet
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 18, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 42, x2: 46, y2: 49 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 30, y: 42, width: 4, height: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'egg-incubator',
    index: 25,
    name: 'Egg Incubator',
    category: 'Livestock & Dairy',
    keywords: ['hatching', 'poultry eggs', 'thermostat', 'brooder', 'chamber'],
    fixSummary: 'Replaced blurry top thermostat numerals with clean digital strip above twin symmetrical trays of 4 eggs.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 15, width: 16, height: 4, rx: 1 }, role: 'surface' },
      // Incubation window
      { tag: 'rect', attrs: { x: 17, y: 21, width: 30, height: 25, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 17, y1: 33.5, x2: 47, y2: 33.5 }, role: 'stroke' },
      // Top tray 4 eggs
      { tag: 'ellipse', attrs: { cx: 21.5, cy: 29, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 28.5, cy: 29, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 35.5, cy: 29, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 42.5, cy: 29, rx: 2.3, ry: 3.3 }, role: 'accent' },
      // Bottom tray 4 eggs
      { tag: 'ellipse', attrs: { cx: 21.5, cy: 41.5, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 28.5, cy: 41.5, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 35.5, cy: 41.5, rx: 2.3, ry: 3.3 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 42.5, cy: 41.5, rx: 2.3, ry: 3.3 }, role: 'accent' },
    ],
  },
  {
    id: 'poultry-feeder',
    index: 26,
    name: 'Poultry Feeder',
    category: 'Livestock & Dairy',
    keywords: ['chicken feeder', 'hanging hopper', 'feed tray', 'poultry', 'farm'],
    fixSummary: 'Removed duplicate mislabeled cell in Row 4 and symmetrized hanging tapered hopper with radial feed grille slots.',
    primitives: [
      // Suspension rod & eyelet
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 17 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 2.2 }, role: 'surface' },
      // Conical top cap & feed hopper cylinder
      { tag: 'polygon', attrs: { points: '32,20 21,29 43,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '22,29 42,29 45,42 19,42' }, role: 'accent' },
      // Slotted feed pan bottom
      { tag: 'rect', attrs: { x: 17, y: 42, width: 30, height: 8, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 23, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 42, x2: 29, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 35, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 42, x2: 41, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'poultry-drinker',
    index: 27,
    name: 'Poultry Drinker',
    category: 'Livestock & Dairy',
    keywords: ['bell waterer', 'poultry drinker', 'hydration', 'hanging', 'chickens'],
    fixSummary: 'Deduplicated bell waterers to single symmetrical hanging bell drinker with water-trough rim.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 2.3 }, role: 'surface' },
      // Bell reservoir dome
      { tag: 'path', attrs: { d: 'M32 22 C24 22 20 33 19 42 H45 C44 33 40 22 32 22 Z' }, role: 'accent' },
      // Water tray lip & bottom ballast cone
      { tag: 'rect', attrs: { x: 17, y: 42, width: 30, height: 5, rx: 2.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,47 39,47 35,51 29,51' }, role: 'accent' },
    ],
  },
  {
    id: 'weighing-crate',
    index: 28,
    name: 'Weighing Crate',
    category: 'Livestock & Dairy',
    keywords: ['livestock scale', 'cattle weigher', 'cage scale', 'animal weight'],
    fixSummary: 'Replaced blurry digital indicator dots with crisp readout bar above symmetrical barred livestock weighing crate.',
    primitives: [
      // Top indicator scale head
      { tag: 'rect', attrs: { x: 24, y: 11, width: 16, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 13, width: 10, height: 3, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 22 }, role: 'stroke' },
      // Crate cage outer frame & platform
      { tag: 'rect', attrs: { x: 12, y: 22, width: 40, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 44, width: 44, height: 6, rx: 1 }, role: 'accent' },
      // Vertical cage bars
      { tag: 'line', attrs: { x1: 17, y1: 22, x2: 17, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 22, x2: 22, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 22, x2: 27, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 22, x2: 32, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 22, x2: 37, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 22, x2: 42, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 22, x2: 47, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'handling-chute',
    index: 29,
    name: 'Handling Chute',
    category: 'Livestock & Dairy',
    keywords: ['cattle crush', 'squeeze chute', 'livestock gate', 'headgate', 'ranch'],
    fixSummary: 'Aligned tubular steel livestock squeeze chute frame, side latch gate, and overhead headgate arch.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 14, width: 42, height: 37, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 22, x2: 53, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 30, x2: 39, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 38, x2: 39, y2: 38 }, role: 'stroke' },
      // Squeeze gate slats & right headgate bay
      { tag: 'line', attrs: { x1: 18, y1: 22, x2: 18, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 22, x2: 25, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 22, x2: 32, y2: 51 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 22, width: 14, height: 29 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46, y1: 22, x2: 46, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'shearing-machine',
    index: 30,
    name: 'Shearing Machine',
    category: 'Livestock & Dairy',
    keywords: ['wool clipper', 'sheep shears', 'comb cutter', 'livestock', 'tool'],
    fixSummary: 'Deduplicated repeated Row 4 cell #30 into crisp angled electric wool-shearing handpiece with toothed comb.',
    primitives: [
      // Toothed comb head bottom-left
      { tag: 'polygon', attrs: { points: '17,37 26,45 19,51 12,48 16,44 12,42 16,39 11,36' }, role: 'surface' },
      // Angled handpiece motor barrel
      { tag: 'polygon', attrs: { points: '25,35 45,13 51,18 31,40' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 36, r: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 48, y1: 15.5, x2: 53, y2: 10.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'hay-rake',
    index: 31,
    name: 'Hay Rake',
    category: 'Harvest & Hay',
    keywords: ['tine rake', 'windrower', 'forage rake', 'hay', 'implement'],
    fixSummary: 'Symmetrized top hitch bracket, horizontal tine bar, twin gauge wheels, and evenly spaced curved rake tines.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,16 27,25 37,25' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 25, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      // Twin side wheels
      { tag: 'circle', attrs: { cx: 14, cy: 32, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 32, r: 3.5 }, role: 'accent' },
      // Evenly spaced curved spring tines
      { tag: 'path', attrs: { d: 'M18 29.5 Q18 41 16 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23.6 29.5 Q23.6 41 21.6 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M29.2 29.5 Q29.2 41 27.2 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34.8 29.5 Q34.8 41 32.8 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40.4 29.5 Q40.4 41 38.4 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 29.5 Q46 41 44 47' }, role: 'stroke' },
    ],
  },
  {
    id: 'hay-tedder',
    index: 32,
    name: 'Hay Tedder',
    category: 'Harvest & Hay',
    keywords: ['rotary tedder', 'hay spreader', 'rotors', 'forage', 'drying'],
    fixSummary: 'Constructed four completely symmetrical 6-spoke tedder rotors joined across clean X-frame chassis.',
    primitives: [
      // X-frame arms & center hub
      { tag: 'line', attrs: { x1: 18, y1: 19, x2: 46, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 19, x2: 18, y2: 45 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 27, y: 28, width: 10, height: 8, rx: 1.5 }, role: 'accent' },
      // Rotor 1 top-left (18, 19)
      { tag: 'line', attrs: { x1: 18, y1: 11, x2: 18, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 19, x2: 26, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 19, r: 3.5 }, role: 'accent' },
      // Rotor 2 top-right (46, 19)
      { tag: 'line', attrs: { x1: 46, y1: 11, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 19, x2: 54, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 3.5 }, role: 'accent' },
      // Rotor 3 bottom-left (18, 45)
      { tag: 'line', attrs: { x1: 18, y1: 37, x2: 18, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 45, x2: 26, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 45, r: 3.5 }, role: 'accent' },
      // Rotor 4 bottom-right (46, 45)
      { tag: 'line', attrs: { x1: 46, y1: 37, x2: 46, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 45, x2: 54, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'orchard-sprayer',
    index: 33,
    name: 'Orchard Sprayer',
    category: 'Spraying & Irrigation',
    keywords: ['air blast sprayer', 'vineyard', 'tanker', 'mist blower', 'orchard'],
    fixSummary: 'Aligned cylindrical air-blast sprayer tank, rear fan shroud left, axle wheel, and front hitch frame.',
    primitives: [
      // Rear fan blower shroud left & cylindrical tank
      { tag: 'rect', attrs: { x: 11, y: 20, width: 6, height: 22, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 18, width: 29, height: 20, rx: 6 }, role: 'accent' },
      // Chassis frame & hitch right
      { tag: 'line', attrs: { x1: 14, y1: 42, x2: 53, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 34, x2: 51, y2: 42 }, role: 'stroke' },
      // Wheel
      { tag: 'circle', attrs: { cx: 24, cy: 42, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 42, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'fruit-grader',
    index: 34,
    name: 'Fruit Grader',
    category: 'Grain & Produce',
    keywords: ['produce sorter', 'sizing belt', 'fruit conveyor', 'packinghouse'],
    fixSummary: 'Deduplicated repeated Row 5 cell #34 into crisp inclined fruit sorting roller conveyor carrying produce.',
    primitives: [
      // Inclined sorting trough with fruit spheres
      { tag: 'circle', attrs: { cx: 19, cy: 20, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 23, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 26, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 29, r: 3.2 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,22 49,35 47,42 13,31' }, role: 'accent' },
      // Support frame & caster wheel
      { tag: 'rect', attrs: { x: 14, y: 45, width: 37, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 32, x2: 18, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 41, x2: 44, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'potato-digger',
    index: 35,
    name: 'Potato Digger',
    category: 'Harvest & Hay',
    keywords: ['root harvester', 'tuber digger', 'conveyor chain', 'harvest'],
    fixSummary: 'Aligned sloped root-crop digger elevator chute, digging share nose, and twin support wheels.',
    primitives: [
      { tag: 'polygon', attrs: { points: '14,25 36,19 42,26 42,35 16,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '35,28 53,35 51,48 33,40' }, role: 'surface' },
      // Wheels
      { tag: 'circle', attrs: { cx: 22, cy: 41, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 41, r: 2.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 4 }, role: 'accent' },
    ],
  },
  {
    id: 'root-crop-washer',
    index: 36,
    name: 'Root Crop Washer',
    category: 'Grain & Produce',
    keywords: ['vegetable washer', 'drum washer', 'produce cleaning', 'rotary'],
    fixSummary: 'Fixed mixed-case label ("ROOT crop WASHER") to Root Crop Washer and aligned circular rotary wash drum cleanly.',
    primitives: [
      // Base stand
      { tag: 'polygon', attrs: { points: '17,45 47,45 50,51 14,51' }, role: 'accent' },
      // Outer drum & rotary vanes
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 16 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 12 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 18, x2: 32, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 32, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 28, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 30, x2: 44, y2: 30 }, role: 'stroke' },
    ],
  },
  {
    id: 'seed-cleaner',
    index: 37,
    name: 'Seed Cleaner',
    category: 'Grain & Produce',
    keywords: ['grain cleaner', 'aspirator', 'sieve', 'chaff separator', 'hopper'],
    fixSummary: 'Aligned stepped seed intake hopper, angled screen separator bed, and clean dual outlet chutes.',
    primitives: [
      { tag: 'polygon', attrs: { points: '15,12 29,12 27,21 17,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '18,21 48,21 48,38 35,44 26,44 18,34' }, role: 'accent' },
      // Sieve screen band
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 46, y2: 30, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      // Legs & chutes
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 20, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 39, x2: 45, y2: 50 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '48,30 54,32 54,36 48,35' }, role: 'surface' },
    ],
  },
  {
    id: 'storage-bin',
    index: 38,
    name: 'Storage Bin',
    category: 'Grain & Produce',
    keywords: ['grain bin', 'corrugated bin', 'galvanized', 'bulk storage', 'farm'],
    fixSummary: 'Deduplicated repeated Row 5 cell #38 into crisp cylindrical corrugated grain storage bin with radial conical roof.',
    primitives: [
      // Conical roof with radial seams
      { tag: 'polygon', attrs: { points: '32,12 13,22 51,22' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 22, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 42, y2: 22 }, role: 'stroke' },
      // Cylindrical corrugated tank
      { tag: 'rect', attrs: { x: 15, y: 22, width: 34, height: 27, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 27.5, x2: 49, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 33, x2: 49, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 38.5, x2: 49, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 44, x2: 49, y2: 44 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 13, y: 49, width: 38, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'fuel-tank',
    index: 39,
    name: 'Fuel Tank',
    category: 'Spraying & Irrigation',
    keywords: ['diesel tank', 'skid tank', 'fuel storage', 'droplet', 'farm fuel'],
    fixSummary: 'Centered fuel droplet emblem on horizontal steel diesel tank beside fill cap and saddle legs.',
    primitives: [
      // Top fill cap & vent pipe
      { tag: 'rect', attrs: { x: 25, y: 17, width: 6, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 21 V16 H46' }, role: 'stroke' },
      // Horizontal rounded diesel tank
      { tag: 'rect', attrs: { x: 11, y: 21, width: 42, height: 23, rx: 7 }, role: 'accent' },
      // Centered fuel droplet emblem
      { tag: 'path', attrs: { d: 'M32 27 C29 31 29 36 32 36 C35 36 35 31 32 27 Z' }, role: 'surface' },
      // Saddle legs
      { tag: 'rect', attrs: { x: 17, y: 44, width: 5, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 44, width: 5, height: 5 }, role: 'surface' },
    ],
  },
  {
    id: 'weather-station',
    index: 40,
    name: 'Weather Station',
    category: 'Grain & Produce',
    keywords: ['agrometeorology', 'anemometer', 'wind vane', 'tripod', 'sensor'],
    fixSummary: 'Symmetrized 3-leg field tripod mast supporting anemometer cups, wind vane, and solar radiation shield.',
    primitives: [
      // Tripod legs
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 19, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 45, y2: 52 }, role: 'stroke' },
      // Center mast & crossarm
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      // Anemometer cups left & rain/radiation housing right
      { tag: 'circle', attrs: { cx: 20, cy: 17, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 17, r: 2.3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 15, width: 6, height: 10, rx: 1 }, role: 'accent' },
      // Logger box center
      { tag: 'rect', attrs: { x: 28, y: 25, width: 8, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
];
