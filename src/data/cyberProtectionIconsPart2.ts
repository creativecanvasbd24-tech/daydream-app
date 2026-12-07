import { IconDefinition } from '../types/icon';
import { chamferRectPath, isoCubeFaces, octagonBadgePath } from './svgGeometry';

export const CYBER_PROTECTION_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'cp-secure-network',
    index: 21,
    name: 'Secure Network',
    category: 'Network & Cloud Security',
    keywords: ['secure network', 'mesh', 'shield', 'padlock', 'topology'],
    fixSummary:
      'Constructed a symmetrical hexagonal mesh topology centering a cobalt padlock shield and outer trust nodes.',
    primitives: [
      // Mesh spokes
      { tag: 'polygon', attrs: { points: '32,12 50,22 50,42 32,52 14,42 14,22' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 50, y2: 42 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 22, x2: 14, y2: 42 }, role: 'mutedStroke' },
      // Outer nodes
      { tag: 'circle', attrs: { cx: 32, cy: 12, r: 3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 50, cy: 22, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 42, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 3 }, role: 'blueSolid' },
      // Shield badge left
      { tag: 'path', attrs: { d: 'M14 17 L19 19 V23 C19 26 16.5 28 14 29 C11.5 28 9 26 9 23 V19 Z' }, role: 'surface' },
      // Padlock badge bottom-right
      { tag: 'rect', attrs: { x: 45, y: 39, width: 10, height: 8, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M47.5 39 V37 C47.5 35.5 52.5 35.5 52.5 37 V39' }, role: 'stroke' },
      // Central padlock shield
      {
        tag: 'path',
        attrs: { d: 'M32 20 L42 23.5 V32 C42 38.5 37.5 42.5 32 45 C26.5 42.5 22 38.5 22 32 V23.5 Z' },
        role: 'blueAccent',
      },
      { tag: 'path', attrs: { d: 'M29.5 31 V29 C29.5 27.3 34.5 27.3 34.5 29 V31' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 28, y: 31, width: 8, height: 6.5, rx: 1 }, role: 'surface' },
    ],
  },
  {
    id: 'cp-firewall-protection',
    index: 22,
    name: 'Firewall Protection',
    category: 'Network & Cloud Security',
    keywords: ['firewall', 'brick wall', 'flames', 'servers', 'defense'],
    fixSummary:
      'Constructed an isometric brick barrier with cobalt flame crests shielding stacked backend server blades.',
    primitives: [
      // Protected server racks right
      { tag: 'rect', attrs: { x: 35, y: 14, width: 18, height: 8, rx: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 18, r: 1 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 35, y: 24, width: 18, height: 8, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 28, r: 1 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 35, y: 34, width: 18, height: 8, rx: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 38, r: 1 }, role: 'blueSolid' },
      // Brick wall front-left
      { tag: 'rect', attrs: { x: 16, y: 25, width: 25, height: 24, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 16, y1: 31, x2: 41, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 37, x2: 41, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 43, x2: 41, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 25, x2: 28, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 31, x2: 22, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 31, x2: 35, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 37, x2: 28, y2: 43 }, role: 'stroke' },
      // Flames left
      {
        tag: 'path',
        attrs: { d: 'M15 51 C10.5 51 9 46.5 11.5 42.5 C12 40.5 13.5 39 14.5 36.5 C16.5 39 19 41.5 19 45.5 C19 49 17 51 15 51 Z' },
        role: 'blueAccent',
      },
      {
        tag: 'path',
        attrs: { d: 'M25 25 C22.5 23 23 19.5 25 17.5 C26 15.5 27.5 14 28.5 12 C30 14.5 32 17 31.5 20.5 C31.5 23 29.5 25 27.5 25 Z' },
        role: 'blueAccent',
      },
    ],
  },
  {
    id: 'cp-vpn',
    index: 23,
    name: 'VPN',
    category: 'Network & Cloud Security',
    keywords: ['vpn', 'tunnel', 'encrypted', 'globe', 'privacy'],
    fixSummary:
      'Constructed a dual-node encrypted tunnel path routed through a central cobalt padlock toward a global sphere.',
    primitives: [
      // Tunnel routing path
      { tag: 'polyline', attrs: { points: '22,18 40,18' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '37,15 40.5,18 37,21' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,24 17,41' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,47 32,47 32,39' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '39,34 47,34 47,26' }, role: 'blueStroke' },
      // User top-left
      { tag: 'circle', attrs: { cx: 17, cy: 18, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17, cy: 16.5, r: 1.7 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 21.5 C14.6 19.8 19.4 19.8 20 21.5' }, role: 'stroke' },
      // User bottom-left
      { tag: 'circle', attrs: { cx: 17, cy: 47, r: 5.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 17, cy: 45.5, r: 1.7 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M14 50.5 C14.6 48.8 19.4 48.8 20 50.5' }, role: 'stroke' },
      // Globe top-right
      { tag: 'circle', attrs: { cx: 47, cy: 18, r: 7 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 47, cy: 18, rx: 3.2, ry: 7 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 18, x2: 54, y2: 18 }, role: 'blueStroke' },
      // Central padlock
      { tag: 'path', attrs: { d: 'M28.5 31 V28 C28.5 25.5 35.5 25.5 35.5 28 V31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 31, width: 12, height: 9, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 35.5, r: 1.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'cp-cloud-security',
    index: 24,
    name: 'Cloud Security',
    category: 'Network & Cloud Security',
    keywords: ['cloud security', 'cloud', 'shield', 'padlock', 'files'],
    fixSummary:
      'Built an ice-blue cloud canopy cradling a cobalt padlock shield linked to two protected document files below.',
    primitives: [
      // Cloud canopy
      {
        tag: 'path',
        attrs: {
          d: 'M18 37 C12.5 37 9 33 9 28.5 C9 24.5 12.2 21 16.5 20.5 C18.2 14.5 24.5 10.5 32 10.5 C40.5 10.5 47 15.8 47.8 22.2 C51.8 23 55 26 55 29.8 C55 34 51.5 37 46.8 37 Z',
        },
        role: 'headerWash',
      },
      // Shield inside cloud
      {
        tag: 'path',
        attrs: { d: 'M32 19 L41 22.2 V30 C41 35.5 37 39 32 41 C27 39 23 35.5 23 30 V22.2 Z' },
        role: 'blueAccent',
      },
      { tag: 'path', attrs: { d: 'M30 29.5 V27.8 C30 26.3 34 26.3 34 27.8 V29.5' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 28.5, y: 29.5, width: 7, height: 5.5, rx: 1 }, role: 'surface' },
      // Protected files below
      { tag: 'line', attrs: { x1: 23, y1: 37, x2: 23, y2: 43 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 41, y1: 37, x2: 41, y2: 43 }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(15, 43, 12, 10, 3, 0, 1.2) }, role: 'surface' },
      { tag: 'line', attrs: { x1: 18, y1: 48, x2: 24, y2: 48 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(37, 43, 12, 10, 3, 0, 1.2) }, role: 'surface' },
      { tag: 'line', attrs: { x1: 40, y1: 48, x2: 46, y2: 48 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-endpoint-protection',
    index: 25,
    name: 'Endpoint Protection',
    category: 'Network & Cloud Security',
    keywords: ['endpoint protection', 'edr', 'laptop', 'mobile', 'shields'],
    fixSummary:
      'Coordinated three protective cobalt shields safeguarding a chamfered laptop and paired mobile endpoint.',
    primitives: [
      // Top shield nodes
      { tag: 'path', attrs: { d: 'M16 11 L22 13 V18 C22 21.5 19.5 24 16 25.5 C12.5 24 10 21.5 10 18 V13 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M48 11 L54 13 V18 C54 21.5 51.5 24 48 25.5 C44.5 24 42 21.5 42 18 V13 Z' }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '22,18 28,18 28,26' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '42,18 36,18 36,26' }, role: 'mutedStroke' },
      // Laptop left-center
      { tag: 'path', attrs: { d: chamferRectPath(12, 27, 29, 20, 4.5, 0, 1.8) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M9 47 H43 L41 51 H11 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M26.5 31 L32 33 V37.5 C32 40.5 29.5 42.5 26.5 44 C23.5 42.5 21 40.5 21 37.5 V33 Z' }, role: 'blueAccent' },
      // Mobile endpoint right
      { tag: 'path', attrs: { d: chamferRectPath(43, 30, 11, 21, 3, 2, 1.5) }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M48.5 35 L52 36.5 V40 C52 42 50.5 43.5 48.5 44.5 C46.5 43.5 45 42 45 40 V36.5 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-intrusion-detection',
    index: 26,
    name: 'Intrusion Detection',
    category: 'Network & Cloud Security',
    keywords: ['intrusion detection', 'ids', 'router', 'alarm', 'sensor'],
    fixSummary:
      'Constructed a network sensor hub beneath a cobalt alert bell with symmetric branching probe lines.',
    primitives: [
      // Ringing alert bell top
      { tag: 'path', attrs: { d: 'M32 10 C28.5 10 26.5 12.5 26.5 16 V21 L24.5 23 H39.5 L37.5 21 V16 C37.5 12.5 35.5 10 32 10 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M22 14 C21 16 21 18 22 20 M42 14 C43 16 43 18 42 20' }, role: 'blueStroke' },
      // Sensor appliance center
      { tag: 'rect', attrs: { x: 20, y: 29, width: 24, height: 10, rx: 1.8 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 24, y1: 34, x2: 33, y2: 34 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 39.5, cy: 34, r: 1.5 }, role: 'blueSolid' },
      // Branching probe lines
      { tag: 'polyline', attrs: { points: '25,39 25,47 16,47' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '39,39 39,47 48,47' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 39, x2: 32, y2: 50 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 47, r: 2.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 50, cy: 47, r: 2.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 51.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'cp-encryption',
    index: 27,
    name: 'Encryption',
    category: 'Security Operations',
    keywords: ['encryption', 'cipher', 'cryptography', 'key', 'document'],
    fixSummary:
      'Replaced garbled cipher text ("F&8AGXET...") with clean cryptographic block rows inside a chamfered file paired with a cobalt padlock and key.',
    primitives: [
      // Chamfered cipher document
      { tag: 'path', attrs: { d: chamferRectPath(23, 10, 28, 32, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 28, y: 16, width: 8, height: 3, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 39, y1: 17.5, x2: 46, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 23, x2: 46, y2: 23 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 28.5, x2: 41, y2: 28.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 34, x2: 45, y2: 34 }, role: 'blueStroke' },
      // Padlock left
      { tag: 'path', attrs: { d: 'M15 24 V20 C15 17 22 17 22 20 V24' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 24, width: 15, height: 14, rx: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 30, r: 1.5 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 18.5, y1: 31.5, x2: 18.5, y2: 34.5 }, role: 'blueStroke' },
      // Key bottom
      { tag: 'circle', attrs: { cx: 21, cy: 48, r: 5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 21, cy: 48, r: 1.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26, y1: 48, x2: 46, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 48, x2: 38, y2: 53 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 44, y1: 48, x2: 44, y2: 53 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-security-audit',
    index: 28,
    name: 'Security Audit',
    category: 'Governance & Privacy',
    keywords: ['security audit', 'compliance', 'checklist', 'magnifier', 'review'],
    fixSummary:
      'Constructed a chamfered audit checklist with ice-blue top wash, cobalt check marks, inspection lens, and vertical pen.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 11, 31, 41, 6, 3.5, 2) }, role: 'headerWash' },
      // Checklist items
      { tag: 'rect', attrs: { x: 16, y: 18, width: 5, height: 5, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '17,20.5 18.3,21.8 20.5,19' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 20.5, x2: 36, y2: 20.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 27, width: 5, height: 5, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '17,29.5 18.3,30.8 20.5,28' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 29.5, x2: 34, y2: 29.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 43, y1: 46, x2: 50, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 37, cy: 40, r: 8.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37, cy: 40, r: 4.5 }, role: 'blueAccent' },
      // Pen right
      { tag: 'rect', attrs: { x: 48, y: 13, width: 4.5, height: 24, rx: 1 }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '48,37 52.5,37 50.25,43' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-vulnerability-scanning',
    index: 29,
    name: 'Vulnerability Scanning',
    category: 'Security Operations',
    keywords: ['vulnerability scan', 'radar', 'sonar', 'detection', 'blips'],
    fixSummary:
      'Constructed concentric radar rings with muted crosshairs, cobalt sweep sector, and clean threat blip nodes.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 21 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 14 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 32, x2: 53, y2: 32 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 53 }, role: 'mutedStroke' },
      // Radar sweep wedge
      { tag: 'path', attrs: { d: 'M32 32 L32 11 A21 21 0 0 1 50 22 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.2 }, role: 'blueSolid' },
      // Threat blips
      { tag: 'circle', attrs: { cx: 41, cy: 22, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 22, cy: 39, r: 2 }, role: 'solid' },
    ],
  },
  {
    id: 'cp-incident-response',
    index: 30,
    name: 'Incident Response',
    category: 'Security Operations',
    keywords: ['incident response', 'soc', 'war room', 'alert', 'team'],
    fixSummary:
      'Framed a SOC response team around a command table beneath a chamfered alert screen and telemetry cards.',
    primitives: [
      // Left & right telemetry cards
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 13, 12, 3, 0, 1.2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 13, y1: 16, x2: 20, y2: 16 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 13, y1: 19.5, x2: 19, y2: 19.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: chamferRectPath(41, 11, 13, 12, 3, 0, 1.2) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '44,19 47,16 51,14' }, role: 'blueStroke' },
      // Center alert board
      { tag: 'path', attrs: { d: chamferRectPath(24, 10, 16, 15, 3.5, 0, 1.5) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 14, x2: 32, y2: 18.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 21.2, r: 1 }, role: 'blueSolid' },
      // Response team + table
      { tag: 'circle', attrs: { cx: 20, cy: 31, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 30, r: 3.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44, cy: 31, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12 43 H52 L49 52 H15 Z' }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 37, width: 12, height: 6, rx: 1 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-ai-security',
    index: 31,
    name: 'AI Security',
    category: 'Security Operations',
    keywords: ['ai security', 'llm guard', 'robot', 'shield', 'neural'],
    fixSummary:
      'Constructed a geometric AI sentinel robot paired with a cobalt shield housing a clean neural brain and telemetry wave.',
    primitives: [
      // Signal waveform top-right
      { tag: 'polyline', attrs: { points: '38,14 41,14 42.5,10 44.5,18 46.5,12 48,14 52,14' }, role: 'blueStroke' },
      // Sentinel robot left
      { tag: 'line', attrs: { x1: 23, y1: 11, x2: 23, y2: 15 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 10, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 15, y: 15, width: 16, height: 12, rx: 4 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 20, cy: 21, r: 1.4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26, cy: 21, r: 1.4 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M12 34 C12 30 16 28.5 23 28.5 C30 28.5 34 30 34 34 V50 H12 Z' }, role: 'surface' },
      // Neural shield right
      {
        tag: 'path',
        attrs: { d: 'M43 24 L53 27.5 V36.5 C53 43.5 48.5 48 43 50.5 C37.5 48 33 43.5 33 36.5 V27.5 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 43, cy: 36, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 31, x2: 43, y2: 41 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-blockchain-security',
    index: 32,
    name: 'Blockchain Security',
    category: 'Security Operations',
    keywords: ['blockchain security', 'ledger', 'cubes', 'padlock', 'web3'],
    fixSummary:
      'Arranged 6 linked isometric ledger cubes around a central cobalt padlock block.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,14 48,23 48,41 32,50 16,41 16,23' }, role: 'mutedStroke' },
      // 6 perimeter isometric cubes
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 14, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 23, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 41, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 50, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 41, 5).right }, role: 'mutedSurface' },

      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 23, 5).right }, role: 'mutedSurface' },
      // Central padlock
      { tag: 'path', attrs: { d: 'M29.5 29 V26.5 C29.5 24.5 34.5 24.5 34.5 26.5 V29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 27.5, y: 29, width: 9, height: 7.5, rx: 1.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-iot-security',
    index: 33,
    name: 'IoT Security',
    category: 'Network & Cloud Security',
    keywords: ['iot security', 'smart home', 'devices', 'shield', 'sensors'],
    fixSummary:
      'Constructed a smart-home silhouette with a central cobalt padlock shield connected to 4 crisp IoT peripheral badges.',
    primitives: [
      // House frame
      { tag: 'polygon', attrs: { points: '32,11 16,24 19,24 19,43 45,43 45,24 48,24' }, role: 'headerWash' },
      // Central padlock shield
      { tag: 'path', attrs: { d: 'M32 21 L39 23.5 V29.5 C39 34 36 37 32 38.5 C28 37 25 34 25 29.5 V23.5 Z' }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 29.5, y: 28, width: 5, height: 4.5, rx: 0.8 }, role: 'surface' },
      // 4 IoT peripheral nodes
      { tag: 'circle', attrs: { cx: 14, cy: 34, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 14, y1: 31.5, x2: 14, y2: 36.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 50, cy: 34, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 34, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 18, y: 46, width: 10, height: 7, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 43, cy: 49, r: 4.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'cp-quantum-cryptography',
    index: 34,
    name: 'Quantum Cryptography',
    category: 'Security Operations',
    keywords: ['quantum cryptography', 'post-quantum', 'circuit', 'padlock', 'encryption'],
    fixSummary:
      'Symmetrized top and bottom branching quantum circuit lines converging onto a central cobalt padlock capsule.',
    primitives: [
      // Central capsule
      { tag: 'rect', attrs: { x: 14, y: 24, width: 36, height: 16, rx: 8 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M29 29 V26.5 C29 24.5 35 24.5 35 26.5 V29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26.5, y: 29, width: 11, height: 8, rx: 1.5 }, role: 'blueAccent' },
      // Quantum circuit trees top & bottom
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 24 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '22,12 22,18 27,24' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,12 42,18 37,24' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 40, x2: 32, y2: 53 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '22,52 22,46 27,40' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,52 42,46 37,40' }, role: 'stroke' },
      // Node dots
      { tag: 'circle', attrs: { cx: 22, cy: 12, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 11, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 42, cy: 12, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 52, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 53, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 42, cy: 52, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'cp-biometric-authentication',
    index: 35,
    name: 'Biometric Authentication',
    category: 'Identity & Access',
    keywords: ['biometrics', 'fingerprint', 'iris', 'voice', 'face'],
    fixSummary:
      'Surrounded a central bracketed cobalt padlock with four symmetric biometric modalities: fingerprint, iris, face, and voiceprint.',
    primitives: [
      // Central brackets & padlock
      { tag: 'polyline', attrs: { points: '24,22 20,22 20,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,22 44,22 44,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '24,42 20,42 20,38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40,42 44,42 44,38' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M29 31 V28.5 C29 26.5 35 26.5 35 28.5 V31' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26.5, y: 31, width: 11, height: 8, rx: 1.5 }, role: 'blueAccent' },
      // Top-left fingerprint
      { tag: 'circle', attrs: { cx: 15, cy: 15, r: 5.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M12.5 15 A2.5 2.5 0 0 1 17.5 15' }, role: 'blueStroke' },
      // Top-right eye/iris
      { tag: 'path', attrs: { d: 'M42 15 C45 11.5 52 11.5 55 15 C52 18.5 45 18.5 42 15 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 15, r: 1.5 }, role: 'blueSolid' },
      // Bottom-left face node
      { tag: 'circle', attrs: { cx: 15, cy: 49, r: 5.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 15, cy: 47.5, r: 1.7 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 52 C12.6 50.5 17.4 50.5 18 52' }, role: 'stroke' },
      // Bottom-right voice waveform
      { tag: 'line', attrs: { x1: 44, y1: 47, x2: 44, y2: 51 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 47.5, y1: 44, x2: 47.5, y2: 54 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 51, y1: 46, x2: 51, y2: 52 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-digital-forensics',
    index: 36,
    name: 'Digital Forensics',
    category: 'Security Operations',
    keywords: ['digital forensics', 'hdd', 'evidence', 'investigation', 'binary'],
    fixSummary:
      'Replaced noisy binary numerals inside the inspection lens with crisp geometric bit bars over a clean hard-drive housing.',
    primitives: [
      // HDD body
      { tag: 'path', attrs: { d: chamferRectPath(13, 10, 32, 40, 5, 3, 2) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 29, cy: 26, r: 10 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 26, r: 3 }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '18,45 25,33 28,36 22,46' }, role: 'surface' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 46, y1: 47, x2: 53, y2: 54 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 41, r: 9.5 }, role: 'headerWash' },
      // Clean geometric binary lines inside lens
      { tag: 'line', attrs: { x1: 35, y1: 38, x2: 43, y2: 38 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 38, r: 1 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 35, y1: 42, x2: 40, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 42, x2: 45, y2: 42 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 36, y1: 45.5, x2: 44, y2: 45.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'cp-zero-trust-architecture',
    index: 37,
    name: 'Zero Trust Architecture',
    category: 'Network & Cloud Security',
    keywords: ['zero trust', 'zta', 'verify', 'shield', 'perimeter'],
    fixSummary:
      'Symmetrized six perimeter check nodes linked via crisp spokes to a central verified cobalt shield.',
    primitives: [
      // Radial spokes
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 22, x2: 49, y2: 42 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 22, x2: 15, y2: 42 }, role: 'mutedStroke' },
      // 6 verified outer nodes
      { tag: 'circle', attrs: { cx: 32, cy: 12, r: 4.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '30,12 31.5,13.5 34,10.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 22, r: 4.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '47,22 48.5,23.5 51,20.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 49, cy: 42, r: 4.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '47,42 48.5,43.5 51,40.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 4.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '30,52 31.5,53.5 34,50.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 42, r: 4.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '13,42 14.5,43.5 17,40.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 22, r: 4.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '13,22 14.5,23.5 17,20.5' }, role: 'stroke' },
      // Center verified shield
      {
        tag: 'path',
        attrs: { d: 'M32 21 L41 24.2 V32 C41 37.5 37 41 32 43 C27 41 23 37.5 23 32 V24.2 Z' },
        role: 'blueAccent',
      },
      { tag: 'polyline', attrs: { points: '28,32 31,35 36.5,29' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'cp-secure-software-development',
    index: 38,
    name: 'Secure Software Development',
    category: 'Security Operations',
    keywords: ['devsecops', 'secure coding', 'code', 'padlock', 'shield'],
    fixSummary:
      'Converted font "</>" glyphs to pure geometric angle-bracket vectors inside a chamfered IDE window with a cobalt octagonal lock shield.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 36, 39, 5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 18, x2: 46, y2: 18 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 14.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 14.5, r: 0.9 }, role: 'solid' },
      // Vector </> emblem
      { tag: 'polyline', attrs: { points: '18,24 15,26.5 18,29' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 22.5, y1: 23.5, x2: 20.5, y2: 29.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '25,24 28,26.5 25,29' }, role: 'blueStroke' },
      // Code lines
      { tag: 'line', attrs: { x1: 16, y1: 35, x2: 33, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 40, x2: 29, y2: 40 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 16, y1: 45, x2: 27, y2: 45 }, role: 'stroke' },
      // Solid cobalt octagonal lock badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 44, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 43 V41.2 C43.5 39.8 48.5 39.8 48.5 41.2 V43' }, role: 'inverseStroke' },
      { tag: 'rect', attrs: { x: 42.2, y: 43, width: 7.6, height: 5.5, rx: 1 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cp-data-loss-prevention',
    index: 39,
    name: 'Data Loss Prevention',
    category: 'Governance & Privacy',
    keywords: ['dlp', 'data loss prevention', 'funnel', 'filter', 'block'],
    fixSummary:
      'Constructed a translucent cobalt DLP filter funnel inspecting database packets and rejecting blocked leaks via an octagonal X badge.',
    primitives: [
      // Database left
      { tag: 'path', attrs: { d: 'M10 34 V49 C10 51.5 22 51.5 22 49 V34' }, role: 'mutedSurface' },
      { tag: 'ellipse', attrs: { cx: 16, cy: 34, rx: 6, ry: 2.3 }, role: 'surface' },
      // DLP funnel center
      { tag: 'polygon', attrs: { points: '22,20 44,20 35.5,33 35.5,45 30.5,48 30.5,33' }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 33, y1: 11, x2: 33, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 27, y1: 13, x2: 27, y2: 18 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 39, y1: 13, x2: 39, y2: 18 }, role: 'mutedStroke' },
      // Outflow arrow right
      { tag: 'line', attrs: { x1: 37, y1: 38, x2: 52, y2: 38 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '48.5,34.5 52.5,38 48.5,41.5' }, role: 'blueStroke' },
      // Solid cobalt octagonal X block badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(47, 48, 7) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 44.5, y1: 45.5, x2: 49.5, y2: 50.5 }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 49.5, y1: 45.5, x2: 44.5, y2: 50.5 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'cp-threat-intelligence',
    index: 40,
    name: 'Threat Intelligence',
    category: 'Security Operations',
    keywords: ['threat intelligence', 'map', 'geolocation', 'pins', 'adversary'],
    fixSummary:
      'Constructed a clean tri-fold tactical threat map pinned with cobalt adversary, padlock, and alert indicators.',
    primitives: [
      // Tri-fold map panels
      { tag: 'polygon', attrs: { points: '10,16 24,13 24,49 10,52' }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '24,13 40,16 40,52 24,49' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '40,16 54,13 54,49 40,52' }, role: 'mutedSurface' },
      // Map route path
      { tag: 'polyline', attrs: { points: '17,37 32,27 47,36', 'stroke-dasharray': '2.5 2.5' }, role: 'blueStroke' },
      // Threat pins
      { tag: 'circle', attrs: { cx: 24, cy: 17, r: 5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 24, cy: 16, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 36, cy: 29, r: 5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 26.5, x2: 36, y2: 29.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 31.5, r: 0.8 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 47, cy: 36, r: 5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 45, y: 35, width: 4, height: 3.5, rx: 0.6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17, cy: 37, r: 4.5 }, role: 'blueSolid' },
    ],
  },
];
