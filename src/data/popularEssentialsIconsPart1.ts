import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath, sparklePath } from './svgGeometry';

export const POPULAR_ESSENTIALS_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'pop-home-dashboard',
    index: 1,
    name: 'Home Dashboard',
    category: 'Navigation & Core UI',
    keywords: ['home', 'dashboard', 'house', 'main', 'start'],
    fixSummary:
      'Constructed a symmetric house silhouette with an ice-blue chamfered facade wash and cobalt entryway.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 30 L32 13 L52 30 V50 C52 51.5 50.5 53 49 53 H15 C13.5 53 12 51.5 12 50 Z' }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '9,31 32,11 55,31' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 26, y: 34, width: 12, height: 19, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 35, cy: 43.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 17, y: 33, width: 5.5, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41.5, y: 33, width: 5.5, height: 6, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'pop-global-search',
    index: 2,
    name: 'Global Search',
    category: 'Navigation & Core UI',
    keywords: ['search', 'find', 'magnifying glass', 'discover', 'lookup'],
    fixSummary:
      'Framed a crisp magnifying lens with cobalt inner reflection arc and solid slate handle grip.',
    primitives: [
      { tag: 'line', attrs: { x1: 39.5, y1: 39.5, x2: 52, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 43, x2: 52, y2: 52 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 28, r: 16 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 28, cy: 28, r: 10.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M22 25 A7 7 0 0 1 29 20' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-system-settings',
    index: 3,
    name: 'System Settings',
    category: 'Navigation & Core UI',
    keywords: ['settings', 'gear', 'cog', 'preferences', 'config'],
    fixSummary:
      'Generated a precision-symmetric 8-tooth gear with a cobalt inner core ring.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 32, 22, 16.5, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 10 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 5.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'pop-notifications-bell',
    index: 4,
    name: 'Notifications Bell',
    category: 'Navigation & Core UI',
    keywords: ['notifications', 'bell', 'alert', 'updates', 'badge'],
    fixSummary:
      'Paired a chamfered-wash notification bell with sound arcs and a solid cobalt octagonal alert badge.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 28 A18 18 0 0 1 20 17' }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: 'M26 48 A6 6 0 0 0 38 48' }, role: 'mutedSurface' },
      {
        tag: 'path',
        attrs: { d: 'M32 13 C24 13 19 19 19 27 V37 L15 43 V46 H49 V43 L45 37 V27 C45 19 40 13 32 13 Z' },
        role: 'headerWash',
      },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 13 }, role: 'stroke' },
      // Solid cobalt octagonal badge top-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 18, 8) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 46, y1: 14, x2: 46, y2: 19 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 22, r: 1 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'pop-user-profile',
    index: 5,
    name: 'User Profile',
    category: 'Navigation & Core UI',
    keywords: ['user', 'profile', 'account', 'avatar', 'person'],
    fixSummary:
      'Framed a crisp user avatar inside a chamfered identity card with cobalt portrait accent.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 11, 40, 42, 7, 4, 2.2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 24, r: 6.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M20 45 C20 37.5 25 34.5 32 34.5 C39 34.5 44 37.5 44 45' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 48.5, x2: 41, y2: 48.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-team-users',
    index: 6,
    name: 'Team & Users',
    category: 'Navigation & Core UI',
    keywords: ['team', 'users', 'members', 'group', 'collaboration'],
    fixSummary:
      'Layered primary and secondary user silhouettes with balanced proportions and cobalt emphasis.',
    primitives: [
      // Back-right member
      { tag: 'circle', attrs: { cx: 42, cy: 22, r: 5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M34 45 H53 V40 C53 35 48.5 32.5 42 32.5 C39 32.5 36.5 33 34.5 34' }, role: 'mutedSurface' },
      // Primary foreground member
      { tag: 'circle', attrs: { cx: 24, cy: 21, r: 6 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M11 49 V42 C11 35.5 16.5 32.5 24 32.5 C31.5 32.5 37 35.5 37 42 V49 Z' }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 18, y1: 43, x2: 30, y2: 43 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-bookmarks-favorites',
    index: 7,
    name: 'Bookmarks & Favorites',
    category: 'Navigation & Core UI',
    keywords: ['bookmark', 'save', 'favorite', 'ribbon', 'pin'],
    fixSummary:
      'Constructed a chamfered bookmark ribbon housing a crisp cobalt 4-point favorite sparkle.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M19 11 H40 L45 16 V52 L32 43 L19 52 Z' },
        role: 'headerWash',
      },
      { tag: 'path', attrs: { d: sparklePath(32, 27, 7.5) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-filter-sort',
    index: 8,
    name: 'Filter & Sort',
    category: 'Navigation & Core UI',
    keywords: ['filter', 'funnel', 'sort', 'refine', 'query'],
    fixSummary:
      'Paired a chamfered list view card with a foreground cobalt filter funnel.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 34, 38, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 15, y1: 21, x2: 34, y2: 21 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 28, x2: 28, y2: 28 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 35, x2: 25, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 27, y2: 42 }, role: 'mutedStroke' },
      // Filter funnel right
      {
        tag: 'polygon',
        attrs: { points: '30,22 54,22 44.5,34 44.5,48 39.5,51 39.5,34' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'pop-inbox-mail',
    index: 9,
    name: 'Inbox & Mail',
    category: 'Communication & Social',
    keywords: ['mail', 'email', 'inbox', 'envelope', 'message'],
    fixSummary:
      'Framed a chamfered envelope with crisp flap geometry and a solid cobalt unread notification badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 17, 42, 32, 5.5, 3, 2) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '11,19 31,34 51,19' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 11.5, y1: 47, x2: 24, y2: 35 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50.5, y1: 47, x2: 38, y2: 35 }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: octagonBadgePath(48, 17, 7) }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 48, cy: 17, r: 2.2 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'pop-live-chat',
    index: 10,
    name: 'Live Chat',
    category: 'Communication & Social',
    keywords: ['chat', 'messages', 'conversation', 'support', 'bubble'],
    fixSummary:
      'Layered dual chamfered chat bubbles with crisp cobalt typing indicator dots.',
    primitives: [
      // Back bubble top-right
      {
        tag: 'path',
        attrs: { d: 'M24 12 H48 L53 17 V32 C53 33.5 51.5 35 50 35 H43 L38 40 V35 H24 C22.5 35 21 33.5 21 32 V15 C21 13.5 22.5 12 24 12 Z' },
        role: 'mutedSurface',
      },
      // Front bubble bottom-left
      {
        tag: 'path',
        attrs: { d: 'M11 22 H37 L41 26 V42 C41 43.5 39.5 45 38 45 H22 L16 51 V45 H14 L11 42 Z' },
        role: 'headerWash',
      },
      { tag: 'circle', attrs: { cx: 20, cy: 33.5, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26, cy: 33.5, r: 1.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 33.5, r: 1.8 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-video-call',
    index: 11,
    name: 'Video Call',
    category: 'Communication & Social',
    keywords: ['video', 'call', 'meeting', 'camera', 'stream'],
    fixSummary:
      'Constructed a chamfered camera unit with cobalt lens ring and live recording indicator.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 18, 30, 28, 5, 3, 2.2) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '40,26 53,19 53,45 40,38' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 2.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 23.5, r: 1.4 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-phone-support',
    index: 12,
    name: 'Phone & Support',
    category: 'Communication & Social',
    keywords: ['phone', 'call', 'contact', 'support', 'voice'],
    fixSummary:
      'Balanced a sleek phone handset with concentric cobalt audio signal arcs.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M16 14 H24 L27 23 L22 27 C24.5 32.5 29.5 37.5 35 40 L39 35 L48 38 V46 C48 48.5 46 50.5 43.5 50.5 C26.5 49.5 13.5 36.5 12.5 19.5 C12.5 17 14 14 16 14 Z' },
        role: 'headerWash',
      },
      { tag: 'path', attrs: { d: 'M34 21 A9 9 0 0 1 43 30' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M34 15 A15 15 0 0 1 49 30' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'pop-share-export',
    index: 13,
    name: 'Share & Export',
    category: 'Communication & Social',
    keywords: ['share', 'network', 'social', 'connect', 'distribute'],
    fixSummary:
      'Symmetrized three share nodes connected via clean cobalt vectors.',
    primitives: [
      { tag: 'line', attrs: { x1: 21, y1: 29, x2: 41, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21, y1: 35, x2: 41, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 32, r: 6.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 45, cy: 16, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 45, cy: 48, r: 6 }, role: 'headerWash' },
    ],
  },
  {
    id: 'pop-external-link',
    index: 14,
    name: 'External Link',
    category: 'Communication & Social',
    keywords: ['external link', 'open', 'launch', 'redirect', 'url'],
    fixSummary:
      'Paired a chamfered viewport frame with a crisp cobalt diagonal launch arrow.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 16, 36, 36, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 12, y1: 23, x2: 33, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 19.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 19.5, r: 0.9 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 28, y1: 36, x2: 49, y2: 15 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '37,15 49,15 49,27' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-star-rating',
    index: 15,
    name: 'Star Rating',
    category: 'Communication & Social',
    keywords: ['star', 'rating', 'review', 'favorite', 'top'],
    fixSummary:
      'Constructed a precision-symmetric 5-point cobalt duotone star with subtle sparkle accents.',
    primitives: [
      {
        tag: 'polygon',
        attrs: { points: '32,12 37.8,24.2 51.2,26 41.4,35.4 43.8,48.8 32,42.4 20.2,48.8 22.6,35.4 12.8,26 26.2,24.2' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: sparklePath(50, 14, 3.8) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: sparklePath(14, 15, 2.8) }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'pop-announcements',
    index: 16,
    name: 'Announcements',
    category: 'Communication & Social',
    keywords: ['megaphone', 'announcement', 'broadcast', 'campaign', 'updates'],
    fixSummary:
      'Constructed an angled megaphone horn with chamfered handle grip and cobalt broadcast waves.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 35 L21 47 H26.5 L24 35' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M12 27 H20 L40 16 V44 L20 35 H12 C10.5 35 9.5 33.5 9.5 32 V30 C9.5 28.5 10.5 27 12 27 Z' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 40, y: 15, width: 4, height: 30, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 48, y1: 24, x2: 53, y2: 20 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 48, y1: 30, x2: 54, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 48, y1: 36, x2: 53, y2: 40 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-folder-workspace',
    index: 17,
    name: 'Folder & Workspace',
    category: 'Files, Media & Productivity',
    keywords: ['folder', 'directory', 'files', 'workspace', 'archive'],
    fixSummary:
      'Framed a chamfered folder container with a highlighted cobalt inner file tab.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M10 17 C10 15.5 11.2 14 13 14 H25 L29 19 H49 L54 24 V48 C54 49.5 52.5 51 51 51 H13 L10 48 Z' },
        role: 'headerWash',
      },
      { tag: 'line', attrs: { x1: 10, y1: 26, x2: 54, y2: 26 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 18, y: 32, width: 28, height: 12, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 23, y1: 38, x2: 41, y2: 38 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-document-notes',
    index: 18,
    name: 'Document & Notes',
    category: 'Files, Media & Productivity',
    keywords: ['document', 'file', 'page', 'notes', 'text'],
    fixSummary:
      'Constructed a chamfered document sheet with a cobalt header rule and crisp balanced text lines.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(15, 10, 34, 44, 8, 4, 2.2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 20, y: 18, width: 16, height: 5, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 20, y1: 29, x2: 43, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 35, x2: 43, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 41, x2: 38, y2: 41 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 20, y1: 47, x2: 32, y2: 47 }, role: 'mutedStroke' },
    ],
  },
  {
    id: 'pop-cloud-storage',
    index: 19,
    name: 'Cloud Storage',
    category: 'Files, Media & Productivity',
    keywords: ['cloud', 'storage', 'backup', 'sync', 'drive'],
    fixSummary:
      'Constructed a balanced cloud container with a cobalt upward sync indicator.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M18 45 H46 C50.5 45 54 41.5 54 37 C54 32.8 50.8 29.5 46.8 29 C45.2 21.5 38.8 16 31 16 C22.5 16 15.8 22 14.8 30 C11.5 30.8 9.5 33.8 9.5 37.5 C9.5 41.8 13.2 45 18 45 Z' },
        role: 'headerWash',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 7.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 29 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '28.5,32 32,28.5 35.5,32' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'pop-download-file',
    index: 20,
    name: 'Download File',
    category: 'Files, Media & Productivity',
    keywords: ['download', 'save', 'export', 'arrow', 'tray'],
    fixSummary:
      'Paired a chamfered cobalt download tray with a centered downward arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 36 V47 L16 51 H49 L52 48 V36' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 40, width: 32, height: 7, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(24, 11, 16, 17, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 34 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '24,27 32,35 40,27' }, role: 'blueStroke' },
    ],
  },
];
