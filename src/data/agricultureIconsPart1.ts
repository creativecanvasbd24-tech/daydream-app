import { IconDefinition } from '../types/icon';

export const AGRICULTURE_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'tractor',
    index: 1,
    name: 'Tractor',
    category: 'Tractors & Tillage',
    keywords: ['farm tractor', 'machinery', 'farming', 'wheels', 'cab'],
    fixSummary: 'Removed outer rounded border box and balanced tractor cab, hood grille, exhaust stack, and rear/front lugged wheels.',
    primitives: [
      // Exhaust stack
      { tag: 'path', attrs: { d: 'M39 23 V16 L41 14' }, role: 'stroke' },
      // Cab roof & glass window
      { tag: 'path', attrs: { d: 'M17 14 H33 L36 25 H17 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,17 31,17 33,24 20,24' }, role: 'surface' },
      // Engine hood & chassis
      { tag: 'path', attrs: { d: 'M13 25 H49 A3 3 0 0 1 52 28 V38 H13 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 29, x2: 39, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 29, x2: 42.5, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 29, x2: 46, y2: 34 }, role: 'stroke' },
      // Rear large wheel & front small wheel
      { tag: 'circle', attrs: { cx: 21, cy: 40, r: 10.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 40, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 47, cy: 44, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 44, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'combine-harvester',
    index: 2,
    name: 'Combine Harvester',
    category: 'Harvest & Hay',
    keywords: ['harvester', 'grain', 'reel', 'reaping', 'combine'],
    fixSummary: 'Normalized extra-wide cell frame onto clean 64x64 proportions with unloading auger pipe, cab, and front cutting reel.',
    primitives: [
      // Unloading auger chute left
      { tag: 'path', attrs: { d: 'M9 27 L14 23 H33' }, role: 'stroke' },
      // Grain tank & forward cab
      { tag: 'polygon', attrs: { points: '17,22 38,22 39,34 15,34' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38,22 46,22 44,33 38,33' }, role: 'surface' },
      // Lower chassis
      { tag: 'path', attrs: { d: 'M13 34 H45 V42 H13 Z' }, role: 'accent' },
      // Header feeder & rotating reel right
      { tag: 'polygon', attrs: { points: '44,37 54,40 54,48 45,48' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 39, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 39, x2: 54, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 35, x2: 50, y2: 43 }, role: 'stroke' },
      // Wheels
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 2.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'seed-drill',
    index: 3,
    name: 'Seed Drill',
    category: 'Tractors & Tillage',
    keywords: ['planter', 'seeder', 'furrow', 'sowing', 'hopper'],
    fixSummary: 'Aligned wide seed hopper box and 7 evenly spaced vertical drop tubes & coulter boots.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,15 53,15 49,30 15,30' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 12, y1: 20, x2: 52, y2: 20 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 36, width: 44, height: 3.5, rx: 0.8 }, role: 'surface' },
      // Seven evenly spaced seed drop tubes
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 14, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 20, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 30, x2: 26, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 32, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 30, x2: 38, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 30, x2: 44, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 30, x2: 50, y2: 49 }, role: 'stroke' },
      // Coulter boots
      { tag: 'circle', attrs: { cx: 14, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 48, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 48, r: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'disc-harrow',
    index: 4,
    name: 'Disc Harrow',
    category: 'Tractors & Tillage',
    keywords: ['harrow', 'tillage', 'discs', 'soil prep', 'implement'],
    fixSummary: 'Aligned 3-point hitch frame and staggered overlapping concave harrow discs cleanly.',
    primitives: [
      // Hitch frame & drawbar
      { tag: 'path', attrs: { d: 'M14 29 L38 17 V31 M24 24 H48' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 15, x2: 42, y2: 15 }, role: 'stroke' },
      // Overlapping harrow discs
      { tag: 'circle', attrs: { cx: 17, cy: 40, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 38, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 36, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 34, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 32, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 40, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'rotary-tiller',
    index: 5,
    name: 'Rotary Tiller',
    category: 'Tractors & Tillage',
    keywords: ['rotavator', 'cultivator', 'tines', 'soil', 'tillage'],
    fixSummary: 'Symmetrized A-frame tractor hitch, protective hood deck, and curved rotary tine blades.',
    primitives: [
      // Top A-frame hitch & horizontal toolbar
      { tag: 'polygon', attrs: { points: '32,16 26,27 38,27' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 27, width: 44, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 38, x2: 54, y2: 38 }, role: 'stroke' },
      // Curved rotary tines
      { tag: 'path', attrs: { d: 'M14 32 V47 M17 34 Q13 40 16 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 32 V47 M24 34 Q20 40 23 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 32 V47 M31 34 Q27 40 30 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 32 V47 M38 34 Q34 40 37 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M42 32 V47 M45 34 Q41 40 44 47' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 32 V47 M52 34 Q48 40 51 47' }, role: 'stroke' },
    ],
  },
  {
    id: 'plough',
    index: 6,
    name: 'Plough',
    category: 'Tractors & Tillage',
    keywords: ['moldboard plow', 'furrow', 'tillage', 'tractor implement'],
    fixSummary: 'Aligned angled plough beam, depth gauge wheel, and three symmetrical moldboard shares.',
    primitives: [
      // Angled plough beam & headstock
      { tag: 'polygon', attrs: { points: '12,17 48,26 48,30 12,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 48, y1: 20, x2: 48, y2: 34 }, role: 'stroke' },
      // Depth wheel right
      { tag: 'circle', attrs: { cx: 47, cy: 42, r: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 42, r: 1.8 }, role: 'surface' },
      // Three moldboard plough shares
      { tag: 'path', attrs: { d: 'M16 22 V35 L11 45 H21 L19 35' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 25 V37 L22 47 H32 L30 37' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 28 V38 L33 48 H42 L40 38' }, role: 'accent' },
    ],
  },
  {
    id: 'hay-baler',
    index: 7,
    name: 'Hay Baler',
    category: 'Harvest & Hay',
    keywords: ['square baler', 'straw', 'forage', 'harvesting', 'bales'],
    fixSummary: 'Normalized wide tile proportion cleanly into square baler hopper, pickup reel left, and bale chute right.',
    primitives: [
      // Drawbar & pickup reel left
      { tag: 'polygon', attrs: { points: '10,41 19,32 22,38 14,45' }, role: 'accent' },
      // Main baler housing
      { tag: 'polygon', attrs: { points: '21,23 36,23 39,38 19,38' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 31, width: 22, height: 10, rx: 1 }, role: 'surface' },
      // Extruded hay bale chamber right
      { tag: 'rect', attrs: { x: 38, y: 31, width: 14, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 38, y1: 42, x2: 53, y2: 42 }, role: 'stroke' },
      // Wheel & stand jack
      { tag: 'circle', attrs: { cx: 27, cy: 43, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 43, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 50, y1: 42, x2: 50, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 48, x2: 53, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'forage-harvester',
    index: 8,
    name: 'Forage Harvester',
    category: 'Harvest & Hay',
    keywords: ['silage cutter', 'chopper', 'spout', 'corn header', 'harvester'],
    fixSummary: 'Aligned curved rear discharge spout, cab glass, wide drive wheels, and front rotary silage header.',
    primitives: [
      // Curved discharge spout left
      { tag: 'path', attrs: { d: 'M25 27 C24 19 20 14 14 13 L13 17 C17 18 20 21 21 27 Z' }, role: 'accent' },
      // Cab & body
      { tag: 'polygon', attrs: { points: '28,17 44,17 42,29 28,29' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 29, width: 30, height: 13, rx: 1.5 }, role: 'accent' },
      // Front chopper header right
      { tag: 'polygon', attrs: { points: '44,33 53,36 53,48 44,48' }, role: 'accent' },
      // Rear & front wheels
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 40, r: 8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 40, r: 3.2 }, role: 'surface' },
    ],
  },
  {
    id: 'grain-auger',
    index: 9,
    name: 'Grain Auger',
    category: 'Grain & Produce',
    keywords: ['screw conveyor', 'auger', 'grain loader', 'silo fill', 'tube'],
    fixSummary: 'Aligned 45-degree inclined grain auger tube, intake boot left, A-frame support, and wheeled undercarriage.',
    primitives: [
      // Inclined auger barrel & spout
      { tag: 'polygon', attrs: { points: '12,46 47,12 52,17 17,50' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 44, width: 8, height: 7, rx: 1 }, role: 'surface' },
      // Support A-frame & transport wheel
      { tag: 'line', attrs: { x1: 35, y1: 29, x2: 39, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 42, x2: 38, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 46, r: 1.6 }, role: 'surface' },
    ],
  },
  {
    id: 'grain-elevator',
    index: 10,
    name: 'Grain Elevator',
    category: 'Grain & Produce',
    keywords: ['bucket elevator', 'grain leg', 'vertical conveyor', 'hopper', 'silo'],
    fixSummary: 'Aligned vertical bucket-elevator leg shaft, upper discharge head, and lower feed hopper.',
    primitives: [
      // Discharge head & vertical elevator leg
      { tag: 'path', attrs: { d: 'M29 12 H37 L42 20 V24 H37 V49 H29 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 33, cy: 16, r: 2.2 }, role: 'surface' },
      // Bucket rungs along leg
      { tag: 'line', attrs: { x1: 30.5, y1: 22, x2: 35.5, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 27, x2: 35.5, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 32, x2: 35.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 37, x2: 35.5, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30.5, y1: 42, x2: 35.5, y2: 42 }, role: 'stroke' },
      // Lower intake hopper boot left
      { tag: 'polygon', attrs: { points: '17,39 29,39 29,51 23,51' }, role: 'surface' },
    ],
  },
  {
    id: 'fertilizer-spreader',
    index: 11,
    name: 'Fertilizer Spreader',
    category: 'Spraying & Irrigation',
    keywords: ['broadcast spreader', 'hopper', 'spinner', 'granules', 'towed'],
    fixSummary: 'Symmetrized conical towed spreader hopper, tow hitch frame, wheel, and broadcast arc trajectories.',
    primitives: [
      // Conical hopper top
      { tag: 'polygon', attrs: { points: '25,13 39,13 46,21 40,34 24,34 18,21' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 21, x2: 46, y2: 21 }, role: 'stroke' },
      // Chassis frame & tow tongue left
      { tag: 'line', attrs: { x1: 10, y1: 41, x2: 44, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 19, y2: 41 }, role: 'stroke' },
      // Broadcast granules spray curves right
      { tag: 'path', attrs: { d: 'M37 33 Q45 27 52 31' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38 36 Q47 34 54 38' }, role: 'stroke' },
      // Axle wheel
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'manure-spreader',
    index: 12,
    name: 'Manure Spreader',
    category: 'Spraying & Irrigation',
    keywords: ['spreader wagon', 'tandem axle', 'beater', 'trailer', 'farm'],
    fixSummary: 'Aligned tandem-axle spreader trailer bed, rear vertical shredder beaters, and front drawbar stand.',
    primitives: [
      // Beater assembly left
      { tag: 'rect', attrs: { x: 11, y: 27, width: 5, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 9, y1: 30, x2: 14, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 34, x2: 14, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 38, x2: 14, y2: 38 }, role: 'stroke' },
      // Sloped spreader bed
      { tag: 'polygon', attrs: { points: '16,24 44,24 46,39 16,39' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 24, x2: 25, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 24, x2: 35, y2: 39 }, role: 'stroke' },
      // Chassis, tongue right & tandem wheels
      { tag: 'line', attrs: { x1: 16, y1: 42, x2: 53, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 22, cy: 44, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 44, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 50, y1: 39, x2: 50, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'crop-sprayer',
    index: 13,
    name: 'Crop Sprayer',
    category: 'Spraying & Irrigation',
    keywords: ['sprayer tractor', 'front view', 'nozzles', 'mist', 'crop care'],
    fixSummary: 'Symmetrized front-view self-propelled crop sprayer cab, wide tires, boom arms, and mist fan cones.',
    primitives: [
      // Cab & hood front view
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26.5, y: 14.5, width: 11, height: 7.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 26, width: 18, height: 11, rx: 1.5 }, role: 'surface' },
      // Wide vertical tires
      { tag: 'rect', attrs: { x: 16, y: 28, width: 6, height: 18, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 28, width: 6, height: 18, rx: 2 }, role: 'accent' },
      // Side boom nozzles & dotted mist cones
      { tag: 'line', attrs: { x1: 10, y1: 29, x2: 16, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 29, x2: 54, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 30, x2: 9, y2: 41, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 14, y2: 41, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 30, x2: 50, y2: 41, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 30, x2: 55, y2: 41, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'boom-sprayer',
    index: 14,
    name: 'Boom Sprayer',
    category: 'Spraying & Irrigation',
    keywords: ['wide boom', 'spraying', 'truss', 'nozzle fans', 'field'],
    fixSummary: 'Symmetrized wide trussed sprayer wings left/right of central tractor body with crisp dotted nozzle cones.',
    primitives: [
      // Center tractor cab
      { tag: 'rect', attrs: { x: 27, y: 16, width: 10, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 18.5, width: 6, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 31, width: 4.5, height: 13, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38.5, y: 31, width: 4.5, height: 13, rx: 1.5 }, role: 'accent' },
      // Wide left & right truss booms
      { tag: 'polygon', attrs: { points: '9,26 27,23 27,27 9,27' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '55,26 37,23 37,27 55,27' }, role: 'surface' },
      // Dotted mist spray fans
      { tag: 'line', attrs: { x1: 12, y1: 28, x2: 10, y2: 42, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 28, x2: 17, y2: 42, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 28, x2: 47, y2: 42, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 28, x2: 54, y2: 42, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'irrigation-pump',
    index: 15,
    name: 'Irrigation Pump',
    category: 'Spraying & Irrigation',
    keywords: ['water pump', 'centrifugal', 'motor', 'pipe', 'irrigation'],
    fixSummary: 'Aligned ribbed electric drive motor, central volute pump casing, and curved discharge manifold pipe.',
    primitives: [
      // Base skid
      { tag: 'rect', attrs: { x: 10, y: 45, width: 32, height: 5, rx: 1 }, role: 'accent' },
      // Finned motor left
      { tag: 'rect', attrs: { x: 11, y: 27, width: 17, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 24, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 34, x2: 24, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 37, x2: 24, y2: 37 }, role: 'stroke' },
      // Pump housing & discharge loop
      { tag: 'circle', attrs: { cx: 34, cy: 33, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 33, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 26 V16 H50 V43 H46' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 46, y: 39, width: 6, height: 8, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'tractor-trailer',
    index: 16,
    name: 'Tractor Trailer',
    category: 'Tractors & Tillage',
    keywords: ['farm wagon', 'grain cart', 'dump trailer', 'hauling', 'trailer'],
    fixSummary: 'Aligned ribbed farm dump trailer box, steel chassis frame, drawbar hitch, and support leg.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 22, width: 36, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 27, x2: 46, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 31.5, x2: 46, y2: 31.5 }, role: 'stroke' },
      // Chassis & hitch tongue right
      { tag: 'rect', attrs: { x: 10, y: 36, width: 42, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 49, y1: 40, x2: 49, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 48, x2: 52, y2: 48 }, role: 'stroke' },
      // Wheel
      { tag: 'circle', attrs: { cx: 22, cy: 42, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 42, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'moisture-tester',
    index: 17,
    name: 'Moisture Tester',
    category: 'Grain & Produce',
    keywords: ['grain moisture', 'digital meter', 'humidity', 'sample cup', 'qc'],
    fixSummary: 'Converted font-dependent "10.0" LCD readout into crisp pure-vector digital segment bars beside grain sample cup.',
    primitives: [
      // Handheld tester meter left
      { tag: 'rect', attrs: { x: 11, y: 13, width: 22, height: 37, rx: 3 }, role: 'accent' },
      // Pure-vector LCD window (zero <text>)
      { tag: 'rect', attrs: { x: 15, y: 17, width: 14, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 20, x2: 18, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 20, x2: 21.5, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 20, x2: 25.5, y2: 23.5 }, role: 'stroke' },
      // Control buttons
      { tag: 'rect', attrs: { x: 16, y: 30, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 30, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 41, r: 3.5 }, role: 'surface' },
      // Grain sample cup bottom-right
      { tag: 'polygon', attrs: { points: '37,33 53,33 50,49 40,49' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 45, cy: 33, rx: 8, ry: 2.3 }, role: 'surface' },
    ],
  },
  {
    id: 'soil-probe',
    index: 18,
    name: 'Soil Probe',
    category: 'Grain & Produce',
    keywords: ['soil sampler', 'core probe', 'agronomy', 'testing', 'auger'],
    fixSummary: 'Symmetrized T-handle grip, vertical core sampler rod, and cut-away fluted tip.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 11, width: 30, height: 5.5, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 16.5, width: 5, height: 22 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27.5,38 36.5,38 35,48 32,53 29,48' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 40, x2: 32, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'cutting-sickle',
    index: 19,
    name: 'Cutting Sickle',
    category: 'Tractors & Tillage',
    keywords: ['reaping hook', 'sickle', 'harvest blade', 'hand tool', 'crop'],
    fixSummary: 'Removed unlabeled duplicate sickle cell beside #19 and refined sweeping crescent blade edge & ergonomic handle.',
    primitives: [
      // Sweeping crescent steel blade
      { tag: 'path', attrs: { d: 'M14 23 C20 11 41 11 45 26 C46 31 44 36 41 40 L37 37 C40 31 40 24 35 19 C29 14 20 16 14 23 Z' }, role: 'surface' },
      // Ferrule collar & wooden grip handle
      { tag: 'polygon', attrs: { points: '37,37 41,40 43,43 39,46 36,41' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,42 46,45 53,51 49,54 41,47' }, role: 'accent' },
    ],
  },
  {
    id: 'threshing-machine',
    index: 20,
    name: 'Threshing Machine',
    category: 'Harvest & Hay',
    keywords: ['thresher', 'winnowing', 'grain separator', 'flywheel', 'crop'],
    fixSummary: 'Aligned grain thresher drum, spoked side flywheel, top feed tray, and dual discharge chutes.',
    primitives: [
      // Feed tray & drum body
      { tag: 'polygon', attrs: { points: '17,22 33,22 36,28 17,28' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 28, width: 28, height: 15, rx: 1.5 }, role: 'accent' },
      // Flywheel drum center
      { tag: 'circle', attrs: { cx: 31, cy: 34, r: 7.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 34, r: 2.5 }, role: 'accent' },
      // Chutes & transport wheels
      { tag: 'polygon', attrs: { points: '45,35 53,39 51,42 45,39' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 46, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 46, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 46, r: 1.5 }, role: 'surface' },
    ],
  },
];
