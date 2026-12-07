import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath, sparklePath } from './svgGeometry';

export const PM_WORKFLOW_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'pm-backlog',
    index: 21,
    name: 'Backlog',
    category: 'Execution & Tracking',
    keywords: ['backlog', 'queue', 'tasks', 'priority', 'lock'],
    fixSummary:
      'Unified stacked priority queue items connected to chamfered clock/chart cards and a solid cobalt octagonal padlock badge.',
    primitives: [
      // Stacked backlog items left
      { tag: 'rect', attrs: { x: 11, y: 20, width: 20, height: 6.5, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 11, y: 29.5, width: 20, height: 6.5, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 11, y: 39, width: 20, height: 6.5, rx: 1.5 }, role: 'surface' },
      // Connector tree
      { tag: 'polyline', attrs: { points: '21,20 21,15 38,15' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '31,32.5 35,32.5 35,28 38,28' }, role: 'blueStroke' },
      // Top-right clock tile
      { tag: 'path', attrs: { d: chamferRectPath(39, 10, 14, 11, 3, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 46, cy: 15.5, r: 3.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '46,13.8 46,15.5 47.5,16.5' }, role: 'blueStroke' },
      // Middle-right trend tile
      { tag: 'path', attrs: { d: chamferRectPath(39, 24, 14, 11, 3, 0, 1.5) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '42,31 45,28.5 47.5,30 50,27' }, role: 'blueStroke' },
      // Solid cobalt octagonal padlock badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 45, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 44 V42.2 C43.5 40.8 48.5 40.8 48.5 42.2 V44' }, role: 'inverseStroke' },
      { tag: 'rect', attrs: { x: 42.2, y: 44, width: 7.6, height: 5.5, rx: 1 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pm-data-analytics',
    index: 22,
    name: 'Data Analytics',
    category: 'Reports & Metrics',
    keywords: ['data analytics', 'metrics', 'bi', 'bars', 'gear'],
    fixSummary:
      'Framed inside a chamfered 3-dot analytics window with overlapping precision gears and cobalt lens inspection bars.',
    primitives: [
      // Background gears
      { tag: 'path', attrs: { d: gearPath(46, 23, 8.5, 6.2, 8) }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: gearPath(18, 44, 7.5, 5.4, 8) }, role: 'mutedSurface' },
      // Chamfered dashboard window
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 33, 25, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 14, y: 26, width: 3.5, height: 7, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19.5, y: 22, width: 3.5, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 25, y: 24, width: 3.5, height: 9, rx: 0.6 }, role: 'surface' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 45, y1: 46, x2: 53, y2: 54 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 40, r: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34.5, y: 39, width: 2.5, height: 5.5, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38.2, y: 35.5, width: 2.5, height: 9, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 42, y: 37.5, width: 2.5, height: 7, rx: 0.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pm-conflict-resolution',
    index: 23,
    name: 'Conflict Resolution',
    category: 'Meetings & Alignment',
    keywords: ['conflict resolution', 'negotiation', 'handshake', 'dialogue', 'agreement'],
    fixSummary:
      'Balanced dual chamfered dialogue callouts and a cobalt resolution gear above a clean geometric handshake clasp.',
    primitives: [
      // Left & right speech bubbles
      { tag: 'path', attrs: { d: chamferRectPath(11, 11, 21, 13, 3.5, 0, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 15, y1: 16, x2: 28, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 19.5, x2: 24, y2: 19.5 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(24, 18, 17, 11, 3, 0, 2) }, role: 'blueAccent' },
      // Resolution gear top-right
      { tag: 'path', attrs: { d: gearPath(47, 19, 6.5, 4.6, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 47, cy: 19, r: 2 }, role: 'surface' },
      // Handshake clasp bottom
      { tag: 'path', attrs: { d: 'M11 36 L20 33 L32 41 L24 49 L14 43 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M53 36 L44 33 L32 41 L40 49 L50 43 Z' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 27, y: 40, width: 10, height: 6, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 30, y1: 43, x2: 34, y2: 43 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-automation',
    index: 24,
    name: 'Automation',
    category: 'Execution & Tracking',
    keywords: ['automation', 'robotics', 'workflow', 'lightning', 'gear'],
    fixSummary:
      'Constructed an articulated robotic arm with cobalt joints driving an interlocking workflow gear beside a cobalt lightning spark.',
    primitives: [
      // Lightning top-right
      { tag: 'polygon', attrs: { points: '48,10 43,19 47.5,19 45.5,26 53,16.5 48.5,16.5' }, role: 'blueAccent' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(42, 43, 10, 7.2, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 42, cy: 43, r: 3.5 }, role: 'surface' },
      // Robotic arm base + segments
      { tag: 'path', attrs: { d: 'M10 51 H28 L25 45 H13 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 18, y1: 45, x2: 15, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 29, x2: 27, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 16, x2: 39, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 29, r: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 27, cy: 16, r: 3 }, role: 'blueAccent' },
      // Gripper claw
      { tag: 'path', attrs: { d: 'M39 22 L42 25 M37 28 L42 25 L45 29' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-scope-creep',
    index: 25,
    name: 'Scope Creep',
    category: 'Budget, Risk & QA',
    keywords: ['scope creep', 'overload', 'expansion', 'balloon', 'stress'],
    fixSummary:
      'Balanced overwhelmed team member with clean cobalt stress sparks alongside a left request callout and expanding cobalt balloon.',
    primitives: [
      // Speech bubble left
      { tag: 'path', attrs: { d: chamferRectPath(10, 17, 13, 10, 3, 0, 2) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '17,27 19,31 21,27' }, role: 'surface' },
      // Expanding balloon right
      { tag: 'ellipse', attrs: { cx: 47, cy: 24, rx: 7.5, ry: 9.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M45 19 C47.5 19 49.5 20.5 49.5 23' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M47 33.5 C46 39 48 44 45 49' }, role: 'stroke' },
      // Stress sparks
      { tag: 'polyline', attrs: { points: '25,15 27,18 25,21' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '35,15 33,18 35,21' }, role: 'blueStroke' },
      // Overwhelmed person center
      { tag: 'circle', attrs: { cx: 30, cy: 30, r: 6 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 51 V44 C20 40 24 38.5 30 38.5 C36 38.5 40 40 40 44 V51 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M21 43 L19 32 L24 30 M39 43 L41 32 L36 30' }, role: 'stroke' },
    ],
  },
  {
    id: 'pm-performance-kpi',
    index: 26,
    name: 'Performance KPI',
    category: 'Reports & Metrics',
    keywords: ['performance kpi', 'metrics', 'trophy', 'growth', 'dashboard'],
    fixSummary:
      'Framed inside a chamfered 3-dot KPI window with rising cobalt bars beside a clean award trophy.',
    primitives: [
      // Chamfered KPI window
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 32, 27, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 14, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 14, y: 28, width: 4, height: 6, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 20, y: 24, width: 4, height: 10, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 26, y: 20, width: 4, height: 14, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '13,25 22,19 34,17' }, role: 'blueStroke' },
      // Growth arrow bottom-left
      { tag: 'polyline', attrs: { points: '13,49 20,43 24,46 31,40' }, role: 'blueStroke' },
      // Trophy right
      { tag: 'path', attrs: { d: 'M36 27 H51 V33 C51 37.5 47.5 41 43.5 41 C39.5 41 36 37.5 36 33 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M36 29 H33 C33 33 34.5 35 36 35 M51 29 H54 C54 33 52.5 35 51 35' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43.5, y1: 41, x2: 43.5, y2: 47 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37.5, y: 47, width: 12, height: 4, rx: 1 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pm-critical-path',
    index: 27,
    name: 'Critical Path',
    category: 'Ideation & Planning',
    keywords: ['critical path', 'dependencies', 'network', 'target', 'nodes'],
    fixSummary:
      'Constructed a clean dependency network with highlighted cobalt critical path edges feeding into a concentric target node.',
    primitives: [
      // Secondary muted branches
      { tag: 'line', attrs: { x1: 14, y1: 16, x2: 24, y2: 25 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 26, y2: 44 }, role: 'mutedStroke' },
      // Critical path highlighted edges
      { tag: 'polyline', attrs: { points: '14,29 24,25 32,33 44,17' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 26, y1: 44, x2: 44, y2: 17 }, role: 'stroke' },
      // Nodes
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 29, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 14, cy: 40, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 25, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 26, cy: 44, r: 3 }, role: 'surface' },
      // End milestone node top-right
      { tag: 'circle', attrs: { cx: 44, cy: 17, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44, cy: 17, r: 2.3 }, role: 'blueSolid' },
      // Target bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 4.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 45, cy: 44, r: 1.8 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pm-deployment',
    index: 28,
    name: 'Deployment',
    category: 'Execution & Tracking',
    keywords: ['deployment', 'release', 'launch', 'laptop', 'rocket'],
    fixSummary:
      'Framed inside a chamfered deployment screen with ice-blue top wash, cobalt launch rocket, and clean cloud/circuit nodes.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 18, 40, 27, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M8 45 H56 L53 50 H11 Z' }, role: 'mutedSurface' },
      // Exhaust cloud
      { tag: 'path', attrs: { d: 'M21 44 C21 40.5 24 38.5 27 39.5 C28.5 37 35.5 37 37 39.5 C40 38.5 43 40.5 43 44 Z' }, role: 'blueAccent' },
      // Rocket
      { tag: 'path', attrs: { d: 'M26 29 L21 34 L26 35 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M38 29 L43 34 L38 35 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 10 C37.5 15 38.5 23 36.5 34 H27.5 C25.5 23 26.5 15 32 10 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 22, r: 2.5 }, role: 'surface' },
      // Cloud/circuit accent right
      { tag: 'path', attrs: { d: 'M43 17 C40.5 17 39 15.5 39 13.8 C39 12 40.5 10.8 42.5 10.8 C43.5 9 47.5 9 48.5 11.2 C50.5 11.5 51.5 13 51.5 14.5 C51.5 16 50 17 48.5 17 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '48,17 48,24 54,24' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 54, cy: 24, r: 1.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pm-system-integration',
    index: 29,
    name: 'System Integration',
    category: 'Execution & Tracking',
    keywords: ['system integration', 'api', 'puzzle', 'gear', 'link'],
    fixSummary:
      'Joined interlocking cobalt and slate puzzle modules with a chamfered API link window and symmetric precision gear.',
    primitives: [
      // Top-right chamfered link browser
      { tag: 'path', attrs: { d: chamferRectPath(26, 11, 27, 21, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 30, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 33.5, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 32, y: 20, width: 9, height: 4.5, rx: 2.2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 20, width: 9, height: 4.5, rx: 2.2 }, role: 'blueAccent' },
      // Left puzzle pieces
      { tag: 'path', attrs: { d: 'M11 25 H22 V38 H11 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M11 38 H22 V49 H11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 38 H33 V49 H22 Z' }, role: 'blueAccent' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(45, 43, 8.5, 6.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'pm-knowledge-base',
    index: 30,
    name: 'Knowledge Base',
    category: 'Reports & Metrics',
    keywords: ['knowledge base', 'docs', 'wiki', 'book', 'cloud'],
    fixSummary:
      'Constructed a clean open wiki book beneath an ice-blue cloud canopy with circuit node leads and cobalt search lens.',
    primitives: [
      // Cloud canopy
      {
        tag: 'path',
        attrs: { d: 'M17 26 C13 26 11 23 11 19.5 C11 16 14 13.5 18 13.5 C20 9.5 25.5 8 32 8 C38.5 8 44 9.5 46 13.5 C50 13.5 53 16 53 19.5 C53 23 51 26 47 26 Z' },
        role: 'headerWash',
      },
      // Circuit leads left & right
      { tag: 'line', attrs: { x1: 11, y1: 33, x2: 18, y2: 33 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 11, y1: 40, x2: 18, y2: 40 }, role: 'mutedStroke' },
      { tag: 'circle', attrs: { cx: 11, cy: 33, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 11, cy: 40, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 33, x2: 53, y2: 33 }, role: 'mutedStroke' },
      { tag: 'circle', attrs: { cx: 53, cy: 33, r: 1.5 }, role: 'blueSolid' },
      // Open book
      { tag: 'path', attrs: { d: 'M17 25 L32 28 V49 L17 46 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M47 25 L32 28 V49 L47 46 Z' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 21, y1: 32, x2: 28, y2: 33.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 38, x2: 28, y2: 39.5 }, role: 'stroke' },
      // Search lens bottom-right
      { tag: 'line', attrs: { x1: 49, y1: 47, x2: 54, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 5.5 }, role: 'surface' },
    ],
  },
  {
    id: 'pm-retrospective',
    index: 31,
    name: 'Retrospective',
    category: 'Meetings & Alignment',
    keywords: ['retrospective', 'review', 'lessons learned', 'reflection', 'sprint'],
    fixSummary:
      'Framed a thoughtful reviewer beside a chamfered sprint review board with backward loop arrows and cobalt pie chart.',
    primitives: [
      // Chamfered review board
      { tag: 'path', attrs: { d: chamferRectPath(25, 13, 28, 25, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 46, cy: 23, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M46 23 V18.5 A4.5 4.5 0 0 1 50.5 23 Z' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 29, y1: 21, x2: 38, y2: 21 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 29, y1: 26, x2: 38, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
      // Backward loop arrows
      { tag: 'path', attrs: { d: 'M24 14 H14' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '17,11 13.5,14 17,17' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M36 48 C36 44 33 42 30 42' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '32.5,39.5 29.5,42 32.5,44.5' }, role: 'blueStroke' },
      // Reviewer left
      { tag: 'circle', attrs: { cx: 18, cy: 29, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 51 V44 C10 40 13.5 38.5 18 38.5 C22.5 38.5 26 40 26 44 V51 Z' }, role: 'mutedSurface' },
      // Mini bars bottom-right
      { tag: 'rect', attrs: { x: 42, y: 45, width: 3, height: 6, rx: 0.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 46.5, y: 42, width: 3, height: 9, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 51, y: 44, width: 3, height: 7, rx: 0.5 }, role: 'surface' },
    ],
  },
  {
    id: 'pm-task-completed',
    index: 32,
    name: 'Task Completed',
    category: 'Execution & Tracking',
    keywords: ['task completed', 'done', 'checked', 'verified', 'award'],
    fixSummary:
      'Styled with chamfered clipboard, cobalt check mark, 4-point sparkles, and solid cobalt octagonal award seal.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(13, 14, 30, 38, 5, 4, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 22, y: 10.5, width: 12, height: 5, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 19, y: 22, width: 16, height: 14, rx: 2 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '23,29 26,32 32,26' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 19, y1: 42, x2: 33, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 46.5, x2: 29, y2: 46.5 }, role: 'stroke' },
      // Sparkles top-right
      { tag: 'path', attrs: { d: sparklePath(50, 14, 3.2) }, role: 'blueAccent' },
      // Ribbon + solid cobalt octagonal seal
      { tag: 'polygon', attrs: { points: '42,48 40,55 44,53 47,55 48,48' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: octagonBadgePath(45, 41, 8.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '41.5,41.2 44,43.8 49,38.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pm-client-approval',
    index: 33,
    name: 'Client Approval',
    category: 'Budget, Risk & QA',
    keywords: ['client approval', 'sign off', 'thumbs up', 'contract', 'verified'],
    fixSummary:
      'Replaced raster "Sign" handwriting with a clean geometric signature wave inside a chamfered approval document beside a cobalt thumbs-up.',
    primitives: [
      // Chamfered approval doc
      { tag: 'path', attrs: { d: chamferRectPath(24, 11, 28, 41, 6, 4, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 30, y1: 20, x2: 46, y2: 20 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 30, y1: 26, x2: 46, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 32, x2: 42, y2: 32 }, role: 'stroke' },
      // Clean signature wave
      { tag: 'path', attrs: { d: 'M30 43 C32 39.5 34.5 45 36.5 41.5 C38.5 39 40 43.5 42.5 42.5 L47 42.5' }, role: 'blueStroke' },
      // Thumbs-up hand left
      { tag: 'rect', attrs: { x: 9, y: 31, width: 6, height: 15, rx: 1.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M15 32 L21 24 C22.5 22 25.5 23 25 25.5 L23.5 31 H29.5 C31.5 31 32.5 33 31.5 35 L29.5 43.5 C29 45.5 27.5 46.5 25.5 46.5 H15 Z' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'pm-risk-mitigation',
    index: 34,
    name: 'Risk Mitigation',
    category: 'Budget, Risk & QA',
    keywords: ['risk mitigation', 'protection', 'umbrella', 'shield', 'gear'],
    fixSummary:
      'Constructed a symmetrical protective umbrella canopy shielding an operational gear and cobalt verified shield.',
    primitives: [
      // Umbrella canopy + handle
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 13 }, role: 'stroke' },
      {
        tag: 'path',
        attrs: { d: 'M10 27 C10 17.5 19.5 13 32 13 C44.5 13 54 17.5 54 27 C49.5 24.5 44.5 24.5 40 27 C36 24.5 28 24.5 24 27 C19.5 24.5 14.5 24.5 10 27 Z' },
        role: 'headerWash',
      },
      { tag: 'path', attrs: { d: 'M32 25 V48 C32 51.5 27 51.5 27 48' }, role: 'stroke' },
      // Gear bottom-left
      { tag: 'path', attrs: { d: gearPath(19, 41, 8.5, 6.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 19, cy: 41, r: 3 }, role: 'surface' },
      // Shield bottom-right
      { tag: 'path', attrs: { d: 'M45 31 L53 34.5 V42 C53 47.5 49.5 51 45 53 C40.5 51 37 47.5 37 42 V34.5 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '41.5,42 44,44.5 48.5,39.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-crisis-management',
    index: 35,
    name: 'Crisis Management',
    category: 'Budget, Risk & QA',
    keywords: ['crisis management', 'incident', 'response', 'alert', 'shield'],
    fixSummary:
      'Centered a composed incident commander flanked by a solid cobalt octagonal alert badge and protective check shield.',
    primitives: [
      // Stress arc left
      { tag: 'path', attrs: { d: 'M14 37 C10.5 34 10.5 28 15 26 C18 24.5 20 27 18.5 29.5' }, role: 'blueStroke' },
      // Incident manager center
      { tag: 'circle', attrs: { cx: 30, cy: 25, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 23 C24.5 18 35.5 18 36 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M19 51 V42 C19 37.5 23.5 35.5 30 35.5 C36.5 35.5 41 37.5 41 42 V51 Z' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '28,36 32,36 31,45 30,47 29,45' }, role: 'blueAccent' },
      // Solid cobalt octagonal alert badge top-right
      { tag: 'path', attrs: { d: octagonBadgePath(48, 17, 7.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 48, y1: 13.2, x2: 48, y2: 17.8 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 20.4, r: 0.9 }, role: 'inverseSolid' },
      // Protective shield bottom-right
      { tag: 'path', attrs: { d: 'M46 31 L53 34 V40.5 C53 45.5 50 48.5 46 50.5 C42 48.5 39 45.5 39 40.5 V34 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '43,40.5 45.2,42.7 49.2,38.2' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-time-tracking',
    index: 36,
    name: 'Time Tracking',
    category: 'Execution & Tracking',
    keywords: ['time tracking', 'stopwatch', 'timesheet', 'assignees', 'hours'],
    fixSummary:
      'Styled after the reference Timer icon with slate dial, cobalt quarter-pie timing sector, and linked team assignee nodes.',
    primitives: [
      // Crown & side button
      { tag: 'rect', attrs: { x: 21, y: 10, width: 7, height: 3.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24.5, y1: 13.5, x2: 24.5, y2: 17 }, role: 'stroke' },
      // Stopwatch face
      { tag: 'circle', attrs: { cx: 24.5, cy: 33, r: 15.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M24.5 33 V22.5 A10.5 10.5 0 0 1 35 33 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '24.5,24.5 24.5,33 30.5,30' }, role: 'blueStroke' },
      // Connector lines to assignee nodes
      { tag: 'polyline', attrs: { points: '37,22 41,17 44,17' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '40,35 43,35 43,46 44,46' }, role: 'blueStroke' },
      // Assignee node top-right
      { tag: 'circle', attrs: { cx: 49, cy: 17, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 15.5, r: 1.7 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 20.5 C46.6 18.8 51.4 18.8 52 20.5' }, role: 'stroke' },
      // Assignee node bottom-right
      { tag: 'circle', attrs: { cx: 49, cy: 46, r: 5.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 49, cy: 44.5, r: 1.7 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M46 49.5 C46.6 47.8 51.4 47.8 52 49.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-sprint-review',
    index: 37,
    name: 'Sprint Review',
    category: 'Meetings & Alignment',
    keywords: ['sprint review', 'demo', 'presentation', 'stakeholders', 'metrics'],
    fixSummary:
      'Constructed a chamfered demo chart screen with cobalt velocity bars presented to three symmetrical reviewers.',
    primitives: [
      // Chamfered demo screen
      { tag: 'path', attrs: { d: chamferRectPath(24, 11, 29, 20, 4.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 28, y: 24, width: 3.5, height: 4, rx: 0.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33.5, y: 21, width: 3.5, height: 7, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 39, y: 18, width: 3.5, height: 10, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 44.5, y: 16, width: 3.5, height: 12, rx: 0.5 }, role: 'blueAccent' },
      // Presenter left
      { tag: 'circle', attrs: { cx: 16, cy: 17, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 34 V26 C10 23.5 12.5 22 16 22 C18.5 22 20 22.5 22 24 L27 21' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11.5, y: 23, width: 8.5, height: 11, rx: 1 }, role: 'blueAccent' },
      // 3 seated reviewers bottom
      { tag: 'circle', attrs: { cx: 16, cy: 42, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10.5 52 C10.5 48 13 46.5 16 46.5 C19 46.5 21.5 48 21.5 52 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 42, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M26.5 52 C26.5 48 29 46.5 32 46.5 C35 46.5 37.5 48 37.5 52 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 48, cy: 42, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42.5 52 C42.5 48 45 46.5 48 46.5 C51 46.5 53.5 48 53.5 52 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pm-team-velocity',
    index: 38,
    name: 'Team Velocity',
    category: 'Reports & Metrics',
    keywords: ['team velocity', 'speedometer', 'throughput', 'agile', 'capacity'],
    fixSummary:
      'Combined two team collaborators behind a precision speedometer gauge featuring a cobalt performance arc and crisp needle.',
    primitives: [
      // Left teammate + laptop
      { tag: 'circle', attrs: { cx: 18, cy: 20, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 38 V32 C10 28 13.5 26.5 18 26.5 C22.5 26.5 26 28 26 32 V38' }, role: 'mutedSurface' },
      // Right teammate
      { tag: 'circle', attrs: { cx: 44, cy: 20, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 38 V32 C36 28 39.5 26.5 44 26.5 C48.5 26.5 52 28 52 32 V38' }, role: 'blueAccent' },
      // Speedometer gauge front-center
      { tag: 'circle', attrs: { cx: 32, cy: 40, r: 14 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 44 A11 11 0 1 1 42 44' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 41, x2: 38.5, y2: 33.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 41, r: 2.3 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pm-project-handoff',
    index: 39,
    name: 'Project Handoff',
    category: 'Execution & Tracking',
    keywords: ['project handoff', 'delivery', 'transition', 'box', 'folder'],
    fixSummary:
      'Structured dual handoff flow pairing a hand delivering a chamfered document with a deliverable package transitioning into a folder.',
    primitives: [
      // Top row: hand + arrow + chamfered doc
      { tag: 'rect', attrs: { x: 10, y: 15, width: 10, height: 5.5, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 19, y: 12, width: 3.5, height: 11, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 18, x2: 35, y2: 18 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29.5,14.5 26,18 29.5,21.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(39, 10, 14, 17, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 42.5, y1: 16.5, x2: 49.5, y2: 16.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 21, x2: 49.5, y2: 21 }, role: 'stroke' },
      // Bottom row: parcel box + arrow + folder
      { tag: 'rect', attrs: { x: 11, y: 36, width: 14, height: 14, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 4, height: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 43, x2: 36, y2: 43 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '32.5,39.5 36.5,43 32.5,46.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M39 36 H45 L47 38.5 H53 V50 H39 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pm-project-closure',
    index: 40,
    name: 'Project Closure',
    category: 'Reports & Metrics',
    keywords: ['project closure', 'completion', 'trophy', 'celebration', 'signoff'],
    fixSummary:
      'Unified central cobalt star trophy flanked by an award seal and bullseye target resting over a clean celebratory banner.',
    primitives: [
      // Left award seal
      { tag: 'polygon', attrs: { points: '14,35 12,42 15.5,40 18.5,42 18,35' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 16, cy: 29, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 16, cy: 29, r: 3.5 }, role: 'blueAccent' },
      // Right target
      { tag: 'circle', attrs: { cx: 48, cy: 29, r: 6.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 29, r: 3.2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 48, y1: 29, x2: 54, y2: 23 }, role: 'blueStroke' },
      // Center trophy
      { tag: 'path', attrs: { d: 'M24 14 H40 V23 C40 28 36.5 31.5 32 31.5 C27.5 31.5 24 28 24 23 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M24 16.5 H21 C21 21 22.5 23 24 23 M40 16.5 H43 C43 21 41.5 23 40 23' }, role: 'stroke' },
      {
        tag: 'polygon',
        attrs: { points: '32,17.5 33.4,20.3 36.5,20.7 34.2,22.9 34.8,26 32,24.5 29.2,26 29.8,22.9 27.5,20.7 30.6,20.3' },
        role: 'surface',
      },
      { tag: 'line', attrs: { x1: 32, y1: 31.5, x2: 32, y2: 39 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 39, width: 12, height: 3.5, rx: 1 }, role: 'mutedSurface' },
      // Celebratory ribbon banner bottom
      { tag: 'polygon', attrs: { points: '10,48 18,48 18,54 10,54 12.5,51' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '54,48 46,48 46,54 54,54 51.5,51' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 16, y: 45, width: 32, height: 6.5, rx: 1.5 }, role: 'headerWash' },
    ],
  },
];
