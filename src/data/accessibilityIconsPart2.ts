import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

export const ACCESSIBILITY_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'adaptive-controller',
    index: 21,
    name: 'Adaptive Controller',
    category: 'Input & Daily Support',
    keywords: ['gamepad', 'adaptive gaming', 'dpad', 'buttons', 'joystick'],
    fixSummary: 'Symmetrized ergonomic controller shell, cross D-pad, twin center switches, and 4 diamond action buttons.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 19 H46 C51 19 54 27 54 38 C54 44 50 47 46 45 L41 40 H23 L18 45 C14 47 10 44 10 38 C10 27 13 19 18 19 Z' }, role: 'surface' },
      // Shoulder triggers
      { tag: 'path', attrs: { d: 'M16 19 V16.5 H23 V19' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M41 19 V16.5 H48 V19' }, role: 'accent' },
      // Left D-pad cross
      { tag: 'polygon', attrs: { points: '19,25 22,25 22,28 25,28 25,31 22,31 22,34 19,34 19,31 16,31 16,28 19,28' }, role: 'accent' },
      // Center select/menu dots
      { tag: 'circle', attrs: { cx: 29.5, cy: 29.5, r: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34.5, cy: 29.5, r: 1.5 }, role: 'accent' },
      // Right 4 action buttons
      { tag: 'circle', attrs: { cx: 43, cy: 25.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 33.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 29.5, r: 1.8 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 29.5, r: 1.8 }, role: 'accent' },
    ],
  },
  {
    id: 'ergonomic-keyboard',
    index: 22,
    name: 'Ergonomic Keyboard',
    category: 'Input & Daily Support',
    keywords: ['split keyboard', 'wrist support', 'tented', 'typing', 'ergonomic'],
    fixSummary: 'Cleaned jagged raster keys into aligned left and right V-angled key banks over a symmetrical wrist rest.',
    primitives: [
      // Base ergonomic split chassis
      { tag: 'polygon', attrs: { points: '10,18 32,22 54,18 56,42 32,48 8,42' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '8,42 32,45 56,42 54,48 32,52 10,48' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 22, x2: 32, y2: 52 }, role: 'stroke' },
      // Left angled key rows
      { tag: 'line', attrs: { x1: 12.5, y1: 23, x2: 28, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 28.5, x2: 28, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11.5, y1: 34, x2: 28, y2: 37 }, role: 'stroke' },
      // Right angled key rows
      { tag: 'line', attrs: { x1: 51.5, y1: 23, x2: 36, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52, y1: 28.5, x2: 36, y2: 31.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52.5, y1: 34, x2: 36, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'alternative-mouse',
    index: 23,
    name: 'Alternative Mouse',
    category: 'Input & Daily Support',
    keywords: ['ergonomic mouse', 'trackball', 'vertical mouse', 'pointer'],
    fixSummary: 'Smoothed contoured ergonomic mouse shell, left thumb trackball cradle, and centered scroll wheel.',
    primitives: [
      // Sculpted ergonomic body
      { tag: 'path', attrs: { d: 'M32 10 C42 10 47 18 47 32 C47 46 41 53 33 53 C25 53 20 47 21 39 C17 36 16 29 21 25 C21 15 26 10 32 10 Z' }, role: 'accent' },
      // Button split & top wheel
      { tag: 'path', attrs: { d: 'M21 25 C28 24 38 24 47 26' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33.5, y1: 10.5, x2: 33.5, y2: 24.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 31.5, y: 14, width: 4, height: 7.5, rx: 2 }, role: 'surface' },
      // Thumb trackball cradle
      { tag: 'circle', attrs: { cx: 22.5, cy: 31.5, r: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'reading-assistance',
    index: 24,
    name: 'Reading Assistance',
    category: 'Vision & Braille',
    keywords: ['open book', 'magnifier', 'low vision', 'dyslexia', 'study'],
    fixSummary: 'Aligned symmetrical open book pages and text lines beneath a crisp bottom-right reading magnifier.',
    primitives: [
      // Open book cover & pages
      { tag: 'path', attrs: { d: 'M10 15 Q21 12 32 17 Q43 12 54 15 V47 Q43 44 32 49 Q21 44 10 47 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 17, x2: 32, y2: 49 }, role: 'stroke' },
      // Left page text lines
      { tag: 'line', attrs: { x1: 14.5, y1: 21, x2: 27, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 26, x2: 27, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 31, x2: 27, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 36, x2: 27, y2: 37.5 }, role: 'stroke' },
      // Right page text lines
      { tag: 'line', attrs: { x1: 37, y1: 22.5, x2: 49.5, y2: 21 }, role: 'stroke' },
      // Magnifying glass over right page
      { tag: 'circle', attrs: { cx: 42, cy: 35, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 35, r: 6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 49, y1: 42, x2: 55, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'text-to-speech',
    index: 25,
    name: 'Text-to-Speech',
    category: 'Speech & Communication',
    keywords: ['tts', 'read aloud', 'document audio', 'speaker', 'voice'],
    fixSummary: 'Balanced folded document lines, directional arrow, and crisp loudspeaker sound waves.',
    primitives: [
      // Folded document
      { tag: 'path', attrs: { d: 'M10 15 H27 L32 20 V49 H10 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 15 V20 H32' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 26, x2: 24, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 31, x2: 22, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 36, x2: 22, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 41, x2: 26, y2: 41 }, role: 'stroke' },
      // Arrow pointing right
      { tag: 'polygon', attrs: { points: '24,30 31,30 31,27 36,32 31,37 31,34 24,34' }, role: 'accent' },
      // Loudspeaker & sound waves
      { tag: 'polygon', attrs: { points: '38,28 42,28 48,22 48,42 42,36 38,36' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M51 27 A6 6 0 0 1 51 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M54 24 A10 10 0 0 1 54 40' }, role: 'stroke' },
    ],
  },
  {
    id: 'speech-to-text',
    index: 26,
    name: 'Speech-to-Text',
    category: 'Speech & Communication',
    keywords: ['dictation', 'transcription', 'live captions', 'microphone', 'chat'],
    fixSummary: 'Aligned audio wave pulse, stand microphone, and dual transcript speech bubbles cleanly.',
    primitives: [
      // Voice waveform left
      { tag: 'polyline', attrs: { points: '8,27 11,27 13,22 15,32 17,24 19,27' }, role: 'stroke' },
      // Studio microphone
      { tag: 'rect', attrs: { x: 20, y: 15, width: 9, height: 18, rx: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20.5, y1: 22, x2: 28.5, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20.5, y1: 26, x2: 28.5, y2: 26 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M17 28 V30 A7.5 7.5 0 0 0 32 30 V28' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 37.5, x2: 24.5, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 45, x2: 30, y2: 45 }, role: 'stroke' },
      // Two transcript bubbles right
      { tag: 'path', attrs: { d: 'M36 14 H53 A2.5 2.5 0 0 1 55.5 16.5 V25.5 A2.5 2.5 0 0 1 53 28 H40 L36 31.5 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 39.5, y1: 19, x2: 51.5, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39.5, y1: 23, x2: 49, y2: 23 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 34 H53.5 A2 2 0 0 1 55.5 36 V43 A2 2 0 0 1 53.5 45 H45 L41 48 V45 H40 A2 2 0 0 1 38 43 V36 A2 2 0 0 1 40 34 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 41.5, y1: 38.5, x2: 52, y2: 38.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 41.5, y1: 41.5, x2: 49.5, y2: 41.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'captioning',
    index: 27,
    name: 'Captioning',
    category: 'Hearing & Alert',
    keywords: ['closed captions', 'subtitles', 'cc', 'video', 'media'],
    fixSummary: 'Converted font-dependent [CC] overlay text into twin symmetrical vector C arcs above crisp subtitle lines.',
    primitives: [
      // Monitor & stand
      { tag: 'rect', attrs: { x: 9, y: 16, width: 42, height: 29, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11.5, y: 18.5, width: 37, height: 21 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27 45 L25 51 H35 L33 45' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 21, y1: 51, x2: 39, y2: 51 }, role: 'stroke' },
      // Subtitle bars
      { tag: 'line', attrs: { x1: 16, y1: 29, x2: 38, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 34, x2: 44, y2: 34 }, role: 'stroke' },
      // Pure-vector [CC] badge
      { tag: 'rect', attrs: { x: 35, y: 11, width: 20, height: 12, rx: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 14.5 A2.5 2.5 0 1 0 43 19.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50.5 14.5 A2.5 2.5 0 1 0 50.5 19.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'audio-description',
    index: 28,
    name: 'Audio Description',
    category: 'Hearing & Alert',
    keywords: ['ad', 'headphones', 'narration', 'described video', 'audio'],
    fixSummary: 'Converted raster AD letters into crisp pure-vector path geometry beneath over-ear headphones and soundbars.',
    primitives: [
      // Headphones headband & earcups
      { tag: 'path', attrs: { d: 'M14 33 V27 A13 13 0 0 1 40 27 V33' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10.5, y: 31, width: 5.5, height: 13, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 31, width: 5.5, height: 13, rx: 2.5 }, role: 'accent' },
      // Pure-vector AD glyph (zero <text>)
      { tag: 'path', attrs: { d: 'M19.5 41 L22.5 29 L25.5 41 M20.6 37 H24.4' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M29 29 V41 H31.5 C34.5 41 35.5 38.5 35.5 35 C35.5 31.5 34.5 29 31.5 29 Z' }, role: 'stroke' },
      // Audio frequency equalizer bars right
      { tag: 'line', attrs: { x1: 45, y1: 18, x2: 45, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 15, x2: 48, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 17, x2: 51, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 54, y1: 19, x2: 54, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 35, x2: 47, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 32, x2: 50, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 36, x2: 53, y2: 40 }, role: 'stroke' },
    ],
  },
  {
    id: 'accessible-navigation',
    index: 29,
    name: 'Accessible Navigation',
    category: 'Input & Daily Support',
    keywords: ['wayfinding', 'map', 'accessible route', 'pin', 'gps'],
    fixSummary: 'Aligned 3-fold map panels, dashed route curve, location pin, and accessible badge.',
    primitives: [
      // Three-panel folded map
      { tag: 'polygon', attrs: { points: '10,20 24,15 24,47 10,52' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '24,15 39,20 39,52 24,47' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '39,20 53,15 53,47 39,52' }, role: 'surface' },
      // Route dashed path
      { tag: 'path', attrs: { d: 'M18 42 Q26 42 30 33 T43 28', 'stroke-dasharray': '3 2.5' }, role: 'stroke' },
      // Origin pin bottom-left
      { tag: 'path', attrs: { d: 'M17 26 A4.5 4.5 0 1 1 26 26 C26 29.5 21.5 34.5 21.5 34.5 C21.5 34.5 17 29.5 17 26 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 26, r: 1.5 }, role: 'surface' },
      // Accessible badge pin top-right
      { tag: 'path', attrs: { d: 'M37 18 A7 7 0 1 1 51 18 C51 23 44 30 44 30 C44 30 37 23 37 18 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 15.5, r: 1.1 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M42.5 19 A2.2 2.2 0 1 0 46 21' }, role: 'stroke' },
    ],
  },
  {
    id: 'smart-cane',
    index: 30,
    name: 'Smart Cane',
    category: 'Vision & Braille',
    keywords: ['white cane', 'ultrasonic', 'blind', 'mobility cane', 'sensor'],
    fixSummary: 'Straightened diagonal mobility cane shaft with rubber tip, wrist loop, and ultrasonic obstacle wave arcs.',
    primitives: [
      // Cane shaft
      { tag: 'line', attrs: { x1: 14, y1: 50, x2: 47, y2: 17 }, role: 'stroke' },
      // Handle & wrist loop
      { tag: 'path', attrs: { d: 'M40 24 L47 17 C49 15 52 17 50 19 L43 26 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M48 16 C54 14 55 23 50 28' }, role: 'stroke' },
      // Roller ball tip bottom-left
      { tag: 'circle', attrs: { cx: 13.5, cy: 50.5, r: 3 }, role: 'accent' },
      // Ultrasonic wave arcs
      { tag: 'path', attrs: { d: 'M24 27 A8 8 0 0 1 32 19' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 24 A13 13 0 0 1 30 14' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 42 A8 8 0 0 0 44 34' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39 46 A13 13 0 0 0 49 36' }, role: 'stroke' },
    ],
  },
  {
    id: 'mobility-support',
    index: 31,
    name: 'Mobility Support',
    category: 'Input & Daily Support',
    keywords: ['caregiver', 'helping hands', 'grip', 'assist', 'aid'],
    fixSummary: 'Smoothed interlocking arm and clasped fingers silhouette for clean caregiver support iconography.',
    primitives: [
      // Right-to-left upper forearm
      { tag: 'path', attrs: { d: 'M53 16 L40 28 L35 23 L48 11' }, role: 'accent' },
      // Left-to-right supporting hand & forearm
      { tag: 'path', attrs: { d: 'M9 27 L25 22 L38 30 C41 32 40 36 36 37 L26 35 L11 38' }, role: 'surface' },
      // Vertical lower arm & clasped fingers
      { tag: 'path', attrs: { d: 'M24 52 L32 39 L40 43 L32 54' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M29 29 L37 33 L41 37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 33 L35 37' }, role: 'stroke' },
    ],
  },
  {
    id: 'transfer-board',
    index: 32,
    name: 'Transfer Board',
    category: 'Mobility & Access',
    keywords: ['sliding board', 'patient transfer', 'seat', 'wheelchair', 'bed'],
    fixSummary: 'Symmetrized opposing perspective seats linked by a crisp angled sliding transfer board.',
    primitives: [
      // Left chair backrest & seat block
      { tag: 'path', attrs: { d: 'M10 21 H21 V35 H10 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '10,35 24,35 24,48 10,48' }, role: 'surface' },
      // Right chair backrest & seat block
      { tag: 'path', attrs: { d: 'M43 21 H54 V35 H43 Z' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '40,35 54,35 54,48 40,48' }, role: 'surface' },
      // Bridging sliding board
      { tag: 'polygon', attrs: { points: '20,32 44,32 47,42 17,42' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 17, y1: 44, x2: 47, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'assistive-switch',
    index: 33,
    name: 'Assistive Switch',
    category: 'Input & Daily Support',
    keywords: ['big button', 'jelly switch', 'single switch', 'tap', 'trigger'],
    fixSummary: 'Centered circular assistive push dome under a crisp angled touching finger hand.',
    primitives: [
      { tag: 'circle', attrs: { cx: 24, cy: 25, r: 14 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 25, r: 9.5 }, role: 'accent' },
      // Touching hand & index finger
      { tag: 'path', attrs: { d: 'M24 27 L34 38 L37 35 C39 33 42 35 40 37 L44 37 C46 37 47 39 45 41 L51 44 C53 46 52 51 46 54 L36 53 L28 45 L22 33 C20 30 22 26 24 27 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'accessible-vehicle',
    index: 34,
    name: 'Accessible Vehicle',
    category: 'Mobility & Access',
    keywords: ['wav', 'wheelchair van', 'minivan', 'ramp van', 'paratransit'],
    fixSummary: 'Cleaned minivan side profile, dual cabin windows, wheels, and rear-deployed boarding ramp.',
    primitives: [
      // Deployed rear ramp
      { tag: 'polygon', attrs: { points: '9,48 21,41 21,44 10,50' }, role: 'accent' },
      // Van silhouette
      { tag: 'path', attrs: { d: 'M17 21 H41 L50 32 L54 35 V44 H17 Z' }, role: 'surface' },
      // Cabin windows
      { tag: 'rect', attrs: { x: 20, y: 24, width: 9, height: 7.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 31.5, y: 24, width: 7.5, height: 7.5, rx: 1 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '41,24 44.5,24 48.5,31.5 41,31.5' }, role: 'accent' },
      // Side stripe & wheels
      { tag: 'line', attrs: { x1: 17, y1: 36, x2: 54, y2: 36 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 44, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 44, r: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46, cy: 44, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 44, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'inclusive-communication',
    index: 35,
    name: 'Inclusive Communication',
    category: 'Speech & Communication',
    keywords: ['multi-modal', 'accessibility hub', 'sensory', 'inclusion', 'all modes'],
    fixSummary: 'Replaced overlapping sketchy mini-strokes with 5 crisp multi-sensory icons (eye, wheelchair, ear, hand, mute) and clean dotted arcs.',
    primitives: [
      // Eye top-left
      { tag: 'path', attrs: { d: 'M10 17 Q17 11 24 17 Q17 23 10 17 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17, cy: 17, r: 2.3 }, role: 'solid' },
      // Ear top-right
      { tag: 'path', attrs: { d: 'M44 17 C44 12 51 12 52 17 C53 21 50 25 47 26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 17 C46 15 49 15 49 18' }, role: 'stroke' },
      // Center wheelchair user
      { tag: 'circle', attrs: { cx: 31, cy: 23, r: 2.3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M30 27 V34 H37 L39 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M27 33 A5.5 5.5 0 1 0 35 39' }, role: 'stroke' },
      // Mute/speech bubble bottom-left
      { tag: 'circle', attrs: { cx: 17, cy: 46, r: 6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 12.5, y1: 50.5, x2: 21.5, y2: 41.5 }, role: 'stroke' },
      // Hand palm bottom-right
      { tag: 'path', attrs: { d: 'M43 49 V40 M46 48 V38 M49 48 V39 M52 49 V42 M43 48 C43 52 52 52 52 48' }, role: 'stroke' },
      // Dotted connector arcs
      { tag: 'path', attrs: { d: 'M25 18 Q32 14 41 18', 'stroke-dasharray': '2 2.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M25 46 Q33 49 40 46', 'stroke-dasharray': '2 2.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'visual-contrast',
    index: 36,
    name: 'Visual Contrast',
    category: 'Vision & Braille',
    keywords: ['high contrast', 'dark light', 'visibility', 'theme', 'ratio'],
    fixSummary: 'Converted A/B contrast typography into crisp pure-vector strokes beside diagonally bisected high-contrast sphere.',
    primitives: [
      // Diagonal split sphere
      { tag: 'circle', attrs: { cx: 30, cy: 30, r: 19 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M16.5 43.5 A19 19 0 0 1 43.5 16.5 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 47, x2: 47, y2: 13 }, role: 'stroke' },
      // Pure-vector A / B glyphs bottom-right (zero <text>)
      { tag: 'path', attrs: { d: 'M36 52 L39 42 L42 52 M37.1 49 H40.9' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44.5, y1: 52.5, x2: 47.5, y2: 41.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M50 42 V52 H53 A2.3 2.3 0 0 0 53 47 H50 M50 47 H52.5 A2.2 2.2 0 0 0 52.5 42 H50' }, role: 'stroke' },
    ],
  },
  {
    id: 'keyboard-navigation',
    index: 37,
    name: 'Keyboard Navigation',
    category: 'Input & Daily Support',
    keywords: ['tab key', 'arrow keys', 'focus ring', 'shortcuts', 'navigation'],
    fixSummary: 'Aligned wide top navigation keycaps and inverted-T directional arrow key cluster.',
    primitives: [
      // Top wide action & return keycaps
      { tag: 'rect', attrs: { x: 11, y: 12, width: 25, height: 10, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41, y: 12, width: 12, height: 10, rx: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M50 15.5 V18 H44.5 M46.5 16.5 L44.5 18 L46.5 19.5' }, role: 'stroke' },
      // Up arrow key
      { tag: 'rect', attrs: { x: 26, y: 26, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 34 V29 M29.5 31 L32 28.5 L34.5 31' }, role: 'stroke' },
      // Bottom row Left / Down / Right keys
      { tag: 'rect', attrs: { x: 11, y: 40, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M20 45.5 H14 M16.5 43 L14 45.5 L16.5 48' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 40, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M32 42.5 V48 M29.5 46 L32 48.5 L34.5 46' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 41, y: 40, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 45.5 H50 M47.5 43 L50 45.5 L47.5 48' }, role: 'stroke' },
    ],
  },
  {
    id: 'accessibility-settings',
    index: 38,
    name: 'Accessibility Settings',
    category: 'Input & Daily Support',
    keywords: ['preferences', 'universal access', 'gears', 'options', 'person'],
    fixSummary: 'Paired centered universal accessibility figure inside circle with twin interlocking gearPath cogwheels.',
    primitives: [
      // Left universal accessibility badge
      { tag: 'circle', attrs: { cx: 21, cy: 25, r: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 20, r: 2 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 14.5, y1: 23.5, x2: 27.5, y2: 23.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 23.5 V29 L17.5 34 M21 29 L24.5 34' }, role: 'stroke' },
      // Secondary small gear
      { tag: 'path', attrs: { d: gearPath(35.5, 29, 7, 4.6, 8) }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 29, r: 2.2 }, role: 'accent' },
      // Main foreground cogwheel
      { tag: 'path', attrs: { d: gearPath(44, 40, 11.5, 8.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 40, r: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'independent-living',
    index: 39,
    name: 'Independent Living',
    category: 'Input & Daily Support',
    keywords: ['home care', 'assisted living', 'house', 'supportive hand', 'care'],
    fixSummary: 'Balanced cupped supportive hand cradling clean pitched-roof house silhouette.',
    primitives: [
      // House silhouette above hand
      { tag: 'polygon', attrs: { points: '34,12 18,25 22,25 22,40 46,40 46,25 50,25' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 30, y: 29, width: 7.5, height: 11, rx: 0.8 }, role: 'surface' },
      // Supportive palm & wrist cuff
      { tag: 'path', attrs: { d: 'M12 43 H20 L27 46 H40 C42.5 46 43 49.5 40 50 L28 50 L18 52 H12 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 42, width: 6, height: 11, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'assistive-device',
    index: 40,
    name: 'Assistive Device',
    category: 'Mobility & Access',
    keywords: ['grab bar', 'handrail', 'safety rail', 'wall mount', 'grip'],
    fixSummary: 'Aligned diagonal wall-mounted grab bar, circular mounting flanges, and centered gripping hand.',
    primitives: [
      // Wall mounting flanges
      { tag: 'circle', attrs: { cx: 14, cy: 17, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 48, r: 5.5 }, role: 'accent' },
      // Diagonal rail bar
      { tag: 'path', attrs: { d: 'M14 17 H20 L48 42 V48' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 21 H19 L44 43 V48' }, role: 'stroke' },
      // Gripping hand around center rail
      { tag: 'path', attrs: { d: 'M24 27 C27 25 32 28 36 32 L32 39 L40 47 L33 52 L24 41 C22 36 22 30 24 27 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 31, x2: 31, y2: 28 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 34, x2: 33.5, y2: 31 }, role: 'stroke' },
    ],
  },
];
