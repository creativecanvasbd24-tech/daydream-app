import { IconDefinition } from '../types/icon';

export const ROBOTICS_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'plc-module',
    index: 21,
    name: 'PLC Module',
    category: 'Actuators & Control',
    keywords: ['plc', 'logic controller', 'i/o rack', 'industrial cpu', 'automation'],
    fixSummary: 'Aligned CPU module with directional control cross beside three symmetrical DIN-rail I/O expansion slices.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 16, width: 17, height: 32, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 19.5, width: 10, height: 11, rx: 1 }, role: 'surface' },
      // Directional + pad
      { tag: 'polygon', attrs: { points: '17,36 20,36 20,39 23,39 23,42 20,42 20,45 17,45 17,42 14,42 14,39 17,39' }, role: 'surface' },
      // Three I/O slices right
      { tag: 'rect', attrs: { x: 27, y: 16, width: 9, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 16, width: 9, height: 32, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 16, width: 9, height: 32, rx: 1 }, role: 'surface' },
      // Terminal strip lines
      { tag: 'line', attrs: { x1: 31.5, y1: 21, x2: 31.5, y2: 43, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40.5, y1: 21, x2: 40.5, y2: 43, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49.5, y1: 21, x2: 49.5, y2: 43, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'light-curtain',
    index: 22,
    name: 'Light Curtain',
    category: 'Safety & Cells',
    keywords: ['safety sensor', 'optical curtain', 'infrared beams', 'guard', 'osha'],
    fixSummary: 'Symmetrized opposing optical transmitter/receiver columns bridged by 7 evenly spaced beam lines.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 7, height: 40, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45, y: 12, width: 7, height: 40, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 16, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 48, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 16, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 48, r: 1.4 }, role: 'surface' },
      // Horizontal safety optical beams
      { tag: 'line', attrs: { x1: 19, y1: 16, x2: 45, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 21.3, x2: 45, y2: 21.3 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 26.6, x2: 45, y2: 26.6 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 32, x2: 45, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 37.3, x2: 45, y2: 37.3 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 42.6, x2: 45, y2: 42.6 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 48, x2: 45, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'laser-scanner',
    index: 23,
    name: 'Laser Scanner',
    category: 'Sensors & Vision',
    keywords: ['lidar', 'safety scanner', '2d scan', 'zone detection', 'amr'],
    fixSummary: 'Aligned isometric safety LiDAR scanner unit projecting concentric 2D sector scan rings.',
    primitives: [
      // Scanner base & optical turret window
      { tag: 'polygon', attrs: { points: '12,35 28,29 39,34 39,47 22,52 12,46' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 20, width: 20, height: 14, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 15, width: 16, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 23.5, width: 14, height: 7, rx: 1 }, role: 'accent' },
      // Horizontal scan sector cone right
      { tag: 'path', attrs: { d: 'M32 32 L54 24 A25 25 0 0 1 54 44 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42 29 A13 13 0 0 1 42 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M48 27 A19 19 0 0 1 48 41' }, role: 'stroke' },
    ],
  },
  {
    id: 'calibration-target',
    index: 24,
    name: 'Calibration Target',
    category: 'Sensors & Vision',
    keywords: ['checkerboard', 'camera calibration', 'optical grid', 'alignment'],
    fixSummary: 'Constructed exact symmetrical 4x4 optical checkerboard target framed cleanly inside calibration plate.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 11, width: 42, height: 42, rx: 2 }, role: 'surface' },
      // 4x4 checkerboard pattern (alternating solid squares inside 32x32 frame)
      { tag: 'rect', attrs: { x: 16, y: 16, width: 32, height: 32 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 16, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 32, y: 16, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 24, y: 24, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 40, y: 24, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 16, y: 32, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 32, y: 32, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 24, y: 40, width: 8, height: 8 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 40, y: 40, width: 8, height: 8 }, role: 'solid' },
    ],
  },
  {
    id: 'conveyor-sensor',
    index: 25,
    name: 'Conveyor Sensor',
    category: 'Sensors & Vision',
    keywords: ['photoelectric eye', 'part detection', 'conveyor', 'sensor beam'],
    fixSummary: 'Aligned wall photoelectric sensor beam arrow above twin parcels on 4-roller conveyor line.',
    primitives: [
      // Sensor housing & beam arrow top-left
      { tag: 'rect', attrs: { x: 11, y: 13, width: 7, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 18.5, x2: 32, y2: 18.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,16 18.5,18.5 22,21' }, role: 'stroke' },
      // Parcels on conveyor
      { tag: 'rect', attrs: { x: 17, y: 27, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 27, width: 12, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 38, width: 44, height: 8, rx: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 42, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 42, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 42, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 42, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'inspection-camera',
    index: 26,
    name: 'Inspection Camera',
    category: 'Sensors & Vision',
    keywords: ['quality camera', 'overhead scanner', 'surface scan', 'metrology'],
    fixSummary: 'Centered overhead inspection optical lens projecting clean scan beam onto contoured machined profile.',
    primitives: [
      // Overhead camera housing
      { tag: 'rect', attrs: { x: 24, y: 11, width: 16, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 17, width: 10, height: 5, rx: 0.8 }, role: 'surface' },
      // Scan cone
      { tag: 'polygon', attrs: { points: '29,22 35,22 44,39 20,39' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 34 Q32 37 40 34' }, role: 'stroke' },
      // Contoured machined part bottom
      { tag: 'path', attrs: { d: 'M16 42 H24 Q32 37 40 42 H48 V51 H16 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'robot-palletizer',
    index: 27,
    name: 'Robot Palletizer',
    category: 'Robot Arms & Mobile',
    keywords: ['palletizing robot', 'stacking', 'boxes', 'pallet', 'automation'],
    fixSummary: 'Aligned heavy palletizing arm lifting stacked parcels cleanly above slotted wooden pallet.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 47, width: 16, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '15,47 12,26 19,25 23,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '14,22 33,13 36,19 18,28' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 25, r: 3.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 34, cy: 16, r: 2.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 18, x2: 43, y2: 24 }, role: 'stroke' },
      // Stacked boxes & pallet
      { tag: 'rect', attrs: { x: 34, y: 26, width: 17, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 36, width: 8, height: 9, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 36, width: 8, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 46, width: 21, height: 4.5, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'painting-booth',
    index: 28,
    name: 'Painting Booth',
    category: 'Safety & Cells',
    keywords: ['spray robot', 'coating', 'automotive paint', 'atomizer', 'mist'],
    fixSummary: 'Cleaned spray mist cone from articulated painting robot arm toward booth coating panel.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 47, width: 15, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,47 14,29 20,28 22,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '15,27 29,14 33,19 19,31' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 29, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 17, r: 2.5 }, role: 'surface' },
      // Spray gun & dotted spray fan
      { tag: 'polygon', attrs: { points: '32,19 39,24 37,26 30,21' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39, y1: 26, x2: 50, y2: 22, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 27, x2: 50, y2: 29, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 28, x2: 50, y2: 36, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      // Booth panel wall right
      { tag: 'rect', attrs: { x: 50, y: 15, width: 4, height: 36, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'parts-feeder',
    index: 29,
    name: 'Parts Feeder',
    category: 'Safety & Cells',
    keywords: ['vibratory bowl', 'bowl feeder', 'small parts', 'orientation', 'hopper'],
    fixSummary: 'Symmetrized flared vibratory bowl hopper filled with neatly stacked fasteners above circular drive pedestal.',
    primitives: [
      // Flared bowl & small parts
      { tag: 'ellipse', attrs: { cx: 32, cy: 20, rx: 20, ry: 5.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 16, width: 5, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.5, y: 15, width: 5, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 37, y: 16, width: 5, height: 4, rx: 0.8 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '12,21 52,21 43,35 21,35' }, role: 'accent' },
      // Base vibratory drive pedestal
      { tag: 'rect', attrs: { x: 21, y: 35, width: 22, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 40.5, r: 3.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 40.5, x2: 34, y2: 38.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 46, width: 32, height: 5, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'sorting-robot',
    index: 30,
    name: 'Sorting Robot',
    category: 'Robot Arms & Mobile',
    keywords: ['pick and place', 'scara', 'part sorting', 'lanes', 'vision pick'],
    fixSummary: 'Aligned angled gantry sorting arm gripping parts over twin sloped sorting conveyor chutes.',
    primitives: [
      { tag: 'polygon', attrs: { points: '11,13 38,17 37,23 11,22' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 17.5, r: 2.3 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '31,26 35,21 39,26' }, role: 'stroke' },
      // Dual sorting chutes below
      { tag: 'polygon', attrs: { points: '13,34 32,34 32,49 13,49' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '33,34 52,34 52,49 33,49' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 36, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 36, cy: 31, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 37, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'screwdriving-tool',
    index: 31,
    name: 'Screwdriving Tool',
    category: 'Grippers & Tooling',
    keywords: ['auto screwdriver', 'spindle bit', 'fastening', 'torque driver', 'end effector'],
    fixSummary: 'Centered vertical spindle screwdriver chuck, tapered bit sleeve, and symmetrical helical screw threads.',
    primitives: [
      { tag: 'rect', attrs: { x: 23, y: 10, width: 18, height: 17, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '26,27 38,27 36,36 28,36' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 36, width: 5, height: 5 }, role: 'accent' },
      // Threaded screw bit tip
      { tag: 'polygon', attrs: { points: '30,41 34,41 33,53 31,53' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 44, x2: 35, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 48, x2: 35, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'charging-dock',
    index: 32,
    name: 'Charging Dock',
    category: 'Safety & Cells',
    keywords: ['amr dock', 'battery station', 'inductive pad', 'lightning', 'charger'],
    fixSummary: 'Centered high-voltage lightning emblem inside charging tower above symmetrical inductive floor pads.',
    primitives: [
      // Vertical dock tower
      { tag: 'rect', attrs: { x: 23, y: 11, width: 18, height: 26, rx: 2 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '33,15 28,23 32,23 30,31 37,21 33,21' }, role: 'surface' },
      // Floor charging ramp pad
      { tag: 'polygon', attrs: { points: '17,37 47,37 52,47 12,47' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 12, y: 47, width: 40, height: 4.5, rx: 1 }, role: 'accent' },
      // Contact plates
      { tag: 'rect', attrs: { x: 18, y: 40, width: 8, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 40, width: 8, height: 4, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'motion-capture',
    index: 33,
    name: 'Motion Capture',
    category: 'Sensors & Vision',
    keywords: ['mocap', 'tracking markers', 'arm tracking', 'vision', 'kinematics'],
    fixSummary: 'Clarified overhead tracking camera aimed cleanly at articulated hand/arm skeleton with circular mocap markers.',
    primitives: [
      // Optical tracking camera top-left
      { tag: 'polygon', attrs: { points: '19,13 33,17 30,27 16,23' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 20, x2: 12, y2: 26 }, role: 'stroke' },
      // Arm & hand contour
      { tag: 'path', attrs: { d: 'M12 31 L16 27 L19 32 L22 27 L25 32 L28 31 L26 37 L38 41 L51 34 L53 41 L38 49 L22 42 L13 39 Z' }, role: 'accent' },
      // Reflective mocap marker spheres
      { tag: 'circle', attrs: { cx: 19, cy: 36, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 40, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 45, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 39, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'industrial-hmi',
    index: 34,
    name: 'Industrial HMI',
    category: 'Actuators & Control',
    keywords: ['touchscreen', 'scada', 'operator panel', 'dashboard', 'charts'],
    fixSummary: 'Aligned wide operator touchscreen bezel containing clean bar chart, trend waveform, and segmented pie gauge.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 14, width: 46, height: 36, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 18, width: 38, height: 28, rx: 1.5 }, role: 'surface' },
      // Left status modules
      { tag: 'rect', attrs: { x: 16, y: 21, width: 7, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 31, width: 7, height: 11, rx: 1 }, role: 'accent' },
      // Bar & trend charts center
      { tag: 'line', attrs: { x1: 26, y1: 23, x2: 37, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 27, x2: 34, y2: 27 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '26,40 29,36 32,39 36,34' }, role: 'stroke' },
      // Pie gauge right
      { tag: 'circle', attrs: { cx: 43, cy: 31, r: 5.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 31 L43 25.5 A5.5 5.5 0 0 1 48.5 31 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'tool-changer',
    index: 35,
    name: 'Tool Changer',
    category: 'Grippers & Tooling',
    keywords: ['quick coupler', 'master side', 'tool side', 'eoat change', 'coupling'],
    fixSummary: 'Aligned horizontal master-and-tool quick-changer halves separating cleanly along centerline.',
    primitives: [
      // Left master plate & locking pins
      { tag: 'rect', attrs: { x: 10, y: 26, width: 12, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 21, width: 7, height: 22, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M29 24 H34 L36 32 L34 40 H29 Z' }, role: 'accent' },
      // Right tool side coupler
      { tag: 'path', attrs: { d: 'M41 21 H48 A4 4 0 0 1 52 25 V39 A4 4 0 0 1 48 43 H41 V37 H45 V27 H41 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 52, cy: 32, r: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'safety-gate',
    index: 36,
    name: 'Safety Gate',
    category: 'Safety & Cells',
    keywords: ['perimeter fence', 'wire cage', 'access door', 'interlock', 'guard'],
    fixSummary: 'Replaced noisy raster diamond fence mesh with crisp uniform lattice panels framing central access gate and latch.',
    primitives: [
      // Left, center door, and right panels
      { tag: 'rect', attrs: { x: 10, y: 15, width: 14, height: 34 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 15, width: 14, height: 34 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 15, width: 12, height: 34 }, role: 'surface' },
      // Fence posts
      { tag: 'line', attrs: { x1: 10, y1: 13, x2: 10, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 13, x2: 25, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 13, x2: 41, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 54, y1: 13, x2: 54, y2: 52 }, role: 'stroke' },
      // Clean horizontal & vertical wire-mesh lines
      { tag: 'line', attrs: { x1: 10, y1: 23.5, x2: 54, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 32, x2: 54, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 40.5, x2: 54, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 15, x2: 17, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 15, x2: 33, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 15, x2: 48, y2: 49 }, role: 'stroke' },
      // Door interlock handle
      { tag: 'rect', attrs: { x: 37, y: 28, width: 5, height: 7, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'status-beacon',
    index: 37,
    name: 'Status Beacon',
    category: 'Safety & Cells',
    keywords: ['andon light', 'stack tower', 'signal lamp', 'warning light', 'tower'],
    fixSummary: 'Symmetrized 4-tier Andon signal stack light tower on stepped mounting pedestal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M24 20 A8 8 0 0 1 40 20 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 20, width: 16, height: 6.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 26.5, width: 16, height: 6.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 33, width: 16, height: 6.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 39.5, width: 18, height: 5.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 45, width: 24, height: 5, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'storage-crane',
    index: 38,
    name: 'Storage Crane',
    category: 'Safety & Cells',
    keywords: ['asrs', 'automated warehouse', 'racking crane', 'retrieval', 'parcel'],
    fixSummary: 'Aligned overhead gantry trolley carrying parcel between symmetrical left and right warehouse rack shelves.',
    primitives: [
      // Outer AS/RS frame & overhead beam
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 16, width: 4, height: 35 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49, y: 16, width: 4, height: 35 }, role: 'accent' },
      // Left & right shelf tiers
      { tag: 'line', attrs: { x1: 15, y1: 24, x2: 23, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 35, x2: 23, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 46, x2: 23, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 24, x2: 49, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 35, x2: 49, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 46, x2: 49, y2: 46 }, role: 'stroke' },
      // Central gantry hoist carriage & carton
      { tag: 'rect', attrs: { x: 27, y: 16, width: 10, height: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 32, y2: 28 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 28, width: 12, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 28, width: 4, height: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'inspection-crawler',
    index: 39,
    name: 'Inspection Crawler',
    category: 'Robot Arms & Mobile',
    keywords: ['tracked robot', 'pipe crawler', 'camera rover', 'ugv', 'inspection'],
    fixSummary: 'Aligned tracked rover caterpillar treads with 3 uniform bogie wheels and articulated top camera mast.',
    primitives: [
      // Articulated camera mast top
      { tag: 'polyline', attrs: { points: '25,30 22,22 36,15' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 35, y: 12, width: 11, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42, cy: 16, r: 2 }, role: 'surface' },
      // Crawler chassis
      { tag: 'rect', attrs: { x: 16, y: 29, width: 32, height: 8, rx: 2 }, role: 'accent' },
      // Caterpillar tread belt & bogie wheels
      { tag: 'rect', attrs: { x: 12, y: 37, width: 40, height: 12, rx: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 43, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 3.5 }, role: 'accent' },
    ],
  },
  {
    id: 'production-cell',
    index: 40,
    name: 'Production Cell',
    category: 'Safety & Cells',
    keywords: ['workcell', 'isometric enclosure', 'robot cell', 'safety fence', 'factory'],
    fixSummary: 'Cleaned dense isometric fence mesh lines into crisp enclosed workcell perimeter with HMI station and robot bay.',
    primitives: [
      // Isometric safety fence floor perimeter
      { tag: 'polygon', attrs: { points: '32,12 53,23 53,41 32,52 11,41 11,23' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 23, x2: 32, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 53, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 34, x2: 32, y2: 52 }, role: 'stroke' },
      // Fence grid uprights
      { tag: 'line', attrs: { x1: 21.5, y1: 17.5, x2: 21.5, y2: 28.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 17.5, x2: 42.5, y2: 28.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 28.5, x2: 21.5, y2: 46.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 28.5, x2: 42.5, y2: 46.5 }, role: 'stroke' },
      // Enclosed workstation & HMI monitor inside cell
      { tag: 'polygon', attrs: { points: '25,26 32,22.5 39,26 39,34 32,37.5 25,34' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 27, width: 9, height: 10, rx: 1 }, role: 'accent' },
    ],
  },
];
