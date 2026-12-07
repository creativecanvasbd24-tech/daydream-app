import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath, sparklePath } from './svgGeometry';

export const BUSINESS_MANAGEMENT_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'mgmt-business-leadership',
    index: 1,
    name: 'Business Leadership',
    category: 'Leadership & Org',
    keywords: ['leadership', 'leader', 'vision', 'team', 'inspire', 'executive'],
    fixSummary:
      'Framed a raising-hand cobalt leader inside radiating leadership arcs flanked by two team busts.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 19 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M18 19 A16 16 0 0 1 46 19' }, role: 'blueStroke' },
      // Left & right team busts
      { tag: 'circle', attrs: { cx: 14, cy: 36, r: 3.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M8 48 C8 43 11 41 14 41 C17 41 20 43 20 48 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 50, cy: 36, r: 3.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M44 48 C44 43 47 41 50 41 C53 41 56 43 56 48 Z' }, role: 'mutedSurface' },
      // Central leader
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M23 44 C23 36 26.5 32 32 32 C37.5 32 41 36 41 44 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M38 35 L44 21 L47 22.5 L41 38' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 32, x2: 32, y2: 41 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '19,51 32,54 45,51' }, role: 'stroke' },
    ],
  },
  {
    id: 'mgmt-strategic-management',
    index: 2,
    name: 'Strategic Management',
    category: 'Leadership & Org',
    keywords: ['strategy', 'compass', 'roadmap', 'planning', 'milestones'],
    fixSummary:
      'Constructed a chamfered strategy document with an inset compass rose branching into three cobalt milestone arrows.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 26, 40, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 23, cy: 23, r: 7.5 }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '23,17.5 25,23 23,28.5 21,23' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 15, y1: 35, x2: 30, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 39.5, x2: 26, y2: 39.5 }, role: 'mutedStroke' },
      // Branching paths
      { tag: 'polyline', attrs: { points: '36,29 43,29 43,17 52,17' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '49,14 53,17 49,20' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 36, y1: 32, x2: 49, y2: 32 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '51,27 56,32 51,37 46,32' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '43,29 43,45 52,45' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '49,42 53,45 49,48' }, role: 'blueStroke' },
      // Bottom direction badge
      { tag: 'circle', attrs: { cx: 33, cy: 48, r: 6 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '30,48 36,48 33.5,45.5' }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 36, y1: 48, x2: 33.5, y2: 50.5 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-executive-management',
    index: 3,
    name: 'Executive Management',
    category: 'Leadership & Org',
    keywords: ['executive', 'ceo', 'crown', 'dashboard', 'director'],
    fixSummary:
      'Paired a crown-topped chamfered executive browser with a suited executive bust and live telemetry sliders.',
    primitives: [
      { tag: 'polygon', attrs: { points: '25,16 27,9 32,12.5 37,9 39,16' }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: chamferRectPath(9, 16, 46, 36, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 9, y1: 23, x2: 55, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 13.5, cy: 19.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17, cy: 19.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 19.5, r: 0.9 }, role: 'solid' },
      // Executive figure
      { tag: 'circle', attrs: { cx: 20, cy: 32, r: 4.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M12.5 52 C12.5 43.5 15.5 40 20 40 C24.5 40 27.5 43.5 27.5 52 Z' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '20,40 21.8,45 20,49 18.2,45' }, role: 'blueSolid' },
      // Analytics sliders & chart right
      { tag: 'rect', attrs: { x: 32, y: 27, width: 18, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 35, y1: 33, x2: 35, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39, y1: 33, x2: 39, y2: 29 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 43, y1: 33, x2: 43, y2: 28 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47, y1: 33, x2: 47, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 39, x2: 33, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 39, x2: 39, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 39, x2: 45, y2: 49 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 33, cy: 42, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 39, cy: 46, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 45, cy: 41, r: 1.8 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-decision-making',
    index: 4,
    name: 'Decision Making',
    category: 'Leadership & Org',
    keywords: ['decision', 'choice', 'options', 'direction', 'branching'],
    fixSummary:
      'Replaced raster "?" characters with geometric choice-node badges around a central pointing hand choosing the cobalt triangle goal.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,10 38,20 26,20' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 6, x2: 32, y2: 8.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 23, y1: 11, x2: 25, y2: 12.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 41, y1: 11, x2: 39, y2: 12.5 }, role: 'blueStroke' },
      // Left & right uncertain choice nodes
      { tag: 'circle', attrs: { cx: 14, cy: 29, r: 6 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M12.2 27.5 C12.2 26 15.8 26 15.8 27.8 C15.8 29 14 29.5 14 30.8' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 32.6, r: 0.7 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 50, cy: 29, r: 6 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M48.2 27.5 C48.2 26 51.8 26 51.8 27.8 C51.8 29 50 29.5 50 30.8' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 50, cy: 32.6, r: 0.7 }, role: 'solid' },
      // Branching choice arrows
      { tag: 'line', attrs: { x1: 32, y1: 31, x2: 32, y2: 22 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M32 34 C29 30 25 29 22 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '24.5,26.5 21.5,29 24.5,31.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 34 C35 30 39 29 42 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39.5,26.5 42.5,29 39.5,31.5' }, role: 'stroke' },
      // Pointing hand
      { tag: 'path', attrs: { d: 'M29.5 43 V31.5 C29.5 30 34.5 30 34.5 31.5 V41 H37.5 C39.5 41 40.5 42.5 40.5 45 V51 H26.5 V43 C26.5 41 28 40 29.5 40' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 26, y: 51, width: 15, height: 5, rx: 1.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'mgmt-organizational-structure',
    index: 5,
    name: 'Organizational Structure',
    category: 'Leadership & Org',
    keywords: ['org chart', 'hierarchy', 'ceo', 'vp', 'structure'],
    fixSummary:
      'Replaced "CEO" and "VP" raster text with a tiered cobalt executive hierarchy tree.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(22, 10, 20, 10, 3.5, 0, 1.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 27, y1: 15, x2: 37, y2: 15 }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 32, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 26, x2: 49, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 26, x2: 15, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 26, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 26, x2: 49, y2: 30 }, role: 'stroke' },
      // VP tier
      { tag: 'rect', attrs: { x: 9, y: 30, width: 12, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 12.5, y1: 34, x2: 17.5, y2: 34 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 26, y: 30, width: 12, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 29.5, y1: 34, x2: 34.5, y2: 34 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 43, y: 30, width: 12, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 46.5, y1: 34, x2: 51.5, y2: 34 }, role: 'blueStroke' },
      // Leaf tier connectors & cards
      { tag: 'line', attrs: { x1: 15, y1: 38, x2: 15, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 42, x2: 19, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 8, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 16, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 32, y1: 38, x2: 32, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 42, x2: 36, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 33, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 49, y1: 38, x2: 49, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 42, x2: 53, y2: 42 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 42, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 50, y: 45, width: 6, height: 7, rx: 1 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'mgmt-corporate-governance',
    index: 6,
    name: 'Corporate Governance',
    category: 'Leadership & Org',
    keywords: ['governance', 'institution', 'pillars', 'board', 'compliance'],
    fixSummary:
      'Replaced "GOVERNANCE" raster banner text with a classical chamfered institution facade and verified cobalt octagon seal.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,24 32,11 52,24' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 14, y: 24, width: 36, height: 4, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 18, y: 28, width: 5, height: 14, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 29.5, y: 28, width: 5, height: 14, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 41, y: 28, width: 5, height: 14, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(11, 42, 34, 10, 4, 2, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 16, y1: 47, x2: 36, y2: 47 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: octagonBadgePath(48, 46, 7.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '44.5,46 47,48.5 51.8,43.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-leadership-development',
    index: 7,
    name: 'Leadership Development',
    category: 'Leadership & Org',
    keywords: ['career growth', 'development', 'stairs', 'mentorship', 'star'],
    fixSummary:
      'Constructed ascending slate steps topped by a glowing cobalt star milestone with climbing team figures.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 52 V42 H25 V34 H36 V26 H51 V52 Z' }, role: 'mutedSurface' },
      // Star milestone
      { tag: 'path', attrs: { d: sparklePath(44, 15, 7, 2.8) }, role: 'blueSolid' },
      // Leading figure on top step
      { tag: 'circle', attrs: { cx: 34, cy: 17, r: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M31 26 L33 21 L38 18' }, role: 'blueStroke' },
      // Climbing figure
      { tag: 'circle', attrs: { cx: 20, cy: 27, r: 2.8 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M16 41 L19 32 L24 34' }, role: 'stroke' },
      // Idea bulb left
      { tag: 'circle', attrs: { cx: 13, cy: 17, r: 4 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 13, y1: 9.5, x2: 13, y2: 11.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 7.5, y1: 13, x2: 9, y2: 14.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 13, x2: 17, y2: 14.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 11.5, y1: 22.5, x2: 14.5, y2: 22.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'mgmt-change-management',
    index: 8,
    name: 'Change Management',
    category: 'Leadership & Org',
    keywords: ['change', 'transformation', 'upgrade', 'process', 'transition'],
    fixSummary:
      'Replaced "OLD/NEW" raster pill labels with a muted legacy node card transitioning via a cobalt growth arrow into a bright chamfered target state.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 16, height: 11, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: gearPath(18, 32, 6, 4.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 44, width: 16, height: 7, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 14, y1: 47.5, x2: 22, y2: 47.5 }, role: 'mutedStroke' },
      // Transition curved arrow & bars
      { tag: 'path', attrs: { d: 'M24 23 C28 16 34 15 38 17' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '35,14.5 39,17.5 35.5,20' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 30, y1: 36, x2: 30, y2: 32 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 36, x2: 34, y2: 29 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 36, x2: 38, y2: 26 }, role: 'blueStroke' },
      // New state
      { tag: 'path', attrs: { d: gearPath(47, 21, 9, 6.5, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 47, cy: 21, r: 3.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '45,21 46.5,22.5 49.5,19.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(39, 43, 16, 9, 3, 0, 1.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 43, y1: 47.5, x2: 51, y2: 47.5 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-business-policy',
    index: 9,
    name: 'Business Policy',
    category: 'Leadership & Org',
    keywords: ['policy', 'rules', 'guidelines', 'charter', 'document'],
    fixSummary:
      'Replaced raster "P" and cursive script with a rolled chamfered policy scroll, cobalt emblem badge, and verified seal.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 H47 C50 11 50 18 47 18 H44 V50 C44 53 40 53 38 51 H15 C12 51 12 46 15 46 V11 Z' }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 22, cy: 20, r: 4.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 22, y1: 18, x2: 22, y2: 22 }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 29, y1: 19, x2: 40, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 23, x2: 38, y2: 23 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 19, y1: 30, x2: 40, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 35, x2: 37, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 40, x2: 33, y2: 40 }, role: 'mutedStroke' },
      // Seal
      { tag: 'path', attrs: { d: octagonBadgePath(46, 40, 7) }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '43,40 45.2,42.2 49.5,38' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'mgmt-delegation-of-authority',
    index: 10,
    name: 'Delegation of Authority',
    category: 'Leadership & Org',
    keywords: ['delegation', 'authority', 'assign', 'empowerment', 'hierarchy'],
    fixSummary:
      'Placed a star-crowned cobalt authority leader branching downward arrows to three delegated team members.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 8 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 16.5, r: 2.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 25 C27 22 29 20.5 32 20.5 C35 20.5 37 22 37 25' }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: sparklePath(44, 15, 5, 2) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: gearPath(19, 24, 5, 3.5, 8) }, role: 'mutedSurface' },
      // Branch arrows
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 32, y2: 40 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 34, x2: 50, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 34, x2: 14, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 34, x2: 50, y2: 40 }, role: 'stroke' },
      // 3 delegates
      { tag: 'circle', attrs: { cx: 14, cy: 47, r: 6 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 14, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 47, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 47, r: 6 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 50, cy: 45.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'mgmt-team-management',
    index: 11,
    name: 'Team Management',
    category: 'Team & People',
    keywords: ['team', 'meeting', 'goals', 'group', 'collaboration'],
    fixSummary:
      'Arranged four team members around a chamfered cobalt goal-chart briefing table.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M25 25 C25 21 28 19.5 32 19.5 C36 19.5 39 21 39 25 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 16, cy: 20, r: 3.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M10 31 C10 26.5 12.5 25 16 25 C19.5 25 22 26.5 22 31 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 48, cy: 20, r: 3.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M42 31 C42 26.5 44.5 25 48 25 C51.5 25 54 26.5 54 31 Z' }, role: 'mutedSurface' },
      // Central chart board
      { tag: 'path', attrs: { d: chamferRectPath(18, 29, 28, 17, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '23,43 29,34 34,39 38,35 43,43' }, role: 'blueAccent' },
      // Foreground team shoulders
      { tag: 'circle', attrs: { cx: 16, cy: 41, r: 3.8 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M8 53 C8 48 11.5 46 16 46 C20.5 46 24 48 24 53 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 48, cy: 41, r: 3.8 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M40 53 C40 48 43.5 46 48 46 C52.5 46 56 48 56 53 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'mgmt-employee-management',
    index: 12,
    name: 'Employee Management',
    category: 'Team & People',
    keywords: ['employee', 'hr', 'directory', 'records', 'profile'],
    fixSummary:
      'Combined a tabbed employee dossier folder with a chamfered HR directory screen and profile card.',
    primitives: [
      { tag: 'path', attrs: { d: 'M10 34 H21 L24 37 H34 V52 H10 Z' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 13, y: 39, width: 17, height: 10, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: chamferRectPath(28, 25, 26, 26, 5, 2, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 28, y1: 31, x2: 54, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 32, y: 35, width: 10, height: 11, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 37, cy: 38.5, r: 2 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 45, y1: 37, x2: 51, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 41, x2: 51, y2: 41 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 45, y1: 45, x2: 49, y2: 45 }, role: 'mutedStroke' },
      // Top circular employee badge
      { tag: 'circle', attrs: { cx: 24, cy: 19, r: 8.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M18.5 25 C18.5 22 21 20.5 24 20.5 C27 20.5 29.5 22 29.5 25' }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-team-collaboration',
    index: 13,
    name: 'Team Collaboration',
    category: 'Team & People',
    keywords: ['collaboration', 'teamwork', 'kanban', 'remote', 'sync'],
    fixSummary:
      'Linked four corner member avatars to a central chamfered workflow board with speech bubble and gear.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(21, 22, 22, 18, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 21, y1: 27, x2: 43, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 39, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 25, y1: 35, x2: 35, y2: 35 }, role: 'mutedStroke' },
      // Top chat bubble & bottom gear
      { tag: 'rect', attrs: { x: 26, y: 10, width: 12, height: 8, rx: 3 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 29.5, y1: 14, x2: 34.5, y2: 14 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: gearPath(32, 49, 6, 4.2, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 49, r: 2 }, role: 'surface' },
      // 4 corner avatars
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 14, cy: 14.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 16, r: 6 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 50, cy: 14.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 47, r: 6 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 14, cy: 45.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 47, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 50, cy: 45.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'mgmt-staff-recruitment',
    index: 14,
    name: 'Staff Recruitment',
    category: 'Team & People',
    keywords: ['recruitment', 'hiring', 'funnel', 'talent', 'screening'],
    fixSummary:
      'Crafted a cobalt candidate screening funnel filtering top talent into a shortlisted hire badge with inspection lens.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 13.8, r: 1.7 }, role: 'surface' },
      // Funnel
      { tag: 'polygon', attrs: { points: '17,23 47,23 36,36 36,44 28,44 28,36' }, role: 'blueAccent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 23, rx: 15, ry: 3 }, role: 'headerWash' },
      // Shortlisted candidate bottom
      { tag: 'circle', attrs: { cx: 32, cy: 50, r: 5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 49, r: 1.8 }, role: 'inverseSolid' },
      // Left magnifier & right candidate
      { tag: 'circle', attrs: { cx: 14, cy: 38, r: 5.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 18, y1: 42, x2: 22, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 51, cy: 41, r: 5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 51, cy: 39.8, r: 1.6 }, role: 'surface' },
    ],
  },
  {
    id: 'mgmt-employee-onboarding',
    index: 15,
    name: 'Employee Onboarding',
    category: 'Team & People',
    keywords: ['onboarding', 'welcome', 'orientation', 'new hire', 'hr'],
    fixSummary:
      'Replaced "WELCOME KIT" raster text with a clean chamfered cobalt welcome signboard above a greeting desk and new hire.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(19, 10, 26, 13, 4, 0, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 24, y1: 15, x2: 40, y2: 15 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 26, y1: 19, x2: 38, y2: 19 }, role: 'stroke' },
      // Desk & monitor
      { tag: 'rect', attrs: { x: 25, y: 29, width: 14, height: 10, rx: 1.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 21, y: 40, width: 22, height: 13, rx: 1 }, role: 'mutedSurface' },
      // Left & right figures
      { tag: 'circle', attrs: { cx: 14, cy: 25, r: 3.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M8.5 52 L10 34 C10 31.5 12 30.5 14 30.5 C16 30.5 18 31.5 18 34 L19.5 52 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 50, cy: 25, r: 3.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M44.5 52 L46 34 C46 31.5 48 30.5 50 30.5 C52 30.5 54 31.5 54 34 L55.5 52 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'mgmt-employee-training',
    index: 16,
    name: 'Employee Training',
    category: 'Team & People',
    keywords: ['training', 'learning', 'lms', 'upskilling', 'workshop'],
    fixSummary:
      'Created a chamfered tablet training portal with module gear, attentive trainee figure, and cobalt idea lightbulb.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 30, 39, 5, 2, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 14, y: 17, width: 22, height: 12, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 19, cy: 23, r: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(30, 22, 4, 2.8, 8) }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 14, y: 33, width: 22, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 42, width: 22, height: 6, rx: 1 }, role: 'mutedSurface' },
      // Idea lightbulb top right
      { tag: 'circle', attrs: { cx: 49, cy: 19, r: 5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 49, y1: 10.5, x2: 49, y2: 12.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47, y1: 26, x2: 51, y2: 26 }, role: 'stroke' },
      // Trainee foreground
      { tag: 'circle', attrs: { cx: 48, cy: 36, r: 4.2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M38 53 C38 46 42 43 48 43 C54 43 57 46 57 53 Z' }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'mgmt-performance-appraisal',
    index: 17,
    name: 'Performance Appraisal',
    category: 'Team & People',
    keywords: ['appraisal', 'review', 'feedback', 'rating', 'evaluation'],
    fixSummary:
      'Combined an employee review badge, growth bar chart, feedback thumbs, and 5-star cobalt scorecard.',
    primitives: [
      { tag: 'circle', attrs: { cx: 18, cy: 19, r: 8 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 18, cy: 17, r: 2.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M13 24.5 C13 22 15 20.5 18 20.5 C21 20.5 23 22 23 24.5' }, role: 'blueSolid' },
      // Growth chart top right
      { tag: 'rect', attrs: { x: 35, y: 21, width: 4, height: 6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 41, y: 18, width: 4, height: 9 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 47, y: 14, width: 4, height: 13 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '34,20 42,16 53,10' }, role: 'blueStroke' },
      // Thumbs feedback left
      { tag: 'rect', attrs: { x: 10, y: 38, width: 8, height: 7, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 20, y: 41, width: 8, height: 7, rx: 1.5 }, role: 'mutedSurface' },
      // Scorecard bottom right
      { tag: 'path', attrs: { d: chamferRectPath(32, 31, 22, 20, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 36, cy: 36, r: 1.3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 40, cy: 36, r: 1.3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 44, cy: 36, r: 1.3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 48, cy: 36, r: 1.3 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 50, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 46, x2: 46, y2: 46 }, role: 'mutedStroke' },
    ],
  },
  {
    id: 'mgmt-employee-recognition',
    index: 18,
    name: 'Employee Recognition',
    category: 'Team & People',
    keywords: ['recognition', 'award', 'trophy', 'podium', 'achievement'],
    fixSummary:
      'Positioned a trophy-holding champion on a first-place podium flanked by an award rosette and certificate.',
    primitives: [
      { tag: 'path', attrs: { d: 'M10 52 V45 H22 V38 H42 V45 H54 V52 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 20, r: 4 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 26, y: 25, width: 12, height: 13, rx: 2 }, role: 'blueAccent' },
      // Trophy
      { tag: 'path', attrs: { d: 'M15 11 H25 L23.5 18 C23 20 17 20 16.5 18 Z' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 20, y1: 19, x2: 20, y2: 23 }, role: 'stroke' },
      // Rosette & certificate
      { tag: 'circle', attrs: { cx: 16, cy: 36, r: 5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '14,36 15.5,37.5 18.5,34.5' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 43, y: 28, width: 10, height: 13, rx: 1.5 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 48, cy: 33, r: 2.2 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: sparklePath(47, 15, 4, 1.5) }, role: 'blueSolid' },
    ],
  },
  {
    id: 'mgmt-workforce-scheduling',
    index: 19,
    name: 'Workforce Scheduling',
    category: 'Team & People',
    keywords: ['scheduling', 'shifts', 'roster', 'calendar', 'workforce'],
    fixSummary:
      'Replaced "MON TUE WED" raster text with a spiral chamfered shift grid housing staff avatars and a cobalt timer badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 42, 37, 5, 2, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 23, x2: 52, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 11, x2: 17, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 11, x2: 27, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 11, x2: 37, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 11, x2: 45, y2: 16 }, role: 'stroke' },
      // Day header bars
      { tag: 'line', attrs: { x1: 14, y1: 18.5, x2: 21, y2: 18.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 27, y1: 18.5, x2: 34, y2: 18.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 18.5, x2: 47, y2: 18.5 }, role: 'blueStroke' },
      // Shift cards
      { tag: 'rect', attrs: { x: 14, y: 27, width: 9, height: 9, rx: 1.2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 9, height: 9, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 27, width: 9, height: 9, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 14, y: 39, width: 9, height: 9, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 26, y: 39, width: 9, height: 9, rx: 1.2 }, role: 'mutedSurface' },
      // Clock badge
      { tag: 'circle', attrs: { cx: 48, cy: 46, r: 7.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '48,42 48,46 51,48' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'mgmt-conflict-resolution',
    index: 20,
    name: 'Conflict Resolution',
    category: 'Team & People',
    keywords: ['conflict', 'mediation', 'resolution', 'handshake', 'peace'],
    fixSummary:
      'Balanced two tense lightning speech bubbles with a central harmony badge and firm cobalt handshake.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 17, width: 19, height: 15, rx: 3 }, role: 'mutedSurface' },
      { tag: 'polyline', attrs: { points: '17,20 14,25 18,25 15,29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 17, width: 19, height: 15, rx: 3 }, role: 'mutedSurface' },
      { tag: 'polyline', attrs: { points: '47,20 44,25 48,25 45,29' }, role: 'stroke' },
      // Central harmony badge
      { tag: 'circle', attrs: { cx: 32, cy: 19, r: 8.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '28.5,19.5 31,22 36,16.5' }, role: 'inverseStroke' },
      // Handshake below
      { tag: 'path', attrs: { d: 'M14 44 L23 36 L32 41 L41 36 L50 44 L44 51 L32 49 L20 51 Z' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 28, y1: 45, x2: 33, y2: 49 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42.5, x2: 36, y2: 46.5 }, role: 'blueStroke' },
    ],
  },
];
