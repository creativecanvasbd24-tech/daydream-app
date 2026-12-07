import { IconDefinition } from '../types/icon';
import { gearPath, polygonPath, sparklePath } from './svgGeometry';

export const ICONS_PART_1: IconDefinition[] = [
  {
    id: 'ai-processor',
    index: 1,
    name: 'AI Processor',
    category: 'Systems & Ops',
    keywords: ['chip', 'cpu', 'npu', 'hardware', 'brain', 'silicon'],
    fixSummary: 'Aligned all 20 pins symmetrically across four edges and balanced the internal brain lobes.',
    primitives: [
      // Top pins (5)
      { tag: 'line', attrs: { x1: 20, y1: 8, x2: 20, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 8, x2: 26, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 8, x2: 32, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 8, x2: 38, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 8, x2: 44, y2: 15 }, role: 'stroke' },
      // Bottom pins (5)
      { tag: 'line', attrs: { x1: 20, y1: 49, x2: 20, y2: 56 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 49, x2: 26, y2: 56 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 49, x2: 32, y2: 56 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 49, x2: 38, y2: 56 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 49, x2: 44, y2: 56 }, role: 'stroke' },
      // Left pins (5)
      { tag: 'line', attrs: { x1: 8, y1: 20, x2: 15, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 26, x2: 15, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 32, x2: 15, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 38, x2: 15, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 44, x2: 15, y2: 44 }, role: 'stroke' },
      // Right pins (5)
      { tag: 'line', attrs: { x1: 49, y1: 20, x2: 56, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 26, x2: 56, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 32, x2: 56, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 38, x2: 56, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 44, x2: 56, y2: 44 }, role: 'stroke' },
      // Chip package & die
      { tag: 'rect', attrs: { x: 15, y: 15, width: 34, height: 34, rx: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 20, width: 24, height: 24, rx: 3 }, role: 'surface' },
      // Symmetrical brain inside die
      {
        tag: 'path',
        attrs: {
          d: 'M32 23.5 C28 23.5 25 25.8 25 29 C23.6 30 23.4 32.8 25 34.2 C24.6 37.2 27.5 40 31 39.5 L32 39.5 Z',
        },
        role: 'accent',
      },
      {
        tag: 'path',
        attrs: {
          d: 'M32 23.5 C36 23.5 39 25.8 39 29 C40.4 30 40.6 32.8 39 34.2 C39.4 37.2 36.5 40 33 39.5 L32 39.5 Z',
        },
        role: 'accent',
      },
      { tag: 'path', attrs: { d: 'M28.5 28.5 C29.5 29.5 29.5 31.5 28 32.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35.5 28.5 C34.5 29.5 34.5 31.5 36 32.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'neural-network',
    index: 2,
    name: 'Neural Network',
    category: 'Core AI & Neural',
    keywords: ['brain', 'nodes', 'graph', 'synapse', 'mesh'],
    fixSummary: 'Replaced uneven hand-drawn blobs with an evenly spaced 11-node cortical graph and crisp stem.',
    primitives: [
      {
        tag: 'path',
        attrs: {
          d: 'M29 48 L29 55 M35 48 L35 55 M29 55 C29 56.5 35 56.5 35 55',
        },
        role: 'stroke',
      },
      {
        tag: 'path',
        attrs: {
          d: 'M22 46 C15 46 10 40 11 33 C9 28 11 22 16 19 C18 13 25 10 32 11 C39 10 46 13 48 19 C53 22 55 28 53 33 C54 40 49 46 42 46 Z',
        },
        role: 'surface',
      },
      // Internal graph edges
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 21, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 23, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 29, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 32, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 21, x2: 29, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 29, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 35, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 43, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 29, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 39, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 30, x2: 39, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 30, x2: 35, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 39, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 21, x2: 49, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 31, x2: 49, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 31, x2: 35, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 31, x2: 44, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 31, x2: 44, y2: 41 }, role: 'stroke' },
      // Nodes
      { tag: 'circle', attrs: { cx: 15, cy: 31, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 21, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 16, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 21, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 31, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 41, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35, cy: 42, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 41, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 2.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 31, r: 2.8 }, role: 'accent' },
    ],
  },
  {
    id: 'machine-learning',
    index: 3,
    name: 'Machine Learning',
    category: 'Core AI & Neural',
    keywords: ['ml', 'gear', 'automation', 'circuit', 'nodes'],
    fixSummary: 'Standardized gear tooth geometry and aligned the right-side circuit terminal pins.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: gearPath(24, 32, 18, 13.5, 8, -112.5) },
        role: 'accent',
      },
      { tag: 'circle', attrs: { cx: 24, cy: 32, r: 9.5 }, role: 'surface' },
      // Output circuit branches
      { tag: 'polyline', attrs: { points: '34,24 41,24 45,17 51,17' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 29, x2: 53, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 35, x2: 53, y2: 35 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,40 41,40 45,47 51,47' }, role: 'stroke' },
      // Internal ML nodes
      { tag: 'line', attrs: { x1: 19, y1: 27, x2: 28, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 27, x2: 28, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 37, x2: 28, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 37, x2: 28, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 24, x2: 34, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 35, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 32, x2: 35, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 19, cy: 27, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 37, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 24, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 32, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 40, r: 2.3 }, role: 'accent' },
      // Terminal pins
      { tag: 'circle', attrs: { cx: 53, cy: 17, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 55, cy: 29, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 55, cy: 35, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 53, cy: 47, r: 2.3 }, role: 'accent' },
    ],
  },
  {
    id: 'deep-learning',
    index: 4,
    name: 'Deep Learning',
    category: 'Core AI & Neural',
    keywords: ['mlp', 'layers', 'perceptron', 'weights', 'tensor'],
    fixSummary: 'Rebuilt the 3-5-5-3 multi-layer perceptron with exact vertical centering and clean edge connections.',
    primitives: [
      // Layer 1 (x=11: y=19,32,45) -> Layer 2 (x=25: y=12,22,32,42,52)
      ...[19, 32, 45].flatMap((y1) =>
        [12, 22, 32, 42, 52].map((y2) => ({
          tag: 'line' as const,
          attrs: { x1: 11, y1, x2: 25, y2 },
          role: 'stroke' as const,
        }))
      ),
      // Layer 2 -> Layer 3 (x=39: y=12,22,32,42,52)
      ...[12, 22, 32, 42, 52].flatMap((y1) =>
        [12, 22, 32, 42, 52].map((y2) => ({
          tag: 'line' as const,
          attrs: { x1: 25, y1, x2: 39, y2 },
          role: 'stroke' as const,
        }))
      ),
      // Layer 3 -> Layer 4 (x=53: y=19,32,45)
      ...[12, 22, 32, 42, 52].flatMap((y1) =>
        [19, 32, 45].map((y2) => ({
          tag: 'line' as const,
          attrs: { x1: 39, y1, x2: 53, y2 },
          role: 'stroke' as const,
        }))
      ),
      // Layer nodes
      ...[19, 32, 45].map((cy) => ({
        tag: 'circle' as const,
        attrs: { cx: 11, cy, r: 3 },
        role: 'accent' as const,
      })),
      ...[12, 22, 32, 42, 52].map((cy) => ({
        tag: 'circle' as const,
        attrs: { cx: 25, cy, r: 2.8 },
        role: 'accent' as const,
      })),
      ...[12, 22, 32, 42, 52].map((cy) => ({
        tag: 'circle' as const,
        attrs: { cx: 39, cy, r: 2.8 },
        role: 'accent' as const,
      })),
      ...[19, 32, 45].map((cy) => ({
        tag: 'circle' as const,
        attrs: { cx: 53, cy, r: 3 },
        role: 'accent' as const,
      })),
    ],
  },
  {
    id: 'ai-chatbot',
    index: 5,
    name: 'AI Chatbot',
    category: 'Vision & Language',
    keywords: ['bot', 'chat', 'conversational', 'dialog', 'support'],
    fixSummary: 'Removed the inconsistent dark outer circle backdrop so the bubble matches the full icon set.',
    primitives: [
      {
        tag: 'path',
        attrs: {
          d: 'M16 12 H48 A6 6 0 0 1 54 18 V40 A6 6 0 0 1 48 46 H28 L18 54 V46 H16 A6 6 0 0 1 10 40 V18 A6 6 0 0 1 16 12 Z',
        },
        role: 'surface',
      },
      // Antenna
      { tag: 'line', attrs: { x1: 32, y1: 17, x2: 32, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 16, r: 2 }, role: 'accent' },
      // Robot head & ears
      { tag: 'rect', attrs: { x: 18, y: 27, width: 3, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 27, width: 3, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 22, width: 22, height: 17, rx: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 26, width: 15, height: 9, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 29.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 29.5, r: 1.3 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M29.5 32.5 Q32 34.2 34.5 32.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'computer-vision',
    index: 6,
    name: 'Computer Vision',
    category: 'Vision & Language',
    keywords: ['eye', 'scan', 'camera', 'perception', 'optical'],
    fixSummary: 'Centered the iris, pupil, and radial eyelashes inside four uniform corner focus brackets.',
    primitives: [
      // 4 corner scan brackets
      { tag: 'polyline', attrs: { points: '9,19 9,10 18,10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '46,10 55,10 55,19' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '55,45 55,54 46,54' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,54 9,54 9,45' }, role: 'stroke' },
      // Radial ticks top & bottom
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 13.5, x2: 25.5, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 13.5, x2: 38.5, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 17.5, x2: 19.5, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 17.5, x2: 44.5, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 48, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 47, x2: 25.5, y2: 50.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 47, x2: 38.5, y2: 50.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19.5, y1: 44, x2: 17, y2: 46.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44.5, y1: 44, x2: 47, y2: 46.5 }, role: 'stroke' },
      // Eye contour
      {
        tag: 'path',
        attrs: { d: 'M12 32 C18 22 46 22 52 32 C46 42 18 42 12 32 Z' },
        role: 'surface',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 34.5, cy: 29.5, r: 1.4 }, role: 'surface', noStroke: true },
    ],
  },
  {
    id: 'natural-language-processing',
    index: 7,
    name: 'Natural Language Processing',
    category: 'Vision & Language',
    keywords: ['nlp', 'speech', 'translation', 'text', 'waveform'],
    fixSummary: 'Replaced the garbled pseudo-kanji character with crisp geometric 文 strokes and symmetric gears.',
    primitives: [
      // Top-right small gear
      { tag: 'path', attrs: { d: gearPath(50, 16, 7.5, 5.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 16, r: 2.2 }, role: 'surface' },
      // Bottom-left small gear
      { tag: 'path', attrs: { d: gearPath(15, 48, 7.5, 5.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 48, r: 2.2 }, role: 'surface' },
      // Left-top audio speech bubble
      {
        tag: 'path',
        attrs: {
          d: 'M11 11 H37 A3 3 0 0 1 40 14 V28 A3 3 0 0 1 37 31 H20 L14 36 V31 H11 A3 3 0 0 1 8 28 V14 A3 3 0 0 1 11 11 Z',
        },
        role: 'surface',
      },
      // Audio bars
      { tag: 'line', attrs: { x1: 14, y1: 19, x2: 14, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 16, x2: 18, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 14.5, x2: 22, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 17, x2: 26, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 15, x2: 30, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 18.5, x2: 34, y2: 23.5 }, role: 'stroke' },
      // Right-bottom language bubble
      {
        tag: 'path',
        attrs: {
          d: 'M28 29 H53 A3 3 0 0 1 56 32 V46 A3 3 0 0 1 53 49 H49 V54 L43 49 H28 A3 3 0 0 1 25 46 V32 A3 3 0 0 1 28 29 Z',
        },
        role: 'accent',
      },
      // Clean 文 character (left) & A glyph (right)
      { tag: 'line', attrs: { x1: 34.5, y1: 33.5, x2: 34.5, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 36, x2: 39.5, y2: 36 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37.5 36 C36.5 40.5 33.5 43.5 30 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 38 C33.5 41 36.5 43.5 39.5 45' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43.5,45 47,34 50.5,45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44.8, y1: 41.5, x2: 49.2, y2: 41.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'predictive-analytics',
    index: 8,
    name: 'Predictive Analytics',
    category: 'Data & Analytics',
    keywords: ['forecast', 'chart', 'trend', 'growth', 'bars'],
    fixSummary: 'Standardized bar widths, aligned axes, and replaced rough dotted strokes with crisp trend vectors.',
    primitives: [
      { tag: 'polyline', attrs: { points: '10,12 10,52 54,52' }, role: 'stroke' },
      // Rising bars
      { tag: 'rect', attrs: { x: 14, y: 40, width: 6, height: 12, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 34, width: 6, height: 18, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 32, y: 27, width: 6, height: 25, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 20, width: 6, height: 32, rx: 1 }, role: 'accent' },
      // Forecast trend arrow
      { tag: 'polyline', attrs: { points: '14,29 25,20 33,24 49,10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,10 49,10 49,16' }, role: 'stroke' },
      // Magnifying glass overlay
      { tag: 'circle', attrs: { cx: 43, cy: 40, r: 7.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 48.5, y1: 45.5, x2: 55, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-model-training',
    index: 9,
    name: 'AI Model Training',
    category: 'Data & Analytics',
    keywords: ['monitor', 'dashboard', 'training', 'metrics', 'console'],
    fixSummary: 'Simplified cluttered dashboard thumbnails into crisp, readable micro-charts inside the monitor.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 10, width: 48, height: 34, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 14, width: 40, height: 26, rx: 1.5 }, role: 'surface' },
      // Monitor stand
      { tag: 'path', attrs: { d: 'M27 44 L25 52 H39 L37 44 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 52, x2: 44, y2: 52 }, role: 'stroke' },
      // Top-left mini line graph
      { tag: 'polyline', attrs: { points: '15,24 19,20 23,22 28,17' }, role: 'stroke' },
      // Bottom-left pie chart
      { tag: 'circle', attrs: { cx: 19, cy: 32, r: 4.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 32 L19 27.5 A4.5 4.5 0 0 1 23.5 32 Z' }, role: 'surface' },
      // Bottom-center bars
      { tag: 'line', attrs: { x1: 27, y1: 36, x2: 27, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 36, x2: 31, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 36, x2: 35, y2: 30 }, role: 'stroke' },
      // Right-side brain module
      {
        tag: 'path',
        attrs: {
          d: 'M43.5 18 C40.5 18 39 20 39.5 22.5 C38 23.5 38 26.5 39.8 27.5 C39.5 30 41.5 32 43.5 31.5 Z',
        },
        role: 'accent',
      },
      {
        tag: 'path',
        attrs: {
          d: 'M43.5 18 C46.5 18 48 20 47.5 22.5 C49 23.5 49 26.5 47.2 27.5 C47.5 30 45.5 32 43.5 31.5 Z',
        },
        role: 'accent',
      },
    ],
  },
  {
    id: 'data-labeling',
    index: 10,
    name: 'Data Labeling',
    category: 'Data & Analytics',
    keywords: ['annotation', 'tagging', 'dataset', 'documents', 'cursor'],
    fixSummary: 'Aligned layered document cards, crisp metadata tags, and sharpened the selection cursor.',
    primitives: [
      // Back document
      { tag: 'path', attrs: { d: 'M12 10 H27 L32 15 V35 H12 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 20, x2: 27, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 25, x2: 24, y2: 25 }, role: 'stroke' },
      // Middle document
      { tag: 'path', attrs: { d: 'M21 17 H36 L41 22 V43 H21 Z' }, role: 'accent' },
      // Front document
      { tag: 'path', attrs: { d: 'M27 25 H42 L47 30 V50 H27 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 35, x2: 42, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 40, x2: 40, y2: 40 }, role: 'stroke' },
      // Top-right tag
      { tag: 'polygon', attrs: { points: '38,11 54,11 54,19 38,19 34,15' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 15, r: 1.2 }, role: 'solid' },
      // Bottom-left tag
      { tag: 'polygon', attrs: { points: '11,43 27,43 31,47 27,51 11,51' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 47, r: 1.2 }, role: 'solid' },
      // Pointer cursor
      { tag: 'polygon', attrs: { points: '43,40 46,54 49,49 54,53 56,51 51,47 55,44' }, role: 'accent' },
    ],
  },
  {
    id: 'ai-inference',
    index: 11,
    name: 'AI Inference',
    category: 'Core AI & Neural',
    keywords: ['prediction', 'pipeline', 'input', 'output', 'model'],
    fixSummary: 'Centered the internal neural mesh inside the inference block and matched all input/output arrow heights.',
    primitives: [
      // 3 Input arrows
      { tag: 'line', attrs: { x1: 8, y1: 20, x2: 18, y2: 20 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,16.5 18,20 14.5,23.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 32, x2: 18, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,28.5 18,32 14.5,35.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 8, y1: 44, x2: 18, y2: 44 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,40.5 18,44 14.5,47.5' }, role: 'stroke' },
      // Output arrow
      { tag: 'line', attrs: { x1: 45, y1: 32, x2: 56, y2: 32 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '52,28 56,32 52,36' }, role: 'stroke' },
      // Inference box
      { tag: 'rect', attrs: { x: 20, y: 14, width: 25, height: 36, rx: 4 }, role: 'accent' },
      // Internal 2-3-2 network
      { tag: 'line', attrs: { x1: 25.5, y1: 25, x2: 32.5, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 25, x2: 32.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 39, x2: 32.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 39, x2: 32.5, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 21, x2: 39.5, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 32, x2: 39.5, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 32, x2: 39.5, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 43, x2: 39.5, y2: 39 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 25, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 39, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 21, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 32, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 43, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 25, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 39, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'algorithm',
    index: 12,
    name: 'Algorithm',
    category: 'Core AI & Neural',
    keywords: ['flowchart', 'logic', 'code', 'steps', 'branching'],
    fixSummary: 'Converted blurry </> text into crisp vector angle brackets and balanced flowchart connectors.',
    primitives: [
      // Start pill
      { tag: 'rect', attrs: { x: 21, y: 8, width: 22, height: 8, rx: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 20 }, role: 'stroke' },
      // Decision diamond
      { tag: 'polygon', attrs: { points: '32,20 40,27 32,34 24,27' }, role: 'accent' },
      // Left branch
      { tag: 'polyline', attrs: { points: '24,27 17,27 17,36' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,33.5 17,36 19.5,33.5' }, role: 'stroke' },
      // Right branch
      { tag: 'polyline', attrs: { points: '40,27 47,27 47,36' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,33.5 47,36 49.5,33.5' }, role: 'stroke' },
      // Gears bottom-left
      { tag: 'path', attrs: { d: gearPath(17, 47, 8, 5.6, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 47, r: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(28, 39, 5.5, 3.8, 6) }, role: 'surface' },
      // Code window bottom-right
      { tag: 'rect', attrs: { x: 35, y: 38, width: 20, height: 15, rx: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 35, y1: 42.5, x2: 55, y2: 42.5 }, role: 'stroke' },
      // Vector </>
      { tag: 'polyline', attrs: { points: '41,45.5 38.5,48 41,50.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 45, x2: 43.5, y2: 51 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '49,45.5 51.5,48 49,50.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'pattern-recognition',
    index: 13,
    name: 'Pattern Recognition',
    category: 'Vision & Language',
    keywords: ['shapes', 'classification', 'geometry', 'match', 'detect'],
    fixSummary: 'Replaced the duplicate bottom-left circle with four distinct, centered geometric primitives.',
    primitives: [
      // Corner brackets
      { tag: 'polyline', attrs: { points: '9,18 9,10 17,10' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '47,10 55,10 55,18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '55,46 55,54 47,54' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,54 9,54 9,46' }, role: 'stroke' },
      // Dashed crosshairs
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52, 'stroke-dasharray': '3 3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 32, x2: 52, y2: 32, 'stroke-dasharray': '3 3' }, role: 'stroke' },
      // Top-left Square
      { tag: 'rect', attrs: { x: 15, y: 15, width: 12, height: 12, rx: 1.5 }, role: 'accent' },
      // Top-right Circle
      { tag: 'circle', attrs: { cx: 43, cy: 21, r: 6 }, role: 'accent' },
      // Bottom-left Diamond
      { tag: 'polygon', attrs: { points: '21,36 27.5,42.5 21,49 14.5,42.5' }, role: 'accent' },
      // Bottom-right Triangle
      { tag: 'polygon', attrs: { points: '43,36.5 49.5,48.5 36.5,48.5' }, role: 'accent' },
    ],
  },
  {
    id: 'intelligent-automation',
    index: 14,
    name: 'Intelligent Automation',
    category: 'Systems & Ops',
    keywords: ['robotics', 'arm', 'gear', 'cycle', 'manufacturing'],
    fixSummary: 'Articulated clean robotic arm joints and centered the dual cycle arrows around the gear.',
    primitives: [
      // Base
      { tag: 'rect', attrs: { x: 9, y: 50, width: 18, height: 5, rx: 2 }, role: 'accent' },
      // Lower arm
      { tag: 'polygon', attrs: { points: '14,50 11,33 17,33 21,50' }, role: 'accent' },
      // Upper arm
      { tag: 'polygon', attrs: { points: '13,29 27,13 31,17 17,33' }, role: 'accent' },
      // Joints
      { tag: 'circle', attrs: { cx: 14.5, cy: 31.5, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30, cy: 15.5, r: 3.5 }, role: 'surface' },
      // Gripper wrist & claw
      { tag: 'line', attrs: { x1: 33.5, y1: 15.5, x2: 38, y2: 15.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,13 43,10 47,13 45,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,18 43,21 47,18 45,15' }, role: 'stroke' },
      // Center gear
      { tag: 'path', attrs: { d: gearPath(41, 39, 9.5, 6.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41, cy: 39, r: 3 }, role: 'surface' },
      // Cycle arcs
      { tag: 'path', attrs: { d: 'M28 34 A14 14 0 0 1 53 33' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '50,32.5 53.5,33.5 53,29.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M54 44 A14 14 0 0 1 29 45' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '32,45.5 28.5,44.5 29,48.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-assistant',
    index: 15,
    name: 'AI Assistant',
    category: 'Vision & Language',
    keywords: ['copilot', 'agent', 'helper', 'sparkle', 'bot'],
    fixSummary: 'Eliminated the dark gray rounded square backdrop and sharpened the 4-point sparkles.',
    primitives: [
      // Sparkles
      { tag: 'path', attrs: { d: sparklePath(16, 18, 6.5, 2) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(18, 43, 9, 2.8) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(28, 12, 3.5, 1.1) }, role: 'accent' },
      // Speech bubble with robot
      {
        tag: 'path',
        attrs: {
          d: 'M30 16 H50 A5 5 0 0 1 55 21 V39 A5 5 0 0 1 50 44 H38 L31 50 V44 H30 A5 5 0 0 1 25 39 V21 A5 5 0 0 1 30 16 Z',
        },
        role: 'surface',
      },
      { tag: 'line', attrs: { x1: 40, y1: 19.5, x2: 40, y2: 23.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 19, r: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 23.5, width: 20, height: 15, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 26.5, width: 14, height: 8.5, rx: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 30, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43, cy: 30, r: 1.2 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M38 32.5 Q40 33.8 42 32.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'ai-search',
    index: 16,
    name: 'AI Search',
    category: 'Data & Analytics',
    keywords: ['discovery', 'query', 'semantic', 'magnifier', 'find'],
    fixSummary: 'Removed the dark square backdrop and balanced the semantic constellation nodes inside the lens.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 10, width: 44, height: 44, rx: 9 }, role: 'surface' },
      // Magnifying glass handle
      { tag: 'path', attrs: { d: 'M39 39 L48 48' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40.5, y: 42.5, width: 11, height: 4.5, rx: 2, transform: 'rotate(45 46 44.75)' }, role: 'accent' },
      // Lens
      { tag: 'circle', attrs: { cx: 29, cy: 29, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 29, r: 10.5 }, role: 'surface' },
      // Semantic nodes & sparkles inside lens
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 29, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 24, x2: 35, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 31, y2: 35 }, role: 'stroke' },
      { tag: 'path', attrs: { d: sparklePath(29, 24, 3.6, 1.1) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(23, 30, 2.8, 0.9) }, role: 'accent' },
      { tag: 'path', attrs: { d: sparklePath(34, 32, 3, 1) }, role: 'accent' },
    ],
  },
  {
    id: 'model-optimization',
    index: 17,
    name: 'Model Optimization',
    category: 'Systems & Ops',
    keywords: ['tuning', 'speed', 'performance', 'gauge', 'boost'],
    fixSummary: 'Aligned the speedometer ticks and needle center, and unified the gear and upward boost arrow.',
    primitives: [
      // Large gear
      { tag: 'path', attrs: { d: gearPath(27, 30, 17, 12.5, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27, cy: 30, r: 8 }, role: 'surface' },
      // Inner gear needle
      { tag: 'line', attrs: { x1: 27, y1: 30, x2: 31, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 30, r: 1.8 }, role: 'solid' },
      // Upward optimization arrow
      { tag: 'polygon', attrs: { points: '48,10 55,18 51,18 51,33 45,33 45,18 41,18' }, role: 'accent' },
      // Speedometer gauge
      { tag: 'circle', attrs: { cx: 41, cy: 42, r: 12 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M33 46 A9 9 0 1 1 49 46' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 33, x2: 41, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 36.5, x2: 36.2, y2: 38.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47.5, y1: 36.5, x2: 45.8, y2: 38.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 43, x2: 46, y2: 38.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41, cy: 43, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'ai-database',
    index: 18,
    name: 'AI Database',
    category: 'Data & Analytics',
    keywords: ['vector db', 'storage', 'cylinder', 'memory', 'brain'],
    fixSummary: 'Smoothed the 3-tier cylinder ellipses and aligned the right-side neural circuit pins.',
    primitives: [
      // Cylinder body
      { tag: 'path', attrs: { d: 'M11 16 V48 C11 51.5 17 54 24.5 54 C32 54 38 51.5 38 48 V16 Z' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 24.5, cy: 16, rx: 13.5, ry: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 27 C11 30.5 17 33 24.5 33 C29 33 33 32 35.5 30.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M11 38 C11 41.5 17 44 24.5 44 C29 44 33 43 35.5 41.5' }, role: 'stroke' },
      // Tier LEDs
      { tag: 'circle', attrs: { cx: 16, cy: 23, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 16, cy: 34, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 16, cy: 45, r: 1.2 }, role: 'solid' },
      // Right neural half-brain
      {
        tag: 'path',
        attrs: {
          d: 'M34 21 C38 20.5 42 23 41.5 27 C44 28.5 44 33.5 41.5 35 C42 39 38 42.5 34 42 Z',
        },
        role: 'surface',
      },
      // Circuit lines
      { tag: 'polyline', attrs: { points: '41,24 47,24 50,19 53,19' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 29, x2: 53, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 35, x2: 53, y2: 35 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,40 47,40 50,45 53,45' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 54, cy: 19, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 54, cy: 29, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 54, cy: 35, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 54, cy: 45, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'synthetic-data',
    index: 19,
    name: 'Synthetic Data',
    category: 'Data & Analytics',
    keywords: ['dna', 'generation', 'binary', 'folder', 'artificial'],
    fixSummary: 'Removed the garbled "RATRIX" text and unreadable tiny binary walls; replaced with a crisp DNA helix, data folder, and clean 0/1 glyphs.',
    primitives: [
      // Clean binary indicators top-right (scalable at 24px)
      { tag: 'rect', attrs: { x: 40, y: 11, width: 6.5, height: 10, rx: 3.2 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '50,13.5 52.5,11 52.5,21' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 21, x2: 55, y2: 21 }, role: 'stroke' },
      // DNA double helix
      { tag: 'path', attrs: { d: 'M15 11 C15 21 31 23 31 32 C31 41 15 43 15 53' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M31 11 C31 21 15 23 15 32 C15 41 31 43 31 53' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 15, x2: 29.5, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 20, x2: 27.5, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 44, x2: 27.5, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 49, x2: 29.5, y2: 49 }, role: 'stroke' },
      // Synthetic dataset folder
      { tag: 'path', attrs: { d: 'M32 32 H40 L43 35 H54 A2 2 0 0 1 56 37 V51 A2 2 0 0 1 54 53 H32 A2 2 0 0 1 30 51 V34 A2 2 0 0 1 32 32 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 30, y1: 39, x2: 56, y2: 39 }, role: 'stroke' },
      { tag: 'path', attrs: { d: sparklePath(43, 46, 3.8, 1.2) }, role: 'surface' },
    ],
  },
  {
    id: 'ai-integration',
    index: 20,
    name: 'AI Integration',
    category: 'Systems & Ops',
    keywords: ['puzzle', 'api', 'plugin', 'connect', 'module'],
    fixSummary: 'Constructed true interlocking 2x2 jigsaw tabs and sockets with crisp neural lines inside opposing pieces.',
    primitives: [
      // Top-left puzzle piece (accent)
      {
        tag: 'path',
        attrs: {
          d: 'M12 12 H32 V19 A3 3 0 0 1 32 25 V32 H25 A3 3 0 0 0 19 32 H12 Z',
        },
        role: 'accent',
      },
      // Top-right neural piece (surface)
      {
        tag: 'path',
        attrs: {
          d: 'M32 12 H52 V32 H45 A3 3 0 0 1 39 32 H32 V25 A3 3 0 0 0 32 19 Z',
        },
        role: 'surface',
      },
      // Bottom-left neural piece (surface)
      {
        tag: 'path',
        attrs: {
          d: 'M12 32 H19 A3 3 0 0 1 25 32 H32 V39 A3 3 0 0 0 32 45 V52 H12 Z',
        },
        role: 'surface',
      },
      // Bottom-right puzzle piece (accent)
      {
        tag: 'path',
        attrs: {
          d: 'M32 32 H39 A3 3 0 0 0 45 32 H52 V52 H32 V45 A3 3 0 0 1 32 39 Z',
        },
        role: 'accent',
      },
      // Neural mesh in top-right piece
      { tag: 'line', attrs: { x1: 39, y1: 17, x2: 47, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 17, x2: 42, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 20, x2: 42, y2: 26 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 17, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47, cy: 20, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42, cy: 26, r: 1.5 }, role: 'solid' },
      // Neural mesh in bottom-left piece
      { tag: 'line', attrs: { x1: 17, y1: 39, x2: 26, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 39, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 42, x2: 21, y2: 47 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 39, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 26, cy: 42, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 47, r: 1.5 }, role: 'solid' },
    ],
  },
];

// Keep polygonPath referenced for potential extension or lint cleanliness
void polygonPath;
