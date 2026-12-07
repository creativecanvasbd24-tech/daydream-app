import { IconDefinition } from '../types/icon';

export const LEGAL_COURTROOM_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'law-report-shelf',
    index: 21,
    name: 'Law Report Shelf',
    category: 'Case Files, Books & Archives',
    keywords: ['law library', 'bookshelf', 'law reports', 'volumes', 'legal research'],
    fixSummary: 'Normalized mixed wood/navy/gold colors and aligned two symmetric shelves of upright and tilted law volumes with uniform spine bands.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 15, width: 38, height: 15 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 13, y: 33, width: 38, height: 15 }, role: 'surface' },
      // Top shelf books
      { tag: 'rect', attrs: { x: 15, y: 17, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 17, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 18, width: 5, height: 12 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 17, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '38,18 42.5,17 45,30 40.5,30' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 17, width: 3.5, height: 13 }, role: 'surface' },
      // Bottom shelf books
      { tag: 'rect', attrs: { x: 15, y: 35, width: 4.5, height: 13 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 20.5, y: 35, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 36, width: 4, height: 12 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 35, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36.5, y: 35, width: 4.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 36, width: 4, height: 12 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46.5, y: 35, width: 3, height: 13 }, role: 'accent' },
    ],
  },
  {
    id: 'court-calendar',
    index: 22,
    name: 'Court Calendar',
    category: 'Evidence, Dockets & Research',
    keywords: ['court calendar', 'hearing date', 'docket schedule', 'gavel', 'deadline'],
    fixSummary: 'Normalized blue/amber calendar blocks into unified duotone grid with circled hearing date and mini gavel badge bottom-right.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 15, width: 38, height: 34, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 17 C11 15.8 12 15 13 15 L47 15 C48 15 49 15.8 49 17 L49 23 L11 23 Z' }, role: 'accent' },
      // Calendar rings
      { tag: 'rect', attrs: { x: 18, y: 11, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 11, width: 3, height: 6, rx: 1.5 }, role: 'accent' },
      // Calendar date blocks
      { tag: 'rect', attrs: { x: 15, y: 27, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 27, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31, y: 27, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39, y: 27, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 34, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25.5, cy: 36, r: 3.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 34, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 41, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 41, width: 5, height: 4, rx: 0.6 }, role: 'accent' },
      // Mini gavel bottom-right
      { tag: 'polygon', attrs: { points: '39,40 45,35 48,38 42,43' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 45, y1: 41, x2: 53, y2: 49 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 36, y: 47, width: 11, height: 3, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'hearing-notice',
    index: 23,
    name: 'Hearing Notice',
    category: 'Pleadings, Writs & Orders',
    keywords: ['notice of hearing', 'hourglass', 'court time', 'summons', 'schedule'],
    fixSummary: 'Stripped "NOTICE OF HEARING" text and normalized brass hourglass tint, pairing crisp document with symmetrical hourglass timer.',
    primitives: [
      { tag: 'path', attrs: { d: 'M13 11 L36 11 L43 18 L43 51 L13 51 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '36,11 36,18 43,18' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 17, width: 15, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 25, x2: 38, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 30, x2: 33, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 29, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 40, x2: 29, y2: 40 }, role: 'stroke' },
      // Hourglass overlapping bottom-right
      { tag: 'rect', attrs: { x: 34, y: 29, width: 18, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 50, width: 18, height: 3, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 32 L50 32 L44 41 L50 50 L36 50 L42 41 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '38.5,48.5 47.5,48.5 43,43.5' }, role: 'accent' },
    ],
  },
  {
    id: 'trial-bundle',
    index: 24,
    name: 'Trial Bundle',
    category: 'Case Files, Books & Archives',
    keywords: ['trial bundle', 'ring binder', 'court binder', 'briefcase file', 'dossier'],
    fixSummary: 'Removed "TRIAL BUNDLE" text and normalized navy binder into crisp isometric ring binder with spine label, rivets, and page block.',
    primitives: [
      // Isometric front cover & spine
      { tag: 'polygon', attrs: { points: '17,15 39,11 39,47 17,53' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,11 49,15 49,49 39,47' }, role: 'surface' },
      // Spine & front cover label plates
      { tag: 'polygon', attrs: { points: '23,23 34,21 34,31 23,33' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 25, y1: 26, x2: 32, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 29, x2: 32, y2: 28 }, role: 'stroke' },
      // Spine ring rivets
      { tag: 'circle', attrs: { cx: 20, cy: 36, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 43, r: 1.5 }, role: 'surface' },
      // Page lines on right side
      { tag: 'line', attrs: { x1: 42, y1: 16, x2: 42, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 17, x2: 45, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'research-magnifier',
    index: 25,
    name: 'Research Magnifier',
    category: 'Evidence, Dockets & Research',
    keywords: ['legal research', 'magnifying glass', 'review', 'case law', 'inspection'],
    fixSummary: 'Stripped "RESEARCH" font text from inside the magnifying lens and replaced with crisp document text rules and lens glare arc.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 11 L41 11 L49 19 L49 51 L17 51 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 19, x2: 38, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 42, x2: 39, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 46, x2: 35, y2: 46 }, role: 'stroke' },
      // Magnifying glass overlapping center
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 30, r: 8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 29, x2: 34, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 33, x2: 31, y2: 33 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '36,39 39,36 53,50 50,53' }, role: 'accent' },
    ],
  },
  {
    id: 'court-sketchpad',
    index: 26,
    name: 'Court Sketchpad',
    category: 'Evidence, Dockets & Research',
    keywords: ['courtroom sketch', 'sketchpad', 'artist', 'drawing', 'pencil'],
    fixSummary: 'Replaced messy courtroom sketch scribbles with clean minimalist bench geometry, aligned top spiral rings, and diagonal pencil.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 15, width: 32, height: 37, rx: 1.5 }, role: 'surface' },
      // Evenly spaced top spiral rings
      { tag: 'rect', attrs: { x: 18, y: 12, width: 2.2, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 12, width: 2.2, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 12, width: 2.2, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 12, width: 2.2, height: 6, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 12, width: 2.2, height: 6, rx: 1 }, role: 'accent' },
      // Minimalist courtroom bench sketch inside pad
      { tag: 'circle', attrs: { cx: 30, cy: 25, r: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 30, width: 20, height: 10, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 46 Q25 43 32 46' }, role: 'stroke' },
      // Angled wooden pencil right side
      { tag: 'polygon', attrs: { points: '49,21 53,24 41,45 37,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '37,42 41,45 36,48' }, role: 'surface' },
    ],
  },
  {
    id: 'billing-timesheet',
    index: 27,
    name: 'Billing Timesheet',
    category: 'Evidence, Dockets & Research',
    keywords: ['billable hours', 'timesheet', 'legal billing', 'invoice', 'clock'],
    fixSummary: 'Removed "BILLING TIMESHEET" text and mixed blue/green colors, aligning clean clock dial, 3-column time log, and mini checklist.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 12 L41 12 L49 20 L49 50 L17 50 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,12 41,20 49,20' }, role: 'accent' },
      // Title bar & 3x3 time grid
      { tag: 'rect', attrs: { x: 27, y: 16, width: 12, height: 3, rx: 0.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 24, width: 22, height: 16, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 24, width: 22, height: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 44, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 36, x2: 44, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 24, x2: 30, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 24, x2: 37, y2: 40 }, role: 'stroke' },
      // Clock badge top-left
      { tag: 'circle', attrs: { cx: 18, cy: 19, r: 7 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M18 15 V19 L21 21' }, role: 'stroke' },
      // Mini clipboard checklist bottom-right
      { tag: 'rect', attrs: { x: 39, y: 37, width: 13, height: 16, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 39, width: 9, height: 12, rx: 0.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 43 L44.5 44.5 L48 41' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 48 L44.5 49.5 L48 46' }, role: 'stroke' },
    ],
  },
  {
    id: 'client-intake',
    index: 28,
    name: 'Client Intake',
    category: 'Pleadings, Writs & Orders',
    keywords: ['client intake', 'onboarding', 'consultation', 'profile', 'checklist'],
    fixSummary: 'Stripped "CLIENT INTAKE" text and normalized blue/green tints into crisp user portrait, header bars, and 3 aligned checkmarks.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      // User avatar top-left
      { tag: 'circle', attrs: { cx: 24, cy: 21, r: 5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 19.5, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 24.5 C21 22.8 27 22.8 27 24.5' }, role: 'stroke' },
      // Header title bars
      { tag: 'rect', attrs: { x: 31, y: 18, width: 11, height: 3, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 23.5, x2: 43, y2: 23.5 }, role: 'stroke' },
      // 3 intake checkmark rows
      { tag: 'path', attrs: { d: 'M20 32 L22 34 L25.5 30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 32.5, x2: 44, y2: 32.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 39 L22 41 L25.5 37' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 39.5, x2: 42, y2: 39.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 46 L22 48 L25.5 44' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 46.5, x2: 40, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'conflict-check',
    index: 29,
    name: 'Conflict Check',
    category: 'Pleadings, Writs & Orders',
    keywords: ['conflict check', 'ethics', 'screening', 'clipboard', 'compliance'],
    fixSummary: 'Stripped "CONFLICT CHECK" text and normalized brown/green colors into crisp clipboard with 4 evenly spaced checked boxes.',
    primitives: [
      { tag: 'rect', attrs: { x: 15, y: 15, width: 34, height: 38, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 28, height: 32, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 25, y: 12, width: 14, height: 5, rx: 1.5 }, role: 'accent' },
      // Title bar
      { tag: 'rect', attrs: { x: 23, y: 20, width: 18, height: 3, rx: 0.5 }, role: 'accent' },
      // 4 uniform checkboxes + entry lines
      { tag: 'rect', attrs: { x: 21, y: 26, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 28, x2: 43, y2: 28 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 32, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 34, x2: 43, y2: 34 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 38, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 40, x2: 43, y2: 40 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 44, width: 4, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28, y1: 46, x2: 39, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'attorney-file',
    index: 30,
    name: 'Attorney File',
    category: 'Case Files, Books & Archives',
    keywords: ['attorney file', 'accordion folder', 'case folder', 'expanding file', 'legal'],
    fixSummary: 'Normalized dark navy and tan colors into unified duotone expanding folder with 4 clean fanned document dividers.',
    primitives: [
      // Back folder cover
      { tag: 'polygon', attrs: { points: '12,21 26,18 27,48 16,49' }, role: 'accent' },
      // Fanned internal tabbed dividers
      { tag: 'polygon', attrs: { points: '18,22 36,16 39,46 18,48' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '23,23 43,17 44,46 22,49' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '27,25 49,20 48,47 26,50' }, role: 'surface' },
      // Front angled folder cover
      { tag: 'polygon', attrs: { points: '28,28 53,24 49,49 24,52' }, role: 'accent' },
    ],
  },
  {
    id: 'discovery-box',
    index: 31,
    name: 'Discovery Box',
    category: 'Case Files, Books & Archives',
    keywords: ['discovery box', 'banker box', 'evidence archive', 'litigation', 'folders'],
    fixSummary: 'Removed "DISCOVERY" font text and brown cardboard tint, building clean isometric storage box packed with parallel folders.',
    primitives: [
      // Folders sticking out of top
      { tag: 'polygon', attrs: { points: '14,22 30,13 48,18 32,27' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 23, x2: 34, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 25, x2: 39, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 27, x2: 44, y2: 18 }, role: 'stroke' },
      // Left front side with label bar
      { tag: 'polygon', attrs: { points: '12,24 32,32 32,52 12,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '16,32 28,37 28,42 16,37' }, role: 'surface' },
      // Right side with cutout grip
      { tag: 'polygon', attrs: { points: '32,32 52,23 52,43 32,52' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,34 45,31.5 45,34.5 39,37' }, role: 'surface' },
    ],
  },
  {
    id: 'exhibit-board',
    index: 32,
    name: 'Exhibit Board',
    category: 'Courtroom & Seating',
    keywords: ['exhibit board', 'easel', 'demonstrative', 'chart', 'courtroom'],
    fixSummary: 'Stripped "EXHIBIT B" text and normalized mixed blue/wood tones into clean framed courtroom presentation board on tripod easel.',
    primitives: [
      // Easel top & tripod legs
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 51 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 38, x2: 17, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 38, x2: 47, y2: 53 }, role: 'stroke' },
      // Framed board
      { tag: 'rect', attrs: { x: 15, y: 15, width: 34, height: 23, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 18, width: 28, height: 17, rx: 0.8 }, role: 'surface' },
      // Exhibit header bar & diagram inside
      { tag: 'line', attrs: { x1: 22, y1: 21.5, x2: 42, y2: 21.5 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '20,33 27,25 32,30 37,26 44,33' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 25, r: 1.5 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'steno-machine',
    index: 33,
    name: 'Steno Machine',
    category: 'Courtroom & Seating',
    keywords: ['stenograph', 'court reporter', 'steno machine', 'transcript', 'typing'],
    fixSummary: 'Aligned symmetric stenograph dual-bank key grid and crisp curved transcript paper tape emerging from upper platen.',
    primitives: [
      // Paper tape emerging top
      { tag: 'path', attrs: { d: 'M24 23 L24 13 C24 12 25 11.5 26 11.5 L38 11.5 C39 11.5 40 12 40 13 L40 23' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 15, x2: 36, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 18.5, x2: 34, y2: 18.5 }, role: 'stroke' },
      // Machine chassis
      { tag: 'path', attrs: { d: 'M15 24 C15 22 17 21 19 21 L45 21 C47 21 49 22 49 24 L52 46 C52 50 48 53 43 53 L21 53 C16 53 12 50 12 46 Z' }, role: 'accent' },
      // Upper key row
      { tag: 'rect', attrs: { x: 18, y: 29, width: 28, height: 4.5, rx: 1 }, role: 'surface' },
      // Middle key row
      { tag: 'rect', attrs: { x: 17, y: 36, width: 30, height: 4.5, rx: 1 }, role: 'surface' },
      // Vowel thumb keys bottom
      { tag: 'rect', attrs: { x: 23, y: 44, width: 7, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 44, width: 7, height: 4.5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'interpreter-headset',
    index: 34,
    name: 'Interpreter Headset',
    category: 'Courtroom & Seating',
    keywords: ['interpreter', 'translation', 'headset', 'globe', 'language'],
    fixSummary: 'Normalized cyan globe tint into unified duotone, centering symmetrical meridian globe and speech bubble inside headset arc.',
    primitives: [
      // Headband arc
      { tag: 'path', attrs: { d: 'M15 35 C15 19 22 12 32 12 C42 12 49 19 49 35' }, role: 'stroke' },
      // Left & right earcups
      { tag: 'rect', attrs: { x: 12, y: 29, width: 6, height: 14, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 29, width: 6, height: 14, rx: 3 }, role: 'accent' },
      // Boom mic
      { tag: 'path', attrs: { d: 'M48 43 C47 49 41 51 35 51' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 31, y: 49.5, width: 5, height: 3, rx: 1.5 }, role: 'accent' },
      // Centered globe + speech pointer
      { tag: 'path', attrs: { d: 'M32 22 C26.5 22 22 26.5 22 32 C22 34.8 23.2 37.3 25 39.1 L24 44 L29.2 41.6 C30.1 41.8 31 42 32 42 C37.5 42 42 37.5 42 32 C42 26.5 37.5 22 32 22 Z' }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 4.5, ry: 9.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22.5, y1: 32, x2: 41.5, y2: 32 }, role: 'stroke' },
    ],
  },
  {
    id: 'judicial-seal',
    index: 35,
    name: 'Judicial Seal',
    category: 'Judicial Gear & Seals',
    keywords: ['judicial seal', 'court emblem', 'heraldic', 'medallion', 'crest'],
    fixSummary: 'Converted noisy eagle micro-detail and heavy gold/navy fill into crisp, scalable heraldic shield crest with concentric seal ring.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 17 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12 }, role: 'accent' },
      // Heraldic spread-wing crest & central shield
      { tag: 'path', attrs: { d: 'M21 29 L27 27 L32 23 L37 27 L43 29 L39 34 L32 31 L25 34 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 31 L37 31 L37 36 C37 39.5 32 42 32 42 C32 42 27 39.5 27 36 Z' }, role: 'surface' },
      // Ring stars top & bottom
      { tag: 'circle', attrs: { cx: 32, cy: 17.5, r: 1.1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 24, cy: 19.5, r: 1.1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 40, cy: 19.5, r: 1.1 }, role: 'solid', noStroke: true },
      { tag: 'circle', attrs: { cx: 32, cy: 46.5, r: 1.1 }, role: 'solid', noStroke: true },
    ],
  },
  {
    id: 'verdict-form',
    index: 36,
    name: 'Verdict Form',
    category: 'Pleadings, Writs & Orders',
    keywords: ['verdict form', 'jury decision', 'checkbox', 'ballot', 'ruling'],
    fixSummary: 'Removed "VERDICT" font text and green checkmark tint, centering crisp 3-option verdict sheet with selected final checkbox.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 17, height: 3.5, rx: 0.6 }, role: 'accent' },
      // 3 checkbox rows
      { tag: 'rect', attrs: { x: 20, y: 26, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 28.5, x2: 43, y2: 28.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 34, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 36.5, x2: 43, y2: 36.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 20, y: 42, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 44.5 L22.2 45.7 L24.2 43.3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 44.5, x2: 43, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'adjourned-sign',
    index: 37,
    name: 'Adjourned Sign',
    category: 'Courtroom & Seating',
    keywords: ['court adjourned', 'nameplate', 'desk sign', 'recess', 'plaque'],
    fixSummary: 'Stripped "COURT ADJOURNED" font text and brown wood fill, building clean triangular desk plaque with centered inscription bars.',
    primitives: [
      { tag: 'polygon', attrs: { points: '13,22 51,22 54,44 10,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,25 47,25 49.5,41 14.5,41' }, role: 'surface' },
      // Centered nameplate lines
      { tag: 'rect', attrs: { x: 24, y: 29, width: 16, height: 3, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 36, x2: 44, y2: 36 }, role: 'stroke' },
      // Stepped pedestal base
      { tag: 'rect', attrs: { x: 8, y: 44, width: 48, height: 4.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'legal-opinion',
    index: 38,
    name: 'Legal Opinion',
    category: 'Pleadings, Writs & Orders',
    keywords: ['legal opinion', 'judicial ruling', 'scales of justice', 'counsel', 'brief'],
    fixSummary: 'Removed "LEGAL OPINION" font text and normalized gold scales tint into clean centered scales-of-justice opinion document.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 16, height: 3.5, rx: 0.6 }, role: 'accent' },
      // Centered scales of justice
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 27, x2: 40, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 39, x2: 36, y2: 39 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 34 L24 27 L26 34 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M38 34 L40 27 L42 34 Z' }, role: 'accent' },
      // Bottom text lines
      { tag: 'line', attrs: { x1: 20, y1: 44, x2: 44, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 48, x2: 38, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'appeal-notice',
    index: 39,
    name: 'Appeal Notice',
    category: 'Pleadings, Writs & Orders',
    keywords: ['notice of appeal', 'higher court', 'appellate', 'filing', 'petition'],
    fixSummary: 'Removed "NOTICE OF APPEAL" font text, centering crisp title bar, body lines, and bold upward appellate motion arrow.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 11 L41 11 L49 19 L49 53 L15 53 Z' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '41,11 41,19 49,19' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 17, width: 17, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 25, x2: 44, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 44, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 35, x2: 38, y2: 35 }, role: 'stroke' },
      // Bold upward appeal arrow
      { tag: 'polygon', attrs: { points: '32,38 38,44 34.5,44 34.5,50 29.5,50 29.5,44 26,44' }, role: 'accent' },
    ],
  },
  {
    id: 'closed-case-archive',
    index: 40,
    name: 'Closed Case Archive',
    category: 'Case Files, Books & Archives',
    keywords: ['closed archive', 'locked box', 'padlock', 'records retention', 'case closed'],
    fixSummary: 'Stripped "CLOSED ARCHIVE" font text and replaced with crisp bordered archive label bar beneath fitted lid and padlock clasp.',
    primitives: [
      // Fitted overhanging lid
      { tag: 'rect', attrs: { x: 11, y: 14, width: 42, height: 7, rx: 1.5 }, role: 'accent' },
      // Box body
      { tag: 'rect', attrs: { x: 13, y: 21, width: 38, height: 31, rx: 1.5 }, role: 'accent' },
      // Padlock clasp centered at lid seam
      { tag: 'rect', attrs: { x: 29, y: 17, width: 6, height: 9, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 21.5, r: 1.2 }, role: 'solid', noStroke: true },
      // Archive label placard on front
      { tag: 'rect', attrs: { x: 20, y: 31, width: 24, height: 14, rx: 1.2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 34.5, width: 18, height: 3, rx: 0.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 41, y2: 41 }, role: 'stroke' },
    ],
  },
];
