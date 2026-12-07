import { IconDefinition } from '../types/icon';

export const QUALITY_ASSURANCE_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'qa-clipboard',
    index: 1,
    name: 'QA Clipboard',
    category: 'QA Checklists & Audits',
    keywords: ['qa', 'clipboard', 'checklist', 'quality assurance', 'inspection'],
    fixSummary: 'Stripped outer border and "A1" label, and converted "QA" badge text into crisp checkmark emblem inside circular seal.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 13, width: 32, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 24, height: 31, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 9, width: 12, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 23, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23 25.5 L24.5 27 L26.5 24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 25.5, x2: 40, y2: 25.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 31, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23 33.5 L24.5 35 L26.5 32' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 33.5, x2: 37, y2: 33.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 39, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      // QA seal circle bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 6 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 43 L42 45 L46 41' }, role: 'stroke' },
    ],
  },
  {
    id: 'defect-card',
    index: 2,
    name: 'Defect Card',
    category: 'QA Checklists & Audits',
    keywords: ['defect', 'ncr', 'report card', 'operator', 'reject'],
    fixSummary: 'Removed outer border & "A2" tag, and converted "DEFECT" header font text into bold alert bar across inspection card.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 16, width: 44, height: 32, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 19 A3 3 0 0 1 13 16 H51 A3 3 0 0 1 54 19 V24 H10 V19 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 18.5, width: 14, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 18.5, width: 7, height: 3, rx: 0.8 }, role: 'surface' },
      // Portrait & lines
      { tag: 'rect', attrs: { x: 14, y: 28, width: 13, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 33, r: 2.3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17 40 C17 37.5 18.5 36.2 20.5 36.2 C22.5 36.2 24 37.5 24 40' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 30, x2: 49, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 36, x2: 49, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42, x2: 43, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'nonconformance',
    index: 3,
    name: 'Nonconformance',
    category: 'QA Checklists & Audits',
    keywords: ['ncr', 'nonconformance', 'warning', 'reject', 'fail'],
    fixSummary: 'Removed outer border & "A3" tag, and converted "WARNING REPORT" font text into crisp vector warning header bar.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 10 H39 L47 18 V51 H14 V10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39 10 V18 H47' }, role: 'stroke' },
      // Warning triangle
      { tag: 'polygon', attrs: { points: '25,15 32,26 18,26' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 19, x2: 25, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 24, r: 0.8 }, role: 'solid', noStroke: true },
      // Vector report header bar
      { tag: 'rect', attrs: { x: 18, y: 29, width: 22, height: 3.5, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 37, x2: 42, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 35, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 47, x2: 32, y2: 47 }, role: 'stroke' },
      // X circle badge bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 42, x2: 48, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 42, x2: 42, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'corrective-form',
    index: 4,
    name: 'Corrective Form',
    category: 'QA Checklists & Audits',
    keywords: ['capa', 'corrective action', 'cycle', 'form', 'improvement'],
    fixSummary: 'Removed outer border & "A4" label, converted "FORM" font text into crisp header bar, and symmetrized 4-quadrant CAPA cycle arrows.',
    primitives: [
      { tag: 'rect', attrs: { x: 22, y: 20, width: 20, height: 24, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 23, width: 14, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 30, width: 14, height: 10, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 39, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 32, y2: 40 }, role: 'stroke' },
      // 4 symmetrical CAPA cycle arcs
      { tag: 'path', attrs: { d: 'M16 20 A20 20 0 0 1 30 11' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '30,8.5 34,11.5 29.5,14' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M44 16 A20 20 0 0 1 53 30' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '55.5,30 52.5,34 50,29.5' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M48 44 A20 20 0 0 1 34 53' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '34,55.5 30,52.5 34.5,50' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 48 A20 20 0 0 1 11 34' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '8.5,34 11.5,30 14,34.5' }, role: 'accent' },
    ],
  },
  {
    id: 'preventive-checklist',
    index: 5,
    name: 'Preventive Checklist',
    category: 'QA Checklists & Audits',
    keywords: ['preventive', 'shield', 'checklist', 'compliance', 'safety'],
    fixSummary: 'Stripped outer border & "A5" coordinate tag, and aligned clipboard check rows with verified shield badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 13, width: 32, height: 40, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 24, height: 31, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 9, width: 12, height: 6, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 23, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23 25.5 L24.5 27 L26.5 24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 25.5, x2: 40, y2: 25.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 31, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 33.5, x2: 37, y2: 33.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 39, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      // Shield bottom-right
      { tag: 'path', attrs: { d: 'M36 37 L44 34 L52 37 V44 C52 49 48 52.5 44 54 C40 52.5 36 49 36 44 V37 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40.5 44 L43 46.5 L48 41.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'sampling-tray',
    index: 6,
    name: 'Sampling Tray',
    category: 'Lab Analysis & Calibration',
    keywords: ['sampling', 'vials', 'specimens', 'tray', 'lab'],
    fixSummary: 'Stripped outer border & "A6" coordinate, and replaced vial "E" letters with clean calibration tick lines.',
    primitives: [
      // Three specimen bottles
      { tag: 'rect', attrs: { x: 16, y: 17, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 21, width: 12, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 29, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 15, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 19, width: 12, height: 21, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 30, y1: 25, x2: 35, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 29, x2: 35, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 33, x2: 35, y2: 33 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 15, width: 8, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 19, width: 12, height: 21, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 25, x2: 47, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 29, x2: 47, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 33, x2: 47, y2: 33 }, role: 'stroke' },
      // Tray
      { tag: 'rect', attrs: { x: 9, y: 39, width: 46, height: 4, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,43 53,43 50,51 14,51' }, role: 'accent' },
    ],
  },
  {
    id: 'digital-caliper',
    index: 7,
    name: 'Digital Caliper',
    category: 'Dimensional Metrology',
    keywords: ['caliper', 'vernier', 'measurement', 'precision', 'metrology'],
    fixSummary: 'Removed outer border & "A7" tag, converted "0.07" LCD text into crisp digital bar, and aligned Vernier jaw scale ticks.',
    primitives: [
      // Scale beam
      { tag: 'rect', attrs: { x: 10, y: 24, width: 45, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 40, y1: 24, x2: 40, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 24, x2: 44, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 24, x2: 48, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 24, x2: 52, y2: 27 }, role: 'stroke' },
      // Fixed jaw left
      { tag: 'polygon', attrs: { points: '10,14 14,14 16,24 16,44 10,39' }, role: 'accent' },
      // Moving jaw
      { tag: 'polygon', attrs: { points: '23,16 26,16 28,24 28,44 23,39' }, role: 'accent' },
      // Measured block between jaws
      { tag: 'rect', attrs: { x: 16, y: 37, width: 7, height: 7, rx: 1 }, role: 'surface' },
      // Digital readout housing
      { tag: 'rect', attrs: { x: 24, y: 20, width: 20, height: 15, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 23, width: 12, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 26, x2: 37, y2: 26 }, role: 'stroke' },
    ],
  },
  {
    id: 'micrometer',
    index: 8,
    name: 'Micrometer',
    category: 'Dimensional Metrology',
    keywords: ['micrometer', 'precision gauge', 'thimble', 'anvil', 'metrology'],
    fixSummary: 'Removed outer border & "A8" tag and centered C-frame micrometer with crisp anvil, spindle, sleeve graduations, and ratchet thimble.',
    primitives: [
      // C-frame
      { tag: 'path', attrs: { d: 'M12 21 V32 A15 15 0 0 0 40 35 V26 H34 V32 A9 9 0 0 1 18 32 V21 H12 Z' }, role: 'accent' },
      // Anvil left & Spindle
      { tag: 'rect', attrs: { x: 13, y: 18, width: 5, height: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 19.5, x2: 33, y2: 19.5 }, role: 'stroke' },
      // Sleeve & Thimble right
      { tag: 'rect', attrs: { x: 33, y: 17, width: 11, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 17, x2: 36, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 17, x2: 40, y2: 20 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 44, y: 15, width: 9, height: 10, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 53, y: 17, width: 3, height: 6, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'hardness-tester',
    index: 9,
    name: 'Hardness Tester',
    category: 'Mechanical & Material Testing',
    keywords: ['hardness', 'rockwell', 'durometer', 'indenter', 'lab'],
    fixSummary: 'Removed outer border & "B1" tag and aligned C-frame benchtop hardness tester with dial gauge, indenter spindle, and anvil stage.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 12 H46 V48 H16 V42 H36 V20 H16 V12 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 48, width: 40, height: 4, rx: 1 }, role: 'surface' },
      // Indenter head & anvil stage
      { tag: 'rect', attrs: { x: 20, y: 20, width: 6, height: 7 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '21.5,27 24.5,27 23,31' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 35, width: 10, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 38, width: 4, height: 4 }, role: 'accent' },
      // Front dial & control buttons
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 3.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 16, x2: 22.5, y2: 14 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 29, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 36, width: 4, height: 4, rx: 0.6 }, role: 'surface' },
    ],
  },
  {
    id: 'tensile-machine',
    index: 10,
    name: 'Tensile Machine',
    category: 'Mechanical & Material Testing',
    keywords: ['tensile', 'utm', 'universal testing', 'pull test', 'strength'],
    fixSummary: 'Stripped outer border & "B2" coordinate and symmetrized dual-column universal tensile testing frame with moving crosshead and digital controller.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 47, width: 34, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 11, width: 30, height: 5, rx: 1 }, role: 'accent' },
      // Columns
      { tag: 'rect', attrs: { x: 16, y: 16, width: 4, height: 31 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 16, width: 4, height: 31 }, role: 'surface' },
      // Crosshead & grips
      { tag: 'rect', attrs: { x: 16, y: 24, width: 26, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 28, width: 4, height: 15 }, role: 'surface' },
      // Side digital readout module
      { tag: 'rect', attrs: { x: 45, y: 23, width: 9, height: 13, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47, y: 25.5, width: 5, height: 4, rx: 0.5 }, role: 'accent' },
    ],
  },
  {
    id: 'compression-rig',
    index: 11,
    name: 'Compression Rig',
    category: 'Mechanical & Material Testing',
    keywords: ['compression', 'crush test', 'load cell', 'press', 'strength'],
    fixSummary: 'Removed outer border & "B3" coordinate and symmetrized 2-pillar hydraulic compression frame with upper platen and test specimen.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 47, width: 40, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 11, width: 4, height: 36 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 11, width: 4, height: 36 }, role: 'surface' },
      // Load ram & compression platen
      { tag: 'rect', attrs: { x: 29, y: 20, width: 6, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 26, width: 16, height: 4, rx: 0.8 }, role: 'surface' },
      // Compressed specimen block
      { tag: 'rect', attrs: { x: 25, y: 35, width: 14, height: 12, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'surface-gauge',
    index: 12,
    name: 'Surface Gauge',
    category: 'Dimensional Metrology',
    keywords: ['roughness', 'profilometer', 'surface finish', 'ra', 'gauge'],
    fixSummary: 'Stripped outer border & "B4" tag and refined handheld surface profilometer resting on flat test plate with clean waveform trace.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 45, width: 44, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 38, width: 30, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 38 L22 30 H44 C47 30 49 28 49 25 V20 C49 17 47 15 44 15 H22 C19 15 17 17 17 20 V26 L22 30' }, role: 'accent' },
      // Waveform display
      { tag: 'rect', attrs: { x: 21, y: 18, width: 17, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '23,23 26,20 29,25 32,20 35,23' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 20, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 25, r: 1.3 }, role: 'surface' },
    ],
  },
  {
    id: 'coating-meter',
    index: 13,
    name: 'Coating Meter',
    category: 'Environmental & NDT Testing',
    keywords: ['coating thickness', 'paint gauge', 'dft', 'probe', 'ndt'],
    fixSummary: 'Removed outer border & "B5" tag and balanced ergonomic coating thickness gauge connected by curved probe lead.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 18 C17 14 20 12 24 12 H30 C34 12 37 14 37 18 V29 L33 41 H21 L17 29 V18 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 16, width: 14, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 32, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27, cy: 32, r: 1.5 }, role: 'accent' },
      // Probe cable & sensor head
      { tag: 'path', attrs: { d: 'M27 41 V46 C27 51 39 51 45 46 V34' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42, y: 19, width: 6, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 45, y1: 15, x2: 45, y2: 19 }, role: 'stroke' },
    ],
  },
  {
    id: 'colorimeter',
    index: 14,
    name: 'Colorimeter',
    category: 'Lab Analysis & Calibration',
    keywords: ['colorimeter', 'spectrophotometer', 'color qc', 'lab', 'delta e'],
    fixSummary: 'Stripped outer border & "B6" coordinate and aligned angled handheld colorimeter nozzle onto sample test coupon.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 45, width: 28, height: 6, rx: 1 }, role: 'accent' },
      // Angled colorimeter barrel
      { tag: 'path', attrs: { d: 'M43 13 L51 21 L29 43 L21 35 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '21,35 27,41 21,45 17,41' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 22, r: 3.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 27, x2: 39, y2: 31 }, role: 'stroke' },
    ],
  },
  {
    id: 'spectrometer',
    index: 15,
    name: 'Spectrometer',
    category: 'Lab Analysis & Calibration',
    keywords: ['spectrometer', 'benchtop analyzer', 'uv-vis', 'lab instrument'],
    fixSummary: 'Removed outer border & "B7" tag and centered angled display spectrometer console with sample compartment drawer.',
    primitives: [
      { tag: 'polygon', attrs: { points: '17,15 35,15 39,28 13,28' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 18, width: 14, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 28, width: 42, height: 18, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 39, width: 42, height: 7, rx: 1 }, role: 'accent' },
      // Sample chamber door right
      { tag: 'rect', attrs: { x: 36, y: 31, width: 13, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 46, width: 5, height: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 46, width: 5, height: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'torque-bench',
    index: 16,
    name: 'Torque Bench',
    category: 'Mechanical & Material Testing',
    keywords: ['torque tester', 'torque wrench', 'calibration bench', 'newton'],
    fixSummary: 'Stripped outer border & "B8" tag and sharpened benchtop torque transducer dial with angled wrench lever arm and cradle rest.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 43, width: 44, height: 6, rx: 1 }, role: 'accent' },
      // Torque dial base left
      { tag: 'path', attrs: { d: 'M13 33 V43 H27 V33' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 29, r: 8.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 29, x2: 24, y2: 24 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20, cy: 29, r: 1.5 }, role: 'solid', noStroke: true },
      // Angled lever arm
      { tag: 'polygon', attrs: { points: '27,25 52,15 54,20 28,29' }, role: 'accent' },
      // Cradle U-support right
      { tag: 'path', attrs: { d: 'M38 33 H42 V37 A3 3 0 0 0 48 37 V33 H52 V43 H38 V33 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'leak-apparatus',
    index: 17,
    name: 'Leak Apparatus',
    category: 'Environmental & NDT Testing',
    keywords: ['leak test', 'bubble test', 'vacuum chamber', 'pressure gauge'],
    fixSummary: 'Removed outer border & "C1" coordinate and simplified glass leak-testing vessel, tubing manifold, and dual manometer dials.',
    primitives: [
      // Glass chamber left
      { tag: 'rect', attrs: { x: 20, y: 18, width: 4, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 24, width: 16, height: 26, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 38 H30 V47 A3 3 0 0 1 27 50 H17 A3 3 0 0 1 14 47 V38 Z' }, role: 'accent' },
      // Tubing loops & gauges
      { tag: 'path', attrs: { d: 'M22 18 V12 H34 V18' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 22, cy: 13, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 17, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M30 43 C37 49 48 47 48 37 V23' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 31, r: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 31, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'pressure-gauge',
    index: 18,
    name: 'Pressure Gauge',
    category: 'Environmental & NDT Testing',
    keywords: ['manometer', 'pressure', 'dial gauge', 'psi', 'bar'],
    fixSummary: 'Removed outer border & "C2" coordinate and constructed symmetrical radial pressure dial with needle and threaded stem.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 19 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 15 }, role: 'surface' },
      // Scale ticks
      { tag: 'line', attrs: { x1: 21, y1: 35, x2: 24, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 24, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 19.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 23, x2: 40, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 35, x2: 40, y2: 33 }, role: 'stroke' },
      // Needle
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 40, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 2.5 }, role: 'accent' },
      // Bottom stem
      { tag: 'rect', attrs: { x: 27, y: 47, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 52, width: 6, height: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'vibration-machine',
    index: 19,
    name: 'Vibration Machine',
    category: 'Mechanical & Material Testing',
    keywords: ['shaker table', 'vibration test', 'oscillation', 'durability'],
    fixSummary: 'Removed outer border & "C3" coordinate and symmetrized shaker deck with 3 downward force arrows and dual side vibration arcs.',
    primitives: [
      { tag: 'polygon', attrs: { points: '15,31 49,31 53,40 11,40' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 40, width: 36, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 46, width: 6, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 46, width: 6, height: 4, rx: 1 }, role: 'accent' },
      // 3 downward stress arrows
      { tag: 'path', attrs: { d: 'M24 16 V26 M21.5 23 L24 26 L26.5 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 13 V26 M29.5 23 L32 26 L34.5 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 16 V26 M37.5 23 L40 26 L42.5 23' }, role: 'stroke' },
      // Side oscillation waves
      { tag: 'path', attrs: { d: 'M15 22 A8 8 0 0 0 11 29' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 22 A8 8 0 0 1 53 29' }, role: 'stroke' },
    ],
  },
  {
    id: 'impact-hammer',
    index: 20,
    name: 'Impact Hammer',
    category: 'Mechanical & Material Testing',
    keywords: ['charpy', 'izod', 'pendulum', 'impact test', 'fracture'],
    fixSummary: 'Stripped outer border & "C4" tag and built symmetrical pendulum A-frame with raised striker bob and swing arc.',
    primitives: [
      // Pedestal base & A-frame column
      { tag: 'rect', attrs: { x: 20, y: 48, width: 24, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,48 30,22 34,22 39,48' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 4 }, role: 'accent' },
      // Ghost swing position left
      { tag: 'line', attrs: { x1: 29, y1: 21, x2: 16, y2: 36 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 38, r: 4 }, role: 'surface' },
      // Active striker right
      { tag: 'line', attrs: { x1: 35, y1: 21, x2: 48, y2: 36 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 50, cy: 38, r: 4.5 }, role: 'accent' },
      // Swing arc
      { tag: 'path', attrs: { d: 'M18 42 A18 18 0 0 0 36 46' }, role: 'stroke' },
    ],
  },
];
