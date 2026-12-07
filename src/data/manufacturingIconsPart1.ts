import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

export const MANUFACTURING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'industrial-assembly-line',
    index: 1,
    name: 'Industrial Assembly Line',
    category: 'Automation & Robotics',
    keywords: ['conveyor', 'pick and place', 'robotic gripper', 'automation', 'factory'],
    fixSummary: 'Removed outer rounded border, normalized stray box tan tint to duotone fill, and aligned gantry gripper over conveyor.',
    primitives: [
      // Overhead gantry rail & drop column
      { tag: 'rect', attrs: { x: 24, y: 10, width: 26, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 22.5, r: 2.2 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '30,24 25,29 27,32' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,24 39,29 37,32' }, role: 'stroke' },
      // Boxes on line
      { tag: 'rect', attrs: { x: 14, y: 31, width: 9, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 29, width: 9, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 31, width: 9, height: 9, rx: 1 }, role: 'surface' },
      // Roller conveyor belt & legs
      { tag: 'rect', attrs: { x: 10, y: 40, width: 44, height: 7, rx: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 43.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23.2, cy: 43.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 43.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40.8, cy: 43.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 43.5, r: 1.4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 47, x2: 16, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 47, x2: 48, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'robotic-welding-cell',
    index: 2,
    name: 'Robotic Welding Cell',
    category: 'Automation & Robotics',
    keywords: ['robot arm', 'welding', 'sparks', 'automation', 'fabrication'],
    fixSummary: 'Aligned articulated welding robot arm joints, torch nozzle, and crisp radial weld sparks beside workpiece panel.',
    primitives: [
      // Base pedestal
      { tag: 'rect', attrs: { x: 12, y: 48, width: 22, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 43, width: 16, height: 5, rx: 1 }, role: 'surface' },
      // Lower arm & upper boom
      { tag: 'polygon', attrs: { points: '18,43 13,22 21,20 26,43' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '15,20 33,12 37,19 20,27' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 22, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 16, r: 3 }, role: 'surface' },
      // Welding torch nozzle & sparks
      { tag: 'polygon', attrs: { points: '37,17 44,24 41,26 35,19' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44, y1: 27, x2: 48, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 30, x2: 49, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 33, x2: 47, y2: 36 }, role: 'stroke' },
      // Vertical workpiece panel
      { tag: 'rect', attrs: { x: 49, y: 17, width: 4, height: 35, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'cnc-milling-machine',
    index: 3,
    name: 'CNC Milling Machine',
    category: 'Machining & Forming',
    keywords: ['cnc', 'milling center', 'machining', 'spindle', 'hmi'],
    fixSummary: 'Normalized stray blue HMI screen tint to unified duotone fill and centered vertical milling spindle inside enclosure.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 2.5 }, role: 'accent' },
      // Machining bay window left
      { tag: 'rect', attrs: { x: 14, y: 16, width: 22, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 16, width: 8, height: 8 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '23.5,24 26.5,24 25.5,31 24.5,31' }, role: 'solid' },
      { tag: 'rect', attrs: { x: 16, y: 34, width: 18, height: 4 }, role: 'accent' },
      // Control HMI panel right
      { tag: 'rect', attrs: { x: 39, y: 16, width: 11, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39, y: 27.5, width: 11, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 36, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 36, r: 1.1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 48, cy: 36, r: 1.1 }, role: 'solid' },
      // Lower coolant & chip drawer
      { tag: 'rect', attrs: { x: 14, y: 42, width: 36, height: 6.5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'lathe-machine',
    index: 4,
    name: 'Lathe Machine',
    category: 'Machining & Forming',
    keywords: ['turning', 'metal lathe', 'chuck', 'tailstock', 'spindle'],
    fixSummary: 'Aligned horizontal lathe bed, headstock chuck, cross-slide carriage, and tailstock spindle.',
    primitives: [
      // Base & horizontal ways bed
      { tag: 'rect', attrs: { x: 10, y: 40, width: 44, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 46, width: 38, height: 4 }, role: 'surface' },
      // Left headstock & chuck
      { tag: 'rect', attrs: { x: 11, y: 20, width: 13, height: 20, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 25, width: 4.5, height: 10, rx: 0.8 }, role: 'surface' },
      // Workpiece shaft & tool post carriage
      { tag: 'line', attrs: { x1: 28.5, y1: 30, x2: 43, y2: 30 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 31, y: 33, width: 9, height: 7 }, role: 'surface' },
      // Tailstock right
      { tag: 'polygon', attrs: { points: '43,27 52,25 52,40 43,40' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 52, cy: 32, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'hydraulic-press',
    index: 5,
    name: 'Hydraulic Press',
    category: 'Machining & Forming',
    keywords: ['stamping press', 'forging', 'platen', 'ram', 'hydraulic'],
    fixSummary: 'Symmetrized H-frame press columns, hydraulic cylinder piston, and upper/lower stamping platens.',
    primitives: [
      // Crown header & base bolster
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 45, width: 40, height: 7, rx: 1.5 }, role: 'accent' },
      // Vertical guide columns
      { tag: 'rect', attrs: { x: 15, y: 19, width: 4.5, height: 26 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 44.5, y: 19, width: 4.5, height: 26 }, role: 'surface' },
      // Hydraulic ram & upper press platen
      { tag: 'rect', attrs: { x: 28, y: 19, width: 8, height: 8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 27, width: 20, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 38, width: 14, height: 7, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'injection-molding-machine',
    index: 6,
    name: 'Injection Molding Machine',
    category: 'Machining & Forming',
    keywords: ['plastic molding', 'hopper', 'barrel', 'clamping unit', 'press'],
    fixSummary: 'Aligned horizontal machine bed, vertical mold clamping platens, heater barrel, and conical resin hopper.',
    primitives: [
      // Base bed
      { tag: 'rect', attrs: { x: 10, y: 39, width: 44, height: 11, rx: 1.5 }, role: 'accent' },
      // Clamping platen left
      { tag: 'rect', attrs: { x: 11, y: 21, width: 18, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15, y: 25, width: 10, height: 10, rx: 1 }, role: 'accent' },
      // Barrel & heater coils
      { tag: 'rect', attrs: { x: 29, y: 26, width: 17, height: 7 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 34, y1: 26, x2: 34, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 26, x2: 39, y2: 33 }, role: 'stroke' },
      // Drive unit & resin hopper right
      { tag: 'rect', attrs: { x: 46, y: 23, width: 7, height: 16, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '37,13 47,13 44,23 40,23' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42, y1: 23, x2: 42, y2: 26 }, role: 'stroke' },
    ],
  },
  {
    id: 'extrusion-machine',
    index: 7,
    name: 'Extrusion Machine',
    category: 'Machining & Forming',
    keywords: ['extruder', 'polymer', 'screw feeder', 'die head', 'plastics'],
    fixSummary: 'Normalized stray orange collar tints to unified duotone fill across conical feed hopper, screw barrel, and die nozzle.',
    primitives: [
      // Base frame
      { tag: 'rect', attrs: { x: 13, y: 37, width: 29, height: 11, rx: 1.5 }, role: 'accent' },
      // Conical feed hopper left
      { tag: 'polygon', attrs: { points: '14,13 27,13 24,23 17,23' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 20.5, cy: 13, rx: 6.5, ry: 2 }, role: 'surface' },
      // Extruder barrel & heater rings
      { tag: 'rect', attrs: { x: 11, y: 23, width: 34, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 21.5, width: 4, height: 17, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 21.5, width: 4, height: 17, rx: 0.8 }, role: 'surface' },
      // Extrusion die nozzle right
      { tag: 'polygon', attrs: { points: '45,25 54,28 54,32 45,35' }, role: 'surface' },
    ],
  },
  {
    id: 'industrial-furnace',
    index: 8,
    name: 'Industrial Furnace',
    category: 'Facility & Safety',
    keywords: ['smelting', 'heat treatment', 'burner', 'oven', 'thermal'],
    fixSummary: 'Disambiguated from adjacent kiln cell (#9) as front-view dual-chimney industrial furnace with crisp flame viewport.',
    primitives: [
      // Top exhaust vents
      { tag: 'rect', attrs: { x: 20, y: 10, width: 5, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 10, width: 5, height: 5 }, role: 'accent' },
      // Furnace chamber
      { tag: 'rect', attrs: { x: 13, y: 15, width: 38, height: 36, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 20, width: 28, height: 26, rx: 1 }, role: 'surface' },
      // Flame emblem & latch handle
      { tag: 'path', attrs: { d: 'M32 25 C34.5 28 36.5 31 35.5 35 C34.5 38 30 38.5 28.5 35 C27.5 32.5 29.5 30 30.5 28.5 C31 30.5 32.5 30.5 32 25 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 30, width: 3, height: 6, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'heat-treatment-kiln',
    index: 9,
    name: 'Heat Treatment Kiln',
    category: 'Facility & Safety',
    keywords: ['kiln', 'curing oven', 'thermal', 'chamber', 'furnace'],
    fixSummary: 'Disambiguated duplicate "Industrial Furnace" label (#9) to Heat Treatment Kiln with clean triple heat-wave vents.',
    primitives: [
      // Triple heat waves top
      { tag: 'path', attrs: { d: 'M24 11 Q26 14 24 17 Q22 19 24 21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 11 Q34 14 32 17 Q30 19 32 21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 11 Q42 14 40 17 Q38 19 40 21' }, role: 'stroke' },
      // Chamber door & hinge lugs
      { tag: 'rect', attrs: { x: 14, y: 23, width: 36, height: 28, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 27, width: 26, height: 20, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 27, width: 3, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 41, width: 3, height: 5 }, role: 'surface' },
      // Center flame
      { tag: 'path', attrs: { d: 'M32 30 C34 33 35.5 35.5 34.5 39 C33.5 41.5 29.5 41.5 28.5 39 C28 36.5 29.5 34 30.5 33 C31 35 32 35 32 30 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'sheet-metal-cutter',
    index: 10,
    name: 'Sheet Metal Cutter',
    category: 'Machining & Forming',
    keywords: ['guillotine shear', 'press brake', 'metalwork', 'punch', 'sheet'],
    fixSummary: 'Aligned C-frame punch shear housing, blade plunger, and horizontal metal sheet bed.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 14 H36 V26 H27 V36 H36 V50 H14 V44 L17 44 V14 Z' }, role: 'accent' },
      // Upper shear punch & worktable sheet
      { tag: 'polygon', attrs: { points: '30,26 36,26 36,33 30,30' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 35, width: 26, height: 3.5, rx: 0.8 }, role: 'surface' },
      // Base bolts
      { tag: 'circle', attrs: { cx: 18.5, cy: 47, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 31.5, cy: 47, r: 1.3 }, role: 'solid' },
    ],
  },
  {
    id: 'laser-cutting-table',
    index: 11,
    name: 'Laser Cutting Table',
    category: 'Machining & Forming',
    keywords: ['laser cutter', 'cnc laser', 'beam', 'sheet cutting', 'etching'],
    fixSummary: 'Centered gantry laser optical nozzle, conical cutting beam, and clean curved kerf cut on steel sheet.',
    primitives: [
      // Gantry beam & laser head
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 17, width: 12, height: 7, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29,24 35,24 33,31 31,31' }, role: 'accent' },
      // Focused laser beam & spark
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 32, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 38, x2: 29, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 38, x2: 35, y2: 40 }, role: 'stroke' },
      // Perspective metal plate & kerf cut path
      { tag: 'polygon', attrs: { points: '17,39 47,39 53,51 11,51' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 46 Q25 43 32 45 T43 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'conveyor-belt-motor',
    index: 12,
    name: 'Conveyor Belt Motor',
    category: 'Automation & Robotics',
    keywords: ['electric motor', 'drive motor', 'ac motor', 'conveyor drive', 'belt'],
    fixSummary: 'Aligned ribbed AC motor housing, drive belt linkage, and 3-roller conveyor track cleanly.',
    primitives: [
      // Ribbed AC drive motor top
      { tag: 'rect', attrs: { x: 16, y: 16, width: 22, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 19, width: 5, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 20, x2: 34, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 23, x2: 34, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 26, x2: 34, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 30, width: 14, height: 4 }, role: 'surface' },
      // Drive belt linking motor shaft to right roller
      { tag: 'line', attrs: { x1: 43, y1: 23, x2: 48, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 23, x2: 48, y2: 39 }, role: 'stroke' },
      // Conveyor belt pill
      { tag: 'rect', attrs: { x: 10, y: 36, width: 44, height: 11, rx: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 41.5, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 41.5, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 41.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'pneumatic-cylinder',
    index: 13,
    name: 'Pneumatic Cylinder',
    category: 'Automation & Robotics',
    keywords: ['actuator', 'air piston', 'tie rod', 'pneumatics', 'linear motion'],
    fixSummary: 'Symmetrized 45-degree diagonal pneumatic barrel, end caps, air ports, and piston clevis rod.',
    primitives: [
      // Cylinder barrel & tie-rod collars rotated 45 deg
      { tag: 'rect', attrs: { x: 16, y: 26, width: 22, height: 12, rx: 1, transform: 'rotate(-45 27 32)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 25, width: 3.5, height: 14, rx: 0.8, transform: 'rotate(-45 27 32)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 25, width: 3.5, height: 14, rx: 0.8, transform: 'rotate(-45 27 32)' }, role: 'surface' },
      // Piston rod & top-right T-flange
      { tag: 'line', attrs: { x1: 35, y1: 24, x2: 46, y2: 13 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 9, x2: 50, y2: 17 }, role: 'stroke' },
      // Air port & rear clevis
      { tag: 'line', attrs: { x1: 14, y1: 45, x2: 11, y2: 48 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 12.5, cy: 46.5, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'hydraulic-pump',
    index: 14,
    name: 'Hydraulic Pump',
    category: 'Automation & Robotics',
    keywords: ['pressure pump', 'manifold', 'gauges', 'hydraulics', 'fluid power'],
    fixSummary: 'Symmetrized dual pressure dial gauges, bent return manifold tubing, and horizontal pump unit.',
    primitives: [
      // Main pump tank & motor housing
      { tag: 'rect', attrs: { x: 10, y: 31, width: 26, height: 19, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 34, width: 8, height: 13, rx: 1 }, role: 'surface' },
      // Bent hydraulic manifold pipes
      { tag: 'path', attrs: { d: 'M44 40 H49 C52 40 53 38 53 34 V24 C53 21 51 20 48 20 H44 V34' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 23, x2: 21, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 20, x2: 39, y2: 34 }, role: 'stroke' },
      // Primary & secondary pressure gauges
      { tag: 'circle', attrs: { cx: 21, cy: 17, r: 6.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 17, x2: 24.5, y2: 14 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 15, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 15, x2: 41.5, y2: 13 }, role: 'stroke' },
    ],
  },
  {
    id: 'industrial-gearbox',
    index: 15,
    name: 'Industrial Gearbox',
    category: 'Automation & Robotics',
    keywords: ['gear reducer', 'transmission', 'spur gears', 'drivetrain', 'torque'],
    fixSummary: 'Constructed symmetrical meshing cutaway gears via gearPath inside flanged steel gearbox casing.',
    primitives: [
      // Left & right drive shafts
      { tag: 'rect', attrs: { x: 9, y: 28, width: 9, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46, y: 22, width: 9, height: 8, rx: 1 }, role: 'surface' },
      // Gearbox casing
      { tag: 'path', attrs: { d: 'M24 14 H44 A3 3 0 0 1 47 17 V47 A3 3 0 0 1 44 50 H24 L18 43 V21 Z' }, role: 'accent' },
      // Internal cutaway window & meshing gears
      { tag: 'rect', attrs: { x: 24, y: 19, width: 17, height: 26, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(32.5, 27, 6.8, 4.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 27, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(32.5, 38.5, 5.8, 4, 8, -67.5) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 38.5, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'machine-spindle',
    index: 16,
    name: 'Machine Spindle',
    category: 'Machining & Forming',
    keywords: ['cnc spindle', 'ball bearing', 'cutter', 'rotary axis', 'tooling'],
    fixSummary: 'Symmetrized high-speed spindle body, twin side bearing housings with crisp ball bearings, and bottom endmill.',
    primitives: [
      // Central spindle shaft & collet tip
      { tag: 'rect', attrs: { x: 26, y: 11, width: 12, height: 30, rx: 1.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '28,41 36,41 34,46 30,46' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '30.5,46 33.5,46 32.5,53 31.5,53' }, role: 'accent' },
      // Left bearing housing & balls
      { tag: 'rect', attrs: { x: 13, y: 20, width: 13, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 24, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 31, r: 2 }, role: 'accent' },
      // Right bearing housing & balls
      { tag: 'rect', attrs: { x: 38, y: 20, width: 13, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 24, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 31, r: 2 }, role: 'accent' },
      // Side mounting flanges
      { tag: 'rect', attrs: { x: 9, y: 24, width: 4, height: 7, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 51, y: 24, width: 4, height: 7, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'precision-caliper',
    index: 17,
    name: 'Precision Caliper',
    category: 'Metrology & QC',
    keywords: ['vernier caliper', 'measurement', 'jaw', 'metric scale', 'metrology'],
    fixSummary: 'Aligned horizontal vernier scale graduations, sliding thumb carriage, and inside/outside caliper jaws.',
    primitives: [
      // Scale beam
      { tag: 'rect', attrs: { x: 14, y: 24, width: 40, height: 6.5, rx: 1 }, role: 'surface' },
      // Fixed jaw left
      { tag: 'polygon', attrs: { points: '12,24 14,17 17,17 17,24' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '12,24 18,24 18,47 14,47' }, role: 'accent' },
      // Sliding jaw carriage
      { tag: 'polygon', attrs: { points: '25,18 33,18 33,34 25,34' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,30.5 31,30.5 28,45 25,45' }, role: 'accent' },
      // Graduated scale ticks
      { tag: 'line', attrs: { x1: 36, y1: 27, x2: 36, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 27, x2: 40, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 27, x2: 44, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 27, x2: 48, y2: 30.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 27, x2: 52, y2: 30.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'gear-caliper-gauge',
    index: 18,
    name: 'Gear Caliper Gauge',
    category: 'Metrology & QC',
    keywords: ['gear pitch', 'caliper', 'cogwheel', 'tolerance check', 'inspection'],
    fixSummary: 'Fixed severe AI typo label ("INDUSTRIAL CLARMMPER") to Gear Caliper Gauge and generated exact gearPath cogwheel beneath crisp caliper jaws.',
    primitives: [
      // Caliper beam & twin jaws top-left
      { tag: 'rect', attrs: { x: 11, y: 19, width: 43, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '12,19 14,12 17,12 17,19' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '12,25 18,25 18,45 14,45' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '22,19 24,12 27,12 27,19' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '22,25 27,25 25,45 22,45' }, role: 'accent' },
      // Scale ticks
      { tag: 'line', attrs: { x1: 33, y1: 21.5, x2: 33, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 21.5, x2: 38, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21.5, x2: 43, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 21.5, x2: 48, y2: 25 }, role: 'stroke' },
      // Measured cogwheel bottom-right
      { tag: 'path', attrs: { d: gearPath(40, 41, 11.5, 8.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 41, r: 4.2 }, role: 'surface' },
    ],
  },
  {
    id: 'micrometer-gauge',
    index: 19,
    name: 'Micrometer Gauge',
    category: 'Metrology & QC',
    keywords: ['outside micrometer', 'thimble', 'anvil', 'precision', 'thickness'],
    fixSummary: 'Smoothed heavy C-frame arc, fixed anvil, sliding spindle, and graduated micrometer thimble.',
    primitives: [
      // C-frame bow
      { tag: 'path', attrs: { d: 'M12 24 C10 38 18 46 27 46 C36 46 40 38 40 30 H34 C34 35 31 40 26 40 C20 40 17 34 18 24 Z' }, role: 'accent' },
      // Anvil & spindle gap
      { tag: 'rect', attrs: { x: 14, y: 21, width: 6, height: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 23, x2: 34, y2: 23 }, role: 'stroke' },
      // Sleeve & graduated thimble right
      { tag: 'rect', attrs: { x: 34, y: 20, width: 11, height: 6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 45, y: 18.5, width: 7, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 52, y: 20.5, width: 3.5, height: 5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'dial-indicator',
    index: 20,
    name: 'Dial Indicator',
    category: 'Metrology & QC',
    keywords: ['dial gauge', 'runout', 'probe', 'needle', 'tolerance'],
    fixSummary: 'Centered concentric bezel dial, radial tick marks, angled pointer needle, and bottom contact plunger.',
    primitives: [
      // Top lug & bottom plunger stem
      { tag: 'rect', attrs: { x: 29.5, y: 10, width: 5, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 44, width: 5, height: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 53, r: 2 }, role: 'accent' },
      // Bezel & dial face
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 15 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 11.5 }, role: 'surface' },
      // Side zero-set lock knob
      { tag: 'line', attrs: { x1: 42, y1: 19, x2: 45.5, y2: 15.5 }, role: 'stroke' },
      // Tick marks & needle
      { tag: 'line', attrs: { x1: 32, y1: 19.5, x2: 32, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 30, x2: 40, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 40.5, x2: 32, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 30, x2: 24, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 30, x2: 39, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 2 }, role: 'solid' },
    ],
  },
  {
    id: 'torque-wrench',
    index: 21,
    name: 'Torque Wrench',
    category: 'Metrology & QC',
    keywords: ['digital wrench', 'calibration', 'fastener', 'torque', 'mechanic'],
    fixSummary: 'Normalized stray blue LCD window tint to duotone fill along symmetrical 45-degree digital torque wrench.',
    primitives: [
      // Ratchet box head top-right
      { tag: 'circle', attrs: { cx: 46, cy: 17, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 17, r: 2.5 }, role: 'accent' },
      // Wrench shaft & digital readout pod
      { tag: 'polygon', attrs: { points: '39,21 43,25 29,39 25,35' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 26, width: 8, height: 5, rx: 1, transform: 'rotate(-45 32 28.5)' }, role: 'accent' },
      // Knurled grip handle bottom-left
      { tag: 'polygon', attrs: { points: '25,35 29,39 16,52 12,48' }, role: 'accent' },
    ],
  },
  {
    id: 'industrial-scale',
    index: 22,
    name: 'Industrial Scale',
    category: 'Metrology & QC',
    keywords: ['platform scale', 'pallet weigher', 'weight check', 'boxes', 'digital'],
    fixSummary: 'Normalized stray blue indicator screen tint to unified duotone fill beside 3 stacked weighted cartons.',
    primitives: [
      // Weighing deck & upright pole
      { tag: 'rect', attrs: { x: 10, y: 45, width: 44, height: 5.5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 23, x2: 17, y2: 45 }, role: 'stroke' },
      // Digital indicator head
      { tag: 'rect', attrs: { x: 11, y: 12, width: 14, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 14.5, width: 9, height: 5.5, rx: 0.8 }, role: 'surface' },
      // Three stacked cartons
      { tag: 'rect', attrs: { x: 24, y: 34, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 34, width: 13, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 24, width: 13, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35.5, y1: 24, x2: 35.5, y2: 29 }, role: 'stroke' },
    ],
  },
];
