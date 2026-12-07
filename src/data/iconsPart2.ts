import { IconDefinition } from '../types/icon';
import { gearPath, polygonPath, sparklePath } from './svgGeometry';

const knowledgeAngles = [-90, -30, 30, 90, 150, 210];
const knowledgePts = knowledgeAngles.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x: Math.round((32 + 21 * Math.cos(rad)) * 10) / 10,
    y: Math.round((32 + 21 * Math.sin(rad)) * 10) / 10,
  };
});

const systemAngles = [0, 45, 90, 135, 180, 225, 270, 315];
const systemNodes = systemAngles.map((deg) => {
  const rad = (deg * Math.PI) / 180;
  return {
    x1: Math.round((32 + 10.5 * Math.cos(rad)) * 10) / 10,
    y1: Math.round((32 + 10.5 * Math.sin(rad)) * 10) / 10,
    x2: Math.round((32 + 20 * Math.cos(rad)) * 10) / 10,
    y2: Math.round((32 + 20 * Math.sin(rad)) * 10) / 10,
  };
});

export const ICONS_PART_2: IconDefinition[] = [
  {
    id: 'ai-security',
    index: 21,
    name: 'AI Security',
    category: 'Systems & Ops',
    keywords: ['lock', 'cybersecurity', 'privacy', 'encryption', 'guard'],
    fixSummary: 'Removed the solid dark circular backdrop and aligned all six symmetric circuit traces.',
    primitives: [
      // Left circuit traces
      { tag: 'polyline', attrs: { points: '19,29 14,29 11,23 9,23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 36, x2: 19, y2: 36 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '19,43 14,43 11,49 9,49' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 8, cy: 23, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 8, cy: 36, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 8, cy: 49, r: 1.8 }, role: 'accent' },
      // Right circuit traces
      { tag: 'polyline', attrs: { points: '45,29 50,29 53,23 55,23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 36, x2: 56, y2: 36 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45,43 50,43 53,49 55,49' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 56, cy: 23, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 56, cy: 36, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 56, cy: 49, r: 1.8 }, role: 'accent' },
      // Shackle
      { tag: 'path', attrs: { d: 'M23 26 V19 A9 9 0 0 1 41 19 V26' }, role: 'stroke' },
      // Lock body
      { tag: 'rect', attrs: { x: 19, y: 26, width: 26, height: 22, rx: 4 }, role: 'accent' },
      // Keyhole ring & slot
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 35.5, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'neural-processing',
    index: 22,
    name: 'Neural Processing',
    category: 'Core AI & Neural',
    keywords: ['compute', 'lightning', 'impulse', 'synapse', 'speed'],
    fixSummary: 'Balanced 10 symmetrical neural branches around a crisp centered impulse bolt.',
    primitives: [
      // Top & bottom branches
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 41, x2: 32, y2: 52 }, role: 'stroke' },
      // Left branches
      { tag: 'polyline', attrs: { points: '25,26 20,16 14,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,30 15,26 11,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,34 15,38 11,38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '25,38 20,48 14,48' }, role: 'stroke' },
      // Right branches
      { tag: 'polyline', attrs: { points: '39,26 44,16 50,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,30 49,26 53,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,34 49,38 53,38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,38 44,48 50,48' }, role: 'stroke' },
      // Terminal nodes
      { tag: 'circle', attrs: { cx: 32, cy: 10, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 54, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 12, cy: 16, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 9, cy: 26, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 9, cy: 38, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 12, cy: 48, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 52, cy: 16, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 55, cy: 26, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 55, cy: 38, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 52, cy: 48, r: 2.2 }, role: 'accent' },
      // Center hub & bolt
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '33.5,24.5 27.5,33 32,33 30.5,39.5 36.5,31 32,31' }, role: 'surface' },
    ],
  },
  {
    id: 'speech-recognition',
    index: 23,
    name: 'Speech Recognition',
    category: 'Vision & Language',
    keywords: ['voice', 'microphone', 'audio', 'asr', 'dictation'],
    fixSummary: 'Removed the dark square backdrop and noisy binary text columns; sharpened symmetrical voice-wave bars.',
    primitives: [
      // Left waveform bars
      { tag: 'line', attrs: { x1: 8, y1: 29, x2: 8, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12.5, y1: 24, x2: 12.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 19, x2: 17, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 26, x2: 21.5, y2: 38 }, role: 'stroke' },
      // Right waveform bars
      { tag: 'line', attrs: { x1: 42.5, y1: 26, x2: 42.5, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 19, x2: 47, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51.5, y1: 24, x2: 51.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 56, y1: 29, x2: 56, y2: 35 }, role: 'stroke' },
      // Mic capsule
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 24, rx: 6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 20, x2: 30, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 20, x2: 38, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 26, x2: 30, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 26, x2: 38, y2: 26 }, role: 'stroke' },
      // Mic cradle & stand
      { tag: 'path', attrs: { d: 'M22 30 V32 A10 10 0 0 0 42 32 V30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 42, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 52, x2: 40, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'image-recognition',
    index: 24,
    name: 'Image Recognition',
    category: 'Vision & Language',
    keywords: ['photo', 'landscape', 'object detection', 'frame', 'scan'],
    fixSummary: 'Aligned the four outer scanner corners with a crisp inner mountain-and-sun frame.',
    primitives: [
      // Outer scan frame corners
      { tag: 'polyline', attrs: { points: '9,19 9,10 18,10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '46,10 55,10 55,19' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '55,45 55,54 46,54' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,54 9,54 9,45' }, role: 'stroke' },
      // Photo card
      { tag: 'rect', attrs: { x: 14, y: 15, width: 36, height: 34, rx: 3 }, role: 'surface' },
      // Sun & mountains
      { tag: 'circle', attrs: { cx: 40, cy: 24, r: 3.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,44 27,28 35,40 40,33 47,44' }, role: 'accent' },
    ],
  },
  {
    id: 'recommendation-engine',
    index: 25,
    name: 'Recommendation Engine',
    category: 'Data & Analytics',
    keywords: ['ranking', 'filter', 'personalization', 'likes', 'funnel'],
    fixSummary: 'Replaced the malformed right-hand bubble with distinct Like, Heart, and Star signals above the funnel.',
    primitives: [
      // Bottom gear
      { tag: 'path', attrs: { d: gearPath(32, 43, 12, 8.8, 8) }, role: 'accent' },
      // Funnel overlapping gear
      { tag: 'polygon', attrs: { points: '18,28 46,28 35.5,41 35.5,52 28.5,55 28.5,41' }, role: 'surface' },
      // Left bubble (Thumbs-up badge)
      {
        tag: 'path',
        attrs: { d: 'M10 10 H22 A2 2 0 0 1 24 12 V20 A2 2 0 0 1 22 22 H17 L14 25 V22 H10 A2 2 0 0 1 8 20 V12 A2 2 0 0 1 10 10 Z' },
        role: 'surface',
      },
      { tag: 'path', attrs: { d: 'M14 19 V14.5 L16 12 V14.5 H19.5 L18.5 19 Z' }, role: 'accent' },
      // Center heart
      {
        tag: 'path',
        attrs: { d: 'M32 23 C26 19 24.5 13 28.5 11 C30.5 10 32 12 32 12 C32 12 33.5 10 35.5 11 C39.5 13 38 19 32 23 Z' },
        role: 'accent',
      },
      // Right bubble (Star badge)
      {
        tag: 'path',
        attrs: { d: 'M42 10 H54 A2 2 0 0 1 56 12 V20 A2 2 0 0 1 54 22 H50 L47 25 V22 H42 A2 2 0 0 1 40 20 V12 A2 2 0 0 1 42 10 Z' },
        role: 'surface',
      },
      { tag: 'path', attrs: { d: sparklePath(48, 16, 4.2, 1.5) }, role: 'accent' },
    ],
  },
  {
    id: 'ai-workflow',
    index: 26,
    name: 'AI Workflow',
    category: 'Systems & Ops',
    keywords: ['orchestration', 'pipeline', 'arrows', 'gears', 'sequence'],
    fixSummary: 'Smoothed the S-curve directional flow bands and aligned both interlocking workflow gears.',
    primitives: [
      // Top arrow to gear 1
      { tag: 'line', attrs: { x1: 10, y1: 16, x2: 20, y2: 16 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,13 20,16 17,19' }, role: 'stroke' },
      // Top-right U-turn flow
      { tag: 'path', attrs: { d: 'M39 16 H44 A8 8 0 0 1 44 32 H25' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28,29 25,32 28,35' }, role: 'stroke' },
      // Mid-left U-turn flow
      { tag: 'path', attrs: { d: 'M25 32 H20 A8 8 0 0 0 20 48 H23' }, role: 'stroke' },
      // Bottom output arrow
      { tag: 'line', attrs: { x1: 41, y1: 48, x2: 54, y2: 48 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '50.5,44.5 54,48 50.5,51.5' }, role: 'stroke' },
      // Top gear
      { tag: 'path', attrs: { d: gearPath(30, 16, 8.5, 6, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 30, cy: 16, r: 2.8 }, role: 'surface' },
      // Bottom gear
      { tag: 'path', attrs: { d: gearPath(32, 48, 8.5, 6, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 48, r: 2.8 }, role: 'surface' },
    ],
  },
  {
    id: 'data-classification',
    index: 27,
    name: 'Data Classification',
    category: 'Data & Analytics',
    keywords: ['taxonomy', 'folders', 'tree', 'hierarchy', 'sorting'],
    fixSummary: 'Aligned the 1-2-4 folder hierarchy onto strict orthogonal connectors with uniform folder proportions.',
    primitives: [
      // Tree connectors
      { tag: 'line', attrs: { x1: 32, y1: 19, x2: 32, y2: 23 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '19,27 19,23 45,23 45,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 19, y2: 39 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13,43 13,39 25,39 25,43' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 35, x2: 45, y2: 39 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,43 39,39 51,39 51,43' }, role: 'stroke' },
      // Root folder
      { tag: 'path', attrs: { d: 'M25 10 H30 L32 12 H39 V19 H25 Z' }, role: 'accent' },
      // Level 2 folders
      { tag: 'path', attrs: { d: 'M13 27 H17.5 L19 29 H25 V35 H13 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M39 27 H43.5 L45 29 H51 V35 H39 Z' }, role: 'accent' },
      // Level 3 leaf folders
      { tag: 'path', attrs: { d: 'M8 43 H11.5 L13 45 H18 V52 H8 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 43 H23.5 L25 45 H30 V52 H20 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 43 H37.5 L39 45 H44 V52 H34 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M46 43 H49.5 L51 45 H56 V52 H46 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'ai-monitoring',
    index: 28,
    name: 'AI Monitoring',
    category: 'Systems & Ops',
    keywords: ['observability', 'alert', 'telemetry', 'eye', 'logs'],
    fixSummary: 'Cleaned up the overlapping dashboard charts, alert triangle, and eye observer badge.',
    primitives: [
      // Window frame
      { tag: 'rect', attrs: { x: 8, y: 12, width: 42, height: 34, rx: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 8, y1: 19, x2: 50, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 12.5, cy: 15.5, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 15.5, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 15.5, r: 1 }, role: 'solid' },
      // Mini bars inside window
      { tag: 'rect', attrs: { x: 13, y: 31, width: 3.5, height: 10 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 27, width: 3.5, height: 14 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 29, width: 3.5, height: 12 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '13,26 19,22 25,24 31,21' }, role: 'stroke' },
      // Status lines
      { tag: 'line', attrs: { x1: 33, y1: 27, x2: 45, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 32, x2: 43, y2: 32 }, role: 'stroke' },
      // Alert triangle top-right
      { tag: 'polygon', attrs: { points: '48,10 56,23 40,23' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 48, y1: 14.5, x2: 48, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 20.5, r: 0.9 }, role: 'solid' },
      // Eye observer bottom-right
      { tag: 'path', attrs: { d: 'M34 45 C39 38 51 38 56 45 C51 52 39 52 34 45 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 45, r: 1.4 }, role: 'solid' },
    ],
  },
  {
    id: 'model-evaluation',
    index: 29,
    name: 'Model Evaluation',
    category: 'Data & Analytics',
    keywords: ['benchmark', 'checklist', 'accuracy', 'target', 'qa'],
    fixSummary: 'Aligned clipboard checkboxes and refined the overlapping accuracy bullseye target.',
    primitives: [
      // Clipboard body
      { tag: 'rect', attrs: { x: 12, y: 12, width: 34, height: 42, rx: 3 }, role: 'surface' },
      // Clipboard clip
      { tag: 'rect', attrs: { x: 22, y: 8, width: 14, height: 7, rx: 2 }, role: 'accent' },
      // Row 1 (checked)
      { tag: 'rect', attrs: { x: 17, y: 20, width: 6.5, height: 6.5, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '18.5,23.2 20,24.8 22.5,21.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 22, x2: 40, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 25.5, x2: 36, y2: 25.5 }, role: 'stroke' },
      // Row 2 (checked)
      { tag: 'rect', attrs: { x: 17, y: 31, width: 6.5, height: 6.5, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '18.5,34.2 20,35.8 22.5,32.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 33, x2: 37, y2: 33 }, role: 'stroke' },
      // Row 3 (unchecked)
      { tag: 'rect', attrs: { x: 17, y: 42, width: 6.5, height: 6.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 45, x2: 33, y2: 45 }, role: 'stroke' },
      // Target bullseye
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 2 }, role: 'solid' },
      // Dart arrow
      { tag: 'line', attrs: { x1: 45, y1: 43, x2: 55, y2: 33 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '52,32 55,33 56,36' }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-research',
    index: 30,
    name: 'AI Research',
    category: 'Core AI & Neural',
    keywords: ['science', 'lab', 'microscope', 'paper', 'discovery'],
    fixSummary: 'Clarified the microscope silhouette, open research journal, brain badge, and gear alignment.',
    primitives: [
      // Left framed brain
      { tag: 'polyline', attrs: { points: '9,16 9,11 14,11' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,11 28,11 28,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '9,23 9,28 14,28' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 19.5, r: 6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18.5, y1: 14, x2: 18.5, y2: 25 }, role: 'stroke' },
      // Top-right gear
      { tag: 'path', attrs: { d: gearPath(47, 17, 7.5, 5.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 17, r: 2.3 }, role: 'surface' },
      // Open research book bottom-right
      { tag: 'path', attrs: { d: 'M36 42 Q41 39 46 42 Q51 39 56 42 V53 Q51 50 46 53 Q41 50 36 53 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 42, x2: 46, y2: 53 }, role: 'stroke' },
      // Microscope
      { tag: 'rect', attrs: { x: 16, y: 49, width: 19, height: 4, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M33 49 C39 49 41 42 37 36 L34 38 C36 42 35 45 31 45 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 18, width: 6, height: 18, rx: 1.5, transform: 'rotate(-30 29 27)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 41, x2: 29, y2: 41 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 36, r: 2.2 }, role: 'surface' },
    ],
  },
  {
    id: 'ai-computing',
    index: 31,
    name: 'AI Computing',
    category: 'Systems & Ops',
    keywords: ['server', 'cluster', 'datacenter', 'cloud', 'gpu'],
    fixSummary: 'Removed the dark square backdrop and balanced the server rack bays with dual brain compute nodes.',
    primitives: [
      // Server tower
      { tag: 'rect', attrs: { x: 10, y: 11, width: 20, height: 42, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13.5, y: 15, width: 13, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13.5, y: 23, width: 13, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13.5, y: 31, width: 13, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 44, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 21, y1: 44, x2: 26, y2: 44 }, role: 'stroke' },
      // Connecting bus
      { tag: 'polyline', attrs: { points: '30,21 37,21 37,21 40,21' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30,43 40,43' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 21, x2: 35, y2: 43 }, role: 'stroke' },
      // Top neural node
      { tag: 'circle', attrs: { cx: 47, cy: 21, r: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 47, y1: 14, x2: 47, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 19 Q45 21 43 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 19 Q49 21 51 23' }, role: 'stroke' },
      // Bottom neural node
      { tag: 'circle', attrs: { cx: 47, cy: 43, r: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 47, y1: 36, x2: 47, y2: 50 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 41 Q45 43 43 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M51 41 Q49 43 51 45' }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-prediction',
    index: 32,
    name: 'Smart Prediction',
    category: 'Data & Analytics',
    keywords: ['forecast', 'crystal ball', 'insight', 'future', 'trend'],
    fixSummary: 'Centered the crystal sphere and pedestal, and sharpened the rising forecast chart overlay.',
    primitives: [
      // Sparkles
      { tag: 'path', attrs: { d: sparklePath(14, 19, 5, 1.5) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(50, 39, 5, 1.5) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(43, 47, 3.2, 1) }, role: 'accent' },
      // Crystal ball
      { tag: 'circle', attrs: { cx: 25, cy: 33, r: 13 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16.5 29 A9.5 9.5 0 0 1 23 23.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: sparklePath(28, 35, 3.2, 1) }, role: 'accent' },
      // Pedestal
      { tag: 'path', attrs: { d: 'M15 47 H35 L38 53 H12 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 10, y1: 53, x2: 40, y2: 53 }, role: 'stroke' },
      // Forecast card top-right
      { tag: 'rect', attrs: { x: 35, y: 11, width: 20, height: 17, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.5, y: 20, width: 3, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43.5, y: 17, width: 3, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48.5, y: 14, width: 3, height: 11 }, role: 'accent' },
    ],
  },
  {
    id: 'ai-memory',
    index: 33,
    name: 'AI Memory',
    category: 'Systems & Ops',
    keywords: ['sd card', 'ram', 'cache', 'weights', 'storage'],
    fixSummary: 'Aligned the four contact pins inside the beveled memory card and centered the neural circuit.',
    primitives: [
      // SD card outline
      {
        tag: 'path',
        attrs: {
          d: 'M21 9 H45 A3 3 0 0 1 48 12 V52 A3 3 0 0 1 45 55 H19 A3 3 0 0 1 16 52 V19 L21 9 Z',
        },
        role: 'accent',
      },
      // Contact pins (4)
      { tag: 'rect', attrs: { x: 24, y: 12, width: 3.5, height: 6.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29.5, y: 12, width: 3.5, height: 6.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 12, width: 3.5, height: 6.5, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 40.5, y: 12, width: 3.5, height: 6.5, rx: 0.5 }, role: 'surface' },
      // Inner memory window
      { tag: 'rect', attrs: { x: 21, y: 24, width: 22, height: 25, rx: 2.5 }, role: 'surface' },
      // Brain inside window
      {
        tag: 'path',
        attrs: {
          d: 'M32 28.5 C28.5 28.5 26 30.5 26 33.5 C24.8 34.5 24.8 37.5 26.2 38.5 C26 41.5 28.5 43.5 32 43 Z',
        },
        role: 'accent',
      },
      {
        tag: 'path',
        attrs: {
          d: 'M32 28.5 C35.5 28.5 38 30.5 38 33.5 C39.2 34.5 39.2 37.5 37.8 38.5 C38 41.5 35.5 43.5 32 43 Z',
        },
        role: 'accent',
      },
    ],
  },
  {
    id: 'knowledge-graph',
    index: 34,
    name: 'Knowledge Graph',
    category: 'Core AI & Neural',
    keywords: ['ontology', 'semantic', 'nodes', 'relations', 'rag'],
    fixSummary: 'Computed exact 60-degree hexagonal node vertices with symmetrical spokes and cross-chords.',
    primitives: [
      // Perimeter edges
      { tag: 'polygon', attrs: { points: knowledgePts.map((p) => `${p.x},${p.y}`).join(' ') }, role: 'stroke' },
      // Radial spokes to center
      ...knowledgePts.map((p) => ({
        tag: 'line' as const,
        attrs: { x1: 32, y1: 32, x2: p.x, y2: p.y },
        role: 'stroke' as const,
      })),
      // Alternating inner triangle chords
      { tag: 'line', attrs: { x1: knowledgePts[0].x, y1: knowledgePts[0].y, x2: knowledgePts[2].x, y2: knowledgePts[2].y }, role: 'stroke' },
      { tag: 'line', attrs: { x1: knowledgePts[2].x, y1: knowledgePts[2].y, x2: knowledgePts[4].x, y2: knowledgePts[4].y }, role: 'stroke' },
      { tag: 'line', attrs: { x1: knowledgePts[4].x, y1: knowledgePts[4].y, x2: knowledgePts[0].x, y2: knowledgePts[0].y }, role: 'stroke' },
      // Outer nodes
      ...knowledgePts.map((p) => ({
        tag: 'circle' as const,
        attrs: { cx: p.x, cy: p.y, r: 3.2 },
        role: 'accent' as const,
      })),
      // Central hub node
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 5 }, role: 'accent' },
    ],
  },
  {
    id: 'ai-generation',
    index: 35,
    name: 'AI Generation',
    category: 'Vision & Language',
    keywords: ['generative', 'magic wand', 'create', 'code', 'media'],
    fixSummary: 'Replaced the cramped <A/t text with crisp vector </> code brackets and a clean media preview inside the output card.',
    primitives: [
      // Magic wand
      { tag: 'polygon', attrs: { points: '10,51 13,54 31,29 28,26' }, role: 'accent' },
      { tag: 'path', attrs: { d: polygonPath(30.5, 24.5, 6, 5, -90) }, role: 'accent' },
      // Sparkles
      { tag: 'path', attrs: { d: sparklePath(22, 16, 4.5, 1.4) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(41, 16, 4, 1.2) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(24, 44, 3.5, 1.1) }, role: 'accent' },
      // Output card
      { tag: 'rect', attrs: { x: 33, y: 29, width: 22, height: 22, rx: 3 }, role: 'surface' },
      // Vector </>
      { tag: 'polyline', attrs: { points: '40,34.5 37.5,37 40,39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 34, x2: 42.5, y2: 40 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '48,34.5 50.5,37 48,39.5' }, role: 'stroke' },
      // Media triangle & dot
      { tag: 'polygon', attrs: { points: '37,48 42,42 46,46 49,43 52,48' }, role: 'accent' },
    ],
  },
  {
    id: 'ai-detection',
    index: 36,
    name: 'AI Detection',
    category: 'Systems & Ops',
    keywords: ['radar', 'anomaly', 'scan', 'inspect', 'security'],
    fixSummary: 'Replaced the unreadable tiny binary numbers inside the magnifier with a sharp target lock.',
    primitives: [
      // Radar disc & rings
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 20 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 14 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 7.5 }, role: 'accent' },
      // Crosshairs & sweep
      { tag: 'line', attrs: { x1: 9, y1: 31, x2: 49, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 11, x2: 29, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 31, x2: 42, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 35, cy: 23, r: 1.8 }, role: 'solid' },
      // Magnifier handle & lens
      { tag: 'line', attrs: { x1: 48.5, y1: 46.5, x2: 55, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 41, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 41, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 41, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'language-model',
    index: 37,
    name: 'Language Model',
    category: 'Vision & Language',
    keywords: ['llm', 'book', 'translation', 'corpus', 'reading'],
    fixSummary: 'Paired clean open book pages with balanced A and 文 vector glyphs inside speech bubbles.',
    primitives: [
      // Left bubble (A)
      {
        tag: 'path',
        attrs: { d: 'M16 10 H28 A3 3 0 0 1 31 13 V22 A3 3 0 0 1 28 25 H22 L18 29 V25 H16 A3 3 0 0 1 13 22 V13 A3 3 0 0 1 16 10 Z' },
        role: 'accent',
      },
      { tag: 'polyline', attrs: { points: '19.5,21.5 22,13.5 24.5,21.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20.2, y1: 19, x2: 23.8, y2: 19 }, role: 'stroke' },
      // Right bubble (文)
      {
        tag: 'path',
        attrs: { d: 'M36 12 H48 A3 3 0 0 1 51 15 V24 A3 3 0 0 1 48 27 H46 V31 L41 27 H36 A3 3 0 0 1 33 24 V15 A3 3 0 0 1 36 12 Z' },
        role: 'surface',
      },
      { tag: 'line', attrs: { x1: 42, y1: 15, x2: 42, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37.5, y1: 17.5, x2: 46.5, y2: 17.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M44.5 17.5 C43.5 21 41 23 38 24' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39.5 19 C41 21.5 43.5 23 46 24' }, role: 'stroke' },
      // Open book
      { tag: 'path', attrs: { d: 'M10 34 Q21 30 32 35 Q43 30 54 34 V52 Q43 48 32 53 Q21 48 10 52 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M13 36 Q22 33 32 37.5 Q42 33 51 36 V49 Q42 46 32 50 Q22 46 13 49 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 37.5, x2: 32, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 40.5, x2: 27.5, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 44.5, x2: 27.5, y2: 45.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.5, y1: 41.5, x2: 47.5, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.5, y1: 45.5, x2: 47.5, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-application',
    index: 38,
    name: 'AI Application',
    category: 'Systems & Ops',
    keywords: ['mobile', 'app', 'smartphone', 'ui', 'interface'],
    fixSummary: 'Centered the brain module inside the mobile viewport and aligned the floating feature drawer.',
    primitives: [
      // Smartphone frame
      { tag: 'rect', attrs: { x: 14, y: 9, width: 28, height: 46, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 15, width: 21, height: 32, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 12, x2: 31, y2: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 51, x2: 31, y2: 51 }, role: 'stroke' },
      // Brain inside phone
      { tag: 'circle', attrs: { cx: 27, cy: 29, r: 7 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 27, y1: 22.5, x2: 27, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 41, x2: 33, y2: 41 }, role: 'stroke' },
      // Floating module card
      { tag: 'rect', attrs: { x: 35, y: 19, width: 17, height: 22, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 25, r: 1.3 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 43, y1: 25, x2: 48.5, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 30, r: 1.3 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 43, y1: 30, x2: 48.5, y2: 30 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 35, r: 1.3 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 43, y1: 35, x2: 48.5, y2: 35 }, role: 'stroke' },
    ],
  },
  {
    id: 'intelligent-system',
    index: 39,
    name: 'Intelligent System',
    category: 'Core AI & Neural',
    keywords: ['hub', 'radial', 'orchestrator', 'brain', 'network'],
    fixSummary: 'Positioned all eight radial spoke nodes at exact 45-degree intervals around a symmetrical brain.',
    primitives: [
      ...systemNodes.map((n) => ({
        tag: 'line' as const,
        attrs: { x1: n.x1, y1: n.y1, x2: n.x2, y2: n.y2 },
        role: 'stroke' as const,
      })),
      ...systemNodes.map((n) => ({
        tag: 'circle' as const,
        attrs: { cx: n.x2, cy: n.y2, r: 3.3 },
        role: 'accent' as const,
      })),
      // Symmetrical brain core
      {
        tag: 'path',
        attrs: {
          d: 'M32 21.5 C26.5 21.5 23 24.5 23 28.5 C21 30 21 34 23 35.8 C22.5 39.5 26 42.5 31 42 L32 42 Z',
        },
        role: 'accent',
      },
      {
        tag: 'path',
        attrs: {
          d: 'M32 21.5 C37.5 21.5 41 24.5 41 28.5 C43 30 43 34 41 35.8 C41.5 39.5 38 42.5 33 42 L32 42 Z',
        },
        role: 'accent',
      },
      { tag: 'path', attrs: { d: 'M27.5 27.5 C29 29 29 33 27 34.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36.5 27.5 C35 29 35 33 37 34.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-infrastructure',
    index: 40,
    name: 'AI Infrastructure',
    category: 'Systems & Ops',
    keywords: ['global', 'cloud', 'servers', 'network', 'edge'],
    fixSummary: 'Balanced the three server towers across the global meridian arc with clean network bridges.',
    primitives: [
      // Global earth dome at bottom
      { tag: 'path', attrs: { d: 'M9 55 A24 24 0 0 1 55 55' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M19 55 A16 20 0 0 1 45 55' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 48, x2: 52, y2: 48 }, role: 'stroke' },
      // Network bridge curves
      { tag: 'path', attrs: { d: 'M17 24 Q24 14 32 14' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 24 Q40 14 32 14' }, role: 'stroke' },
      // Top mini network globe
      { tag: 'circle', attrs: { cx: 32, cy: 14, r: 5.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26.5, y1: 14, x2: 37.5, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 8.5, x2: 32, y2: 19.5 }, role: 'stroke' },
      // 3 server racks
      { tag: 'rect', attrs: { x: 11, y: 24, width: 11, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 29, x2: 19, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 34, x2: 19, y2: 34 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 40, r: 1.2 }, role: 'solid' },

      { tag: 'rect', attrs: { x: 26.5, y: 24, width: 11, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29.5, y1: 29, x2: 34.5, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 34, x2: 34.5, y2: 34 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 40, r: 1.2 }, role: 'solid' },

      { tag: 'rect', attrs: { x: 42, y: 24, width: 11, height: 22, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 29, x2: 50, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 34, x2: 50, y2: 34 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 40, r: 1.2 }, role: 'solid' },
    ],
  },
];
