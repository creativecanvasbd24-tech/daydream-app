import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

function sawBladePath(cx: number, cy: number, outerR: number, innerR: number, teeth: number): string {
  const pts: string[] = [];
  const step = (Math.PI * 2) / teeth;
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.55;
    const xIn = Math.round((cx + innerR * Math.cos(a0)) * 10) / 10;
    const yIn = Math.round((cy + innerR * Math.sin(a0)) * 10) / 10;
    const xOut = Math.round((cx + outerR * Math.cos(a1)) * 10) / 10;
    const yOut = Math.round((cy + outerR * Math.sin(a1)) * 10) / 10;
    pts.push(`${i === 0 ? 'M' : 'L'}${xIn} ${yIn} L${xOut} ${yOut}`);
  }
  return `${pts.join(' ')} Z`;
}

export const MANUFACTURING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'material-feeder',
    index: 23,
    name: 'Material Feeder',
    category: 'Material Handling',
    keywords: ['hopper', 'granules', 'dispensing', 'bulk solids', 'chute'],
    fixSummary: 'Aligned symmetrical conical feeder chute dispensing clean pellet circles onto material mound.',
    primitives: [
      { tag: 'polygon', attrs: { points: '19,12 45,12 45,25 32,39 19,25' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 12, width: 26, height: 5, rx: 1 }, role: 'surface' },
      // Falling pellets
      { tag: 'circle', attrs: { cx: 30, cy: 29, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 31, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 42, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 34, cy: 44, r: 1.3 }, role: 'solid' },
      // Catch tray & granular pile
      { tag: 'path', attrs: { d: 'M12 46 H52 L48 51 H16 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 46 Q32 41 43 46 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'palletizer',
    index: 24,
    name: 'Palletizer',
    category: 'Automation & Robotics',
    keywords: ['robotic palletizer', 'stacking', 'pallet', 'cartons', 'automation'],
    fixSummary: 'Normalized box tan fills to unified duotone palette beneath articulated robot gripper arm.',
    primitives: [
      // Robot base & articulated arm
      { tag: 'rect', attrs: { x: 11, y: 47, width: 17, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '14,47 12,27 19,26 22,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '15,24 33,13 36,19 18,30' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 26, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 16, r: 2.8 }, role: 'surface' },
      // End gripper & stacked pallet
      { tag: 'line', attrs: { x1: 38, y1: 18, x2: 43, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,29 43,24 47,29' }, role: 'stroke' },
      // Stacked boxes & wooden pallet
      { tag: 'rect', attrs: { x: 33, y: 31, width: 9, height: 8, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 31, width: 9, height: 8, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 39, width: 9, height: 8, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 39, width: 9, height: 8, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 47, width: 23, height: 4, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'industrial-hoist',
    index: 25,
    name: 'Industrial Hoist',
    category: 'Material Handling',
    keywords: ['chain hoist', 'pulley', 'hook', 'lifting', 'trolley'],
    fixSummary: 'Centered overhead rail, circular pulley drum, chain links, and bottom steel lifting hook.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 42, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 16.5, width: 12, height: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 3.5 }, role: 'surface' },
      // Chain & hook
      { tag: 'line', attrs: { x1: 32, y1: 35.5, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 43 C27 43 26 51 32 52 C37 53 39 48 35 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'overhead-bridge-crane',
    index: 26,
    name: 'Overhead Bridge Crane',
    category: 'Material Handling',
    keywords: ['bridge crane', 'girder', 'trolley', 'hooks', 'factory lifting'],
    fixSummary: 'Disambiguated duplicate "Overhead Crane" label (#26) to Overhead Bridge Crane with symmetrical cable pulley hooks.',
    primitives: [
      // Bridge girder beam
      { tag: 'rect', attrs: { x: 10, y: 13, width: 44, height: 5.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 21, x2: 54, y2: 21 }, role: 'stroke' },
      // Left secondary hoist hook
      { tag: 'line', attrs: { x1: 16, y1: 21, x2: 16, y2: 43 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M16 43 C13.5 43 13.5 48 16.5 48 C19 48 19 45 17 44' }, role: 'stroke' },
      // Center main drum & hook
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 34.5, x2: 32, y2: 44 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 44 C28 44 28 52 33 52 C37 52 37 48 34.5 46.5' }, role: 'stroke' },
      // Right festoon cable loops
      { tag: 'path', attrs: { d: 'M43 21 Q45.5 31 48 21 Q50.5 31 53 21' }, role: 'stroke' },
    ],
  },
  {
    id: 'gantry-hoist-crane',
    index: 27,
    name: 'Gantry Hoist Crane',
    category: 'Material Handling',
    keywords: ['portal crane', 'gantry', 'lifting load', 'workshop crane', 'hoist'],
    fixSummary: 'Disambiguated duplicate "Overhead Crane" label (#27) to Gantry Hoist Crane lifting suspended load container.',
    primitives: [
      // Gantry legs & top beam
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 5.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 17.5, width: 3.5, height: 34.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47.5, y: 17.5, width: 3.5, height: 34.5 }, role: 'surface' },
      // Hoist drum & slings
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 28, x2: 32, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 24, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 35, x2: 40, y2: 40 }, role: 'stroke' },
      // Suspended heavy load
      { tag: 'rect', attrs: { x: 21, y: 40, width: 22, height: 11, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'factory-control-panel',
    index: 28,
    name: 'Factory Control Panel',
    category: 'Facility & Safety',
    keywords: ['switchgear', 'breaker box', 'plc panel', 'switches', 'gauges'],
    fixSummary: 'Normalized stray blue meter and red/green/amber LED dots into unified duotone controls.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 11, width: 34, height: 42, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 15, width: 26, height: 34, rx: 1 }, role: 'surface' },
      // Analog meter top
      { tag: 'rect', attrs: { x: 22.5, y: 18, width: 19, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M25 24 A8 8 0 0 1 39 24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 25, x2: 35.5, y2: 20.5 }, role: 'stroke' },
      // Three toggle breakers
      { tag: 'rect', attrs: { x: 23, y: 31, width: 4, height: 7, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 31, width: 4, height: 7, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 31, width: 4, height: 7, rx: 0.6 }, role: 'accent' },
      // Three pilot lights bottom
      { tag: 'circle', attrs: { cx: 25, cy: 43, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 43, r: 2 }, role: 'solid' },
    ],
  },
  {
    id: 'production-counter',
    index: 29,
    name: 'Production Counter',
    category: 'Metrology & QC',
    keywords: ['batch counter', 'digital readout', 'tally', 'units', 'meter'],
    fixSummary: 'Converted font-dependent "001245" digits into crisp pure-vector segmented digit cells inside counter bezel.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 20, width: 46, height: 24, rx: 3 }, role: 'accent' },
      // 6 segmented digit windows (zero <text>)
      { tag: 'rect', attrs: { x: 13, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19.5, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32.5, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45.5, y: 24, width: 5.5, height: 9, rx: 0.8 }, role: 'surface' },
      // Vector segment ticks inside windows
      { tag: 'line', attrs: { x1: 15.7, y1: 26.5, x2: 15.7, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.2, y1: 26.5, x2: 22.2, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28.7, y1: 26.5, x2: 28.7, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.2, y1: 26.5, x2: 35.2, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.7, y1: 26.5, x2: 41.7, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48.2, y1: 26.5, x2: 48.2, y2: 30.5 }, role: 'stroke' },
      // Reset dot & control buttons
      { tag: 'circle', attrs: { cx: 16, cy: 38.5, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40, y: 36.5, width: 4.5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46.5, y: 36.5, width: 4.5, height: 4, rx: 0.7 }, role: 'surface' },
    ],
  },
  {
    id: 'inkjet-batch-coder',
    index: 30,
    name: 'Inkjet Batch Coder',
    category: 'Automation & Robotics',
    keywords: ['batch coding', 'inkjet', 'date stamp', 'conveyor', 'packaging'],
    fixSummary: 'Disambiguated duplicate "Batch Coding Machine" label (#30) to Inkjet Batch Coder spraying cartons on line.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 10, rx: 1.5 }, role: 'accent' },
      // Inkjet droplets
      { tag: 'line', attrs: { x1: 27, y1: 24, x2: 27, y2: 29, 'stroke-dasharray': '1.8 1.8' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 29, 'stroke-dasharray': '1.8 1.8' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 24, x2: 37, y2: 29, 'stroke-dasharray': '1.8 1.8' }, role: 'stroke' },
      // Boxes & conveyor
      { tag: 'rect', attrs: { x: 13, y: 32, width: 10, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 27, y: 32, width: 10, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 32, width: 10, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 42, width: 44, height: 7, rx: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 45.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26.3, cy: 45.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.7, cy: 45.5, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 45.5, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'laser-marking-station',
    index: 31,
    name: 'Laser Marking Station',
    category: 'Automation & Robotics',
    keywords: ['batch coding', 'laser marking', 'print nozzle', 'conveyor', 'box'],
    fixSummary: 'Disambiguated duplicate "Batch Coding Machine" label (#31) to Laser Marking Station focusing beam on carton.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29.5,22 34.5,22 33,27 31,27' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 32, y2: 31 }, role: 'stroke' },
      // Center carton & roller belt
      { tag: 'rect', attrs: { x: 26, y: 31, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 42, width: 44, height: 7, rx: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 45.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26.7, cy: 45.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37.3, cy: 45.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 45.5, r: 1.8 }, role: 'accent' },
    ],
  },
  {
    id: 'quality-inspection-station',
    index: 32,
    name: 'Quality Inspection Station',
    category: 'Metrology & QC',
    keywords: ['vision system', 'qc', 'optical inspection', 'pass check', 'conveyor'],
    fixSummary: 'Normalized stray green verification circle to unified duotone fill beside optical camera inspection gantry.',
    primitives: [
      // Optical sensor arm top-left
      { tag: 'rect', attrs: { x: 10, y: 12, width: 9, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 15, width: 16, height: 4 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29,19 35,19 33,24 31,24' }, role: 'accent' },
      // Scan wave arc
      { tag: 'path', attrs: { d: 'M27 28 Q32 31 37 28' }, role: 'stroke' },
      // Carton & conveyor
      { tag: 'rect', attrs: { x: 26, y: 32, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 43, width: 44, height: 7, rx: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 46.5, r: 1.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26.7, cy: 46.5, r: 1.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37.3, cy: 46.5, r: 1.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 46.5, r: 1.6 }, role: 'accent' },
      // Pass check badge top-right
      { tag: 'circle', attrs: { cx: 47, cy: 27, r: 6.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '44,27 46,29 50,25' }, role: 'stroke' },
    ],
  },
  {
    id: 'surface-roughness-tester',
    index: 33,
    name: 'Surface Roughness Tester',
    category: 'Metrology & QC',
    keywords: ['profilometer', 'stylus probe', 'roughness', 'waveform', 'metrology'],
    fixSummary: 'Normalized stray blue waveform screen tint and aligned stylus probe head above test specimen.',
    primitives: [
      // Stylus probe head left
      { tag: 'rect', attrs: { x: 14, y: 19, width: 9, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,34 20,34 18.5,41' }, role: 'solid' },
      { tag: 'rect', attrs: { x: 11, y: 41, width: 38, height: 8, rx: 1 }, role: 'surface' },
      // Digital profilometer display top-right
      { tag: 'rect', attrs: { x: 28, y: 12, width: 25, height: 17, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31, y: 15, width: 15, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '32.5,22 36,18 39,21 44,17' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 28, y2: 24 }, role: 'stroke' },
    ],
  },
  {
    id: 'vibration-sensor',
    index: 34,
    name: 'Vibration Sensor',
    category: 'Metrology & QC',
    keywords: ['accelerometer', 'condition monitoring', 'vibration', 'waves', 'iot'],
    fixSummary: 'Symmetrized threaded accelerometer stud sensor and twin vibration wave arcs on both sides.',
    primitives: [
      // Sensor cap & threaded stud
      { tag: 'rect', attrs: { x: 25, y: 16, width: 14, height: 15, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28.5, y: 31, width: 7, height: 17, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28.5, y1: 35, x2: 35.5, y2: 36.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28.5, y1: 39.5, x2: 35.5, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28.5, y1: 44, x2: 35.5, y2: 45.5 }, role: 'stroke' },
      // Left & right vibration arcs
      { tag: 'path', attrs: { d: 'M19 20 A14 14 0 0 0 19 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 17 A19 19 0 0 0 14 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 20 A14 14 0 0 1 45 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 17 A19 19 0 0 1 50 39' }, role: 'stroke' },
    ],
  },
  {
    id: 'industrial-air-compressor',
    index: 35,
    name: 'Industrial Air Compressor',
    category: 'Facility & Safety',
    keywords: ['pneumatic tank', 'air pump', 'compressor', 'pressure', 'workshop'],
    fixSummary: 'Aligned horizontal air receiver tank, top compressor pump fins, pressure dial gauge, and wheel.',
    primitives: [
      // Top motor block & gauge
      { tag: 'rect', attrs: { x: 16, y: 15, width: 16, height: 11, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 18.5, x2: 28, y2: 18.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 22, x2: 28, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 19, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 19, x2: 45.5, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 38.5, y2: 21 }, role: 'stroke' },
      // Main cylindrical tank
      { tag: 'rect', attrs: { x: 11, y: 27, width: 40, height: 18, rx: 9 }, role: 'accent' },
      // Wheel left & support foot right
      { tag: 'circle', attrs: { cx: 19, cy: 47, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 47, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 45, x2: 42, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 51, x2: 46, y2: 51 }, role: 'stroke' },
    ],
  },
  {
    id: 'coolant-reservoir',
    index: 36,
    name: 'Coolant Reservoir',
    category: 'Facility & Safety',
    keywords: ['coolant tank', 'cutting fluid', 'level gauge', 'cnc', 'pump'],
    fixSummary: 'Aligned graduated sight-level tick marks, fluid fill line, and return coolant hose cleanly.',
    primitives: [
      // Return pipe top
      { tag: 'path', attrs: { d: 'M32 19 V12 H48 V44 H44' }, role: 'stroke' },
      // Reservoir tank body
      { tag: 'rect', attrs: { x: 16, y: 19, width: 28, height: 32, rx: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16 32 Q23 30 30 32 T44 32 V47 A4 4 0 0 1 40 51 H20 A4 4 0 0 1 16 47 Z' }, role: 'accent' },
      // Graduated fluid ticks right
      { tag: 'line', attrs: { x1: 37, y1: 26, x2: 44, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 30, x2: 44, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 34, x2: 44, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 38, x2: 44, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 42, x2: 44, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'machine-lubrication-unit',
    index: 37,
    name: 'Machine Lubrication Unit',
    category: 'Facility & Safety',
    keywords: ['oiler', 'oil droplet', 'lubricant', 'maintenance', 'valve'],
    fixSummary: 'Aligned T-handle oiler valve, oil sump cup, and clean dripping lubricant droplet.',
    primitives: [
      // T-handle valve & spout
      { tag: 'line', attrs: { x1: 23, y1: 13, x2: 36, y2: 13 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 13, x2: 29.5, y2: 19 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 26 V22 H44 L51 27' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 19, width: 9, height: 9, rx: 1 }, role: 'accent' },
      // Oil droplet left
      { tag: 'path', attrs: { d: 'M15 35 C12 40 12 45 15 45 C18 45 18 40 15 35 Z' }, role: 'accent' },
      // Oil sump cup center
      { tag: 'polygon', attrs: { points: '22,33 37,33 34,50 25,50' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 31, width: 19, height: 3, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 39 H47 V45' }, role: 'stroke' },
    ],
  },
  {
    id: 'die-casting-mold',
    index: 38,
    name: 'Die Casting Mold',
    category: 'Machining & Forming',
    keywords: ['tool and die', 'split mold', 'casting', 'cavity', 'molding'],
    fixSummary: 'Symmetrized opposing twin steel mold die halves and internal stepped casting cavity profiles.',
    primitives: [
      // Left die block
      { tag: 'rect', attrs: { x: 11, y: 12, width: 4, height: 40, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 15, width: 14, height: 34, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 22 H19 V42 H24 L27 38 V26 Z' }, role: 'surface' },
      // Right die block
      { tag: 'rect', attrs: { x: 49, y: 12, width: 4, height: 40, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 15, width: 14, height: 34, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40 22 H45 V42 H40 L37 38 V26 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'table-saw-guard-blade',
    index: 39,
    name: 'Table Saw Guard Blade',
    category: 'Machining & Forming',
    keywords: ['cutting blade', 'table saw', 'circular saw', 'guard', 'woodworking'],
    fixSummary: 'Disambiguated duplicate "Industrial Cutting Blade" label (#39) to Table Saw Guard Blade with exact saw teeth.',
    primitives: [
      // Upper circular saw blade
      { tag: 'path', attrs: { d: sawBladePath(32, 33, 19, 14, 14) }, role: 'surface' },
      // Saw table bed masking lower half
      { tag: 'rect', attrs: { x: 10, y: 33, width: 44, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 39, width: 44, height: 12, rx: 1 }, role: 'accent' },
      // Center arbor hub
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'circular-saw-blade',
    index: 40,
    name: 'Circular Saw Blade',
    category: 'Machining & Forming',
    keywords: ['saw blade', 'cutting', 'carpentry', 'metal saw', 'teeth'],
    fixSummary: 'Disambiguated duplicate "Industrial Cutting Blade" label (#40) to Circular Saw Blade constructed via exact trigonometric teeth.',
    primitives: [
      { tag: 'path', attrs: { d: sawBladePath(29, 30, 19, 13.5, 14) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 1.8 }, role: 'solid' },
      // Angled workpiece block being cut bottom-right
      { tag: 'polygon', attrs: { points: '34,47 54,35 54,52 12,52 12,47' }, role: 'accent' },
    ],
  },
  {
    id: 'safety-interlock-switch',
    index: 41,
    name: 'Safety Interlock Switch',
    category: 'Facility & Safety',
    keywords: ['lockout', 'loto', 'interlock', 'guard lock', 'machine safety'],
    fixSummary: 'Normalized stray orange padlock fill to duotone accent and symmetrized mounting flanges & keyhole.',
    primitives: [
      // Interlock body & top actuator slot
      { tag: 'rect', attrs: { x: 21, y: 11, width: 22, height: 42, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 13.5, width: 14, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 20, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 39, cy: 20, r: 1.4 }, role: 'solid' },
      // Lockout padlock emblem center
      { tag: 'path', attrs: { d: 'M27 32 V27.5 A5 5 0 0 1 37 27.5 V32' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 24.5, y: 31.5, width: 15, height: 12, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 36.5, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 32, y1: 38, x2: 32, y2: 41 }, role: 'stroke' },
      // Bottom mounting screw holes
      { tag: 'circle', attrs: { cx: 25, cy: 48, r: 1.4 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 39, cy: 48, r: 1.4 }, role: 'solid' },
    ],
  },
  {
    id: 'machine-guarding-enclosure',
    index: 42,
    name: 'Machine Guarding Enclosure',
    category: 'Facility & Safety',
    keywords: ['safety cage', 'wire mesh', 'protective fence', 'guarding', 'osha'],
    fixSummary: 'Replaced dense noisy raster wire mesh with a crisp geometric lattice grid framing enclosed machine spindle.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 42, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14.5, y: 15.5, width: 35, height: 33 }, role: 'surface' },
      // Clean 4x4 wire-mesh lattice
      { tag: 'line', attrs: { x1: 23, y1: 15.5, x2: 23, y2: 48.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 15.5, x2: 32, y2: 48.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 15.5, x2: 41, y2: 48.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 24, x2: 49.5, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 32, x2: 49.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 40, x2: 49.5, y2: 40 }, role: 'stroke' },
      // Enclosed spinning drive machine bottom-right
      { tag: 'rect', attrs: { x: 31, y: 28, width: 17, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 35.5, r: 4.5 }, role: 'accent' },
    ],
  },
  {
    id: 'production-workbench',
    index: 43,
    name: 'Production Workbench',
    category: 'Facility & Safety',
    keywords: ['pegboard', 'workshop table', 'tools', 'vise', 'cabinet'],
    fixSummary: 'Cleaned pegboard clutter into neatly hung wrenches beside heavy workbench table, vise, and drawer chest.',
    primitives: [
      // Back tool pegboard
      { tag: 'rect', attrs: { x: 11, y: 12, width: 42, height: 22, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 17, x2: 39, y2: 28 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 17, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44, y1: 17, x2: 44, y2: 29 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 17, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 49, y1: 17, x2: 49, y2: 27 }, role: 'stroke' },
      // Workbench tabletop & vise
      { tag: 'rect', attrs: { x: 10, y: 34, width: 44, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 30, width: 6, height: 4 }, role: 'accent' },
      // Left leg & right drawer cabinet
      { tag: 'line', attrs: { x1: 13, y1: 38.5, x2: 13, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 38.5, x2: 51, y2: 52 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 38.5, width: 14, height: 11 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 43, x2: 45, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 47, x2: 45, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'finished-goods-pallet',
    index: 44,
    name: 'Finished Goods Pallet',
    category: 'Material Handling',
    keywords: ['palletized cargo', 'shrink wrap', 'shipping pallet', 'warehouse', 'stock'],
    fixSummary: 'Normalized pallet wood & box tints to duotone palette with crisp strapping bands and wooden deck blocks.',
    primitives: [
      // Stacked cartons
      { tag: 'rect', attrs: { x: 14, y: 12, width: 18, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 12, width: 18, height: 16, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 28, width: 18, height: 16, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 28, width: 18, height: 16, rx: 1 }, role: 'surface' },
      // Strapping & wrap band
      { tag: 'line', attrs: { x1: 23, y1: 12, x2: 23, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 12, x2: 41, y2: 44 }, role: 'stroke' },
      // Slotted wooden pallet base
      { tag: 'rect', attrs: { x: 11, y: 44, width: 42, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 48, width: 6, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 48, width: 6, height: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 48, width: 6, height: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 52, x2: 53, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'factory-maintenance-log',
    index: 45,
    name: 'Factory Maintenance Log',
    category: 'Facility & Safety',
    keywords: ['preventive maintenance', 'checklist', 'wrench', 'gear', 'logbook'],
    fixSummary: 'Constructed symmetrical cogwheel via gearPath inside maintenance checklist clipboard beside crisp mechanic wrench.',
    primitives: [
      // Clipboard left
      { tag: 'rect', attrs: { x: 10, y: 14, width: 32, height: 39, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19, y: 11, width: 14, height: 5, rx: 1.5 }, role: 'accent' },
      // Checklist ticks
      { tag: 'polyline', attrs: { points: '15,23 17,25 20.5,21.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.5, y1: 23.5, x2: 37, y2: 23.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '15,30.5 17,32.5 20.5,29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23.5, y1: 31, x2: 37, y2: 31 }, role: 'stroke' },
      // Symmetrical gear inside lower clipboard
      { tag: 'path', attrs: { d: gearPath(26, 42.5, 7, 4.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 42.5, r: 2.3 }, role: 'surface' },
      // Open-end spanner wrench right
      { tag: 'path', attrs: { d: 'M46 13 C44 15 44 19 46 21 V45 C44 47 44 51 46 53 L48 49 H51 L53 53 C55 51 55 47 53 45 V21 C55 19 55 15 53 13 L51 17 H48 Z' }, role: 'accent' },
    ],
  },
];
