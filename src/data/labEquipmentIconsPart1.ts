import { IconDefinition } from '../types/icon';

export const LAB_EQUIPMENT_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'analytical-balance',
    index: 1,
    name: 'Analytical Balance',
    category: 'Analytical Meters & Probes',
    keywords: ['analytical balance', 'scale', 'draft shield', 'weighing', 'lab'],
    fixSummary: 'Normalized cyan glass tint into crisp unified duotone geometry for analytical balance draft shield and weighing pan.',
    primitives: [
      // Draft shield glass chamber
      { tag: 'rect', attrs: { x: 17, y: 12, width: 30, height: 27, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 12, x2: 21, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 12, x2: 43, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 16, x2: 47, y2: 16 }, role: 'stroke' },
      // Weighing pan inside chamber
      { tag: 'ellipse', attrs: { cx: 32, cy: 35, rx: 9, ry: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 37.5, x2: 32, y2: 39 }, role: 'stroke' },
      // Base console
      { tag: 'polygon', attrs: { points: '16,39 48,39 51,51 13,51' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 43, width: 24, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 45.5, x2: 34, y2: 45.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 45.5, r: 1.1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'centrifuge',
    index: 2,
    name: 'Centrifuge',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['centrifuge', 'rotor', 'benchtop', 'spin', 'tubes'],
    fixSummary: 'Rebuilt radial centrifuge rotor wells with exact 6-slot symmetry and unified multi-tone grays into clean duotone.',
    primitives: [
      // Dome lid & transparent rotor window
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 17, ry: 11 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 10, ry: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 22.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 21, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 22.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 24.5, r: 1.5 }, role: 'surface' },
      // Benchtop body
      { tag: 'path', attrs: { d: 'M14 27 L50 27 L53 45 C53 49 49 52 44 52 L20 52 C15 52 11 49 11 45 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 34, width: 28, height: 13, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 36.5, width: 13, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 44, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 44, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 44, r: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'microcentrifuge',
    index: 3,
    name: 'Microcentrifuge',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['microcentrifuge', 'eppendorf', 'mini spin', 'rotor', 'lab'],
    fixSummary: 'Aligned open hinged microcentrifuge lid, symmetrical 10-well microtube rotor tray, and front keypad.',
    primitives: [
      // Open hinged lid top
      { tag: 'ellipse', attrs: { cx: 32, cy: 19, rx: 14, ry: 8.5 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 19, rx: 9, ry: 4.5 }, role: 'surface' },
      // Rotor bowl
      { tag: 'path', attrs: { d: 'M18 32 C18 27 24 25 32 25 C40 25 46 27 46 32 L49 46 C49 50 45 53 39 53 L25 53 C19 53 15 50 15 46 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 31, rx: 11, ry: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 31, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 30, cy: 30, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 1.2 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 38, cy: 31, r: 1.2 }, role: 'solid', noStroke: true },
      // Front display & buttons
      { tag: 'rect', attrs: { x: 24, y: 39, width: 16, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 42, x2: 37, y2: 42 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 45, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 32, cy: 45, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 36, cy: 45, r: 1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'lab-pipette',
    index: 4,
    name: 'Lab Pipette',
    category: 'Glassware & Liquid Handling',
    keywords: ['micropipette', 'pipette', 'dispense', 'liquid handling', 'tip'],
    fixSummary: 'Centered 45° diagonal single-channel micropipette with plunger hook, volume dial window, and tapered pipette tip.',
    primitives: [
      // Angled pipette body
      { tag: 'polygon', attrs: { points: '25,35 45,15 50,20 30,40' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '45,15 50,10 54,14 52,16 49,13 46,16' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29,31 35,25 38,28 32,34' }, role: 'surface' },
      // Shaft & disposable tip bottom-left
      { tag: 'polygon', attrs: { points: '17,44 26,35 29,38 20,47' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17,44 20,47 11,53' }, role: 'accent' },
    ],
  },
  {
    id: 'pipette-rack',
    index: 5,
    name: 'Pipette Rack',
    category: 'Glassware & Liquid Handling',
    keywords: ['pipette rack', 'stand', 'micropipettes', 'carousel', 'holder'],
    fixSummary: 'Aligned 4 evenly spaced vertical micropipettes seated symmetrically on trapezoidal linear bench stand.',
    primitives: [
      // Stand frame & base
      { tag: 'polygon', attrs: { points: '15,17 49,17 52,49 12,49' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 49, width: 44, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 25, width: 36, height: 4, rx: 1 }, role: 'accent' },
      // 4 equally spaced micropipettes
      { tag: 'rect', attrs: { x: 19, y: 12, width: 4, height: 23, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,35 22,35 21.5,45 20.5,45' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26.5, y: 12, width: 4, height: 23, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '27.5,35 29.5,35 29,45 28,45' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 12, width: 4, height: 23, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '35,35 37,35 36.5,45 35.5,45' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41.5, y: 12, width: 4, height: 23, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42.5,35 44.5,35 44,45 43,45' }, role: 'surface' },
    ],
  },
  {
    id: 'burette',
    index: 6,
    name: 'Burette',
    category: 'Glassware & Liquid Handling',
    keywords: ['burette', 'titration', 'stopcock', 'graduated tube', 'chemistry'],
    fixSummary: 'Cleaned irregular graduations into uniform volume ticks along vertical glass burette with precision PTFE stopcock.',
    primitives: [
      { tag: 'rect', attrs: { x: 28, y: 10, width: 8, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 13, width: 5, height: 26 }, role: 'surface' },
      // Uniform volume graduation ticks
      { tag: 'line', attrs: { x1: 30, y1: 17, x2: 33, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 21, x2: 34, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 25, x2: 33, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 29, x2: 34, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 33, x2: 33, y2: 33 }, role: 'stroke' },
      // Stopcock valve
      { tag: 'rect', attrs: { x: 26, y: 39, width: 12, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 37, width: 2.5, height: 8.5, rx: 0.8 }, role: 'accent' },
      // Delivery tip
      { tag: 'polygon', attrs: { points: '30.5,43.5 33.5,43.5 32.5,53 31.5,53' }, role: 'surface' },
    ],
  },
  {
    id: 'titration-stand',
    index: 7,
    name: 'Titration Stand',
    category: 'Glassware & Liquid Handling',
    keywords: ['titration', 'retort stand', 'burette clamp', 'erlenmeyer', 'chemistry'],
    fixSummary: 'Normalized orange liquid into unified duotone fill and centered retort stand holding burette above titration flask.',
    primitives: [
      // Retort rod & base plate
      { tag: 'rect', attrs: { x: 14, y: 49, width: 34, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 12, width: 3.5, height: 37 }, role: 'accent' },
      // Burette clamp arm
      { tag: 'rect', attrs: { x: 16, y: 21, width: 23, height: 3.5, rx: 1 }, role: 'accent' },
      // Vertical burette
      { tag: 'rect', attrs: { x: 34, y: 11, width: 4.5, height: 22, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 28, width: 8.5, height: 3, rx: 1 }, role: 'accent' },
      // Droplet into Erlenmeyer flask
      { tag: 'circle', attrs: { cx: 36.25, cy: 35.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'path', attrs: { d: 'M33 38 L39.5 38 L45 49 L27.5 49 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29.5,44 43,44 45,49 27.5,49' }, role: 'accent' },
    ],
  },
  {
    id: 'volumetric-flask',
    index: 8,
    name: 'Volumetric Flask',
    category: 'Glassware & Liquid Handling',
    keywords: ['volumetric flask', 'standard solution', 'calibration mark', 'glassware', 'chemistry'],
    fixSummary: 'Normalized amber liquid tint into unified duotone fill and centered tall-neck volumetric flask with calibration meniscus line.',
    primitives: [
      // Stopper & narrow neck
      { tag: 'rect', attrs: { x: 28.5, y: 11, width: 7, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 14, width: 5, height: 15 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29.5, y1: 21, x2: 34.5, y2: 21 }, role: 'stroke' },
      // Pear-shaped lower bulb
      { tag: 'path', attrs: { d: 'M29.5 29 C23 33 19 39 19 44 C19 50 24 53 32 53 C40 53 45 50 45 44 C45 39 41 33 34.5 29 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 40 C26 39 38 39 43 40 C44.5 43 45 44.5 45 44.5 C45 50 40 53 32 53 C24 53 19 50 19 44.5 C19 44.5 19.5 43 21 40 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'erlenmeyer-flask',
    index: 9,
    name: 'Erlenmeyer Flask',
    category: 'Glassware & Liquid Handling',
    keywords: ['erlenmeyer flask', 'conical flask', 'glassware', 'titration', 'chemistry'],
    fixSummary: 'Normalized pink/yellow gradient liquid into unified duotone fill inside symmetrical conical Erlenmeyer flask with graduation ticks.',
    primitives: [
      { tag: 'rect', attrs: { x: 26, y: 11, width: 12, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27.5 14.5 L27.5 24 L15 47 C14 50 16 53 20 53 L44 53 C48 53 50 50 49 47 L36.5 24 L36.5 14.5 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '19.5,39 44.5,39 49,48 47,53 17,53 15,48' }, role: 'accent' },
      // Centered graduation lines
      { tag: 'line', attrs: { x1: 29, y1: 27, x2: 35, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 37, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 39, y2: 35 }, role: 'stroke' },
    ],
  },
  {
    id: 'graduated-cylinder',
    index: 10,
    name: 'Graduated Cylinder',
    category: 'Glassware & Liquid Handling',
    keywords: ['graduated cylinder', 'measuring cylinder', 'volume', 'ml', 'glassware'],
    fixSummary: 'Normalized rainbow gradient column into unified duotone fill with evenly spaced volumetric tick marks and flared pedestal.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,11 38,11 37,14 27,14' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 14, width: 10, height: 34 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 29, width: 10, height: 19 }, role: 'accent' },
      // Uniform graduation ticks
      { tag: 'line', attrs: { x1: 29, y1: 18, x2: 34, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 22, x2: 35, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 26, x2: 34, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 30, x2: 35, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 34, x2: 34, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 38, x2: 35, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 42, x2: 34, y2: 42 }, role: 'stroke' },
      // Flared pedestal base
      { tag: 'polygon', attrs: { points: '24,48 40,48 43,53 21,53' }, role: 'accent' },
    ],
  },
  {
    id: 'separatory-funnel',
    index: 11,
    name: 'Separatory Funnel',
    category: 'Glassware & Liquid Handling',
    keywords: ['separatory funnel', 'extraction', 'immiscible', 'stopcock', 'ring stand'],
    fixSummary: 'Normalized blue/orange biphasic layers into unified duotone extraction phases inside pear-shaped separatory funnel.',
    primitives: [
      // Stopper
      { tag: 'rect', attrs: { x: 28, y: 10, width: 8, height: 4, rx: 1 }, role: 'accent' },
      // Pear funnel upper & lower phase
      { tag: 'path', attrs: { d: 'M29 14 L35 14 L41 25 C41 31 35 37 35 37 L29 37 C29 37 23 31 23 25 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '23,26 41,26 35,37 29,37' }, role: 'accent' },
      // Ring clamp bar
      { tag: 'rect', attrs: { x: 18, y: 26, width: 28, height: 3, rx: 1 }, role: 'accent' },
      // PTFE stopcock & stem
      { tag: 'rect', attrs: { x: 26, y: 38, width: 12, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 36, width: 2.5, height: 8.5, rx: 0.8 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '30,42.5 34,42.5 33,53 31,53' }, role: 'surface' },
    ],
  },
  {
    id: 'distillation-apparatus',
    index: 12,
    name: 'Distillation Apparatus',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['distillation', 'condenser', 'boiling flask', 'receiving flask', 'chemistry'],
    fixSummary: 'Normalized colored liquids and streamlined classic Liebig distillation train connecting boiling flask, condenser, and receiver.',
    primitives: [
      // Left boiling round-bottom flask
      { tag: 'rect', attrs: { x: 16, y: 12, width: 5, height: 22 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 43, r: 9 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10.5 45 C14 44 23 44 26.5 45 C25 50 22 52 18.5 52 C15 52 12 50 10.5 45 Z' }, role: 'accent' },
      // Angled Liebig condenser arm
      { tag: 'polygon', attrs: { points: '23,20 43,27 41,33 21,26' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18.5, y1: 21, x2: 47, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 17, x2: 25, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 32, x2: 37, y2: 36 }, role: 'stroke' },
      // Receiving Erlenmeyer flask bottom-right
      { tag: 'path', attrs: { d: 'M47 31 L47 38 L53 51 L41 51 L45 38 L45 31' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '42.5,47 51.5,47 53,51 41,51' }, role: 'accent' },
    ],
  },
  {
    id: 'reflux-condenser',
    index: 13,
    name: 'Reflux Condenser',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['reflux condenser', 'liebig', 'water jacket', 'cooling', 'glassware'],
    fixSummary: 'Normalized cyan tint and centered 45° Liebig water-jacket condenser with dual coolant side ports and inner vapor tube.',
    primitives: [
      // Inner vapor tube diagonal
      { tag: 'line', attrs: { x1: 11, y1: 11, x2: 53, y2: 53 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '12,15 15,12 21,18 18,21' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '43,46 46,43 52,49 49,52' }, role: 'surface' },
      // Outer cooling water jacket
      { tag: 'polygon', attrs: { points: '18,24 24,18 46,40 40,46' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 43, y2: 43 }, role: 'stroke' },
      // Coolant inlet/outlet ports
      { tag: 'polygon', attrs: { points: '25,31 28,34 22,40 19,37' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '42,22 45,25 39,31 36,28' }, role: 'surface' },
    ],
  },
  {
    id: 'rotary-evaporator',
    index: 14,
    name: 'Rotary Evaporator',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['rotavap', 'rotary evaporator', 'solvent removal', 'water bath', 'vacuum'],
    fixSummary: 'Normalized orange/cyan liquid tints and balanced rotary evaporator assembly with spiral coil condenser, receiving flask, and bath.',
    primitives: [
      // Support pillar & motor head
      { tag: 'rect', attrs: { x: 25, y: 18, width: 6, height: 32 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 49, width: 38, height: 4, rx: 1 }, role: 'accent' },
      // Vertical spiral coil condenser left
      { tag: 'rect', attrs: { x: 14, y: 12, width: 7, height: 22, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 17, x2: 20, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 21, x2: 20, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 20, y2: 25 }, role: 'stroke' },
      // Receiving round flask bottom-left
      { tag: 'circle', attrs: { cx: 17.5, cy: 40, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 42 C15 41 20 41 23 42 C22 45 20 46.5 17.5 46.5 C15 46.5 13 45 12 42 Z' }, role: 'accent' },
      // Evaporation flask dipping into heating bath right
      { tag: 'ellipse', attrs: { cx: 43, cy: 33, rx: 7.5, ry: 5.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 37, y2: 30 }, role: 'stroke' },
      // Heated water bath bottom-right
      { tag: 'rect', attrs: { x: 35, y: 37, width: 17, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 41, width: 8, height: 5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'vacuum-filtration',
    index: 15,
    name: 'Vacuum Filtration',
    category: 'Synthesis, Distillation & Separation',
    keywords: ['buchner funnel', 'vacuum filtration', 'filter flask', 'suction', 'chemistry'],
    fixSummary: 'Normalized cyan filtrate liquid and centered Büchner funnel atop side-arm vacuum filtration flask with suction hose.',
    primitives: [
      // Buchner funnel top
      { tag: 'polygon', attrs: { points: '25,11 39,11 39,20 35,24 29,24 25,20' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 24, width: 8, height: 4, rx: 1 }, role: 'accent' },
      // Conical vacuum filter flask
      { tag: 'path', attrs: { d: 'M28.5 28 L35.5 28 L44 51 C44 52.5 42 53 40 53 L24 53 C22 53 20 52.5 20 51 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '22,44 42,44 44,51 42,53 22,53 20,51' }, role: 'accent' },
      // Side vacuum port & suction hose
      { tag: 'path', attrs: { d: 'M36 33 L42 33 C46 33 47 45 53 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'hot-plate',
    index: 16,
    name: 'Hot Plate',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['hot plate', 'heating plate', 'thermostat', 'lab heater', 'bench'],
    fixSummary: 'Normalized bright green LCD tint into clean duotone ceramic-top benchtop hot plate with digital display and rotary dial.',
    primitives: [
      // Ceramic heating platen top
      { tag: 'rect', attrs: { x: 14, y: 21, width: 36, height: 6, rx: 1.5 }, role: 'surface' },
      // Sloped front chassis
      { tag: 'polygon', attrs: { points: '13,27 51,27 54,44 10,44' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 31, width: 18, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 29, y2: 35 }, role: 'stroke' },
      // Power & heat control dial
      { tag: 'circle', attrs: { cx: 43, cy: 35, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 35, x2: 45.5, y2: 32.5 }, role: 'stroke' },
      // Rubber feet
      { tag: 'rect', attrs: { x: 14, y: 44, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 44, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'magnetic-stirrer',
    index: 17,
    name: 'Magnetic Stirrer',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['magnetic stirrer', 'stir bar', 'vortex', 'flask', 'mixing'],
    fixSummary: 'Normalized cyan liquid tint and centered Erlenmeyer flask with magnetic PTFE stir bar spinning on hot-plate stirrer.',
    primitives: [
      // Flask on stirrer top
      { tag: 'rect', attrs: { x: 29, y: 11, width: 6, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 14 L30 19 L22 33 L42 33 L34 19 L34 14 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24.5,27 39.5,27 42,33 22,33' }, role: 'accent' },
      // Spin pill stir bar at bottom of flask
      { tag: 'rect', attrs: { x: 29, y: 30, width: 6, height: 2, rx: 1 }, role: 'surface' },
      // Stirrer base unit
      { tag: 'rect', attrs: { x: 14, y: 33, width: 36, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 37, width: 38, height: 13, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 40, width: 13, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 50, width: 4, height: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 50, width: 4, height: 2.5 }, role: 'accent' },
    ],
  },
  {
    id: 'lab-shaker',
    index: 18,
    name: 'Lab Shaker',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['lab shaker', 'platform rocker', 'flasks', 'agitation', 'mixing'],
    fixSummary: 'Normalized cyan/orange flask liquid colors and centered 3 flasks secured on oscillating benchtop shaker platform.',
    primitives: [
      // 3 conical flasks on platform
      { tag: 'polygon', attrs: { points: '17,15 21,15 24,29 14,29' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '15.5,24 22.5,24 24,29 14,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '29.5,12 34.5,12 38,29 26,29' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27.5,23 36.5,23 38,29 26,29' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '43,15 47,15 50,29 40,29' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41.5,24 48.5,24 50,29 40,29' }, role: 'accent' },
      // Shaker cradle platform
      { tag: 'rect', attrs: { x: 11, y: 29, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 33.5, width: 14, height: 3 }, role: 'surface' },
      // Motor base
      { tag: 'polygon', attrs: { points: '13,36.5 51,36.5 53,50 11,50' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 14, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 42.5, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'water-bath',
    index: 19,
    name: 'Water Bath',
    category: 'Heating, Mixing & Centrifuges',
    keywords: ['water bath', 'thermostat', 'incubation', 'heating', 'tank'],
    fixSummary: 'Normalized cyan water & orange LED tints into unified duotone stainless laboratory water bath with clear cover.',
    primitives: [
      // Clear domed lid with top handle
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 3, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M15 24 L18 15 L46 15 L49 24 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 21 C22 19 28 22 33 20 C39 18 44 21 48 20' }, role: 'stroke' },
      // Tank rim & side carry handles
      { tag: 'rect', attrs: { x: 11, y: 24, width: 42, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 27.5, width: 38, height: 22.5, rx: 2 }, role: 'accent' },
      // Digital temp display bottom-right
      { tag: 'rect', attrs: { x: 35, y: 36, width: 12, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37.5, y1: 39.5, x2: 44.5, y2: 39.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38, cy: 43.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 41, cy: 43.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 44, cy: 43.5, r: 1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'autoclave',
    index: 20,
    name: 'Autoclave',
    category: 'Cabinets, Chambers & Storage',
    keywords: ['autoclave', 'sterilizer', 'steam pressure', 'chamber', 'lab'],
    fixSummary: 'Normalized red gauge needles into unified duotone benchtop autoclave steam sterilizer with twin pressure gauges and handwheel.',
    primitives: [
      // Dual top pressure gauges
      { tag: 'circle', attrs: { cx: 21, cy: 15, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 15, x2: 23.5, y2: 12.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 15, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 15, x2: 45, y2: 12.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 28, y: 12, width: 8, height: 7, rx: 1 }, role: 'accent' },
      // Chamber cabinet
      { tag: 'rect', attrs: { x: 14, y: 19, width: 36, height: 32, rx: 3 }, role: 'accent' },
      // Round pressure door & locking handwheel
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 11.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 35, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 32, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 37.5, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 35, x2: 29.5, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 35, x2: 40, y2: 35 }, role: 'stroke' },
      // Feet
      { tag: 'rect', attrs: { x: 17, y: 51, width: 4, height: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 51, width: 4, height: 2.5 }, role: 'accent' },
    ],
  },
];
