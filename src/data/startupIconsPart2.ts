import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, isoCubeFaces, octagonBadgePath, sparklePath } from './svgGeometry';

export const STARTUP_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'cloud-saas',
    index: 21,
    name: 'Cloud SaaS',
    category: 'Product & Tech',
    keywords: ['cloud saas', 'servers', 'sync', 'hosting', 'infrastructure'],
    fixSummary:
      'Constructed a clean geometric cloud silhouette housing crisp server blades with cobalt LED indicators and bidirectional sync arrows.',
    primitives: [
      {
        tag: 'path',
        attrs: {
          d: 'M18 40 C12.5 40 9 35.8 9 31 C9 26.5 12.2 22.8 16.5 22.2 C18.2 15.5 24.5 11 32 11 C40.5 11 47 16.8 47.8 24.2 C51.8 25 55 28.2 55 32.5 C55 36.8 51.5 40 46.8 40 Z',
        },
        role: 'headerWash',
      },
      // Stacked server blades
      { tag: 'rect', attrs: { x: 22, y: 24, width: 20, height: 6, rx: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 27, r: 1 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 29, y1: 27, x2: 39, y2: 27 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 32, width: 20, height: 6, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 35, r: 1 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 29, y1: 35, x2: 39, y2: 35 }, role: 'blueStroke' },
      // Bidirectional sync arrows
      { tag: 'line', attrs: { x1: 26, y1: 44, x2: 26, y2: 53 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '22.5,47.5 26,43.5 29.5,47.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 44, x2: 38, y2: 53 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34.5,49.5 38,53.5 41.5,49.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'global-talent',
    index: 22,
    name: 'Global Talent',
    category: 'Team & Culture',
    keywords: ['global talent', 'remote team', 'hiring', 'international', 'globe'],
    fixSummary:
      'Aligned symmetric curved flow arcs around a clean vector globe linking four global talent profile nodes.',
    primitives: [
      // Central globe
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 10 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 4.5, ry: 10 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 42, y2: 32 }, role: 'blueStroke' },
      // Ring flow arrows
      { tag: 'path', attrs: { d: 'M25 14 A19 19 0 0 1 39 14' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '36.5,11.8 39.5,14.2 36,16' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M39 50 A19 19 0 0 1 25 50' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '27.5,52.2 24.5,49.8 28,48' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M14 39 A19 19 0 0 1 14 25' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 25 A19 19 0 0 1 50 39' }, role: 'stroke' },
      // 4 talent nodes
      { tag: 'circle', attrs: { cx: 16, cy: 16, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 14.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M13 19.5 C13.6 17.8 18.4 17.8 19 19.5' }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 48, cy: 14.5, r: 1.8 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M45 19.5 C45.6 17.8 50.4 17.8 51 19.5' }, role: 'blueStroke' },

      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 16, cy: 46.5, r: 1.8 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M13 51.5 C13.6 49.8 18.4 49.8 19 51.5' }, role: 'blueStroke' },

      { tag: 'circle', attrs: { cx: 48, cy: 48, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 46.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 51.5 C45.6 49.8 50.4 49.8 51 51.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'revenue',
    index: 23,
    name: 'Revenue',
    category: 'Finance & Capital',
    keywords: ['revenue', 'arr', 'mrr', 'coin stacks', 'growth'],
    fixSummary:
      'Rebuilt three ascending coin stacks with clean cobalt top faces and a crisp rising zigzag profit arrow.',
    primitives: [
      // Rising zigzag arrow
      { tag: 'polyline', attrs: { points: '12,33 22,23 30,27 49,13' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '43,12.5 49.5,12.5 49,19' }, role: 'blueStroke' },
      // Stack 1 (short)
      { tag: 'path', attrs: { d: 'M11 45 V51 C11 52.8 21 52.8 21 51 V45' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 16, cy: 45, rx: 5, ry: 2 }, role: 'blueAccent' },
      // Stack 2 (medium)
      { tag: 'path', attrs: { d: 'M27 38 V51 C27 52.8 37 52.8 37 51 V38' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M27 44.5 C27 46.3 37 46.3 37 44.5' }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 38, rx: 5, ry: 2 }, role: 'blueAccent' },
      // Stack 3 (tall)
      { tag: 'path', attrs: { d: 'M43 31 V51 C43 52.8 53 52.8 53 51 V31' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 37.5 C43 39.3 53 39.3 53 37.5 M43 44 C43 45.8 53 45.8 53 44' }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 48, cy: 31, rx: 5, ry: 2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'equity',
    index: 24,
    name: 'Equity',
    category: 'Finance & Capital',
    keywords: ['equity', 'shares', 'cap table', 'ownership', 'percentage'],
    fixSummary:
      'Converted font "%" to pure geometric vectors inside a split pie chart above a cupped hand holding a chamfered share certificate.',
    primitives: [
      // Main pie
      { tag: 'path', attrs: { d: 'M27 25 L27 11 A14 14 0 1 0 40 30.5 Z' }, role: 'mutedSurface' },
      // Separated cobalt slice
      { tag: 'path', attrs: { d: 'M31 21 L31 9.5 A11.5 11.5 0 0 1 42.5 21 Z' }, role: 'blueAccent' },
      // Vector % inside pie
      { tag: 'circle', attrs: { cx: 20, cy: 22, r: 1.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 28, r: 1.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 21.5, x2: 20, y2: 28.5 }, role: 'stroke' },
      // Cupped hand + chamfered share certificate
      {
        tag: 'path',
        attrs: { d: 'M12 43 H22 C24 43 25.5 44.5 25.5 46 L34 42.5 C35.5 42 37 43.5 36 45.5 L26 51.5 C23.5 53 20 53 17 51.5 L12 49.5 Z' },
        role: 'surface',
      },
      { tag: 'path', attrs: { d: chamferRectPath(36, 33, 17, 20, 4, 2, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 40, y1: 39, x2: 49, y2: 39 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 44, x2: 49, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 48, x2: 46, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'web3-biz',
    index: 25,
    name: 'Web3 Biz',
    category: 'Product & Tech',
    keywords: ['web3', 'blockchain', 'decentralized', 'token', 'nodes'],
    fixSummary:
      'Constructed 6 mathematically symmetric mini isometric cubes around a cobalt-accented token center.',
    primitives: [
      // Hexagonal ring edges
      { tag: 'polygon', attrs: { points: '32,14 48,23 48,41 32,50 16,41 16,23' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 50 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 16, y1: 23, x2: 48, y2: 41 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 48, y1: 23, x2: 16, y2: 41 }, role: 'mutedStroke' },
      // 6 outer mini cubes
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).right }, role: 'mutedSurface' },

      // Center token coin
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 28 V36 M34 29.5 C33.5 28.8 30.2 28.8 30.2 30.4 C30.2 32 34 32 34 33.6 C34 35.2 30.2 35.2 29.8 34.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'green-tech',
    index: 26,
    name: 'Green Tech',
    category: 'Product & Tech',
    keywords: ['green tech', 'cleantech', 'sustainability', 'eco', 'leaves'],
    fixSummary:
      'Constructed a symmetric 8-tooth hardware gear framing cobalt-accented twin eco leaves.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 32, 21, 16.5, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12.5 }, role: 'surface' },
      // Twin leaves + stem
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 41 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 35 C25 35 22 29 24.5 23 C29 24 32 28 32 35 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 35 C39 35 42 29 39.5 23 C35 24 32 28 32 35 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cybersecurity',
    index: 27,
    name: 'Cybersecurity',
    category: 'Product & Tech',
    keywords: ['cybersecurity', 'security', 'shield', 'padlock', 'protection'],
    fixSummary:
      'Framed inside a chamfered monitor window with ice-blue header wash, cobalt shield core, and solid cobalt octagonal padlock badge.',
    primitives: [
      // Monitor stand
      { tag: 'path', attrs: { d: 'M27 42 H37 L38 49 H26 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 22, y1: 49, x2: 42, y2: 49 }, role: 'stroke' },
      // Chamfered monitor frame
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 42, 30, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 16, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18, cy: 16, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 16, r: 1 }, role: 'solid' },
      // Security lines
      { tag: 'line', attrs: { x1: 15, y1: 23, x2: 21, y2: 23 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 28, x2: 20, y2: 28 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 33, x2: 21, y2: 33 }, role: 'mutedStroke' },
      // Central cobalt shield
      {
        tag: 'path',
        attrs: { d: 'M31 18 L40 21 V29 C40 34 36 37.5 31 39.5 C26 37.5 22 34 22 29 V21 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 31, cy: 27.5, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 29.5, x2: 31, y2: 32.5 }, role: 'blueStroke' },
      // Solid cobalt octagonal padlock badge
      { tag: 'path', attrs: { d: octagonBadgePath(47, 45, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M44.5 44 V42 C44.5 40.6 49.5 40.6 49.5 42 V44' }, role: 'inverseStroke' },
      { tag: 'rect', attrs: { x: 43, y: 44, width: 8, height: 6, rx: 1 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'marketing',
    index: 28,
    name: 'Marketing',
    category: 'Marketing & Growth',
    keywords: ['marketing', 'megaphone', 'promotion', 'campaign', 'ads'],
    fixSummary:
      'Constructed a clean geometric megaphone with cobalt bell rim, broadcast rays, and crisp dark cursor pointer.',
    primitives: [
      // Handle
      { tag: 'path', attrs: { d: 'M18 35 L21 47 H25.5 L23 35 Z' }, role: 'surface' },
      // Megaphone cone
      { tag: 'path', attrs: { d: 'M11 27 H21 L38 16 V41 L21 34 H11 Z' }, role: 'mutedSurface' },
      { tag: 'ellipse', attrs: { cx: 39.5, cy: 28.5, rx: 2.8, ry: 12.5 }, role: 'blueAccent' },
      // Broadcast rays
      { tag: 'line', attrs: { x1: 46, y1: 21, x2: 52, y2: 17 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47, y1: 28.5, x2: 54, y2: 28.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 46, y1: 36, x2: 52, y2: 40 }, role: 'blueStroke' },
      // Cursor arrow
      { tag: 'polygon', attrs: { points: '42,42 45,54 48,49.5 53,48' }, role: 'solid' },
    ],
  },
  {
    id: 'analytics',
    index: 29,
    name: 'Analytics',
    category: 'Marketing & Growth',
    keywords: ['analytics', 'metrics', 'kpi', 'tablet', 'dashboard'],
    fixSummary:
      'Framed inside a chamfered dashboard tablet with ice-blue top wash, cobalt pie slice, and overlapping magnifying glass.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 10, 34, 44, 6, 4, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 14, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 20, cy: 14, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 14, r: 1 }, role: 'solid' },
      // Pie + lines
      { tag: 'circle', attrs: { cx: 22, cy: 25, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 25 V19.5 A5.5 5.5 0 0 1 27.5 25 Z' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 31, y1: 22, x2: 41, y2: 22 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 31, y1: 26.5, x2: 39, y2: 26.5 }, role: 'stroke' },
      // Bottom left bar chart
      { tag: 'rect', attrs: { x: 17, y: 41, width: 3.5, height: 7, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 22, y: 38, width: 3.5, height: 10, rx: 0.6 }, role: 'surface' },
      // Magnifying glass bottom-right
      { tag: 'path', attrs: { d: 'M46 47 L54 55' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 40, r: 10.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 39, width: 2.8, height: 6, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 39, y: 36, width: 2.8, height: 9, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 43, y: 38, width: 2.8, height: 7, rx: 0.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'support',
    index: 30,
    name: 'Support',
    category: 'Team & Culture',
    keywords: ['support', 'customer care', 'headset', 'help', 'agent'],
    fixSummary:
      'Paired a crisp headset agent silhouette with a chamfered cobalt-heart speech callout.',
    primitives: [
      // Agent torso & head
      { tag: 'path', attrs: { d: 'M12 52 C12 43 17 40 24 40 C31 40 36 43 36 52 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 24, cy: 29, r: 7.5 }, role: 'surface' },
      // Headset band + earcups + mic
      { tag: 'path', attrs: { d: 'M15.5 29 C15.5 21 32.5 21 32.5 29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 13.5, y: 26, width: 3.5, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 31, y: 26, width: 3.5, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32.5 33 C32.5 36.5 29 37.5 26 37.5' }, role: 'blueStroke' },
      // Chamfered speech bubble
      { tag: 'path', attrs: { d: chamferRectPath(35, 13, 19, 17, 4, 0, 2) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '38,30 35,34.5 42,30' }, role: 'surface' },
      // Heart inside bubble
      {
        tag: 'path',
        attrs: { d: 'M44.5 26 C44.5 26 39.5 23 39.5 19.5 C39.5 17.8 41 16.5 42.7 16.5 C43.7 16.5 44.5 17.2 44.5 17.8 C44.5 17.2 45.3 16.5 46.3 16.5 C48 16.5 49.5 17.8 49.5 19.5 C49.5 23 44.5 26 44.5 26 Z' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'patent',
    index: 31,
    name: 'Patent',
    category: 'Finance & Capital',
    keywords: ['patent', 'ip', 'intellectual property', 'certificate', 'seal'],
    fixSummary:
      'Redesigned as a chamfered IP certificate with ice-blue top wash, cobalt bulb emblem, signature rule, and solid cobalt octagonal seal.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 10, 34, 44, 6, 4, 2) }, role: 'headerWash' },
      // Lightbulb IP mark
      {
        tag: 'path',
        attrs: { d: 'M29 17 C33 17 35.5 20 35.5 23.5 C35.5 26 33.8 27.8 32.5 29.5 V32 H25.5 V29.5 C24.2 27.8 22.5 26 22.5 23.5 C22.5 20 25 17 29 17 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 26.5, y1: 35, x2: 31.5, y2: 35 }, role: 'stroke' },
      // Signature line
      { tag: 'path', attrs: { d: 'M17 44 C19 41 21 46 23 43 C25 41 26.5 44.5 29 43.5 L34 43.5' }, role: 'stroke' },
      // Ribbon tails & solid cobalt octagonal seal
      { tag: 'polygon', attrs: { points: '43,49 41,56 45,53.5 48,56 49,49' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: octagonBadgePath(46, 42, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 41 V39.3 C43.5 38 48.5 38 48.5 39.3 V41' }, role: 'inverseStroke' },
      { tag: 'rect', attrs: { x: 42.2, y: 41, width: 7.6, height: 5.5, rx: 1 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'exit-strategy',
    index: 32,
    name: 'Exit Strategy',
    category: 'Strategy & Vision',
    keywords: ['exit strategy', 'acquisition', 'ipo', 'payout', 'door'],
    fixSummary:
      'Refined doorway frame and angled door leaf alongside a bold cobalt exit arrow and clean banknote stack.',
    primitives: [
      // Door frame & angled door
      { tag: 'rect', attrs: { x: 13, y: 11, width: 22, height: 42, rx: 1.5 }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '13,11 29,15.5 29,52.5 13,53' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 26, cy: 33, r: 1.4 }, role: 'solid' },
      // Cobalt exit arrow
      {
        tag: 'polygon',
        attrs: { points: '31,29 44,29 44,24 54,32 44,40 44,35 31,35' },
        role: 'blueAccent',
      },
      // Banknote bottom-right
      { tag: 'rect', attrs: { x: 35, y: 43, width: 17, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 48, r: 2.3 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'remote-work',
    index: 33,
    name: 'Remote Work',
    category: 'Team & Culture',
    keywords: ['remote work', 'wfh', 'distributed', 'laptop', 'wifi'],
    fixSummary:
      'Unified a chamfered laptop displaying a cobalt home icon with a top-left globe and crisp cobalt Wi-Fi waves.',
    primitives: [
      // Chamfered laptop screen
      { tag: 'path', attrs: { d: chamferRectPath(15, 22, 36, 25, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M10 47 H56 L53 52 H13 Z' }, role: 'mutedSurface' },
      // Home emblem on screen
      { tag: 'polygon', attrs: { points: '33,28 24,35 26,35 26,43 40,43 40,35 42,35' }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 31, y: 37, width: 4, height: 6 }, role: 'surface' },
      // Top-left globe
      { tag: 'circle', attrs: { cx: 18, cy: 19, r: 9 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 18, cy: 19, rx: 4, ry: 9 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 19, x2: 27, y2: 19 }, role: 'stroke' },
      // Wi-Fi arcs top-right
      { tag: 'circle', attrs: { cx: 48, cy: 18, r: 1.5 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 14.5 A6.5 6.5 0 0 1 52.5 14.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M40.5 11.5 A11 11 0 0 1 55.5 11.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'metaverse-biz',
    index: 34,
    name: 'Metaverse Biz',
    category: 'Product & Tech',
    keywords: ['metaverse', 'vr', 'virtual reality', 'spatial', 'headset'],
    fixSummary:
      'Constructed a symmetric VR headset with cobalt-tinted visor and dashed spatial tracking arcs terminating in crisp corner nodes.',
    primitives: [
      // Spatial tracking dashed arcs
      { tag: 'path', attrs: { d: 'M16 15 C22 10 42 10 48 15', 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: 'M16 49 C22 54 42 54 48 49', 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 17, x2: 14, y2: 26, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 17, x2: 50, y2: 26, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 38, x2: 14, y2: 47, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 38, x2: 50, y2: 47, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      // Corner nodes
      { tag: 'circle', attrs: { cx: 14, cy: 15, r: 2.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 50, cy: 15, r: 2.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 14, cy: 49, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 49, r: 2.2 }, role: 'surface' },
      // VR headset
      { tag: 'rect', attrs: { x: 11, y: 28, width: 4, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 28, width: 4, height: 8, rx: 1.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M15 26 C15 23.5 17 22 19.5 22 H44.5 C47 22 49 23.5 49 26 V38 C49 40.5 47 42 44.5 42 H36.5 L34 39 H30 L27.5 42 H19.5 C17 42 15 40.5 15 38 Z' },
        role: 'mutedSurface',
      },
      { tag: 'rect', attrs: { x: 19, y: 26, width: 26, height: 9, rx: 3 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'smart-contracts',
    index: 35,
    name: 'Smart Contracts',
    category: 'Finance & Capital',
    keywords: ['smart contracts', 'agreement', 'blockchain', 'lock', 'signature'],
    fixSummary:
      'Built on the chamfered document frame with ice-blue top wash, cobalt chain-link icon, signature wave, and solid cobalt octagonal padlock badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 10, 34, 44, 6, 4, 2) }, role: 'headerWash' },
      // Chain link emblem
      { tag: 'rect', attrs: { x: 20, y: 17, width: 10, height: 5, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 27, y: 17, width: 10, height: 5, rx: 2.5 }, role: 'blueAccent' },
      // Contract lines + signature
      { tag: 'line', attrs: { x1: 18, y1: 28, x2: 39, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 34, x2: 35, y2: 34 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 44 C20 41 22 46 24 43 C26 41 27.5 44.5 30 43.5 L35 43.5' }, role: 'blueStroke' },
      // Solid cobalt octagonal padlock badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 42, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 41 V39.3 C43.5 38 48.5 38 48.5 39.3 V41' }, role: 'inverseStroke' },
      { tag: 'rect', attrs: { x: 42.2, y: 41, width: 7.6, height: 5.5, rx: 1 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'venture-capital',
    index: 36,
    name: 'Venture Capital',
    category: 'Finance & Capital',
    keywords: ['venture capital', 'vc', 'treasure chest', 'funding', 'seed'],
    fixSummary:
      'Constructed a compact domed VC chest with cobalt lock clasp and sprouting twin leaves growing upward.',
    primitives: [
      // Sprouting stem & leaves
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 27 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 23 C25 23 22 19 22 15 C26.5 15 30.5 18 32 23 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 23 C39 23 42 19 42 15 C37.5 15 33.5 18 32 23 Z' }, role: 'blueAccent' },
      // Chest lid & base
      { tag: 'path', attrs: { d: 'M16 34 C16 28.5 21 26 32 26 C43 26 48 28.5 48 34 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 34, width: 32, height: 18, rx: 2 }, role: 'mutedSurface' },
      // Chest straps & lock clasp
      { tag: 'line', attrs: { x1: 23, y1: 27, x2: 23, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 27, x2: 41, y2: 52 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 29, y: 32, width: 6, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 35.5, r: 1 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'bootstrapping',
    index: 37,
    name: 'Bootstrapping',
    category: 'Launch & Operations',
    keywords: ['bootstrapping', 'self-funded', 'boot', 'resilience', 'sprout'],
    fixSummary:
      'Refined work boot silhouette with cobalt ankle strap/buckles and sprouting seedling growing beside the toe.',
    primitives: [
      // Boot upper
      {
        tag: 'path',
        attrs: { d: 'M16 14 H30 V33 L43 37 C46.5 38 48 41 48 45 H15 V15 Z' },
        role: 'mutedSurface',
      },
      // Boot lugged sole
      { tag: 'rect', attrs: { x: 14, y: 45, width: 35, height: 5, rx: 1.5 }, role: 'surface' },
      // Ankle strap & eyelets
      { tag: 'rect', attrs: { x: 15, y: 21, width: 16, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 27, y1: 29, x2: 31, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 33, x2: 31, y2: 33 }, role: 'stroke' },
      // Sprouting seedling right
      { tag: 'line', attrs: { x1: 49, y1: 31, x2: 49, y2: 45 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 36 C44 36 42 33 42 30 C45.5 30 48 32 49 36 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M49 34 C53.5 34 55.5 31 55.5 28 C52 28 50 30 49 34 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'fintech',
    index: 38,
    name: 'Fintech',
    category: 'Finance & Capital',
    keywords: ['fintech', 'mobile banking', 'payments', 'transfer', 'bank'],
    fixSummary:
      'Framed inside a chamfered smartphone with ice-blue top wash, central cobalt coin medallion, bidirectional transfer arrows, and bank badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(20, 10, 24, 44, 5, 4, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 28, y1: 14, x2: 36, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 49, x2: 36, y2: 49 }, role: 'stroke' },
      // Central coin on phone
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 6.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 28.5 V35.5 M34 30 C33.5 29.2 30.2 29.2 30.2 30.7 C30.2 32 34 32 34 33.3 C34 34.8 30.2 34.8 29.8 34' }, role: 'blueStroke' },
      // Transfer arrows
      { tag: 'line', attrs: { x1: 39, y1: 21, x2: 52, y2: 21 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '48.5,17.5 52.5,21 48.5,24.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 25, y1: 43, x2: 12, y2: 43 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '15.5,39.5 11.5,43 15.5,46.5' }, role: 'blueStroke' },
      // Left coin node
      { tag: 'circle', attrs: { cx: 15, cy: 30, r: 6 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M15 27.5 V32.5 M16.5 28.5 C16 28 13.8 28 13.8 29.2 C13.8 30 16.5 30 16.5 31 C16.5 32 13.8 32 13.5 31.5' }, role: 'stroke' },
      // Right bank icon
      { tag: 'circle', attrs: { cx: 49, cy: 34, r: 6 }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '49,30.2 45,32.5 53,32.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 32.5, x2: 46.5, y2: 36.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 32.5, x2: 49, y2: 36.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51.5, y1: 32.5, x2: 51.5, y2: 36.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 36.8, x2: 53, y2: 36.8 }, role: 'stroke' },
    ],
  },
  {
    id: 'automation',
    index: 39,
    name: 'Automation',
    category: 'Product & Tech',
    keywords: ['automation', 'robotics', 'workflow', 'ai', 'gear'],
    fixSummary:
      'Combined an articulated robotic arm with cobalt pivot joints operating over a chamfered workflow card and symmetric gear.',
    primitives: [
      // Chamfered workflow card
      { tag: 'path', attrs: { d: chamferRectPath(25, 27, 28, 24, 5, 3, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 29, cy: 31, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35, cy: 31, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 29, y: 36, width: 12, height: 4, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 29, y1: 44, x2: 37, y2: 44 }, role: 'stroke' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(46, 46, 7.2, 5.1, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 46, cy: 46, r: 2.3 }, role: 'surface' },
      // Robotic arm base & segments
      { tag: 'path', attrs: { d: 'M10 51 H24 L22 46 H12 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 16, y1: 46, x2: 14, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 27, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 15, x2: 41, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 30, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 27, cy: 15, r: 3.2 }, role: 'blueAccent' },
      // Gripper claw
      { tag: 'path', attrs: { d: 'M41 19 V23 M38 25 L41 23 L44 25 V28 M38 25 V28' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'vision-2027',
    index: 40,
    name: 'Vision 2027',
    category: 'Strategy & Vision',
    keywords: ['vision 2027', 'forecast', 'binoculars', 'future', 'roadmap'],
    fixSummary:
      'Constructed pure geometric "2027" vector numerals ("20" in cobalt, "27" in ink, mirroring the reference 2027-Calendar) with 4-point sparkles above sleek dual binoculars.',
    primitives: [
      // Geometric vector "2027" ("20" cobalt, "27" dark ink)
      { tag: 'path', attrs: { d: 'M19 13 C19 11.2 22.8 11.2 22.8 13.5 C22.8 15.5 19 17.5 19 19.5 H23' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 26, y: 11.5, width: 4, height: 8, rx: 2 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M33 13 C33 11.2 36.8 11.2 36.8 13.5 C36.8 15.5 33 17.5 33 19.5 H37' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,11.5 44.5,11.5 41.5,19.5' }, role: 'stroke' },
      // Sparkles
      { tag: 'path', attrs: { d: sparklePath(13, 19, 3.5) }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(51, 19, 3.5) }, role: 'blueAccent' },
      // Binoculars bridge & barrels
      { tag: 'rect', attrs: { x: 25, y: 27, width: 14, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17 26 H26 L28 43 H12 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M38 26 H47 L52 43 H36 Z' }, role: 'mutedSurface' },
      // Objective lenses
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 9 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M17.5 42 A3.5 3.5 0 0 1 21 40.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 9 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M41.5 42 A3.5 3.5 0 0 1 45 40.5' }, role: 'blueStroke' },
    ],
  },
];
