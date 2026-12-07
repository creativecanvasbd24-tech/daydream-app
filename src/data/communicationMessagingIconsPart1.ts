import { IconDefinition } from '../types/icon';
import { chamferRectPath, octagonBadgePath } from './svgGeometry';

export const COMMUNICATION_MESSAGING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'cm-instant-messaging',
    index: 1,
    name: 'Instant Messaging',
    category: 'Messaging & Translation',
    keywords: ['instant messaging', 'mobile chat', 'bubbles', 'dm', 'sms'],
    fixSummary:
      'Constructed a chamfered smartphone chassis flanked by overlapping cobalt and slate chat bubbles.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(21, 11, 22, 42, 4.5, 2.5, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 24, y: 17, width: 16, height: 28, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 35, y2: 14 }, role: 'stroke' },
      // Left incoming bubble
      { tag: 'path', attrs: { d: chamferRectPath(10, 30, 18, 13, 3.5, 1.5, 1.5) }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 13.5, y1: 35, x2: 24, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13.5, y1: 39, x2: 21, y2: 39 }, role: 'mutedStroke' },
      // Right outgoing cobalt bubble
      { tag: 'path', attrs: { d: chamferRectPath(36, 18, 18, 13, 3.5, 1.5, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 39.5, y1: 23, x2: 50, y2: 23 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39.5, y1: 27, x2: 47, y2: 27 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-text-message',
    index: 2,
    name: 'Text Message',
    category: 'Messaging & Translation',
    keywords: ['text message', 'sms', 'mobile', 'notification', 'ping'],
    fixSummary:
      'Framed an active cobalt message bubble popping from a chamfered smartphone with crisp vibration ticks.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(20, 11, 24, 42, 4.5, 2.5, 2.2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 23.5, y: 17, width: 17, height: 29, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 35, y2: 14 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 49.5, r: 1.2 }, role: 'solid' },
      // Vibration ticks
      { tag: 'line', attrs: { x1: 13, y1: 21, x2: 16, y2: 22.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 12.5, y1: 27, x2: 16, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 33, x2: 16, y2: 31.5 }, role: 'blueStroke' },
      // Popout message bubble
      { tag: 'path', attrs: { d: chamferRectPath(31, 20, 21, 14, 4, 2, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 35, y1: 25.5, x2: 47, y2: 25.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 35, y1: 29.5, x2: 43, y2: 29.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-voice-message',
    index: 3,
    name: 'Voice Message',
    category: 'Messaging & Translation',
    keywords: ['voice message', 'audio note', 'microphone', 'waveform', 'speech'],
    fixSummary:
      'Placed a capsule microphone and equalized cobalt audio waveform inside a chamfered speech bubble.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M12 18 H48 L53 23 V40 C53 41.8 51.5 43 49.8 43 H24 L17 50 V43 H14.2 L12 40.8 Z' },
        role: 'headerWash',
      },
      { tag: 'rect', attrs: { x: 18, y: 23, width: 6, height: 10, rx: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M16 30 C16 33.5 18.5 35.5 21 35.5 C23.5 35.5 26 33.5 26 30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 35.5, x2: 21, y2: 38.5 }, role: 'stroke' },
      // Waveform bars
      { tag: 'line', attrs: { x1: 31, y1: 28, x2: 31, y2: 33 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 35, y1: 24, x2: 35, y2: 37 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39, y1: 26, x2: 39, y2: 35 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 43, y1: 23, x2: 43, y2: 38 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47, y1: 27, x2: 47, y2: 34 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-video-message',
    index: 4,
    name: 'Video Message',
    category: 'Video, Screens & Events',
    keywords: ['video message', 'clip', 'player', 'recorded', 'verified'],
    fixSummary:
      'Constructed a chamfered 3-dot video player frame with a cobalt play button, progress scrubber, and octagonal pass badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 42, 34, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 22, x2: 52, y2: 22 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 18, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 18, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 18, r: 0.9 }, role: 'solid' },
      { tag: 'polygon', attrs: { points: '27,26 38,31.5 27,37' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 38, y2: 42 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 42, r: 2 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: octagonBadgePath(47, 45, 7) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '44,45 46,47 50,43' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cm-group-chat',
    index: 5,
    name: 'Group Chat',
    category: 'Messaging & Translation',
    keywords: ['group chat', 'channel', 'team', 'conversation', 'users'],
    fixSummary:
      'Balanced three connected group member avatars beneath a chamfered cobalt header chat bubble.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(21, 11, 22, 13, 3.5, 1.5, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 25, y1: 16, x2: 39, y2: 16 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 25, y1: 19.5, x2: 34, y2: 19.5 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M18 39 C18 32 24 28 32 28 C40 28 46 32 46 39' }, role: 'mutedStroke' },
      // 3 member circles
      { tag: 'circle', attrs: { cx: 16, cy: 44, r: 6 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 16, cy: 42.5, r: 2 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 44, r: 6 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 48, cy: 42.5, r: 2 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 38, r: 6.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 36.2, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cm-private-conversation',
    index: 6,
    name: 'Private Conversation',
    category: 'Messaging & Translation',
    keywords: ['private chat', 'encrypted', 'padlock', 'secret', 'dm'],
    fixSummary:
      'Paired dual speech bubbles with a centered cobalt security padlock on the foreground message.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M25 13 H48 L53 18 V33 C53 34.5 51.5 36 50 36 H44 L39 41 V36 H25 C23.5 36 22 34.5 22 33 V16 C22 14.5 23.5 13 25 13 Z' },
        role: 'mutedSurface',
      },
      {
        tag: 'path',
        attrs: { d: 'M11 23 H36 L40 27 V43 C40 44.5 38.5 46 37 46 H22 L16 52 V46 H13 L11 43.5 Z' },
        role: 'headerWash',
      },
      { tag: 'path', attrs: { d: 'M22 33 V30 C22 27.5 29 27.5 29 30 V33' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19.5, y: 33, width: 12, height: 9, rx: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 37.5, r: 1.4 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'cm-message-notification',
    index: 7,
    name: 'Message Notification',
    category: 'Messaging & Translation',
    keywords: ['notification', 'bell', 'alert', 'ping', 'unread'],
    fixSummary:
      'Constructed a chamfered-wash notification bell paired with sound arcs and a solid cobalt octagonal alert badge.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 27 A18 18 0 0 1 20 17' }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: 'M10 31 A22 22 0 0 1 17 14' }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: 'M26 48 A6 6 0 0 0 38 48' }, role: 'mutedSurface' },
      {
        tag: 'path',
        attrs: { d: 'M32 13 C24 13 19 19 19 27 V37 L15 43 V46 H49 V43 L45 37 V27 C45 19 40 13 32 13 Z' },
        role: 'headerWash',
      },
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 13 }, role: 'stroke' },
      { tag: 'path', attrs: { d: octagonBadgePath(46, 18, 8) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 46, y1: 14, x2: 46, y2: 19 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 22, r: 1 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'cm-message-reactions',
    index: 8,
    name: 'Message Reactions',
    category: 'Messaging & Translation',
    keywords: ['reactions', 'emoji', 'smile', 'heart', 'like'],
    fixSummary:
      'Placed clean geometric reaction tokens—smile circle, cobalt heart, and thumbs-up bar—inside a chamfered chat bubble.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M11 17 H48 L53 22 V39 C53 40.5 51.5 42 50 42 H24 L17 49 V42 H13 L11 40 Z' },
        role: 'headerWash',
      },
      // Smile face left
      { tag: 'circle', attrs: { cx: 20, cy: 29.5, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 28.5, r: 0.8 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 28.5, r: 0.8 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M18 31 C19 32.5 21 32.5 22 31' }, role: 'stroke' },
      // Heart center
      {
        tag: 'path',
        attrs: { d: 'M32 34.5 L27.5 30 C26 28.5 26 26 28 25 C29.5 24.3 31.2 25 32 26.5 C32.8 25 34.5 24.3 36 25 C38 26 38 28.5 36.5 30 Z' },
        role: 'blueSolid',
      },
      // Thumbs-up badge right
      { tag: 'rect', attrs: { x: 40, y: 24.5, width: 8.5, height: 10, rx: 2 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '42.5,29.5 44,31 46.5,28' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-message-translation',
    index: 9,
    name: 'Message Translation',
    category: 'Messaging & Translation',
    keywords: ['translation', 'language', 'localize', 'multilingual', 'bubble'],
    fixSummary:
      'Replaced raster "A/あ" characters with crisp geometric script bars inside dual overlapping translation bubbles.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(26, 23, 27, 22, 5, 2.5, 2) }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 34, y1: 31, x2: 46, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 27, x2: 40, y2: 39 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M35 38 C37 35 42 35 45 38' }, role: 'blueStroke' },
      // Front Latin/A bubble
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 27, 22, 5, 2.5, 2) }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '19.5,31 24.5,19 29.5,31' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 27, x2: 27.5, y2: 27 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-message-email',
    index: 10,
    name: 'Message Email',
    category: 'Email & Scheduling',
    keywords: ['message email', 'mail', 'omni-channel', 'bubble', 'envelope'],
    fixSummary:
      'Centered a chamfered email envelope inside dual overlapping message bubbles.',
    primitives: [
      { tag: 'circle', attrs: { cx: 39, cy: 36, r: 14 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 27, cy: 29, r: 16.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 17.5, y: 22, width: 19, height: 14, rx: 2 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '18.5,23.5 27,30 35.5,23.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-real-time-translation',
    index: 11,
    name: 'Real-Time Translation',
    category: 'Messaging & Translation',
    keywords: ['real-time translation', 'interpret', 'bidirectional', 'switch', 'language'],
    fixSummary:
      'Disambiguated duplicate "Message Translation" label into bidirectional swap arrows connecting paired source and target language bubbles.',
    primitives: [
      { tag: 'circle', attrs: { cx: 20, cy: 21, r: 10 }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '16.5,25 20,16.5 23.5,25' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18, y1: 22.5, x2: 22, y2: 22.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 44, cy: 42, r: 10 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 39, y1: 40, x2: 49, y2: 40 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 44, y1: 36.5, x2: 44, y2: 47 }, role: 'stroke' },
      // Swap arcs
      { tag: 'path', attrs: { d: 'M34 19 H44 V28' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,25.5 44,28.5 46.5,25.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M30 45 H20 V35' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17.5,37.5 20,34.5 22.5,37.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'cm-disappearing-messages',
    index: 12,
    name: 'Disappearing Messages',
    category: 'Messaging & Translation',
    keywords: ['disappearing', 'ephemeral', 'timer', 'self-destruct', 'expiry'],
    fixSummary:
      'Paired a chamfered dashed-accent ephemeral message orb with a cobalt countdown timer badge.',
    primitives: [
      { tag: 'circle', attrs: { cx: 28, cy: 30, r: 17 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M20 20 A13 13 0 1 1 16 32', 'stroke-dasharray': '3 3' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '28,22 28,30 33,30' }, role: 'stroke' },
      // Cobalt timer badge bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 9 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 43, y1: 31.5, x2: 43, y2: 34 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,38.5 43,43 46.5,43' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-business-email',
    index: 13,
    name: 'Business Email',
    category: 'Email & Scheduling',
    keywords: ['business email', 'newsletter', 'letter', 'open envelope', 'office'],
    fixSummary:
      'Constructed an open chamfered business envelope revealing a crisp letter sheet.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 24 L32 12 L52 24 V49 H12 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(18, 12, 28, 25, 4.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 23, y1: 18, x2: 40, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 23, y1: 23, x2: 41, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 28, x2: 35, y2: 28 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '12,24 32,37 52,24 52,50 12,50' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 13, y1: 49, x2: 26, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 49, x2: 38, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'cm-email-inbox',
    index: 14,
    name: 'Email Inbox',
    category: 'Email & Scheduling',
    keywords: ['inbox', 'tray', 'received', 'mail', 'queue'],
    fixSummary:
      'Framed stacked unread correspondence inside a chamfered cobalt inbox tray.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(18, 12, 28, 24, 4.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 23, y1: 19, x2: 40, y2: 19 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 23, y1: 24, x2: 38, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 29, x2: 33, y2: 29 }, role: 'mutedStroke' },
      // Inbox tray foreground
      {
        tag: 'path',
        attrs: { d: 'M11 32 H24 L27 37 H37 L40 32 H53 V48 C53 49.5 51.5 51 50 51 H14 C12.5 51 11 49.5 11 48 Z' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'cm-email-attachment',
    index: 15,
    name: 'Email Attachment',
    category: 'Email & Scheduling',
    keywords: ['attachment', 'paperclip', 'email', 'file', 'document'],
    fixSummary:
      'Tucked a crisp oversized cobalt paperclip emblem neatly inside an open chamfered envelope.',
    primitives: [
      { tag: 'path', attrs: { d: 'M12 25 L32 13 L52 25 V50 H12 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(18, 12, 28, 25, 4.5, 0, 1.5) }, role: 'headerWash' },
      {
        tag: 'path',
        attrs: { d: 'M36 18 L27 27 C25 29 25 32 27 34 C29 36 32 36 34 34 L42 26 C45 23 45 18 42 15 C39 12 34 12 31 15 L23 23' },
        role: 'blueStroke',
      },
      { tag: 'polygon', attrs: { points: '12,25 32,38 52,25 52,50 12,50' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cm-email-scheduling',
    index: 16,
    name: 'Email Scheduling',
    category: 'Email & Scheduling',
    keywords: ['email scheduling', 'send later', 'calendar', 'clock', 'campaign'],
    fixSummary:
      'Combined an open envelope holding a calendar card with a bottom-right cobalt schedule clock.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 26 L30 14 L49 26 V49 H11 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(17, 12, 26, 24, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 24, y1: 10, x2: 24, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 10, x2: 36, y2: 15 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 19, width: 5, height: 4, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 28, y: 19, width: 5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 19, width: 5, height: 4, rx: 0.6 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '11,26 30,38 49,26 49,49 11,49' }, role: 'blueAccent' },
      // Schedule clock badge bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 8.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '45,38.5 45,43 48.5,43' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cm-team-communication',
    index: 17,
    name: 'Team Communication',
    category: 'Video, Screens & Events',
    keywords: ['team communication', 'network', 'hub', 'members', 'sync'],
    fixSummary:
      'Symmetrized four peripheral member nodes connected cleanly to a central cobalt team hub.',
    primitives: [
      { tag: 'line', attrs: { x1: 17, y1: 17, x2: 47, y2: 47 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47, y1: 17, x2: 17, y2: 47 }, role: 'blueStroke' },
      // 4 outer user nodes
      { tag: 'circle', attrs: { cx: 16, cy: 16, r: 5.5 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 5.5 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 5.5 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 48, cy: 48, r: 5.5 }, role: 'headerWash' },
      // Center cobalt hub
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 8.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 2.3 }, role: 'inverseSolid' },
      { tag: 'path', attrs: { d: 'M27.5 36.5 C27.5 34 29.5 33 32 33 C34.5 33 36.5 34 36.5 36.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cm-video-conference',
    index: 18,
    name: 'Video Conference',
    category: 'Video, Screens & Events',
    keywords: ['video conference', 'grid', 'call', 'participants', 'webinar'],
    fixSummary:
      'Constructed a chamfered desktop display showing a symmetric 2×2 participant call grid.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 34, 5.5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 10, y1: 29, x2: 54, y2: 29 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 22, height: 17 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 32, y: 29, width: 22, height: 17 }, role: 'blueAccent' },
      // 4 mini participant heads
      { tag: 'circle', attrs: { cx: 21, cy: 19, r: 3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 43, cy: 19, r: 3 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 21, cy: 36, r: 3 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 43, cy: 36, r: 3 }, role: 'blueSolid' },
      // Stand
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 52, x2: 42, y2: 52 }, role: 'stroke' },
    ],
  },
  {
    id: 'cm-online-meeting',
    index: 19,
    name: 'Online Meeting',
    category: 'Video, Screens & Events',
    keywords: ['online meeting', 'video room', 'camera', 'browser', 'webcall'],
    fixSummary:
      'Framed a centered camera room preview inside a chamfered 3-dot window with a solid cobalt corner camera badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 42, 36, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 52, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 21, y: 26, width: 14, height: 11, rx: 2 }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '35,29 41,26 41,37 35,34' }, role: 'blueAccent' },
      // Corner camera badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 44, 8) }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 41.5, y: 41.5, width: 6, height: 5, rx: 1 }, role: 'inverseSolid' },
      { tag: 'polygon', attrs: { points: '47.5,42.5 50.5,41 50.5,47 47.5,45.5' }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'cm-screen-sharing',
    index: 20,
    name: 'Screen Sharing',
    category: 'Video, Screens & Events',
    keywords: ['screen sharing', 'cast', 'mirror', 'display', 'present'],
    fixSummary:
      'Linked dual source and target monitors via opposing cobalt screen-casting arrows.',
    primitives: [
      // Source monitor top-left
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 24, 18, 4, 2, 1.5) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '19,18.5 26,22 19,25.5' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 22, y1: 31, x2: 22, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 36, x2: 28, y2: 36 }, role: 'stroke' },
      // Cast arrows
      { tag: 'path', attrs: { d: 'M37 21 H44 V26' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,24 44,26.5 46.5,24' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M27 42 H20 V38' }, role: 'stroke' },
      // Shared target monitor bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(29, 29, 25, 19, 4, 2, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 41.5, y1: 48, x2: 41.5, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 53, x2: 48, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'cm-scheduled-video-meeting',
    index: 21,
    name: 'Scheduled Video Meeting',
    category: 'Email & Scheduling',
    keywords: ['scheduled meeting', 'calendar', 'video call', 'invite', 'booking'],
    fixSummary:
      'Disambiguated duplicate "Online Meeting" label into a chamfered calendar grid paired with a solid cobalt video badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 13, 40, 36, 5.5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 22, x2: 51, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 9.5, x2: 22, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 9.5, x2: 40, y2: 16 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 27, width: 6, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 27, width: 6, height: 5, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 36, y: 27, width: 6, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 6, height: 5, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 36, width: 6, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: octagonBadgePath(46, 44, 8) }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 41.5, y: 41.5, width: 5.5, height: 5, rx: 0.8 }, role: 'inverseSolid' },
      { tag: 'polygon', attrs: { points: '47.5,42.5 50.5,41 50.5,47 47.5,45.5' }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'cm-remote-screen-control',
    index: 22,
    name: 'Remote Screen Control',
    category: 'Video, Screens & Events',
    keywords: ['remote control', 'screen share', 'cursor', 'presenter', 'assist'],
    fixSummary:
      'Disambiguated duplicate "Screen Sharing" label into a presenter monitor transferring cursor control to a remote display.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 23, 18, 4, 2, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 19, r: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M16 27 C16 24.5 18.5 23.5 21.5 23.5 C24.5 23.5 27 24.5 27 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 18 H44 V24' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,22 44,24.5 46.5,22' }, role: 'blueStroke' },
      // Target screen with cursor
      { tag: 'path', attrs: { d: chamferRectPath(28, 28, 26, 20, 4, 2, 1.5) }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '38,33 38,44 41.5,40.5 45.5,42.5' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 41, y1: 48, x2: 41, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 53, x2: 47, y2: 53 }, role: 'stroke' },
    ],
  },
  {
    id: 'cm-team-announcement',
    index: 23,
    name: 'Team Announcement',
    category: 'Email & Scheduling',
    keywords: ['announcement', 'megaphone', 'broadcast', 'news', 'alert'],
    fixSummary:
      'Constructed an angled megaphone horn with cobalt acoustic ring and crisp sound lines.',
    primitives: [
      { tag: 'path', attrs: { d: 'M19 35 L22 47 H27.5 L25 35' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M12 27 H21 L41 16 V44 L21 35 H12 C10.5 35 9.5 33.5 9.5 32 V30 C9.5 28.5 10.5 27 12 27 Z' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 41, y: 15, width: 4, height: 30, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 49, y1: 24, x2: 54, y2: 20 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 30, x2: 55, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 36, x2: 54, y2: 40 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cm-secure-messaging',
    index: 24,
    name: 'Secure Messaging',
    category: 'Email & Scheduling',
    keywords: ['secure messaging', 'verified chat', 'shield', 'e2ee', 'privacy'],
    fixSummary:
      'Protected paired speech bubbles with a centered solid cobalt security shield and checkmark.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 27, 25, 19, 4, 2, 1.5) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(29, 29, 25, 19, 4, 2, 1.5) }, role: 'mutedSurface' },
      {
        tag: 'path',
        attrs: { d: 'M32 12 L45 17 V28 C45 36.5 39 41.5 32 45 C25 41.5 19 36.5 19 28 V17 Z' },
        role: 'blueSolid',
      },
      { tag: 'polyline', attrs: { points: '26.5,27.5 30,31 37.5,23.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cm-encrypted-data',
    index: 25,
    name: 'Encrypted Data',
    category: 'Data Sync, Security & AI',
    keywords: ['encrypted data', 'database', 'padlock', 'sync', 'security'],
    fixSummary:
      'Locked dual stacked database drums with a central cobalt padlock and bidirectional sync arrows.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 17 V45 C16 48 23 50 32 50 C41 50 48 48 48 45 V17 Z' }, role: 'headerWash' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 17, rx: 16, ry: 4.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M16 27 C16 30 23 32 32 32 C41 32 48 30 48 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M16 37 C16 40 23 42 32 42 C41 42 48 40 48 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 31 V28 C28 25.5 36 25.5 36 28 V31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 25, y: 31, width: 14, height: 11, rx: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 36.5, r: 1.6 }, role: 'inverseSolid' },
    ],
  },
];
