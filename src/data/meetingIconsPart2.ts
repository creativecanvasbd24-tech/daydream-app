import { IconDefinition } from '../types/icon';

export const MEETING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'moderator-headset',
    index: 27,
    name: 'Moderator Headset',
    category: 'Audio, Translation & Timers',
    keywords: ['headset', 'moderator', 'audio', 'chat', 'call'],
    fixSummary: 'Fixed mismatched "STORYBOARD" label to Moderator Headset, stripped border, and centered boom-mic headset over twin dialogue bubbles.',
    primitives: [
      // Back dialogue bubbles
      { tag: 'path', attrs: { d: 'M21 27 L34 27 L34 38 L29 38 L26 42 L26 38 L21 38 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 23 L43 23 L43 33 L39 33 L39 36 L36 33 L32 33 Z' }, role: 'accent' },
      // Headband arc
      { tag: 'path', attrs: { d: 'M15 34 L15 28 C15 18 22 12 32 12 C42 12 49 18 49 28 L49 34' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M18 33 L18 28 C18 20 24 15 32 15 C40 15 46 20 46 28 L46 33' }, role: 'stroke' },
      // Ear cups
      { tag: 'rect', attrs: { x: 11, y: 28, width: 6, height: 13, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 28, width: 6, height: 13, rx: 3 }, role: 'accent' },
      // Boom mic arm
      { tag: 'path', attrs: { d: 'M50 41 C49 47 43 49 35 49' }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 33, cy: 49, rx: 3, ry: 1.8 }, role: 'accent' },
    ],
  },
  {
    id: 'interpretation-headset',
    index: 28,
    name: 'Interpretation Headset',
    category: 'Audio, Translation & Timers',
    keywords: ['interpretation', 'translation', 'headset', 'multilingual', 'speech'],
    fixSummary: 'Stripped outer border and converted "speech translate" bubble text into clean audio waveform & translation arrows.',
    primitives: [
      // Central speech translation bubble
      { tag: 'path', attrs: { d: 'M21 21 C21 19 23 18 25 18 L39 18 C41 18 43 19 43 21 L43 32 C43 34 41 35 39 35 L33 35 L29 40 L29 35 L25 35 C23 35 21 34 21 32 Z' }, role: 'surface' },
      // Clean dialogue/wave lines replacing "speech translate"
      { tag: 'line', attrs: { x1: 26, y1: 24, x2: 38, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 28.5, x2: 34, y2: 28.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 28.5, r: 1.1 }, role: 'solid', noStroke: true },
      // Headband & ear cups
      { tag: 'path', attrs: { d: 'M15 33 L15 27 C15 17 22 11 32 11 C42 11 49 17 49 27 L49 33' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 27, width: 6, height: 14, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 27, width: 6, height: 14, rx: 3 }, role: 'accent' },
      // Boom mic
      { tag: 'path', attrs: { d: 'M50 41 C49 47 43 49 35 49' }, role: 'stroke' },
      { tag: 'ellipse', attrs: { cx: 33, cy: 49, rx: 3, ry: 1.8 }, role: 'accent' },
    ],
  },
  {
    id: 'translation-receiver',
    index: 29,
    name: 'Translation Receiver',
    category: 'Audio, Translation & Timers',
    keywords: ['receiver', 'translation', 'channel', 'earpiece', 'wireless'],
    fixSummary: 'Deduplicated duplicate "「DATA HANDOUT" receiver cell, stripped border, and refined pocket receiver with antenna and wired earpiece.',
    primitives: [
      // Receiver chassis + antenna
      { tag: 'rect', attrs: { x: 19, y: 12, width: 3.5, height: 10, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 22, width: 22, height: 30, rx: 3 }, role: 'accent' },
      // Channel screen
      { tag: 'rect', attrs: { x: 18, y: 26, width: 14, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 29.5, x2: 29, y2: 29.5 }, role: 'stroke' },
      // 3 channel dials + speaker emblem
      { tag: 'circle', attrs: { cx: 19.5, cy: 38.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 38.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 30.5, cy: 38.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 45.5, r: 3 }, role: 'surface' },
      // Wired earpiece right
      { tag: 'path', attrs: { d: 'M29 22 C29 14 48 12 48 25 L48 31' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 48, cy: 33, r: 3.2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M48 36.2 L48 39' }, role: 'stroke' },
    ],
  },
  {
    id: 'presentation-clicker',
    index: 30,
    name: 'Presentation Clicker',
    category: 'Presentation & AV Gear',
    keywords: ['clicker', 'presenter', 'slide changer', 'remote', 'wireless'],
    fixSummary: 'Stripped outer border and centered angled slim slide clicker with play, laser, and navigation buttons plus signal waves.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M14 43 L37 20 C39 18 42 18 44 20 C46 22 46 25 44 27 L21 50 C19 52 16 52 14 50 C12 48 12 45 14 43 Z' },
        role: 'accent',
      },
      { tag: 'circle', attrs: { cx: 36, cy: 28, r: 3.2 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '29,31 33,31 31,35' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 23, cy: 41, rx: 2, ry: 4, transform: 'rotate(-45 23 41)' }, role: 'surface' },
      // Wireless signal arcs
      { tag: 'path', attrs: { d: 'M42 14 A8 8 0 0 1 50 22' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 10 A13 13 0 0 1 54 20' }, role: 'stroke' },
    ],
  },
  {
    id: 'document-camera',
    index: 31,
    name: 'Document Camera',
    category: 'Presentation & AV Gear',
    keywords: ['document camera', 'visualizer', 'overhead', 'projector', 'scan'],
    fixSummary: 'Stripped outer border and centered overhead document visualizer stand with camera head, articulated arm, and illuminated page.',
    primitives: [
      // Base tray & document sheet
      { tag: 'polygon', attrs: { points: '13,48 51,48 53,52 11,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '25,40 47,40 50,48 22,48' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 43, x2: 43, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 45.5, x2: 41, y2: 45.5 }, role: 'stroke' },
      // Vertical stand arm
      { tag: 'rect', attrs: { x: 16, y: 14, width: 4.5, height: 34 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 14, width: 17, height: 4 }, role: 'surface' },
      // Camera head
      { tag: 'rect', attrs: { x: 31, y: 12, width: 10, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.5, y: 15, width: 5, height: 2.5, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 24, x2: 36, y2: 27 }, role: 'stroke' },
    ],
  },
  {
    id: 'discussion-token',
    index: 32,
    name: 'Discussion Token',
    category: 'Engagement, Rooms & Badges',
    keywords: ['discussion token', 'talking piece', 'moderation', 'speech', 'turn'],
    fixSummary: 'Stripped outer border and built symmetrical 8-segment talking chip token with centered dialogue bubble.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 14 }, role: 'surface' },
      // Radial chip notches
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 32, x2: 18, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 32, x2: 52, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17.8, y1: 17.8, x2: 22.1, y2: 22.1 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.9, y1: 41.9, x2: 46.2, y2: 46.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.2, y1: 17.8, x2: 41.9, y2: 22.1 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.1, y1: 41.9, x2: 17.8, y2: 46.2 }, role: 'stroke' },
      // Center speech bubble
      { tag: 'path', attrs: { d: 'M24 27 C24 25 26 24 28 24 L36 24 C38 24 40 25 40 27 L40 34 C40 36 38 37 36 37 L31 37 L27 40 L27 37 C25 37 24 36 24 34 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 30.5, r: 1.1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 32, cy: 30.5, r: 1.1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 35.5, cy: 30.5, r: 1.1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'sticky-notes',
    index: 33,
    name: 'Sticky Notes',
    category: 'Boards, Notes & Facilitation',
    keywords: ['sticky notes', 'post-it', 'brainstorm', 'ideation', 'workshop'],
    fixSummary: 'Deduplicated repeated Sticky Notes cell, stripped outer border, and layered 3 overlapping notes with clean writing lines.',
    primitives: [
      // Back note top-right
      { tag: 'rect', attrs: { x: 26, y: 12, width: 24, height: 22, rx: 1 }, role: 'accent' },
      // Front-left note with scribble
      { tag: 'rect', attrs: { x: 11, y: 16, width: 24, height: 22, rx: 1 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M15 24 C17 20 19 26 21 22 C23 20 24 24 29 23' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 30, x2: 25, y2: 30 }, role: 'stroke' },
      // Bottom-right folded note
      { tag: 'path', attrs: { d: 'M26 30 L51 30 L51 45 L44 52 L26 52 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '44,52 44,45 51,45' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 37, x2: 45, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 42, x2: 42, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'facilitation-board',
    index: 34,
    name: 'Facilitation Board',
    category: 'Boards, Notes & Facilitation',
    keywords: ['facilitation board', 'kanban', 'rolling whiteboard', 'sticky cards', 'workshop'],
    fixSummary: 'Deduplicated repeated Facilitation Board cell, stripped outer border, and aligned rolling whiteboard frame with workshop sticky cards.',
    primitives: [
      // Frame & rolling stand
      { tag: 'rect', attrs: { x: 11, y: 13, width: 42, height: 32, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 16, width: 36, height: 25, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 16, x2: 23, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 16, x2: 35, y2: 41 }, role: 'stroke' },
      // Cards on columns
      { tag: 'rect', attrs: { x: 16, y: 19, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 27, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 21, width: 6, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 31, width: 5, height: 5, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 19, width: 7, height: 6, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 29, width: 6, height: 5, rx: 0.5 }, role: 'accent' },
      // Legs & casters
      { tag: 'line', attrs: { x1: 17, y1: 45, x2: 17, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 45, x2: 47, y2: 50 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 52, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 52, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'attendance-register',
    index: 35,
    name: 'Attendance Register',
    category: 'Agendas, Minutes & Actions',
    keywords: ['attendance', 'register', 'sign-in', 'roll call', 'roster'],
    fixSummary: 'Stripped outer border and centered clipboard roster with 4 participant avatars, checkmarks, signature, and vertical pen.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 13, width: 32, height: 40, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 17, width: 26, height: 33, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 10, width: 12, height: 5, rx: 1.5 }, role: 'accent' },
      // 3 participant rows + checkmarks
      { tag: 'circle', attrs: { cx: 20, cy: 23, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 23, x2: 33, y2: 23 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,23 36.5,24.5 38.5,21.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20, cy: 30, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 30, x2: 33, y2: 30 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,30 36.5,31.5 38.5,28.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20, cy: 37, r: 1.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 37, x2: 33, y2: 37 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,37 36.5,38.5 38.5,35.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20, cy: 44, r: 1.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M26 45 C28 42 30 47 33 44 C35 43 36 46 38 45' }, role: 'stroke' },
      // Pen on right
      { tag: 'rect', attrs: { x: 47, y: 16, width: 5, height: 29, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '47,45 52,45 49.5,51' }, role: 'surface' },
    ],
  },
  {
    id: 'turn-taking-tokens',
    index: 36,
    name: 'Turn-Taking Tokens',
    category: 'Engagement, Rooms & Badges',
    keywords: ['tokens', 'turn taking', 'dialogue chips', 'moderation', 'queue'],
    fixSummary: 'Disambiguated duplicate "DISCUSSION TOKEN" label to Turn-Taking Tokens and aligned paired overlapping segmented dialogue chips.',
    primitives: [
      // Top-left token
      { tag: 'circle', attrs: { cx: 25, cy: 25, r: 13 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 25, r: 9 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 22 L30 22 L30 27 L25 27 L22 30 L22 27 L20 27 Z' }, role: 'accent' },
      // Bottom-right overlapping token
      { tag: 'circle', attrs: { cx: 39, cy: 39, r: 13 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 39, r: 9 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 36 L44 36 L44 41 L41 41 L41 44 L38 41 L34 41 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37, cy: 38.5, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 39, cy: 38.5, r: 0.9 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 41, cy: 38.5, r: 0.9 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'slide-template',
    index: 37,
    name: 'Slide Template',
    category: 'Boards, Notes & Facilitation',
    keywords: ['slide template', 'deck folder', 'presentation', 'layout', 'theme'],
    fixSummary: 'Stripped outer border and built clean presentation template folder containing slide preview card and tripod easel icon.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 16 C11 14 13 13 15 13 L25 13 L29 17 L50 17 C52 17 53 18 53 20 L53 48 C53 50 52 51 50 51 L14 51 C12 51 11 50 11 48 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16, y: 22, width: 32, height: 24, rx: 1.5 }, role: 'surface' },
      // Tripod screen emblem inside folder
      { tag: 'rect', attrs: { x: 22, y: 26, width: 12, height: 9, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 35, x2: 24, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 35, x2: 28, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 35, x2: 32, y2: 42 }, role: 'stroke' },
      // Slide text lines right
      { tag: 'line', attrs: { x1: 37, y1: 28, x2: 44, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 32, x2: 44, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 36, x2: 42, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'storyboard',
    index: 38,
    name: 'Storyboard',
    category: 'Boards, Notes & Facilitation',
    keywords: ['storyboard', 'sequence', 'frames', 'workflow', 'scenes'],
    fixSummary: 'Stripped outer border and aligned 4-frame presentation storyboard sequence with directional flow chevrons.',
    primitives: [
      // Frame 1 (top-left landscape)
      { tag: 'rect', attrs: { x: 12, y: 13, width: 17, height: 14, rx: 1.2 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '14,24 18,19 22,23 25,20 28,24' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 1.3 }, role: 'accent' },
      // Frame 2 (top-right presenter)
      { tag: 'rect', attrs: { x: 35, y: 13, width: 17, height: 14, rx: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 18, r: 1.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 16, width: 5, height: 6, rx: 0.6 }, role: 'accent' },
      // Frame 3 (bottom-left diagram)
      { tag: 'rect', attrs: { x: 12, y: 37, width: 17, height: 14, rx: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17, cy: 42, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 46, r: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18.5, y1: 43, x2: 22.5, y2: 45 }, role: 'stroke' },
      // Frame 4 (bottom-right play card)
      { tag: 'rect', attrs: { x: 35, y: 37, width: 17, height: 14, rx: 1.2 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '42,41 47,44 42,47' }, role: 'accent' },
      // Flow chevrons
      { tag: 'polyline', attrs: { points: '31,18.5 33,20 31,21.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,30 43.5,32 42,34' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '31,42.5 33,44 31,45.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'data-handout',
    index: 39,
    name: 'Data Handout',
    category: 'Agendas, Minutes & Actions',
    keywords: ['data handout', 'report', 'pie chart', 'brief', 'analytics'],
    fixSummary: 'Matched Data Handout to true pie-chart report sheet, stripped outer border, and aligned 3-sector pie chart with report lines.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 11 L41 11 L49 19 L49 52 L16 52 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // Pie chart
      { tag: 'circle', attrs: { cx: 32, cy: 28, r: 9.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 28 L32 18.5 A9.5 9.5 0 0 1 41.5 28 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 28, x2: 25, y2: 34.5 }, role: 'stroke' },
      // Summary lines
      { tag: 'line', attrs: { x1: 21, y1: 42, x2: 43, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 46.5, x2: 39, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'room-placard',
    index: 40,
    name: 'Room Placard',
    category: 'Engagement, Rooms & Badges',
    keywords: ['room placard', 'door sign', 'occupied', 'meeting room', 'status'],
    fixSummary: 'Stripped outer border and converted "ROOM A / OCCUPIED" font text into clean door plaque header bar and occupancy status badge.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 44, height: 30, rx: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 20, width: 38, height: 24, rx: 2 }, role: 'surface' },
      // Room identifier bar replacing "ROOM A"
      { tag: 'rect', attrs: { x: 18, y: 24, width: 28, height: 4.5, rx: 1 }, role: 'accent' },
      // Occupancy status pill replacing "OCCUPIED"
      { tag: 'rect', attrs: { x: 19, y: 33, width: 26, height: 7, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 36.5, x2: 40, y2: 36.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'pointer-stick',
    index: 41,
    name: 'Pointer Stick',
    category: 'Presentation & AV Gear',
    keywords: ['pointer stick', 'telescoping wand', 'baton', 'presenter', 'extendable'],
    fixSummary: 'Stripped outer border and built clean diagonal telescoping presenter baton with ribbed handle grip, stepped sleeves, and ball tip.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,48 25,35 28,38 15,51' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26.5, y1: 36.5, x2: 49, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 29, x2: 34, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 21, x2: 42, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 50.5, cy: 12.5, r: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 13.5, cy: 49.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'digital-timer',
    index: 42,
    name: 'Digital Timer',
    category: 'Audio, Translation & Timers',
    keywords: ['digital timer', 'lcd clock', 'countdown', 'session time', 'stopwatch'],
    fixSummary: 'Stripped outer border and converted "12:34" raster readout into crisp geometric LCD display bars and dual top control tabs.',
    primitives: [
      { tag: 'rect', attrs: { x: 17, y: 15, width: 7, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 15, width: 7, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 18, width: 44, height: 27, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 22, width: 36, height: 19, rx: 1.5 }, role: 'surface' },
      // Clean geometric readout bars
      { tag: 'line', attrs: { x1: 19, y1: 26, x2: 19, y2: 37 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,26 28,26 28,31.5 23,31.5 23,37 28,37' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 31.5, cy: 29, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 31.5, cy: 34, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'polyline', attrs: { points: '35,26 39.5,26 39.5,37 35,37' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 31.5, x2: 39.5, y2: 31.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,26 43,31.5 47,31.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 26, x2: 47, y2: 37 }, role: 'stroke' },
      // Feet
      { tag: 'rect', attrs: { x: 15, y: 45, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 45, width: 5, height: 3, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'question-card',
    index: 43,
    name: 'Question Card',
    category: 'Engagement, Rooms & Badges',
    keywords: ['question card', 'comment card', 'q&a', 'feedback', 'audience'],
    fixSummary: 'Stripped outer border and converted "?" and "COMMENT —" font text into pure geometric question emblem and ruled comment lines.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 12 L47 12 L47 46 L41 52 L17 52 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,52 41,46 47,46' }, role: 'accent' },
      // Pure vector question mark
      { tag: 'path', attrs: { d: 'M27.5 23 C27.5 18.5 36.5 18.5 36.5 23.5 C36.5 26.5 32 27.5 32 31' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 35.5, r: 1.5 }, role: 'solid', noStroke: true },
      // Ruled comment lines replacing "COMMENT —"
      { tag: 'line', attrs: { x1: 22, y1: 41, x2: 42, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 45.5, x2: 36, y2: 45.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'feedback-box',
    index: 44,
    name: 'Feedback Box',
    category: 'Engagement, Rooms & Badges',
    keywords: ['feedback box', 'suggestion box', 'ballot', 'vote', 'survey'],
    fixSummary: 'Stripped outer border and centered suggestion box with top insertion envelope and front comment emblem.',
    primitives: [
      // Envelope entering slot
      { tag: 'polygon', attrs: { points: '22,19 32,11 42,19 39,25 25,25' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '22,19 32,23 42,19' }, role: 'stroke' },
      // Box top & slot
      { tag: 'polygon', attrs: { points: '14,25 50,25 53,31 11,31' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 28, x2: 42, y2: 28 }, role: 'stroke' },
      // Box body & front speech badge
      { tag: 'rect', attrs: { x: 13, y: 31, width: 38, height: 21, rx: 1.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24 36 L40 36 L40 45 L34 45 L32 48 L30 45 L24 45 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 39.5, x2: 37, y2: 39.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 42.5, x2: 34, y2: 42.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'roundtable-seating',
    index: 45,
    name: 'Roundtable Seating',
    category: 'Engagement, Rooms & Badges',
    keywords: ['roundtable', 'seating', 'conference table', 'chairs', 'layout'],
    fixSummary: 'Deduplicated duplicate Roundtable Seating cell, stripped outer border, and arranged 8 chairs radially at exact 45° symmetry.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9.5 }, role: 'surface' },
      // 8 symmetrical radial chairs (0, 45, 90, 135, 180, 225, 270, 315 deg)
      { tag: 'rect', attrs: { x: 28.5, y: 11, width: 7, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28.5, y: 48, width: 7, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 11, y: 28.5, width: 5, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48, y: 28.5, width: 5, height: 7, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.5, y: 14.5, width: 7, height: 5, rx: 1.5, transform: 'rotate(45 45 17)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15.5, y: 44.5, width: 7, height: 5, rx: 1.5, transform: 'rotate(45 19 47)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15.5, y: 14.5, width: 7, height: 5, rx: 1.5, transform: 'rotate(-45 19 17)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.5, y: 44.5, width: 7, height: 5, rx: 1.5, transform: 'rotate(-45 45 47)' }, role: 'accent' },
    ],
  },
  {
    id: 'clipped-attendee-badge',
    index: 46,
    name: 'Clipped Attendee Badge',
    category: 'Engagement, Rooms & Badges',
    keywords: ['attendee badge', 'name tag', 'clip', 'pass', 'credentials'],
    fixSummary: 'Fixed severe typo "ATTENDEE VOLDER" to Clipped Attendee Badge, stripped border, and centered horizontal ID pass with metal clip.',
    primitives: [
      { tag: 'rect', attrs: { x: 29, y: 12, width: 6, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 1.1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 21, width: 42, height: 28, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 24, width: 36, height: 22, rx: 1 }, role: 'surface' },
      // Photo block left
      { tag: 'rect', attrs: { x: 17, y: 27, width: 12, height: 15, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 32, r: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M19 40 C19 37.5 21 36.5 23 36.5 C25 36.5 27 37.5 27 40 Z' }, role: 'surface' },
      // Credential lines right
      { tag: 'line', attrs: { x1: 33, y1: 29, x2: 47, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 34, x2: 45, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 39, x2: 47, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 43, x2: 41, y2: 43 }, role: 'stroke' },
    ],
  },
  {
    id: 'lanyard-badge-holder',
    index: 47,
    name: 'Lanyard Badge Holder',
    category: 'Engagement, Rooms & Badges',
    keywords: ['lanyard', 'badge holder', 'conference pass', 'id', 'neck strap'],
    fixSummary: 'Stripped outer border and centered V-strap lanyard badge holder with crisp avatar block and credential lines.',
    primitives: [
      { tag: 'polygon', attrs: { points: '22,10 27,10 33,24 29,24' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '42,10 37,10 31,24 35,24' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 22, width: 6, height: 6, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 28, width: 28, height: 24, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 21, y: 34, width: 10, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26, cy: 38.5, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22.5 45 C22.5 43 24 42 26 42 C28 42 29.5 43 29.5 45 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 34, y1: 36, x2: 43, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 40.5, x2: 43, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 45, x2: 41, y2: 45 }, role: 'stroke' },
    ],
  },
  {
    id: 'laser-remote',
    index: 48,
    name: 'Laser Remote',
    category: 'Presentation & AV Gear',
    keywords: ['laser remote', 'presenter', 'clicker', 'wireless', 'ergonomic'],
    fixSummary: 'Stripped outer border and centered vertical ergonomic laser remote with top beam emission rays and recessed thumb controls.',
    primitives: [
      // Top beam lines
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 13, x2: 30, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 13, x2: 34, y2: 16 }, role: 'stroke' },
      // Contoured handheld remote
      { tag: 'path', attrs: { d: 'M25 26 C25 20 28 17 32 17 C36 17 39 20 39 26 L38 45 C38 50 35 53 32 53 C29 53 26 50 26 45 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 2.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 2.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 43, rx: 1.6, ry: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'meeting-recorder',
    index: 49,
    name: 'Meeting Recorder',
    category: 'Audio, Translation & Timers',
    keywords: ['recorder', 'dictaphone', 'audio log', 'minutes', 'voice memo'],
    fixSummary: 'Stripped outer border and converted "REC" text into crisp solid recording indicator dot with horizontal header bar and speaker matrix.',
    primitives: [
      { tag: 'rect', attrs: { x: 20, y: 12, width: 24, height: 40, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 16, width: 16, height: 11, rx: 1.2 }, role: 'surface' },
      // Record dot + header bar replacing "REC"
      { tag: 'circle', attrs: { cx: 27.5, cy: 21.5, r: 1.8 }, role: 'solid', noStroke: true },
      { tag: 'line', attrs: { x1: 31, y1: 21.5, x2: 37.5, y2: 21.5 }, role: 'stroke' },
      // Transport buttons
      { tag: 'circle', attrs: { cx: 26, cy: 32.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32.5, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38, cy: 32.5, r: 2 }, role: 'surface' },
      // Speaker grill dots
      { tag: 'circle', attrs: { cx: 26, cy: 40, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 30, cy: 40, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 34, cy: 40, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 38, cy: 40, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 26, cy: 44.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 30, cy: 44.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 34, cy: 44.5, r: 1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 38, cy: 44.5, r: 1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'speaking-queue',
    index: 50,
    name: 'Speaking Queue',
    category: 'Engagement, Rooms & Badges',
    keywords: ['speaking queue', 'speakers list', 'lineup', 'order', 'turn'],
    fixSummary: 'Stripped outer border and converted "1 / 2 / 3" list numerals into pure geometric vector badges alongside 3 speaker cards.',
    primitives: [
      // Slot 1
      { tag: 'rect', attrs: { x: 12, y: 12, width: 40, height: 11, rx: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 17.5, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 16.5, r: 1.3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 15.5, x2: 26, y2: 19.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 17.5, x2: 47, y2: 17.5 }, role: 'stroke' },
      // Slot 2
      { tag: 'rect', attrs: { x: 12, y: 26.5, width: 40, height: 11, rx: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 31, r: 1.3 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '25,30 27.5,30 27.5,32 25,32 25,34 27.5,34' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 32, x2: 47, y2: 32 }, role: 'stroke' },
      // Slot 3
      { tag: 'rect', attrs: { x: 12, y: 41, width: 40, height: 11, rx: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 46.5, r: 4 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 45.5, r: 1.3 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '25,44.5 27.5,44.5 27.5,48.5 25,48.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25.5, y1: 46.5, x2: 27.5, y2: 46.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 46.5, x2: 47, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'equipment-case',
    index: 51,
    name: 'Equipment Case',
    category: 'Presentation & AV Gear',
    keywords: ['equipment case', 'flight case', 'av gear', 'pelican case', 'storage'],
    fixSummary: 'Stripped outer border and built symmetrical heavy-duty AV equipment case with ribbed reinforcement straps and dual latches.',
    primitives: [
      { tag: 'path', attrs: { d: 'M25 18 L25 14 C25 12.5 26 12 28 12 L36 12 C38 12 39 12.5 39 14 L39 18' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 18, width: 42, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 16, width: 5, height: 36, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 16, width: 5, height: 36, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 27, x2: 53, y2: 27 }, role: 'stroke' },
      // Dual front latches
      { tag: 'rect', attrs: { x: 17.5, y: 24, width: 6, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 24, width: 6, height: 6, rx: 1 }, role: 'accent' },
      // Vertical structural ribs
      { tag: 'line', attrs: { x1: 29, y1: 31, x2: 29, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 31, x2: 35, y2: 46 }, role: 'stroke' },
    ],
  },
];
