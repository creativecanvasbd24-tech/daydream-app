import { IconDefinition } from '../types/icon';

export const ROBOTICS_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'six-axis-robot-arm',
    index: 1,
    name: '6-Axis Robot Arm',
    category: 'Robot Arms & Mobile',
    keywords: ['robotic arm', '6-axis', 'manipulator', 'articulated', 'rotation'],
    fixSummary: 'Removed heavy outer cell border and symmetrized articulated arm joints, wrist rotation arc, and gripper.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 47, width: 24, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 41, width: 16, height: 6, rx: 1 }, role: 'surface' },
      // Lower boom & upper arm
      { tag: 'polygon', attrs: { points: '25,41 13,26 20,22 33,41' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '14,22 34,13 37,19 18,28' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 24, r: 3.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 36, cy: 16, r: 3 }, role: 'surface' },
      // Wrist & parallel gripper
      { tag: 'rect', attrs: { x: 38, y: 17, width: 6, height: 8, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '38,25 36,30 39,32' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44,25 46,30 43,32' }, role: 'stroke' },
      // Rotation axis arrows
      { tag: 'path', attrs: { d: 'M24 12 A11 11 0 0 1 32 10' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 33 A7 7 0 0 0 47 34' }, role: 'stroke' },
    ],
  },
  {
    id: 'collaborative-robot',
    index: 2,
    name: 'Collaborative Robot',
    category: 'Robot Arms & Mobile',
    keywords: ['cobot', 'human-robot', 'safe automation', 'assist', 'hand'],
    fixSummary: 'Balanced articulated cobot arm reaching cleanly toward a cupped supportive human hand palm.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 47, width: 20, height: 4.5, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '20,47 12,24 19,22 27,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '13,21 30,12 34,18 17,27' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 16, cy: 23, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 2.8 }, role: 'surface' },
      // End gripper reaching toward palm
      { tag: 'polyline', attrs: { points: '34,17 39,24 35,28' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36,15 43,22 40,26' }, role: 'stroke' },
      // Open human hand bottom-right
      { tag: 'path', attrs: { d: 'M28 40 L37 40 L45 45 C48 47 47 50 44 50 L32 48 L26 43 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 37 L46 39 C49 40 50 43 47 44 L40 42' }, role: 'stroke' },
    ],
  },
  {
    id: 'delta-robot',
    index: 3,
    name: 'Delta Robot',
    category: 'Robot Arms & Mobile',
    keywords: ['parallel robot', 'spider robot', 'high speed pick', 'ceiling mount'],
    fixSummary: 'Symmetrized top delta chassis, twin triangular parallel linkages, and centered bottom effector hook.',
    primitives: [
      // Ceiling mount frame
      { tag: 'rect', attrs: { x: 14, y: 11, width: 36, height: 5.5, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 5 }, role: 'surface' },
      // Symmetrical upper & lower delta arms
      { tag: 'polygon', attrs: { points: '18,16.5 23,16.5 19,25 14,25' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,16.5 46,16.5 50,25 45,25' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 15.5, y1: 25, x2: 29, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 25, x2: 31, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48.5, y1: 25, x2: 35, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 25, x2: 33, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 43 }, role: 'stroke' },
      // End plate & hook
      { tag: 'rect', attrs: { x: 26, y: 42, width: 12, height: 3.5, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 45.5 V49 C29.5 49 29.5 53 32.5 53 C35 53 35 50.5 33.5 49.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'mobile-robot-amr',
    index: 4,
    name: 'Mobile Robot (AMR)',
    category: 'Robot Arms & Mobile',
    keywords: ['amr', 'autonomous robot', 'warehouse bot', 'lidar', 'wireless'],
    fixSummary: 'Aligned autonomous mobile platform hull, three uniform caster/drive wheels, top mast camera, and dual Wi-Fi arcs.',
    primitives: [
      // Dual wireless signal arcs top
      { tag: 'path', attrs: { d: 'M26 15 A8 8 0 0 1 38 15' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22.5 11.5 A13 13 0 0 1 41.5 11.5' }, role: 'stroke' },
      // Sensor mast & chassis
      { tag: 'rect', attrs: { x: 27, y: 18, width: 10, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 21.5, r: 1.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 25, width: 38, height: 8, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 33, width: 38, height: 12, rx: 2 }, role: 'accent' },
      // Side LiDAR slot
      { tag: 'rect', attrs: { x: 16, y: 36, width: 7, height: 4, rx: 0.8 }, role: 'surface' },
      // Three drive wheels
      { tag: 'circle', attrs: { cx: 18, cy: 46, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 46, r: 1.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 46, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 46, r: 1.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 46, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 46, r: 1.6 }, role: 'accent' },
    ],
  },
  {
    id: 'guided-vehicle-agv',
    index: 5,
    name: 'Guided Vehicle (AGV)',
    category: 'Robot Arms & Mobile',
    keywords: ['agv', 'cart', 'autonomous transport', 'parcel carrier', 'floor track'],
    fixSummary: 'Centered payload carton on low-profile AGV transporter deck above twin drive wheels and floor track line.',
    primitives: [
      // Payload box
      { tag: 'rect', attrs: { x: 20, y: 13, width: 24, height: 19, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 13, width: 4, height: 7 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 25, x2: 41, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 28, x2: 40, y2: 28 }, role: 'stroke' },
      // AGV wedge deck
      { tag: 'path', attrs: { d: 'M13 37 L17 32 H47 L52 37 V43 H13 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 13, y1: 38, x2: 52, y2: 38 }, role: 'stroke' },
      // Wheels & ground track
      { tag: 'circle', attrs: { cx: 21, cy: 45, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 45, r: 1.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 45, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 45, r: 1.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 10, y1: 50, x2: 54, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'robotic-gripper',
    index: 6,
    name: 'Robotic Gripper',
    category: 'Grippers & Tooling',
    keywords: ['claw', 'mechanical fingers', 'manipulator', 'end of arm', 'jaws'],
    fixSummary: 'Symmetrized top actuator hub and opposing dual-jointed articulated mechanical jaws.',
    primitives: [
      { tag: 'rect', attrs: { x: 23, y: 11, width: 18, height: 11, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 22, width: 24, height: 5, rx: 1 }, role: 'surface' },
      // Left & right articulated fingers
      { tag: 'polygon', attrs: { points: '21,27 26,27 20,38 24,52 19,52 14,38' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38,27 43,27 50,38 45,52 40,52 44,38' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 38, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 38, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'vacuum-gripper',
    index: 7,
    name: 'Vacuum Gripper',
    category: 'Grippers & Tooling',
    keywords: ['suction cups', 'pneumatic suction', 'pick and place', 'sheet lift'],
    fixSummary: 'Symmetrized vacuum manifold crossbar, twin suction bellows cups, and four vertical suction lift arrows.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,11 39,11 36,19 28,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 24, width: 28, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 32, y2: 24 }, role: 'stroke' },
      // Twin suction cups
      { tag: 'polygon', attrs: { points: '20,28.5 24,28.5 27,36 17,36' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '40,28.5 44,28.5 47,36 37,36' }, role: 'accent' },
      // Flat workpiece plate
      { tag: 'rect', attrs: { x: 11, y: 37.5, width: 42, height: 3.5, rx: 1 }, role: 'surface' },
      // Suction lift arrows below
      { tag: 'path', attrs: { d: 'M17 51 V44 M15 46 L17 44 L19 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 51 V44 M25 46 L27 44 L29 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37 51 V44 M35 46 L37 44 L39 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 51 V44 M45 46 L47 44 L49 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'welding-torch',
    index: 8,
    name: 'Welding Torch',
    category: 'Grippers & Tooling',
    keywords: ['mig torch', 'arc welding', 'sparks', 'seam weld', 'fabrication'],
    fixSummary: 'Aligned angled MIG nozzle tip, twin steel workpiece plates, and radial arc weld spark rays.',
    primitives: [
      // Angled torch gun & gooseneck tip
      { tag: 'polygon', attrs: { points: '12,15 19,11 29,21 22,26' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 23 L35 33 L33 36 L24 25' }, role: 'surface' },
      // Radial weld arc sparks
      { tag: 'line', attrs: { x1: 35, y1: 36, x2: 37, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 42, x2: 26, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 42, x2: 47, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 39, x2: 43, y2: 34 }, role: 'stroke' },
      // Left & right welded plates
      { tag: 'rect', attrs: { x: 11, y: 45, width: 22, height: 6, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 35, y: 45, width: 18, height: 6, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'vision-camera',
    index: 9,
    name: 'Vision Camera',
    category: 'Sensors & Vision',
    keywords: ['machine vision', 'industrial camera', 'optical lens', 'fov', 'inspection'],
    fixSummary: 'Aligned industrial camera body, concentric side lens housing, stepped front lens, and dotted FOV scan cone.',
    primitives: [
      // Tripod post & housing
      { tag: 'rect', attrs: { x: 20, y: 41, width: 5, height: 11 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 18, width: 24, height: 23, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 29.5, r: 7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 29.5, r: 3 }, role: 'accent' },
      // Front stepped optical lens
      { tag: 'rect', attrs: { x: 36, y: 22, width: 6, height: 15, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 24, width: 4, height: 11, rx: 0.8 }, role: 'accent' },
      // Dotted FOV rays right
      { tag: 'line', attrs: { x1: 47, y1: 25, x2: 54, y2: 20, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 29.5, x2: 55, y2: 29.5, 'stroke-dasharray': '2 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 34, x2: 54, y2: 39, 'stroke-dasharray': '2 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'depth-sensor',
    index: 10,
    name: 'Depth Sensor',
    category: 'Sensors & Vision',
    keywords: ['3d camera', 'stereo depth', 'kinect', 'ir projector', 'scan cone'],
    fixSummary: 'Symmetrized stereo optical camera bar and downward trapezoidal structured-light scan beams.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 13, rx: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 23.5, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 23.5, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 23.5, r: 3 }, role: 'surface' },
      // Trapezoidal structured-light beam cone
      { tag: 'polygon', attrs: { points: '25,30 39,30 50,49 14,49' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 22, y2: 47, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 32, x2: 32, y2: 47, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 32, x2: 42, y2: 47, 'stroke-dasharray': '2.5 2' }, role: 'stroke' },
    ],
  },
  {
    id: 'proximity-sensor',
    index: 11,
    name: 'Proximity Sensor',
    category: 'Sensors & Vision',
    keywords: ['inductive sensor', 'threaded switch', 'detection', 'waves', 'probe'],
    fixSummary: 'Aligned 45-degree threaded cylindrical barrel sensor with twin concentric detection wave arcs upper-right.',
    primitives: [
      // Angled threaded barrel
      { tag: 'rect', attrs: { x: 14, y: 29, width: 26, height: 10, rx: 1, transform: 'rotate(-45 27 34)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 29.5, width: 5, height: 9, rx: 1, transform: 'rotate(-45 27 34)' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 12, y1: 49, x2: 17, y2: 44 }, role: 'stroke' },
      // Sensing wave arcs upper-right
      { tag: 'path', attrs: { d: 'M37 18 A8 8 0 0 1 46 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 13 A13 13 0 0 1 51 25' }, role: 'stroke' },
    ],
  },
  {
    id: 'torque-sensor',
    index: 12,
    name: 'Torque Sensor',
    category: 'Sensors & Vision',
    keywords: ['rotary torque', 'transducer', 'flange', 'force ring', 'arrows'],
    fixSummary: 'Centered concentric transducer ring inside opposing symmetrical clockwise & counterclockwise torque arrows.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 6.5 }, role: 'surface' },
      // Top rotational arrow
      { tag: 'path', attrs: { d: 'M13 26 A20 20 0 0 1 51 26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,22 13,26 11,21' }, role: 'stroke' },
      // Bottom rotational arrow
      { tag: 'path', attrs: { d: 'M51 38 A20 20 0 0 1 13 38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '47,42 51,38 53,43' }, role: 'stroke' },
    ],
  },
  {
    id: 'teach-pendant',
    index: 13,
    name: 'Teach Pendant',
    category: 'Actuators & Control',
    keywords: ['robot controller', 'handheld hmi', 'e-stop', 'joystick', 'programming'],
    fixSummary: 'Normalized stray red E-stop and amber button tints into unified duotone housing with crisp screen & tactile keypad.',
    primitives: [
      // Pendant body & top E-stop mushroom cap
      { tag: 'path', attrs: { d: 'M17 16 H39 A5 5 0 0 1 45 21 V27 L48 29 V36 L45 38 V49 A3 3 0 0 1 42 52 H22 A3 3 0 0 1 19 49 V38 L16 36 V29 L19 27 V19 A3 3 0 0 1 17 16 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 14, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 14, r: 1.5 }, role: 'surface' },
      // Screen & keypad
      { tag: 'rect', attrs: { x: 22, y: 20, width: 20, height: 14, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 37, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 43, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 42, r: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 37, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 43, width: 5, height: 4, rx: 0.7 }, role: 'surface' },
    ],
  },
  {
    id: 'servo-motor',
    index: 14,
    name: 'Servo Motor',
    category: 'Actuators & Control',
    keywords: ['brushless motor', 'drive', 'power cable', 'shaft', 'motion'],
    fixSummary: 'Aligned ribbed cylindrical servo body, front flange shaft, and angled top feedback/power cable connector.',
    primitives: [
      // Top connector & bent power cable
      { tag: 'rect', attrs: { x: 29, y: 17, width: 7, height: 4, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32.5 17 V13 H47 V19' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 44, y: 14, width: 6, height: 5, rx: 1 }, role: 'accent' },
      // Rear encoder cap, ribbed body, front mounting flange
      { tag: 'rect', attrs: { x: 10, y: 27, width: 4, height: 14, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 22, width: 24, height: 24, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 27, x2: 34, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 34, x2: 34, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 41, x2: 34, y2: 41 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 38, y: 20, width: 6, height: 28, rx: 1 }, role: 'surface' },
      // Drive shaft right
      { tag: 'rect', attrs: { x: 44, y: 31.5, width: 10, height: 5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'linear-actuator',
    index: 15,
    name: 'Linear Actuator',
    category: 'Actuators & Control',
    keywords: ['electric cylinder', 'telescoping', 'rod', 'linear motion', 'clevis'],
    fixSummary: 'Symmetrized 45-degree telescoping linear actuator cylinder, piston sleeve, and dual clevis mounting pinholes.',
    primitives: [
      // Cylinder housing rotated 45 deg
      { tag: 'rect', attrs: { x: 13, y: 28, width: 22, height: 8, rx: 1.5, transform: 'rotate(-45 32 32)' }, role: 'accent' },
      // Extended telescoping rod rotated 45 deg
      { tag: 'rect', attrs: { x: 35, y: 29.5, width: 17, height: 5, rx: 1.5, transform: 'rotate(-45 32 32)' }, role: 'surface' },
      // Clevis eyelet dots
      { tag: 'circle', attrs: { cx: 16.5, cy: 47.5, r: 1.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 16.5, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'rotary-actuator',
    index: 16,
    name: 'Rotary Actuator',
    category: 'Actuators & Control',
    keywords: ['rotary table', 'indexing stage', 'turntable', 'shaft', 'rotation'],
    fixSummary: 'Centered cylindrical indexing rotary actuator drum framed by opposing curved direction arrows.',
    primitives: [
      // Base flange & drum
      { tag: 'ellipse', attrs: { cx: 32, cy: 46, rx: 12, ry: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 23, width: 18, height: 21, rx: 2 }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 9, ry: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 15, width: 12, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 2 }, role: 'surface' },
      // Side rotary arrows
      { tag: 'path', attrs: { d: 'M18 19 C11 23 11 33 17 37' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,33 18,37.5 13.5,38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 19 C53 23 53 33 47 37' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '47,33 46,37.5 50.5,38' }, role: 'stroke' },
    ],
  },
  {
    id: 'pneumatic-gripper',
    index: 17,
    name: 'Pneumatic Gripper',
    category: 'Grippers & Tooling',
    keywords: ['air gripper', 'pneumatic claw', 'hoses', 'jaws', 'automation'],
    fixSummary: 'Symmetrized top air manifold, twin curved pneumatic feed tubes, and articulated parallel clamping fingers.',
    primitives: [
      // Air manifold head & hoses
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 15, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 16 C15 16 14 27 18 32' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 16 C49 16 50 27 46 32' }, role: 'stroke' },
      // Crossbar & curved jaws
      { tag: 'rect', attrs: { x: 20, y: 27, width: 24, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '20,33 26,33 23,51 17,50 18,41' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38,33 44,33 46,41 47,50 41,51' }, role: 'accent' },
    ],
  },
  {
    id: 'end-effector',
    index: 18,
    name: 'End Effector',
    category: 'Grippers & Tooling',
    keywords: ['parallel gripper', 'eoat', 'wrist tool', 'flange', 'tooling'],
    fixSummary: 'Aligned vertical quick-mount EOAT flange, stepped collar body, and twin upward parallel gripper fingers.',
    primitives: [
      // Top parallel jaws
      { tag: 'rect', attrs: { x: 20, y: 12, width: 6, height: 12, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 12, width: 6, height: 12, rx: 0.8 }, role: 'accent' },
      // Stepped tooling housing
      { tag: 'rect', attrs: { x: 18, y: 24, width: 28, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '20,30 44,30 40,39 24,39' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 39, width: 16, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 47, width: 12, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 43, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'rotary-encoder',
    index: 19,
    name: 'Rotary Encoder',
    category: 'Actuators & Control',
    keywords: ['shaft encoder', 'optical sensor', 'feedback', 'rpm', 'cable'],
    fixSummary: 'Aligned cylindrical rotary encoder body, concentric stepped flange, drive shaft, and smooth bottom cable.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 20 H30 C35 20 38 25 38 31 C38 37 35 42 30 42 H14 C10 42 9 20 14 20 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 34, cy: 31, rx: 7, ry: 11 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 28, width: 15, height: 6, rx: 1 }, role: 'accent' },
      // Feedback cable
      { tag: 'path', attrs: { d: 'M24 42 C24 48 36 47 44 50' }, role: 'stroke' },
    ],
  },
  {
    id: 'motion-controller',
    index: 20,
    name: 'Motion Controller',
    category: 'Actuators & Control',
    keywords: ['multi-axis', 'servo drive', 'din rail', 'bus', 'automation'],
    fixSummary: 'Cleaned tiny raster port dots into crisp DIN-rail motion controller card and three linked servo drive slices.',
    primitives: [
      // Left main controller module
      { tag: 'rect', attrs: { x: 10, y: 15, width: 16, height: 30, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 18, width: 10, height: 9, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 31, width: 8, height: 9, rx: 0.8 }, role: 'surface' },
      // Three modular axis drives right
      { tag: 'rect', attrs: { x: 28, y: 15, width: 7.5, height: 30, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37.5, y: 15, width: 7.5, height: 30, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 15, width: 7.5, height: 30, rx: 1 }, role: 'surface' },
      // Port indicators
      { tag: 'line', attrs: { x1: 31.7, y1: 20, x2: 31.7, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.2, y1: 20, x2: 41.2, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50.7, y1: 20, x2: 50.7, y2: 26 }, role: 'stroke' },
      // Bottom bus patch cables
      { tag: 'path', attrs: { d: 'M31.7 45 V50 H41.2 V45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M41.2 45 V50 H50.7 V45' }, role: 'stroke' },
    ],
  },
];
