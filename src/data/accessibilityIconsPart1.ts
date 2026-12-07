import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

export const ACCESSIBILITY_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'wheelchair',
    index: 1,
    name: 'Wheelchair',
    category: 'Mobility & Access',
    keywords: ['mobility', 'manual chair', 'disability', 'transport', 'seat'],
    fixSummary: 'Removed outer cell border and aligned wheelchair frame, spoked rear rim, and front caster on clean 64x64 proportions.',
    primitives: [
      // Push handle & backrest
      { tag: 'path', attrs: { d: 'M12 12 H18 L22 33 H40 L46 47 L51 45.5' }, role: 'stroke' },
      // Armrest & seat cushion
      { tag: 'path', attrs: { d: 'M20.5 24 H33 L36 33 H22 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 31, width: 17, height: 3.5, rx: 1 }, role: 'accent' },
      // Rear large wheel with spokes
      { tag: 'circle', attrs: { cx: 23, cy: 40, r: 12 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 40, r: 8.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 31.5, x2: 23, y2: 48.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 40, x2: 31.5, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 34, x2: 29, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 34, x2: 17, y2: 46 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 40, r: 2.5 }, role: 'surface' },
      // Front caster wheel
      { tag: 'circle', attrs: { cx: 41.5, cy: 48, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 41.5, cy: 48, r: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'mobility-scooter',
    index: 2,
    name: 'Mobility Scooter',
    category: 'Mobility & Access',
    keywords: ['scooter', 'electric', 'senior', 'aid', 'vehicle'],
    fixSummary: 'Balanced captain seat, tiller steering column, front basket, and four-wheel chassis silhouette.',
    primitives: [
      // Padded captain seat & armrest
      { tag: 'path', attrs: { d: 'M14 14 H19 L21 27 H29 V32 H15 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 23, x2: 27, y2: 23 }, role: 'stroke' },
      // Scooter deck & rear motor housing
      { tag: 'path', attrs: { d: 'M13 36 H29 V41 H43 L44 35 H50 V45 H13 Z' }, role: 'accent' },
      // Steering tiller & handlebar
      { tag: 'line', attrs: { x1: 45, y1: 35, x2: 41, y2: 14 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 16 L41 13 L45 14' }, role: 'stroke' },
      // Front wire basket
      { tag: 'polygon', attrs: { points: '44,20 53,20 51.5,29 44,29' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 48, y1: 20, x2: 48, y2: 29 }, role: 'stroke' },
      // Wheels
      { tag: 'circle', attrs: { cx: 18, cy: 46.5, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 46.5, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 46.5, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 46.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'walking-aid',
    index: 3,
    name: 'Walking Aid',
    category: 'Mobility & Access',
    keywords: ['walker', 'zimmer frame', 'support', 'rehab', 'frame'],
    fixSummary: 'Aligned 3D perspective walker legs, twin padded grips, and front wheeled tips cleanly.',
    primitives: [
      // Back & front legs
      { tag: 'path', attrs: { d: 'M16 52 L19 14 H27 L25 51' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38 50 L40 14 H48 L51 52' }, role: 'stroke' },
      // Cross braces
      { tag: 'line', attrs: { x1: 18.5, y1: 24, x2: 40, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 33, x2: 39.5, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26.5, y1: 22, x2: 49, y2: 22 }, role: 'stroke' },
      // Padded handgrips
      { tag: 'rect', attrs: { x: 19, y: 12, width: 8, height: 3.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 12, width: 8, height: 3.5, rx: 1.5 }, role: 'accent' },
      // Bottom tips / casters
      { tag: 'circle', attrs: { cx: 16, cy: 52, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 25, cy: 51, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38, cy: 50, r: 2.3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 51, cy: 52, r: 2.8 }, role: 'accent' },
    ],
  },
  {
    id: 'accessible-entrance',
    index: 4,
    name: 'Accessible Entrance',
    category: 'Mobility & Access',
    keywords: ['doorway', 'entry', 'ramp door', 'signpost', 'building'],
    fixSummary: 'Replaced blurry wheelchair mark on doorway placard with crisp geometric symbol and aligned door frame.',
    primitives: [
      // Door frame & door leaf
      { tag: 'rect', attrs: { x: 14, y: 11, width: 25, height: 42 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 14.5, width: 18, height: 38.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 34, r: 1.6 }, role: 'accent' },
      // Ground line
      { tag: 'line', attrs: { x1: 10, y1: 53, x2: 54, y2: 53 }, role: 'stroke' },
      // Accessibility signpost
      { tag: 'line', attrs: { x1: 46, y1: 42, x2: 46, y2: 53 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 41, y: 28, width: 10, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45.5, cy: 32, r: 1.1 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M45.5 34 V37 H48.5 L49.5 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43.5 36.5 A2.5 2.5 0 1 0 47.5 39' }, role: 'stroke' },
    ],
  },
  {
    id: 'braille-display',
    index: 5,
    name: 'Braille Display',
    category: 'Vision & Braille',
    keywords: ['refreshable braille', 'tactile', 'device', 'cells', 'reader'],
    fixSummary: 'Converted irregular braille dots into crisp aligned tactile cells beneath top ergonomic thumb keys.',
    primitives: [
      { tag: 'rect', attrs: { x: 9, y: 15, width: 46, height: 34, rx: 4 }, role: 'accent' },
      // Top control & cursor keys
      { tag: 'rect', attrs: { x: 14, y: 19, width: 5.5, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 19, width: 7.5, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 19, width: 5, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 19, width: 5, height: 7, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 46.5, y: 19, width: 4, height: 7, rx: 1.2 }, role: 'surface' },
      // Braille cell strip
      { tag: 'rect', attrs: { x: 13.5, y: 31, width: 37, height: 13.5, rx: 2 }, role: 'surface' },
      // Neat rows of tactile braille dots
      { tag: 'circle', attrs: { cx: 18, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 23, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 28, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 33, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47, cy: 34.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 26, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 31, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 36, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 41, cy: 39.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 47, cy: 39.8, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'braille-keyboard',
    index: 6,
    name: 'Braille Keyboard',
    category: 'Vision & Braille',
    keywords: ['tactile keys', 'typing', 'braille input', 'accessibility keyboard'],
    fixSummary: 'Standardized circular tactile braille keys across three symmetrical keyboard rows plus spacebar.',
    primitives: [
      { tag: 'rect', attrs: { x: 8, y: 17, width: 48, height: 30, rx: 4 }, role: 'surface' },
      // Row 1 round keys
      { tag: 'circle', attrs: { cx: 14, cy: 23, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21.2, cy: 23, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28.4, cy: 23, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35.6, cy: 23, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 42.8, cy: 23, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 23, r: 2 }, role: 'accent' },
      // Row 2 offset round keys
      { tag: 'circle', attrs: { cx: 17.5, cy: 30, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24.7, cy: 30, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31.9, cy: 30, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39.1, cy: 30, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.3, cy: 30, r: 2 }, role: 'accent' },
      // Bottom row with wide spacebar
      { tag: 'circle', attrs: { cx: 14, cy: 38.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 38.5, r: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24.5, y: 36.5, width: 15, height: 4, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 38.5, r: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 38.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'screen-reader',
    index: 7,
    name: 'Screen Reader',
    category: 'Vision & Braille',
    keywords: ['narrator', 'voiceover', 'audio display', 'monitor', 'tts'],
    fixSummary: 'Centered speaker icon with twin audio waves beside aligned reading lines inside widescreen monitor.',
    primitives: [
      // Monitor frame & stand
      { tag: 'rect', attrs: { x: 9, y: 12, width: 46, height: 32, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12.5, y: 15.5, width: 39, height: 24 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M28 44 L26 51 H38 L36 44' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 22, y1: 51, x2: 42, y2: 51 }, role: 'stroke' },
      // Loudspeaker left
      { tag: 'polygon', attrs: { points: '16,25 19.5,25 24,21 24,34 19.5,30 16,30' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M27 24.5 A4 4 0 0 1 27 30.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M29.5 22 A7.5 7.5 0 0 1 29.5 33' }, role: 'stroke' },
      // Text lines right
      { tag: 'line', attrs: { x1: 35, y1: 22, x2: 48, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 26, x2: 48, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 30, x2: 46, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 34, x2: 43, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'hearing-aid',
    index: 8,
    name: 'Hearing Aid',
    category: 'Hearing & Alert',
    keywords: ['bte', 'earpiece', 'amplification', 'auditory', 'deaf'],
    fixSummary: 'Smoothed organic contour of behind-the-ear body shell, volume switch, and sweeping acoustic ear hook.',
    primitives: [
      // Ear hook tube
      { tag: 'path', attrs: { d: 'M29 21 C31 11 43 10 47 18 C49 23 48 28 45 31' }, role: 'stroke' },
      // Sculpted BTE body
      { tag: 'path', attrs: { d: 'M28 19 C22 21 19 30 20 40 C21 48 26 53 31 52 C35 51 37 46 35 37 C34 31 33 23 28 19 Z' }, role: 'accent' },
      // Volume switch & seam detail
      { tag: 'path', attrs: { d: 'M18.5 36 A3 3 0 0 0 19.5 42' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M26.5 27 C24.5 32 24.5 39 27 45' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 31.5, r: 2 }, role: 'accent' },
    ],
  },
  {
    id: 'cochlear-implant',
    index: 9,
    name: 'Cochlear Implant',
    category: 'Hearing & Alert',
    keywords: ['implant', 'processor', 'coil', 'auditory', 'ear'],
    fixSummary: 'Cleanly separated human ear silhouette, hooked processor cable, and concentric magnetic transmitter coil.',
    primitives: [
      // Ear contour
      { tag: 'path', attrs: { d: 'M16 26 C16 17 26 14 31 19 C35 23 34 31 30 35 C27 38 28 45 24 47 C19 49 16 44 17 39' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 25 C22 21 27 21 28 26 C28 30 24 31 23 36' }, role: 'stroke' },
      // Hooked sound processor & cable
      { tag: 'path', attrs: { d: 'M25 18 C32 16 37 22 36 30 C35 36 30 41 27 42' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M36 30 C38 41 46 41 47 29' }, role: 'stroke' },
      // Circular transmitter coil
      { tag: 'circle', attrs: { cx: 45, cy: 21, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 21, r: 4 }, role: 'surface' },
    ],
  },
  {
    id: 'hearing-loop',
    index: 10,
    name: 'Hearing Loop',
    category: 'Hearing & Alert',
    keywords: ['telecoil', 'induction', 't-coil', 'assistive listening', 'ear'],
    fixSummary: 'Converted font-dependent [T] badge glyph into pure-vector strokes beside clean ear and induction wave arcs.',
    primitives: [
      // Ear profile
      { tag: 'path', attrs: { d: 'M21 25 C21 17 32 15 36 22 C39 28 36 36 32 41 C29 44 26 48 22 46' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M25 26 C26 22 31 22 32 26' }, role: 'stroke' },
      // T-coil diagonal slash
      { tag: 'line', attrs: { x1: 16, y1: 42, x2: 29, y2: 29 }, role: 'stroke' },
      // Concentric induction waves
      { tag: 'path', attrs: { d: 'M34 15 A14 14 0 0 1 44 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M37 11 A19 19 0 0 1 49 27' }, role: 'stroke' },
      // Pure-vector T badge
      { tag: 'rect', attrs: { x: 39, y: 37, width: 13, height: 13, rx: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42.5, y1: 40.5, x2: 48.5, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 40.5, x2: 45.5, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'sign-language',
    index: 11,
    name: 'Sign Language',
    category: 'Speech & Communication',
    keywords: ['asl', 'interpreter', 'gestures', 'hands', 'deaf'],
    fixSummary: 'Balanced twin signing hand silhouettes with clean finger geometry and clear negative space.',
    primitives: [
      // Left signing hand
      { tag: 'path', attrs: { d: 'M12 31 L14 20 L17 14 L20 20 L23 13 L25 20 L29 16 L26 24 L31 25 L26 29 L29 33 L18 39 L12 37 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 25, r: 2.5 }, role: 'surface' },
      // Right signing hand
      { tag: 'path', attrs: { d: 'M52 33 L46 21 L40 20 L35 23 L39 27 L34 30 L39 33 L35 37 L41 40 L39 45 L46 43 L52 38 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 26, r: 2.3 }, role: 'surface' },
    ],
  },
  {
    id: 'speech-assistance',
    index: 12,
    name: 'Speech Assistance',
    category: 'Speech & Communication',
    keywords: ['aac', 'communication', 'voice', 'translation', 'head'],
    fixSummary: 'Converted font-dependent A/B bubble characters into crisp pure-vector strokes beside speaker head silhouette.',
    primitives: [
      // Head silhouette
      { tag: 'path', attrs: { d: 'M12 49 V40 C12 36 10 33 10 28 C10 20 16 15 23 15 C29 15 33 19 34 25 L37 31 L34 33 V39 C34 42 30 43 27 43 V49 Z' }, role: 'accent' },
      // Speech bubble
      { tag: 'path', attrs: { d: 'M36 14 H52 A3 3 0 0 1 55 17 V28 A3 3 0 0 1 52 31 H43 L38 36 V31 H36 A3 3 0 0 1 33 28 V17 A3 3 0 0 1 36 14 Z' }, role: 'surface' },
      // Pure-vector A / B glyphs (zero <text>)
      { tag: 'path', attrs: { d: 'M36.5 26.5 L38.5 19 L40.5 26.5 M37.2 24 H39.8' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 27, x2: 45, y2: 18.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47.5 19 V26.5 H50 A1.8 1.8 0 0 0 50 22.8 H47.5 M47.5 22.8 H49.6 A1.7 1.7 0 0 0 49.6 19 H47.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'voice-control',
    index: 13,
    name: 'Voice Control',
    category: 'Speech & Communication',
    keywords: ['microphone', 'dictation', 'voice commands', 'hands free', 'gear'],
    fixSummary: 'Constructed symmetrical 8-tooth cogwheel via gearPath beside centered studio microphone and sound arcs.',
    primitives: [
      // Voice sound waves left
      { tag: 'path', attrs: { d: 'M15 23 A10 10 0 0 0 15 36' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M11 20 A14 14 0 0 0 11 39' }, role: 'stroke' },
      // Microphone capsule & cradle
      { tag: 'rect', attrs: { x: 24, y: 15, width: 11, height: 21, rx: 5.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24, y1: 24, x2: 35, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 28, x2: 35, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20.5 29 V31 A9 9 0 0 0 38.5 31 V29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29.5, y1: 40, x2: 29.5, y2: 48 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 48, width: 15, height: 3, rx: 1.5 }, role: 'accent' },
      // Symmetrical settings gear
      { tag: 'path', attrs: { d: gearPath(47, 22, 8.5, 5.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 22, r: 2.8 }, role: 'surface' },
    ],
  },
  {
    id: 'eye-tracking',
    index: 14,
    name: 'Eye Tracking',
    category: 'Vision & Braille',
    keywords: ['gaze control', 'reticle', 'iris', 'camera', 'focus'],
    fixSummary: 'Centered eye iris and pupil strictly inside symmetrical reticle corner brackets and crosshair guides.',
    primitives: [
      // Reticle brackets
      { tag: 'polyline', attrs: { points: '14,21 14,14 21,14' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,14 50,14 50,21' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '50,43 50,50 43,50' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '21,50 14,50 14,43' }, role: 'stroke' },
      // Dashed axis guides
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 18, 'stroke-dasharray': '2.5 2.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 53, 'stroke-dasharray': '2.5 2.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 9, y1: 32, x2: 16, y2: 32, 'stroke-dasharray': '2.5 2.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 32, x2: 55, y2: 32, 'stroke-dasharray': '2.5 2.5' }, role: 'stroke' },
      // Eye contour, iris, pupil
      { tag: 'path', attrs: { d: 'M15 32 Q32 18 49 32 Q32 46 15 32 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 34, cy: 30, r: 1.2 }, role: 'surface', noStroke: true },
    ],
  },
  {
    id: 'magnifier-tool',
    index: 15,
    name: 'Magnifier Tool',
    category: 'Vision & Braille',
    keywords: ['zoom', 'loupe', 'enlarge', 'low vision', 'browser'],
    fixSummary: 'Aligned browser preview card and magnifying lens overlap with clean diagonal handle.',
    primitives: [
      // Webpage window
      { tag: 'rect', attrs: { x: 9, y: 12, width: 38, height: 31, rx: 3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 9, y: 12, width: 38, height: 6.5, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 13, y: 22.5, width: 7, height: 7, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 23.5, x2: 34, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 27.5, x2: 31, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 33.5, x2: 29, y2: 33.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 13, y1: 37.5, x2: 27, y2: 37.5 }, role: 'stroke' },
      // Magnifying glass overlapping bottom-right
      { tag: 'circle', attrs: { cx: 37, cy: 35, r: 11 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 35, r: 7.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 33, y1: 33, x2: 41, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 37, x2: 39, y2: 37 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M45 43 L54 52' }, role: 'stroke' },
    ],
  },
  {
    id: 'visual-alert',
    index: 16,
    name: 'Visual Alert',
    category: 'Hearing & Alert',
    keywords: ['strobe', 'beacon', 'flashing light', 'siren', 'alarm'],
    fixSummary: 'Symmetrized strobe dome plinth, top rays, and twin lateral flash waves.',
    primitives: [
      // Light rays & flash arcs
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 14, x2: 23, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 14, x2: 41, y2: 19 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 26 A13 13 0 0 0 15 41' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M10.5 23 A18 18 0 0 0 10.5 44' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 26 A13 13 0 0 1 49 41' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M53.5 23 A18 18 0 0 1 53.5 44' }, role: 'stroke' },
      // Beacon dome & base
      { tag: 'path', attrs: { d: 'M21 44 V30 A11 11 0 0 1 43 30 V44 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M25.5 34 V30 A6.5 6.5 0 0 1 32 23.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 19, y: 44, width: 26, height: 4.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 48.5, width: 30, height: 4.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'tactile-signage',
    index: 17,
    name: 'Tactile Signage',
    category: 'Vision & Braille',
    keywords: ['braille plaque', 'wall sign', 'touch reading', 'hands'],
    fixSummary: 'Cleaned scattered plaque specks into an evenly spaced tactile braille grid beneath symmetrical reading hands.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 28, rx: 3 }, role: 'accent' },
      // Neat rows of tactile braille dots
      { tag: 'circle', attrs: { cx: 16, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 27, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 33, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 39, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 19, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 24, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 30, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 36, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 42, cy: 24, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 48, cy: 24, r: 1.2 }, role: 'solid' },
      // Symmetrical reading hands
      { tag: 'path', attrs: { d: 'M12 52 V37 A2 2 0 0 1 16 37 V32 A2 2 0 0 1 20 32 V31 A2 2 0 0 1 24 31 V34 A2 2 0 0 1 28 34 V46 L25 52 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M52 52 V37 A2 2 0 0 0 48 37 V32 A2 2 0 0 0 44 32 V31 A2 2 0 0 0 40 31 V34 A2 2 0 0 0 36 34 V46 L39 52 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'accessible-restroom',
    index: 18,
    name: 'Accessible Restroom',
    category: 'Mobility & Access',
    keywords: ['toilet', 'washroom', 'bathroom', 'wheelchair', 'sign'],
    fixSummary: 'Symmetrized standing figure, vertical partition line, and wheelchair user silhouette.',
    primitives: [
      // Left standing person
      { tag: 'circle', attrs: { cx: 18, cy: 16, r: 3.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M13.5 23 H22.5 L25 38 H21 V51 H15 V38 H11 Z' }, role: 'accent' },
      // Center divider
      { tag: 'line', attrs: { x1: 30, y1: 12, x2: 30, y2: 52 }, role: 'stroke' },
      // Right wheelchair figure
      { tag: 'circle', attrs: { cx: 41, cy: 16, r: 3.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40 22 V35 H50 L53 45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 27, x2: 47, y2: 27 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M36 33 A7.5 7.5 0 1 0 48 42' }, role: 'stroke' },
    ],
  },
  {
    id: 'ramp-access',
    index: 19,
    name: 'Ramp Access',
    category: 'Mobility & Access',
    keywords: ['incline', 'slope', 'handrail', 'wheelchair ramp', 'entry'],
    fixSummary: 'Aligned diagonal ramp wedge slope, baluster posts, handrail, and seated wheelchair rider.',
    primitives: [
      // Incline wedge ramp
      { tag: 'polygon', attrs: { points: '9,51 55,51 55,39' }, role: 'accent' },
      // Handrail & vertical balusters
      { tag: 'line', attrs: { x1: 11, y1: 38, x2: 53, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 29, x2: 40, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 25.6, x2: 51, y2: 40 }, role: 'stroke' },
      // Wheelchair user
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 3.3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23 22 L22 33 H32 L35 42' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 38, r: 7.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 38, r: 3 }, role: 'accent' },
    ],
  },
  {
    id: 'elevator-access',
    index: 20,
    name: 'Elevator Access',
    category: 'Mobility & Access',
    keywords: ['lift', 'accessible lift', 'doors', 'floors', 'wheelchair'],
    fixSummary: 'Cleaned tiny side placard wheelchair glyph into crisp vector arcs beside centered elevator doors.',
    primitives: [
      // Left up-down direction arrow
      { tag: 'line', attrs: { x1: 11, y1: 22, x2: 11, y2: 43 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '8,25 11,21 14,25' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '8,40 11,44 14,40' }, role: 'stroke' },
      // Elevator shaft & sliding doors
      { tag: 'rect', attrs: { x: 18, y: 12, width: 28, height: 40, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 23, width: 9, height: 29 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 23, width: 9, height: 29 }, role: 'surface' },
      // ▲ ▼ header indicators
      { tag: 'polygon', attrs: { points: '29,15 26.5,19 31.5,19' }, role: 'solid' },
      { tag: 'polygon', attrs: { points: '35,19 32.5,15 37.5,15' }, role: 'solid' },
      // Accessible placard right
      { tag: 'rect', attrs: { x: 47, y: 29, width: 8, height: 10, rx: 1.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 51, cy: 32, r: 0.9 }, role: 'solid' },
      { tag: 'path', attrs: { d: 'M49.5 35 A2 2 0 1 0 52.5 37' }, role: 'stroke' },
    ],
  },
];
