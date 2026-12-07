import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath, sparklePath } from './svgGeometry';

export const PM_WORKFLOW_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'pm-idea-generation',
    index: 1,
    name: 'Idea Generation',
    category: 'Ideation & Planning',
    keywords: ['idea generation', 'brainstorm', 'lightbulb', 'thinker', 'innovation'],
    fixSummary:
      'Redrawn in Chamfered Cobalt Duotone with clean thinker silhouette, cobalt-tinted lightbulb dome, and crisp circuit-node connectors.',
    primitives: [
      // Thinker bust
      { tag: 'path', attrs: { d: 'M10 53 C10 43.5 14.5 40 21 40 C27.5 40 31.5 43.5 31.5 53 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 21, cy: 29, r: 7 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 27 C14.5 21 27.5 21 28 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 40 L25 36 L26 39' }, role: 'stroke' },
      // Lightbulb top-right
      {
        tag: 'path',
        attrs: {
          d: 'M43 14 C47.5 14 50.5 17.2 50.5 21.2 C50.5 24 48.5 26 47 28 V31 H39 V28 C37.5 26 35.5 24 35.5 21.2 C35.5 17.2 38.5 14 43 14 Z',
        },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 40, y1: 34, x2: 46, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 9.5, x2: 43, y2: 11.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 15, x2: 35, y2: 16.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 53, y1: 15, x2: 51, y2: 16.5 }, role: 'blueStroke' },
      // Circuit node lines bottom-right
      { tag: 'polyline', attrs: { points: '43,36 43,43 52,43' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '39,36 39,49 34,49' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '47,36 47,49 52,49' }, role: 'mutedStroke' },
      { tag: 'circle', attrs: { cx: 53, cy: 43, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 33.5, cy: 49, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 52.5, cy: 49, r: 1.8 }, role: 'surface' },
    ],
  },
  {
    id: 'pm-kickoff-meeting',
    index: 2,
    name: 'Kickoff Meeting',
    category: 'Meetings & Alignment',
    keywords: ['kickoff meeting', 'briefing', 'presentation', 'team', 'conference'],
    fixSummary:
      'Framed presentation screen in chamfered ice-blue gradient wash with cobalt highlight chart and symmetrical seated meeting participants.',
    primitives: [
      // Wall presentation screen (chamfered)
      { tag: 'path', attrs: { d: chamferRectPath(19, 10, 26, 20, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 17, r: 2.2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M22 24 C22.5 21 28.5 21 29 24' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '32,23 36,19 39,21 42,16' }, role: 'blueStroke' },
      // Conference table
      { tag: 'rect', attrs: { x: 18, y: 38, width: 28, height: 3.5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 23, y1: 41.5, x2: 23, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41, y1: 41.5, x2: 41, y2: 53 }, role: 'stroke' },
      // Left participant
      { tag: 'circle', attrs: { cx: 14, cy: 30, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M9.5 52 V41 C9.5 38 11.5 36.5 14.5 36.5 H17.5 L20 40 L17 44 V52' }, role: 'mutedSurface' },
      // Right participant
      { tag: 'circle', attrs: { cx: 50, cy: 30, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M54.5 52 V41 C54.5 38 52.5 36.5 49.5 36.5 H46.5 L44 40 L47 44 V52' }, role: 'blueAccent' },
      // Center background participant
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M28 38 C28.5 36 35.5 36 36 38' }, role: 'stroke' },
    ],
  },
  {
    id: 'pm-task-delegation',
    index: 3,
    name: 'Task Delegation',
    category: 'Execution & Tracking',
    keywords: ['task delegation', 'handoff', 'assign', 'owner', 'document'],
    fixSummary:
      'Constructed two clean geometric hands passing a chamfered task card with cobalt highlight header and crisp task rules.',
    primitives: [
      // Upper left passing hand
      { tag: 'rect', attrs: { x: 9, y: 12, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M14.5 13 H24 C27 13 29 14.5 31 17 L34.5 21.5 L31 24 L25 20.5 H14.5 Z' },
        role: 'mutedSurface',
      },
      // Center chamfered task card
      { tag: 'path', attrs: { d: chamferRectPath(24, 21, 16, 22, 4, 2.5, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 27.5, y: 26, width: 9, height: 3, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 27.5, y1: 33, x2: 36.5, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 37.5, x2: 34.5, y2: 37.5 }, role: 'stroke' },
      // Lower right receiving hand
      { tag: 'rect', attrs: { x: 49.5, y: 42, width: 5.5, height: 9, rx: 1 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M49.5 43.5 H41 L32.5 47 C30.5 47.8 29 46.2 30.5 44.5 L37.5 40 H49.5 Z' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'pm-roadmap-2027',
    index: 4,
    name: 'Roadmap 2027',
    category: 'Ideation & Planning',
    keywords: ['roadmap', '2027', 'milestones', 'strategy', 'path'],
    fixSummary:
      'Constructed a smooth S-curve milestone ribbon with dashed cobalt centerline, crisp node pins, 4-point sparkles, and milestone flag.',
    primitives: [
      // S-curve outer road
      {
        tag: 'path',
        attrs: {
          d: 'M15 21 H42 C46.5 21 49.5 24 49.5 28.5 C49.5 33 46.5 36 42 36 H22 C17.5 36 14.5 39 14.5 43.5 C14.5 48 17.5 51 22 51 H49',
        },
        role: 'mutedSurface',
      },
      // Inner dashed cobalt centerline
      {
        tag: 'path',
        attrs: {
          d: 'M15 21 H42 C46.5 21 49.5 24 49.5 28.5 C49.5 33 46.5 36 42 36 H22 C17.5 36 14.5 39 14.5 43.5 C14.5 48 17.5 51 22 51 H49',
          'stroke-dasharray': '3 3',
        },
        role: 'blueStroke',
      },
      // Milestone nodes
      { tag: 'circle', attrs: { cx: 14, cy: 21, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 36, r: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 49, cy: 51, r: 3.5 }, role: 'blueSolid' },
      // Flag at top-right
      { tag: 'line', attrs: { x1: 45, y1: 10, x2: 45, y2: 21 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '45,10 54,12.5 51.5,14.5 54,17 45,17' }, role: 'blueAccent' },
      // Sparkles
      { tag: 'path', attrs: { d: sparklePath(28, 13, 3.8) }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(16, 12, 2.2) }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: sparklePath(53, 40, 2.5) }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-gantt-chart',
    index: 5,
    name: 'Gantt Chart',
    category: 'Ideation & Planning',
    keywords: ['gantt chart', 'schedule', 'timeline', 'dependencies', 'bars'],
    fixSummary:
      'Built on the chamfered table frame with ice-blue header wash, subtle column gridlines, and cobalt-highlighted cascading task bars.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 12, x2: 20, y2: 52 }, role: 'stroke' },
      // Subtle column gridlines
      { tag: 'line', attrs: { x1: 28.5, y1: 12, x2: 28.5, y2: 52 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 37, y1: 12, x2: 37, y2: 52 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 12, x2: 45.5, y2: 52 }, role: 'mutedStroke' },
      // Left task labels
      { tag: 'line', attrs: { x1: 13.5, y1: 26, x2: 17, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 33, x2: 17, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 40, x2: 17, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 47, x2: 17, y2: 47 }, role: 'stroke' },
      // Cascading Gantt bars + step connectors
      { tag: 'rect', attrs: { x: 22, y: 23.5, width: 11, height: 4.5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 28.5, y: 30.5, width: 13, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 35, y: 37.5, width: 11, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 44.5, width: 10, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '33,26 35,26 35,30.5' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,33 43,33 43,37.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-sprint-planning',
    index: 6,
    name: 'Sprint Planning',
    category: 'Ideation & Planning',
    keywords: ['sprint planning', 'calendar', 'schedule', 'agile', 'deadline'],
    fixSummary:
      'Styled directly from the reference calendar icons with chamfered ice-blue top header, cobalt active sprint blocks, and octagonal clock badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 38, 36, 6, 4, 2.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 22, x2: 49, y2: 22 }, role: 'stroke' },
      // Calendar rings
      { tag: 'line', attrs: { x1: 18, y1: 10.5, x2: 18, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 10.5, x2: 26, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 10.5, x2: 34, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 10.5, x2: 42, y2: 16 }, role: 'stroke' },
      // Sprint blocks
      { tag: 'rect', attrs: { x: 16, y: 26, width: 11, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 30, y: 26, width: 13, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 33.5, width: 14, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 33.5, width: 10, height: 4.5, rx: 1 }, role: 'blueAccent' },
      // Forward sprint arrow
      { tag: 'line', attrs: { x1: 16, y1: 43.5, x2: 35, y2: 43.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '31.5,40.5 35.5,43.5 31.5,46.5' }, role: 'blueStroke' },
      // Solid cobalt octagonal clock badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 45, 9) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '46,40.5 46,45 49.5,46.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pm-ai-assistant',
    index: 7,
    name: 'AI Assistant',
    category: 'Execution & Tracking',
    keywords: ['ai assistant', 'robot', 'copilot', 'brain', 'automation'],
    fixSummary:
      'Combined a clean geometric robot assistant with cobalt chest core, human collaborator, and neural brain node overhead.',
    primitives: [
      // Neural brain emblem top-center
      {
        tag: 'path',
        attrs: { d: 'M36 10 C31 10 29 13.5 30 16.5 C28 18 28.5 21 31 22 C32.5 24 36.5 24 38 22 C40.5 22 42.5 19.5 41.5 16.5 C42.5 13 39.5 10 36 10 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 35.5, y1: 11, x2: 35.5, y2: 22.5 }, role: 'blueStroke' },
      // Robot left
      { tag: 'line', attrs: { x1: 19, y1: 12, x2: 19, y2: 16 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 19, cy: 11, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 13, y: 16, width: 12, height: 10, rx: 3 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 17, cy: 20.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 21, cy: 20.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M12 31 C12 28.5 14 27.5 19 27.5 C24 27.5 26 28.5 26 31 V49 H12 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 15.5, y: 33, width: 7, height: 6, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 26, y1: 35, x2: 35, y2: 37 }, role: 'stroke' },
      // Human collaborator right
      { tag: 'circle', attrs: { cx: 45, cy: 31, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 29 C40.5 24.5 49.5 24.5 50 29' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 51 V44 C36 40 39.5 38.5 45 38.5 C50.5 38.5 54 40 54 44 V51 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pm-collaboration',
    index: 8,
    name: 'Collaboration',
    category: 'Meetings & Alignment',
    keywords: ['collaboration', 'teamwork', 'high five', 'puzzle', 'synergy'],
    fixSummary:
      'Constructed two symmetrical teammates giving a high-five below interlocking cobalt and slate puzzle pieces.',
    primitives: [
      // Overhead puzzle pieces
      { tag: 'path', attrs: { d: 'M20 11 H31 V15 C33.5 15 33.5 19 31 19 V23 H20 V11 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M33 11 H44 V23 H33 V19 C35.5 19 35.5 15 33 15 V11 Z' }, role: 'blueAccent' },
      // High-five spark lines
      { tag: 'line', attrs: { x1: 32, y1: 26, x2: 32, y2: 29 }, role: 'blueStroke' },
      // Left person
      { tag: 'circle', attrs: { cx: 18, cy: 33, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 52 V43 C10 40 13 38.5 18 38.5 C21 38.5 23 39.5 25 41 L30 33 L32 34.5 L26 45 V52 Z' }, role: 'mutedSurface' },
      // Right person
      { tag: 'circle', attrs: { cx: 46, cy: 33, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M54 52 V43 C54 40 51 38.5 46 38.5 C43 38.5 41 39.5 39 41 L34 33 L32 34.5 L38 45 V52 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pm-budgeting',
    index: 9,
    name: 'Budgeting',
    category: 'Budget, Risk & QA',
    keywords: ['budgeting', 'finance', 'calculator', 'cost', 'forecast'],
    fixSummary:
      'Unified a chamfered budget sheet with pure vector "$" medallion, crisp calculator keypad, and ascending cobalt growth bars.',
    primitives: [
      // Background chamfered budget doc
      { tag: 'path', attrs: { d: chamferRectPath(19, 10, 27, 35, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 34, cy: 25, r: 5.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M34 21.8 V28.2 M35.8 23 C35.3 22.3 32.5 22.3 32.5 23.7 C32.5 25 35.8 25 35.8 26.3 C35.8 27.7 32.5 27.7 32.2 27' }, role: 'blueStroke' },
      // Calculator front-left
      { tag: 'rect', attrs: { x: 10, y: 24, width: 20, height: 27, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 27.5, width: 14, height: 5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 13, y: 35.5, width: 3.5, height: 3.5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 18.2, y: 35.5, width: 3.5, height: 3.5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 23.5, y: 35.5, width: 3.5, height: 3.5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 13, y: 41.5, width: 3.5, height: 3.5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 18.2, y: 41.5, width: 3.5, height: 3.5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 23.5, y: 41.5, width: 3.5, height: 6, rx: 0.6 }, role: 'blueAccent' },
      // Ascending bars & arrow right
      { tag: 'rect', attrs: { x: 34, y: 45, width: 4, height: 6, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 40, y: 41, width: 4, height: 10, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 46, y: 36, width: 4, height: 15, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '33,40 41,34 52,27' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '47.5,26.5 52.5,26.5 52,31.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-risk-assessment',
    index: 10,
    name: 'Risk Assessment',
    category: 'Budget, Risk & QA',
    keywords: ['risk assessment', 'shield', 'warning', 'alert', 'mitigation'],
    fixSummary:
      'Constructed a protective shield with crisp vector exclamation mark beside a chamfered risk trend card and warning triangle.',
    primitives: [
      // Shield left
      {
        tag: 'path',
        attrs: { d: 'M24 12 L37 16.5 V28 C37 36.5 31.5 42.5 24 46 C16.5 42.5 11 36.5 11 28 V16.5 Z' },
        role: 'mutedSurface',
      },
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 24, y2: 29.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 34, r: 1.4 }, role: 'solid' },
      // Warning triangle top-right
      { tag: 'polygon', attrs: { points: '45,11 37,26 53,26' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 45, y1: 16.5, x2: 45, y2: 21 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 23.3, r: 1 }, role: 'blueSolid' },
      // Trend card bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(28, 31, 24, 20, 4, 2.5, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 32, y: 43, width: 3.5, height: 5, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 38, y: 40, width: 3.5, height: 8, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 44, y: 37, width: 3.5, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '31,40 38,36 47,34' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-milestone',
    index: 11,
    name: 'Milestone',
    category: 'Ideation & Planning',
    keywords: ['milestone', 'summit', 'flag', 'goal', 'achievement'],
    fixSummary:
      'Refined twin mountain peaks with clean snowline trails, cobalt summit flag, and 4-point peak star.',
    primitives: [
      // Left mountain
      { tag: 'polygon', attrs: { points: '10,51 24,23 38,51' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '24,23 19.5,32 23,30.5 25.5,32.5 28.5,32' }, role: 'surface' },
      // Right mountain
      { tag: 'polygon', attrs: { points: '28,51 40,28 54,51' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37 33.5 L40 28 L43.5 34' }, role: 'stroke' },
      // Summit flag left
      { tag: 'line', attrs: { x1: 24, y1: 11, x2: 24, y2: 23 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '24,11 33,13.5 30.5,15.5 33,18 24,18' }, role: 'blueAccent' },
      // Peak star right
      { tag: 'path', attrs: { d: sparklePath(44, 17, 5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 38, y1: 23, x2: 40, y2: 21 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 23, x2: 48, y2: 21 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-remote-work',
    index: 12,
    name: 'Remote Work',
    category: 'Meetings & Alignment',
    keywords: ['remote work', 'home office', 'laptop', 'globe', 'wifi'],
    fixSummary:
      'Constructed a geometric home office beside a chamfered laptop with cobalt Wi-Fi signals and clean globe sphere.',
    primitives: [
      // House left
      { tag: 'polygon', attrs: { points: '22,17 9,28 12,28 12,50 32,50 32,28 35,28' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 18, y: 28, width: 8, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 38, width: 7, height: 12, rx: 1 }, role: 'mutedSurface' },
      // Chamfered laptop overlapping bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(28, 32, 24, 15, 4, 0, 1.5) }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 39.5, r: 2.2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M25 47 H55 L53 51 H27 Z' }, role: 'mutedSurface' },
      // Globe top-right + Wi-Fi arcs
      { tag: 'circle', attrs: { cx: 45, cy: 17, r: 7 }, role: 'blueAccent' },
      { tag: 'ellipse', attrs: { cx: 45, cy: 17, rx: 3.2, ry: 7 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 17, x2: 52, y2: 17 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M37.5 28 A5.5 5.5 0 0 1 44.5 28' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-daily-standup',
    index: 13,
    name: 'Daily Standup',
    category: 'Meetings & Alignment',
    keywords: ['daily standup', 'scrum', 'huddle', 'timer', 'meeting'],
    fixSummary:
      'Symmetrized three huddle teammates around a central standup clock face with chamfered speech callouts overhead.',
    primitives: [
      // Top speech callouts
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 14, 10, 3, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 15, cy: 16, r: 0.9 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 19, cy: 16, r: 0.9 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: chamferRectPath(40, 11, 14, 10, 3, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 45, cy: 16, r: 0.9 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 49, cy: 16, r: 0.9 }, role: 'blueSolid' },
      // Back person
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 23 C27.5 20 36.5 20 37 23' }, role: 'stroke' },
      // Central standup clock
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 10 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M32 31 V24.5 A6.5 6.5 0 0 1 38.5 31 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '32,25 32,31 36.5,31' }, role: 'blueStroke' },
      // Left & right huddle participants + table ellipse
      { tag: 'ellipse', attrs: { cx: 32, cy: 48, rx: 16, ry: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 15, cy: 36, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10 49 C10 44 12.5 42 15 42 C17.5 42 20 44 20 49 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 49, cy: 36, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 49 C44 44 46.5 42 49 42 C51.5 42 54 44 54 49 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pm-file-sharing',
    index: 14,
    name: 'File Sharing',
    category: 'Execution & Tracking',
    keywords: ['file sharing', 'cloud', 'sync', 'documents', 'laptops'],
    fixSummary:
      'Constructed a clean cloud repository housing a chamfered document with cobalt sync arrows down to two workstations.',
    primitives: [
      // Cloud canopy
      {
        tag: 'path',
        attrs: {
          d: 'M18 32 C12.5 32 9 28.2 9 23.8 C9 19.8 12.2 16.5 16.5 16 C18.2 10.5 24.5 7 32 7 C40.5 7 47 11.8 47.8 18.2 C51.8 19 55 21.8 55 25.5 C55 29.2 51.5 32 46.8 32 Z',
        },
        role: 'headerWash',
      },
      // Chamfered file center
      { tag: 'path', attrs: { d: chamferRectPath(26, 17, 12, 16, 3.5, 0, 1.2) }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28.5, y1: 22.5, x2: 35.5, y2: 22.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28.5, y1: 26.5, x2: 35.5, y2: 26.5 }, role: 'stroke' },
      // Branching arrows
      { tag: 'path', attrs: { d: 'M24 31 C20 31 18 33 18 37' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '15.5,35 18,37.5 20.5,35' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M40 31 C44 31 46 33 46 37' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '43.5,35 46,37.5 48.5,35' }, role: 'blueStroke' },
      // Left & right laptops
      { tag: 'rect', attrs: { x: 11, y: 40, width: 14, height: 9, rx: 1.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M9 49 H27 L25.5 52 H10.5 Z' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 39, y: 40, width: 14, height: 9, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M37 49 H55 L53.5 52 H38.5 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pm-resource-allocation',
    index: 15,
    name: 'Resource Allocation',
    category: 'Execution & Tracking',
    keywords: ['resource allocation', 'workload', 'folders', 'capacity', 'puzzle'],
    fixSummary:
      'Paired a resource manager puzzle hub with crisp branching arrows feeding three chamfered project folders.',
    primitives: [
      // Manager + puzzle block left
      { tag: 'circle', attrs: { cx: 20, cy: 17, r: 4.5 }, role: 'surface' },
      {
        tag: 'path',
        attrs: { d: 'M10 25 H27 V30.5 C29.5 30.5 29.5 35.5 27 35.5 V41 H10 V25 Z' },
        role: 'blueAccent',
      },
      // Branching distribution lines
      { tag: 'line', attrs: { x1: 29, y1: 33, x2: 39, y2: 33 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '34,33 34,17 39,17' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34,33 34,49 39,49' }, role: 'stroke' },
      // 3 stacked folders right
      { tag: 'path', attrs: { d: 'M41 12 H46 L48 14 H54 V22 H41 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M41 28 H46 L48 30 H54 V38 H41 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M41 44 H46 L48 46 H54 V54 H41 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pm-brainstorming',
    index: 16,
    name: 'Brainstorming',
    category: 'Ideation & Planning',
    keywords: ['brainstorming', 'ideation', 'sticky notes', 'gears', 'minds'],
    fixSummary:
      'Symmetrized facing geared head profiles linked by a glowing cobalt bulb and three floating chamfered sticky notes.',
    primitives: [
      // 3 sticky notes overhead
      { tag: 'path', attrs: { d: chamferRectPath(12, 11, 10, 10, 2.5, 0, 1) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(27, 9, 10, 10, 2.5, 0, 1) }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: chamferRectPath(42, 11, 10, 10, 2.5, 0, 1) }, role: 'headerWash' },
      // Center lightbulb
      {
        tag: 'path',
        attrs: { d: 'M32 23 C35.5 23 37.5 25.5 37.5 28.5 C37.5 30.5 36 32 35 33.5 V35.5 H29 V33.5 C28 32 26.5 30.5 26.5 28.5 C26.5 25.5 28.5 23 32 23 Z' },
        role: 'blueAccent',
      },
      // Left head + gear
      {
        tag: 'path',
        attrs: { d: 'M12 52 V44 C10 41 10 35 14 33 C17.5 31 23 32 24.5 36.5 L26.5 40.5 L24 42.5 V47 C24 49 22 50 19.5 50 V52' },
        role: 'mutedSurface',
      },
      { tag: 'path', attrs: { d: gearPath(17.5, 39.5, 4.8, 3.3, 6) }, role: 'surface' },
      // Right head + gear
      {
        tag: 'path',
        attrs: { d: 'M52 52 V44 C54 41 54 35 50 33 C46.5 31 41 32 39.5 36.5 L37.5 40.5 L40 42.5 V47 C40 49 42 50 44.5 50 V52' },
        role: 'mutedSurface',
      },
      { tag: 'path', attrs: { d: gearPath(46.5, 39.5, 4.8, 3.3, 6) }, role: 'surface' },
    ],
  },
  {
    id: 'pm-timeline',
    index: 17,
    name: 'Timeline',
    category: 'Ideation & Planning',
    keywords: ['timeline', 'schedule', 'milestones', 'calendar', 'clock'],
    fixSummary:
      'Aligned dashed timeline tracks with cobalt milestone dots feeding a chamfered calendar and clean clock badge.',
    primitives: [
      // Track 1 -> Calendar
      { tag: 'line', attrs: { x1: 16, y1: 18, x2: 37, y2: 18, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '34,15 37.5,18 34,21' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 13, cy: 18, r: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: chamferRectPath(40, 11, 13, 13, 3, 2, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 40, y1: 15.5, x2: 53, y2: 15.5 }, role: 'stroke' },
      // Track 2 (middle milestones)
      { tag: 'line', attrs: { x1: 16, y1: 32, x2: 49, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 46, cy: 32, r: 3 }, role: 'surface' },
      // Track 3 -> Clock
      { tag: 'line', attrs: { x1: 16, y1: 46, x2: 37, y2: 46, 'stroke-dasharray': '2.5 2.5' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '34,43 37.5,46 34,49' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 13, cy: 46, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 46, r: 7 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '46.5,42.5 46.5,46 49.5,47.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pm-work-in-progress',
    index: 18,
    name: 'Work In Progress',
    category: 'Execution & Tracking',
    keywords: ['work in progress', 'wip', 'kanban', 'board', 'developer'],
    fixSummary:
      'Built on a chamfered Kanban board with cobalt active card alongside a seated team member and progress ring.',
    primitives: [
      // Kanban board top-left
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 24, 24, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 18, y1: 11, x2: 18, y2: 35 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 26, y1: 11, x2: 26, y2: 35 }, role: 'mutedStroke' },
      { tag: 'rect', attrs: { x: 12, y: 17, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20, y: 21, width: 4.5, height: 5, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 28, y: 17, width: 4.5, height: 4, rx: 0.6 }, role: 'surface' },
      // Donut progress ring top-right
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 7.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M46 11.5 A7.5 7.5 0 1 1 39 21.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 3.5 }, role: 'surface' },
      // Worker + laptop bottom-right
      { tag: 'circle', attrs: { cx: 37, cy: 31, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 50 V43 C27 39.5 31 38 37 38 C43 38 47 39.5 47 43 V50 Z' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 29, y: 42, width: 18, height: 10, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 38, cy: 47, r: 1.3 }, role: 'surface' },
    ],
  },
  {
    id: 'pm-quality-check',
    index: 19,
    name: 'Quality Check',
    category: 'Budget, Risk & QA',
    keywords: ['quality check', 'qa', 'audit', 'inspection', 'clipboard'],
    fixSummary:
      'Styled with chamfered checklist clipboard, ice-blue header wash, cobalt inspection lens, and solid cobalt octagonal verified badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 29, 38, 5, 3.5, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 20, y: 10.5, width: 11, height: 5, rx: 1.5 }, role: 'mutedSurface' },
      // Checklist rows
      { tag: 'polyline', attrs: { points: '16,24 17.5,25.5 20.5,22.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 34, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '16,32 17.5,33.5 20.5,30.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 23, y1: 32, x2: 33, y2: 32 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 38.5, width: 4.5, height: 4.5, rx: 0.8 }, role: 'surface' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 45, y1: 47, x2: 53, y2: 54 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39, cy: 41, r: 9 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '35.5,41 38,43.5 42.5,38.5' }, role: 'blueStroke' },
      // Solid cobalt octagonal verified badge top-right
      { tag: 'path', attrs: { d: octagonBadgePath(48, 17, 7.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '44.8,17.2 47.2,19.5 51.5,14.8' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'pm-feedback-loop',
    index: 20,
    name: 'Feedback Loop',
    category: 'Meetings & Alignment',
    keywords: ['feedback loop', 'retrospective', 'review', 'sentiment', 'cycle'],
    fixSummary:
      'Constructed three symmetrical cycle arrows around a chamfered sentiment callout with cobalt smiley indicator.',
    primitives: [
      // 3-part cycle arcs
      { tag: 'path', attrs: { d: 'M18 22 A16 16 0 0 1 46 22' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '43,19 46.5,22.5 42.5,24.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M48 30 A16 16 0 0 1 35 48' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38,45 34.5,48.5 38.5,50.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 48 A16 16 0 0 1 16 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13.5,32 16,28 19,31.5' }, role: 'stroke' },
      // Central chamfered feedback bubble
      { tag: 'path', attrs: { d: chamferRectPath(21, 24, 22, 16, 4, 0, 2) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '25,40 23,44.5 29,40' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24.5, y1: 30, x2: 31, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 34, x2: 30, y2: 34 }, role: 'stroke' },
      // Smiley node
      { tag: 'circle', attrs: { cx: 36.5, cy: 32, r: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M34.8 32.8 C35.5 34 37.5 34 38.2 32.8' }, role: 'blueStroke' },
    ],
  },
];
