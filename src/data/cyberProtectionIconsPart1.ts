import { IconDefinition } from '../types/icon';
import { chamferRectPath, octagonBadgePath } from './svgGeometry';

export const CYBER_PROTECTION_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'cp-digital-identity',
    index: 1,
    name: 'Digital Identity',
    category: 'Identity & Access',
    keywords: ['digital identity', 'face scan', 'biometric', 'fingerprint', 'avatar'],
    fixSummary:
      'Redrawn in Chamfered Cobalt Duotone with clean corner scan brackets, cobalt laser sweep, fingerprint/eye nodes, and crisp user emblem.',
    primitives: [
      // Outer scan brackets
      { tag: 'polyline', attrs: { points: '17,12 11,12 11,18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45,12 51,12 51,18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,52 11,52 11,46' }, role: 'stroke' },
      // Central face frame
      { tag: 'rect', attrs: { x: 18, y: 17, width: 24, height: 28, rx: 3 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 30, cy: 27, r: 5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M22 41 C22.5 36 25.5 34.5 30 34.5 C34.5 34.5 37.5 36 38 41' }, role: 'blueAccent' },
      // Horizontal laser scan line
      { tag: 'line', attrs: { x1: 14, y1: 30, x2: 45, y2: 30 }, role: 'blueStroke' },
      // Right-side biometric nodes
      { tag: 'circle', attrs: { cx: 49, cy: 23, r: 4.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M47 23 A2 2 0 0 1 51 23 M48 25 A1.5 1.5 0 0 1 50 22' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 34, r: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M46 34 C47.5 32 50.5 32 52 34 C50.5 36 47.5 36 46 34 Z' }, role: 'blueAccent' },
      // Bottom-right solid cobalt octagonal user badge
      { tag: 'path', attrs: { d: octagonBadgePath(47, 46, 8) }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 47, cy: 44, r: 2.1 }, role: 'inverseStroke' },
      { tag: 'path', attrs: { d: 'M43.2 49.5 C44 47.2 50 47.2 50.8 49.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cp-identity-verification',
    index: 2,
    name: 'Identity Verification',
    category: 'Identity & Access',
    keywords: ['identity verification', 'kyc', 'verified', 'fingerprint', 'face id'],
    fixSummary:
      'Replaced raster "VERIFIED" text with a pure cobalt octagonal check badge alongside framed face ID and fingerprint verification.',
    primitives: [
      // Verified solid cobalt octagonal badge top-left
      { tag: 'path', attrs: { d: octagonBadgePath(20, 17, 7) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '17,17.2 19.2,19.4 23.2,14.8' }, role: 'inverseStroke' },
      // User silhouette left
      { tag: 'circle', attrs: { cx: 21, cy: 32, r: 6 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11 52 V45 C11 41 15 39 21 39 C27 39 31 41 31 45 V52 Z' }, role: 'mutedSurface' },
      // Face ID frame top-right
      { tag: 'path', attrs: { d: chamferRectPath(35, 11, 17, 17, 4, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 17.5, r: 2.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M39 24.5 C40 22 47 22 48 24.5' }, role: 'blueStroke' },
      // Fingerprint pad + finger bottom-right
      { tag: 'rect', attrs: { x: 35, y: 33, width: 17, height: 19, rx: 3 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39.5 41 A4 4 0 0 1 47.5 41 M41.5 42.5 A2 2 0 0 1 45.5 42.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M43.5 44 V52' }, role: 'stroke' },
    ],
  },
  {
    id: 'cp-multi-factor-authentication',
    index: 3,
    name: 'Multi-Factor Authentication',
    category: 'Identity & Access',
    keywords: ['mfa', '2fa', 'otp', 'authentication', 'fingerprint'],
    fixSummary:
      'Converted raster "66655" digits to crisp geometric OTP dots inside a chamfered smartphone paired with fingerprint and smart-card tokens.',
    primitives: [
      // Chamfered smartphone
      { tag: 'path', attrs: { d: chamferRectPath(12, 11, 24, 41, 4.5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 21, y1: 15, x2: 27, y2: 15 }, role: 'stroke' },
      // Geometric OTP input box
      { tag: 'rect', attrs: { x: 16, y: 21, width: 16, height: 8, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 25, r: 1.1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 22.3, cy: 25, r: 1.1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 25.6, cy: 25, r: 1.1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 29, cy: 25, r: 1.1 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 30, y2: 35 }, role: 'blueStroke' },
      // Fingerprint node top-right
      { tag: 'circle', attrs: { cx: 46, cy: 20, r: 7.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M42 20 A4 4 0 0 1 50 20 M44 21 A2 2 0 0 1 48 21' }, role: 'blueStroke' },
      // Hardware token card bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(34, 37, 19, 14, 3.5, 2, 1.5) }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 37, y: 41, width: 4.5, height: 4, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 44, y1: 42, x2: 50, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 46, x2: 49, y2: 46 }, role: 'stroke' },
    ],
  },
  {
    id: 'cp-password-security',
    index: 4,
    name: 'Password Security',
    category: 'Identity & Access',
    keywords: ['password', 'passphrase', 'lock', 'strength', 'credentials'],
    fixSummary:
      'Replaced raster asterisks with 5 geometric masked dots, a crisp cursor rule, cobalt padlock, and segmented strength bar.',
    primitives: [
      // Top padlock
      { tag: 'path', attrs: { d: 'M27 21 V16 C27 12.8 37 12.8 37 16 V21' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 24, y: 21, width: 16, height: 11, rx: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 25.5, r: 1.3 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 26.8, x2: 32, y2: 29 }, role: 'blueStroke' },
      // Password input box
      { tag: 'path', attrs: { d: chamferRectPath(10, 35, 44, 10, 3, 2, 1.8) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 16, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 27, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32.5, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38, cy: 40, r: 1.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 42.5, y1: 37.5, x2: 42.5, y2: 42.5 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 46, y: 37.5, width: 5, height: 5, rx: 1 }, role: 'blueAccent' },
      // Strength meter below
      { tag: 'rect', attrs: { x: 14, y: 49, width: 11, height: 3.5, rx: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 27, y: 49, width: 11, height: 3.5, rx: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 40, y: 49, width: 10, height: 3.5, rx: 1.5 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'cp-passwordless-login',
    index: 5,
    name: 'Passwordless Login',
    category: 'Identity & Access',
    keywords: ['passwordless', 'passkey', 'face id', 'laptop', 'mobile'],
    fixSummary:
      'Unified a chamfered laptop face-ID prompt with a paired smartphone and solid cobalt octagonal verified badge.',
    primitives: [
      // Laptop screen + base
      { tag: 'path', attrs: { d: chamferRectPath(12, 20, 34, 24, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M8 44 H48 L46 49 H10 Z' }, role: 'mutedSurface' },
      // Face ID brackets & head
      { tag: 'polyline', attrs: { points: '23,13 19,13 19,17' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35,13 39,13 39,17' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 29, cy: 20, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 34 C21.5 29 24.5 27.5 29 27.5 C33.5 27.5 36.5 29 37 34 Z' }, role: 'blueAccent' },
      // Smartphone bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(39, 27, 15, 25, 3.5, 2.5, 1.5) }, role: 'surface' },
      // Solid cobalt octagonal verified badge
      { tag: 'path', attrs: { d: octagonBadgePath(46.5, 40, 6.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '43.8,40.2 45.8,42.2 49.5,38' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cp-data-privacy',
    index: 6,
    name: 'Data Privacy',
    category: 'Governance & Privacy',
    keywords: ['data privacy', 'confidential', 'folder', 'padlock', 'eye'],
    fixSummary:
      'Removed raster "PRIVATE DATA" text from the chamfered folder and replaced it with clean privacy bars beneath a top padlock and corner eye.',
    primitives: [
      // Top padlock
      { tag: 'path', attrs: { d: 'M27 21 V16 C27 12.5 37 12.5 37 16 V21' }, role: 'stroke' },
      // Chamfered privacy folder
      { tag: 'path', attrs: { d: 'M11 22 H24 L27 25 H50 V48 H11 Z' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 25, y: 18.5, width: 14, height: 10, rx: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 1.2 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 17, y1: 35, x2: 35, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17, y1: 40.5, x2: 31, y2: 40.5 }, role: 'blueStroke' },
      // Eye guard badge bottom-right
      { tag: 'circle', attrs: { cx: 46, cy: 44, r: 8.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M39.5 44 C41.5 40 50.5 40 52.5 44 C50.5 48 41.5 48 39.5 44 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 46, cy: 44, r: 2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-personal-information-protection',
    index: 7,
    name: 'Personal Information Protection',
    category: 'Governance & Privacy',
    keywords: ['pii', 'personal info', 'vault', 'safe', 'records'],
    fixSummary:
      'Replaced raster "USER RECORDS" label with a clean user-badge header peeking from a chamfered vault safe with cobalt dial.',
    primitives: [
      // User records card peeking top
      { tag: 'path', attrs: { d: chamferRectPath(18, 10, 28, 15, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 24, cy: 16, r: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 29, y1: 15, x2: 41, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 18.5, x2: 38, y2: 18.5 }, role: 'blueStroke' },
      // Vault safe body
      { tag: 'rect', attrs: { x: 13, y: 23, width: 38, height: 29, rx: 3 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 18, y: 27.5, width: 28, height: 20, rx: 2 }, role: 'surface' },
      // Hinge pins
      { tag: 'line', attrs: { x1: 16, y1: 31, x2: 19.5, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 43, x2: 19.5, y2: 43 }, role: 'stroke' },
      // Vault dial + padlock
      { tag: 'circle', attrs: { cx: 32, cy: 37.5, r: 7 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M30 36 V34.5 C30 33.2 34 33.2 34 34.5 V36' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 29, y: 36, width: 6, height: 4.5, rx: 0.8 }, role: 'surface' },
    ],
  },
  {
    id: 'cp-access-control',
    index: 8,
    name: 'Access Control',
    category: 'Identity & Access',
    keywords: ['access control', 'rbac', 'barrier', 'gate', 'permissions'],
    fixSummary:
      'Paired a crisp security boom barrier with cobalt-allowed and muted-denied user badges overhead.',
    primitives: [
      // Barrier gate pedestal left + catch post right
      { tag: 'rect', attrs: { x: 11, y: 31, width: 8, height: 20, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 13, y: 34, width: 4, height: 4, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 47, y: 38, width: 5, height: 13, rx: 1 }, role: 'mutedSurface' },
      // Boom arm
      { tag: 'rect', attrs: { x: 17, y: 32, width: 34, height: 5, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 32, x2: 26, y2: 37 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 32, x2: 35, y2: 37 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 41, y1: 32, x2: 44, y2: 37 }, role: 'blueStroke' },
      // Allowed user node left
      { tag: 'circle', attrs: { cx: 18, cy: 17, r: 6 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.8 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M15 20.5 C15.6 18.8 20.4 18.8 21 20.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 17, r: 4.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '26,17 27.5,18.5 30.2,15.5' }, role: 'inverseStroke' },
      // Denied user node right
      { tag: 'circle', attrs: { cx: 43, cy: 17, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 15.5, r: 1.8 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 20.5 C40.6 18.8 45.4 18.8 46 20.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 13, x2: 47, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'cp-session-security',
    index: 9,
    name: 'Session Security',
    category: 'Identity & Access',
    keywords: ['session security', 'timeout', 'token', 'stopwatch', 'shield'],
    fixSummary:
      'Replaced raster "SESSION: ACTIVE" text with a clean chamfered 3-dot browser window, cobalt stopwatch dial, and corner protection shield.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 39, 34, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 49, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16.5, r: 0.9 }, role: 'solid' },
      // Stopwatch inside session window
      { tag: 'line', attrs: { x1: 27, y1: 22.5, x2: 32, y2: 22.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 33, r: 8.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M29.5 33 V27 A6 6 0 0 1 35.5 33 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '29.5,28 29.5,33 33.5,33' }, role: 'blueStroke' },
      // Active indicator bar
      { tag: 'circle', attrs: { cx: 18, cy: 43, r: 1.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 22, y1: 43, x2: 34, y2: 43 }, role: 'blueStroke' },
      // Shield bottom-right
      { tag: 'path', attrs: { d: 'M46 33 L54 36.5 V43 C54 48 50.5 51.5 46 53.5 C41.5 51.5 38 48 38 43 V36.5 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '42.5,43 45,45.5 49.5,40.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-privacy-consent',
    index: 10,
    name: 'Privacy Consent',
    category: 'Governance & Privacy',
    keywords: ['privacy consent', 'gdpr', 'cookies', 'toggles', 'opt-out'],
    fixSummary:
      'Converted raster dialog copy ("DATA SHARING / TRACKING / DECLINE") into crisp vector toggle rows and a clickable chamfered consent button.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 42, 34, 5, 0, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 19, x2: 52, y2: 19 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.5, r: 0.9 }, role: 'solid' },
      // Toggle rows
      { tag: 'line', attrs: { x1: 15, y1: 24.5, x2: 33, y2: 24.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 38, y: 22.5, width: 9, height: 4.5, rx: 2.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 24.75, r: 1.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 15, y1: 31, x2: 31, y2: 31 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 38, y: 29, width: 9, height: 4.5, rx: 2.2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 40.5, cy: 31.25, r: 1.5 }, role: 'surface' },
      // Consent CTA pill + hand click
      { tag: 'rect', attrs: { x: 20, y: 37, width: 18, height: 6, rx: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M37 52 V41.5 C37 40 39.5 40 39.5 41.5 V46 H45 C46.5 46 47.5 47 47.5 48.5 V52 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'cp-cyber-attack',
    index: 11,
    name: 'Cyber Attack',
    category: 'Threats & Incidents',
    keywords: ['cyber attack', 'breach', 'lightning', 'botnet', 'laptops'],
    fixSummary:
      'Aligned 4 connected network terminals radiating toward a central cobalt lightning bolt.',
    primitives: [
      // Connector branches
      { tag: 'polyline', attrs: { points: '17,22 17,28 24,28' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '47,22 47,28 40,28' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '17,41 17,35 24,35' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '47,41 47,35 40,35' }, role: 'mutedStroke' },
      // 4 laptops
      { tag: 'rect', attrs: { x: 10, y: 11, width: 14, height: 9, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 8.5, y1: 21.5, x2: 25.5, y2: 21.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 11, width: 14, height: 9, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 38.5, y1: 21.5, x2: 55.5, y2: 21.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 10, y: 42, width: 14, height: 9, rx: 1.2 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 8.5, y1: 52.5, x2: 25.5, y2: 52.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40, y: 42, width: 14, height: 9, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 38.5, y1: 52.5, x2: 55.5, y2: 52.5 }, role: 'stroke' },
      // Central lightning bolt
      { tag: 'polygon', attrs: { points: '34,17 26,32 32,32 29,46 39,29 33,29' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-malware-infection',
    index: 12,
    name: 'Malware Infection',
    category: 'Threats & Incidents',
    keywords: ['malware', 'virus', 'bug', 'trojan', 'monitor'],
    fixSummary:
      'Constructed a chamfered workstation screen housing a crisp malware bug flanked by a fractured shield and orbiting spore dots.',
    primitives: [
      // Monitor stand
      { tag: 'path', attrs: { d: 'M26 44 H36 L37 51 H25 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 20, y1: 51, x2: 42, y2: 51 }, role: 'stroke' },
      // Chamfered monitor
      { tag: 'path', attrs: { d: chamferRectPath(12, 16, 38, 28, 5, 0, 2) }, role: 'headerWash' },
      // Bug inside screen
      { tag: 'ellipse', attrs: { cx: 30, cy: 31, rx: 6, ry: 7.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M27 24 L25 20 M33 24 L35 20' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 20, y1: 29, x2: 24, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 34, x2: 24, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 30, x2: 40, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 33, x2: 40, y2: 34 }, role: 'stroke' },
      // Cracked shield top-right
      { tag: 'path', attrs: { d: 'M46 11 L53 14 V21 C53 25 50 28 46 29.5 C42 28 39 25 39 21 V14 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '46,12 44.5,18 47.5,21 45.5,27' }, role: 'blueStroke' },
      // Spore dot
      { tag: 'circle', attrs: { cx: 12, cy: 12, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 52, cy: 37, r: 1.8 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-phishing-attempt',
    index: 13,
    name: 'Phishing Attempt',
    category: 'Threats & Incidents',
    keywords: ['phishing', 'hook', 'scam', 'email', 'spoof'],
    fixSummary:
      'Constructed a chamfered smartphone screen with a cobalt fishhook snagging a spoofed message envelope beside a "?" alert node.',
    primitives: [
      // Chamfered smartphone
      { tag: 'path', attrs: { d: chamferRectPath(20, 12, 24, 40, 4.5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 29, y1: 15.5, x2: 35, y2: 15.5 }, role: 'stroke' },
      // Hooked envelope left
      { tag: 'path', attrs: { d: 'M15 11 V26 C15 29 11 29 11 26' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 11, y: 29, width: 16, height: 11, rx: 1.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '11,29 19,35.5 27,29' }, role: 'stroke' },
      // Screen mail + cursor
      { tag: 'rect', attrs: { x: 24, y: 26, width: 16, height: 11, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '24,26 32,32.5 40,26' }, role: 'blueStroke' },
      { tag: 'polygon', attrs: { points: '35,40 37,48 39.5,45 43,44' }, role: 'solid' },
      // Question badge top-right
      { tag: 'circle', attrs: { cx: 49, cy: 18, r: 6.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M47 16.5 C47 14.8 51 14.8 51 16.8 C51 18 49 18.2 49 19.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 21.8, r: 0.9 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-data-breach',
    index: 14,
    name: 'Data Breach',
    category: 'Threats & Incidents',
    keywords: ['data breach', 'leak', 'database', 'crack', 'alert'],
    fixSummary:
      'Constructed a fractured database stack leaking document shards beneath a cobalt alert bell.',
    primitives: [
      // Database cylinder
      { tag: 'path', attrs: { d: 'M12 20 V44 C12 47.5 34 47.5 34 44 V20' }, role: 'mutedSurface' },
      { tag: 'ellipse', attrs: { cx: 23, cy: 20, rx: 11, ry: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M12 28 C12 31.5 34 31.5 34 28 M12 36 C12 39.5 34 39.5 34 36' }, role: 'stroke' },
      // Fracture crack
      { tag: 'polyline', attrs: { points: '31,26 27,31 32,35 28,41 33,45' }, role: 'blueStroke' },
      // Ringing alert bell top-right
      { tag: 'path', attrs: { d: 'M44 13 C40.5 13 38.5 15.5 38.5 19 V24 L36.5 26 H51.5 L49.5 24 V19 C49.5 15.5 47.5 13 44 13 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M34 17 C33 19 33 21 34 23 M54 17 C55 19 55 21 54 23' }, role: 'blueStroke' },
      // Leaked doc sheets bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(40, 38, 12, 14, 3, 0, 1.2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 43, y1: 43, x2: 49, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 47, x2: 48, y2: 47 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-ransomware',
    index: 15,
    name: 'Ransomware',
    category: 'Threats & Incidents',
    keywords: ['ransomware', 'extortion', 'locked folder', 'crypto', 'browser'],
    fixSummary:
      'Replaced raster "RANSOM" and "B" glyphs with a chamfered warning window, locked cobalt folder, and geometric ransom token.',
    primitives: [
      // Background chamfered browser
      { tag: 'path', attrs: { d: chamferRectPath(13, 11, 32, 20, 4.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 13, y1: 17, x2: 45, y2: 17 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16.5, cy: 14, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 14, r: 0.9 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 20, y1: 21, x2: 38, y2: 21 }, role: 'blueStroke' },
      // Locked folder
      { tag: 'path', attrs: { d: 'M11 25 H24 L27 28 H49 V50 H11 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M25 36 V33.5 C25 30.8 33 30.8 33 33.5 V36' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 36, width: 12, height: 9, rx: 1.5 }, role: 'blueAccent' },
      // Crypto coin badge bottom-right
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 6.5 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M47 42.5 V49.5 M49 44 C48.5 43.2 45.2 43.2 45.2 44.7 C45.2 46 49 46 49 47.3 C49 48.8 45.2 48.8 44.8 48' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cp-insider-threat',
    index: 16,
    name: 'Insider Threat',
    category: 'Threats & Incidents',
    keywords: ['insider threat', 'usb', 'exfiltration', 'rogue', 'alert'],
    fixSummary:
      'Constructed a masked/split insider figure holding a USB flash drive alongside a solid cobalt octagonal alert badge.',
    primitives: [
      // Masked user bust
      { tag: 'circle', attrs: { cx: 23, cy: 23, r: 7 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M23 16 A7 7 0 0 1 23 30 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M11 51 V42 C11 37 16 34.5 23 34.5 C30 34.5 35 37 35 42 V51 Z' }, role: 'mutedSurface' },
      // USB drive in hand
      { tag: 'rect', attrs: { x: 31, y: 40, width: 10, height: 10, rx: 1.5, transform: 'rotate(-28 36 45)' }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 36, width: 5, height: 6, rx: 0.6, transform: 'rotate(-28 40 39)' }, role: 'surface' },
      // Solid cobalt octagonal alert badge top-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 17, 7.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 46, y1: 13.2, x2: 46, y2: 17.8 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 20.4, r: 0.9 }, role: 'inverseSolid' },
      // Exfiltrated data card mid-right
      { tag: 'path', attrs: { d: chamferRectPath(39, 28, 14, 12, 3, 0, 1.2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 42, y1: 33, x2: 50, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 36.5, x2: 48, y2: 36.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-ddos-attack',
    index: 17,
    name: 'DDoS Attack',
    category: 'Threats & Incidents',
    keywords: ['ddos', 'flood', 'traffic overload', 'servers', 'denial of service'],
    fixSummary:
      'Symmetrized converging flood arrows targeting a stacked server rack above an overloaded service node.',
    primitives: [
      // Converging attack arrows
      { tag: 'line', attrs: { x1: 10, y1: 23, x2: 20, y2: 27 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 10, y1: 31, x2: 20, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 10, y1: 39, x2: 20, y2: 35 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 54, y1: 23, x2: 44, y2: 27 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 54, y1: 31, x2: 44, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 54, y1: 39, x2: 44, y2: 35 }, role: 'blueStroke' },
      // Stacked servers center
      { tag: 'rect', attrs: { x: 22, y: 22, width: 20, height: 5.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22, y: 29, width: 20, height: 5.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 22, y: 36, width: 20, height: 5.5, rx: 1 }, role: 'surface' },
      // Top-right rejected node
      { tag: 'circle', attrs: { cx: 47, cy: 13, r: 4.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 45, y1: 11, x2: 49, y2: 15 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 11, x2: 45, y2: 15 }, role: 'stroke' },
      // Overloaded bottom node
      { tag: 'circle', attrs: { cx: 32, cy: 49, r: 5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 41.5, x2: 32, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 47.5, x2: 34, y2: 50.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 47.5, x2: 30, y2: 50.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-social-engineering',
    index: 18,
    name: 'Social Engineering',
    category: 'Threats & Incidents',
    keywords: ['social engineering', 'pretexting', 'manipulation', 'phishing', 'whisper'],
    fixSummary:
      'Replaced raster asterisks in the speech callout with clean cobalt secret dots beside a whisperer and targeted user.',
    primitives: [
      // Whispering silhouette right
      { tag: 'circle', attrs: { cx: 45, cy: 29, r: 5.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M36 51 V43 C36 39 39.5 37.5 45 37.5 C50.5 37.5 54 39 54 43 V51 Z' }, role: 'mutedSurface' },
      // Targeted user front-left
      { tag: 'circle', attrs: { cx: 23, cy: 28, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 51 V43 C12 38.5 16.5 36.5 23 36.5 C29.5 36.5 34 38.5 34 43 V51 Z' }, role: 'blueAccent' },
      // Chamfered secret speech callout top-right
      { tag: 'path', attrs: { d: chamferRectPath(31, 10, 21, 11, 3.5, 0, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 36, cy: 15.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 40, cy: 15.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 44, cy: 15.5, r: 1.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 48, cy: 15.5, r: 1.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-zero-day-vulnerability',
    index: 19,
    name: 'Zero-Day Vulnerability',
    category: 'Threats & Incidents',
    keywords: ['zero day', 'patch', 'update', 'exploit', 'vulnerability'],
    fixSummary:
      'Removed raster "UPDATE / 0-DAY" text and rebuilt as a chamfered patch window with refresh cycle, cobalt countdown dial, and octagonal seal.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 34, 33, 5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 17.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 17.5, r: 0.9 }, role: 'solid' },
      // Update loop inside window
      { tag: 'path', attrs: { d: 'M21 31 A6.5 6.5 0 1 1 23 38' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '18.5,29 21,31.5 23.5,29' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 16, y1: 42, x2: 32, y2: 42 }, role: 'stroke' },
      // Cobalt octagonal patch seal top-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 17, 7) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '43,17.2 45.2,19.4 49.2,14.8' }, role: 'inverseStroke' },
      // Zero-day countdown dial bottom-right
      { tag: 'circle', attrs: { cx: 44, cy: 43, r: 9 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44 43 V36.5 A6.5 6.5 0 0 1 50.5 43 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44, cy: 43, r: 1.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-unsecured-network',
    index: 20,
    name: 'Unsecured Network',
    category: 'Network & Cloud Security',
    keywords: ['unsecured wifi', 'open network', 'unlocked', 'hotspot', 'risk'],
    fixSummary:
      'Symmetrized Wi-Fi signal arcs above an unlocked cobalt padlock and "?" risk warning badge.',
    primitives: [
      // Wi-Fi arcs
      { tag: 'path', attrs: { d: 'M12 24 A28 28 0 0 1 52 24' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M18 30 A20 20 0 0 1 46 30' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 36 A12 12 0 0 1 40 36' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 44, r: 3.5 }, role: 'blueSolid' },
      // Unlocked padlock bottom-left
      { tag: 'path', attrs: { d: 'M14 43 V39 C14 36 20 36 20 39' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 43, width: 12, height: 9, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 17, cy: 47.5, r: 1.1 }, role: 'solid' },
      // Question badge bottom-right
      { tag: 'circle', attrs: { cx: 47, cy: 46, r: 6.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M45 44.5 C45 42.8 49 42.8 49 44.8 C49 46 47 46.2 47 47.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 47, cy: 49.8, r: 0.9 }, role: 'blueSolid' },
    ],
  },
];
