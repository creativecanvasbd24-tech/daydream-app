import { IconDefinition } from '../types/icon';
import { isoCubeFaces } from './svgGeometry';

const votingCenterCube = isoCubeFaces(32, 32, 7.2);
const votingCorners = [
  isoCubeFaces(15, 16, 4.8),
  isoCubeFaces(49, 16, 4.8),
  isoCubeFaces(15, 48, 4.8),
  isoCubeFaces(49, 48, 4.8),
];

const infraCubes = [
  isoCubeFaces(32, 32, 6.2),
  isoCubeFaces(32, 16, 5.5),
  isoCubeFaces(32, 48, 5.5),
  isoCubeFaces(18, 24, 5.5),
  isoCubeFaces(46, 24, 5.5),
  isoCubeFaces(18, 40, 5.5),
  isoCubeFaces(46, 40, 5.5),
];

export const BLOCKCHAIN_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'public-key',
    index: 26,
    name: 'Public Key',
    category: 'Security & Keys',
    keywords: ['asymmetric', 'public address', 'open lock', 'broadcast', 'key'],
    fixSummary: 'Balanced unlocked shackle geometry with right-pointing key and concentric signal arcs.',
    primitives: [
      // Open lock shackle
      { tag: 'path', attrs: { d: 'M15.5 29 V22 A7.5 7.5 0 0 1 30 19.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 11, y: 29, width: 22, height: 22, rx: 3.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 22, cy: 37.5, r: 2.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 40, x2: 22, y2: 45 }, role: 'stroke' },
      // Key right
      { tag: 'circle', attrs: { cx: 40, cy: 19, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 19, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44.5, y1: 19, x2: 54, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 19, x2: 49, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 52.5, y1: 19, x2: 52.5, y2: 22.5 }, role: 'stroke' },
      // Signal arcs
      { tag: 'path', attrs: { d: 'M38.5 34.5 A8 8 0 0 1 38.5 45.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 31.5 A12.5 12.5 0 0 1 43 48.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47.5 28.5 A17 17 0 0 1 47.5 51.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'seed-phrase',
    index: 27,
    name: 'Seed Phrase',
    category: 'Security & Keys',
    keywords: ['recovery phrase', 'mnemonic', 'backup', 'words', 'lock'],
    fixSummary: 'Replaced font numerals (1, 2, 3) with crisp numbered vector dots and mnemonic word bars.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 10 H36 L44 18 V51 H15 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M36 10 V18 H44' }, role: 'accent' },
      // 3 Mnemonic word rows (dot index + crisp bar)
      { tag: 'circle', attrs: { cx: 21, cy: 23, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 26, y1: 23, x2: 39, y2: 23 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 31, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 26, y1: 31, x2: 39, y2: 31 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 39, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 26, y1: 39, x2: 34, y2: 39 }, role: 'stroke' },
      // Lock
      { tag: 'path', attrs: { d: 'M42 40 V36.5 A4 4 0 0 1 50 36.5 V40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 13, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 46.5, x2: 46, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'transaction-verification',
    index: 28,
    name: 'Transaction Verification',
    category: 'Security & Keys',
    keywords: ['verified', 'shield', 'confirmation', 'audit', 'trust'],
    fixSummary: 'Symmetrized outer and nested security shield outlines around centered confirmation checkmark.',
    primitives: [
      { tag: 'path', attrs: { d: 'M14 16 L32 10 L50 16 V32 C50 43.5 42 50 32 54.5 C22 50 14 43.5 14 32 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18.5 19 L32 14.5 L45.5 19 V31.5 C45.5 40.5 39.5 45.8 32 49.5 C24.5 45.8 18.5 40.5 18.5 31.5 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '24,32.5 29.5,38 40.5,26.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'gas-fee',
    index: 29,
    name: 'Gas Fee',
    category: 'DeFi & NFTs',
    keywords: ['gwei', 'gas station', 'transaction fee', 'fuel', 'ethereum'],
    fixSummary: 'Fixed cut-off FUE screen typo by replacing raster text with crisp digital gas gauge bars.',
    primitives: [
      // Dispenser body
      { tag: 'rect', attrs: { x: 15, y: 11, width: 25, height: 39, rx: 3 }, role: 'accent' },
      // Digital readout meter (fixed FUE typo)
      { tag: 'rect', attrs: { x: 19, y: 15, width: 17, height: 9, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 19.5, x2: 33, y2: 19.5 }, role: 'stroke' },
      // Fuel droplet
      { tag: 'path', attrs: { d: 'M27.5 28.5 C27.5 28.5 32.5 34.5 32.5 38 A5 5 0 1 1 22.5 38 C22.5 34.5 27.5 28.5 27.5 28.5 Z' }, role: 'surface' },
      // Plinth
      { tag: 'rect', attrs: { x: 12, y: 49, width: 31, height: 4, rx: 1 }, role: 'accent' },
      // Hose & nozzle
      { tag: 'path', attrs: { d: 'M40 28 H44 V42 A3.5 3.5 0 0 0 51 42 V20 L46 14' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 47.5, y: 18, width: 5, height: 8, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'blockchain-voting',
    index: 30,
    name: 'Blockchain Voting',
    category: 'Governance & Analytics',
    keywords: ['on-chain vote', 'consensus voting', 'nodes', 'governance', 'ballot'],
    fixSummary: 'Corrected source label typo BLOCKCHAIN VOTICS to Blockchain Voting and symmetrized 5-cube orbital ring.',
    primitives: [
      // Circular orbital arcs
      { tag: 'path', attrs: { d: 'M23 15 A19 19 0 0 1 41 15' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 24 A19 19 0 0 1 49 40' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M41 49 A19 19 0 0 1 23 49' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M15 40 A19 19 0 0 1 15 24' }, role: 'stroke' },
      // 4 Corner isometric cubes
      ...votingCorners.flatMap((c) => [
        { tag: 'path' as const, attrs: { d: c.top }, role: 'surface' as const },
        { tag: 'path' as const, attrs: { d: c.left }, role: 'accent' as const },
        { tag: 'path' as const, attrs: { d: c.right }, role: 'accent' as const },
      ]),
      // Central cube
      { tag: 'path', attrs: { d: votingCenterCube.top }, role: 'surface' },
      { tag: 'path', attrs: { d: votingCenterCube.left }, role: 'accent' },
      { tag: 'path', attrs: { d: votingCenterCube.right }, role: 'accent' },
    ],
  },
  {
    id: 'network-bridge',
    index: 31,
    name: 'Network Bridge',
    category: 'Networks & Nodes',
    keywords: ['cross-chain bridge', 'interoperability', 'relay', 'towers', 'link'],
    fixSummary: 'Aligned twin 2x3 block matrices on left and right joined by symmetric suspension bridge curves.',
    primitives: [
      // Suspension curves & deck
      { tag: 'path', attrs: { d: 'M23 23 Q32 34 41 23' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M23 41 Q32 30 41 41' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 32, x2: 41, y2: 32 }, role: 'stroke' },
      // Left 2x4 block matrix
      { tag: 'rect', attrs: { x: 10, y: 12, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 12, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 21, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 17, y: 21, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 38, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 38, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 47, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 47, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      // Right 2x4 block matrix
      { tag: 'rect', attrs: { x: 42, y: 12, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49, y: 12, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 21, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49, y: 21, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 38, width: 5, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 49, y: 38, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 42, y: 47, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 49, y: 47, width: 5, height: 5, rx: 0.8 }, role: 'accent' },
    ],
  },
  {
    id: 'cross-chain-transfer',
    index: 32,
    name: 'Cross-Chain Transfer',
    category: 'DeFi & NFTs',
    keywords: ['cross chain', 'interchange', 'routing', 'arrows', 'bridge'],
    fixSummary: 'Symmetrized dual crossing ribbon arrows with crisp over-under weave separation.',
    primitives: [
      // Under-pass path (top-left to bottom-right)
      { tag: 'path', attrs: { d: 'M12 20 H21 C26 20 28 24 30 28 M34 36 C36 40 38 44 43 44 H51' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '46.5,39.5 52,44 46.5,48.5' }, role: 'stroke' },
      // Over-pass ribbon path (bottom-left to top-right)
      { tag: 'path', attrs: { d: 'M12 44 H21 C26 44 29 36 32 32 C35 28 38 20 43 20 H51' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '46.5,15.5 52,20 46.5,24.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'biometric-identity',
    index: 33,
    name: 'Biometric Identity',
    category: 'Security & Keys',
    keywords: ['fingerprint', 'biometric', 'kyc', 'did', 'verification'],
    fixSummary: 'Disambiguated duplicate DECENTRALIZED IDENTITY label to reflect concentric biometric fingerprint arcs.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 32 C16 20 23 13 32 13 C41 13 48 20 48 32' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 38 V32 C20 23 25 18 32 18 C39 18 44 23 44 32 V37' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 44 V32 C24 26 27.5 23 32 23 C36.5 23 40 26 40 32 V42' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 48 V32 C28 29 29.8 27.5 32 27.5 C34.2 27.5 36 29 36 32 V45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 32 V51' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M20 45 C22 48.5 24 50 26 51' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M40 47 C42 45 43.5 43 44.5 40' }, role: 'stroke' },
    ],
  },
  {
    id: 'decentralized-identity',
    index: 34,
    name: 'Decentralized Identity',
    category: 'Security & Keys',
    keywords: ['did', 'self-sovereign', 'profile', 'passkey', 'face id'],
    fixSummary: 'Balanced corner viewfinder brackets, portrait emblem, and crisp 5-dot DID credential pill.',
    primitives: [
      // 4 Corner brackets
      { tag: 'path', attrs: { d: 'M12 20 V13 A2 2 0 0 1 14 11 H21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 11 H50 A2 2 0 0 1 52 13 V20' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M12 41 V48 A2 2 0 0 0 14 50 H21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 50 H50 A2 2 0 0 0 52 48 V41' }, role: 'stroke' },
      // Portrait badge
      { tag: 'circle', attrs: { cx: 32, cy: 27, r: 12.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 23.5, r: 4 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24.5 35 C25.5 30.5 38.5 30.5 39.5 35' }, role: 'surface' },
      // Credential dot bar
      { tag: 'rect', attrs: { x: 20, y: 44, width: 24, height: 6.5, rx: 3.25 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 47.25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 47.25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 47.25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35.5, cy: 47.25, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 39, cy: 47.25, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'dao-governance',
    index: 35,
    name: 'DAO Governance',
    category: 'Governance & Analytics',
    keywords: ['dao', 'community', 'organization', 'members', 'hierarchy'],
    fixSummary: 'Aligned 1-to-3 DAO member hierarchy tree with consistent avatar medallions.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 23, x2: 32, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 49, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 15, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 32, x2: 49, y2: 38 }, role: 'stroke' },
      // Top node
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 15, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27.8 21.2 C28.5 19 35.5 19 36.2 21.2' }, role: 'surface' },
      // Bottom 3 nodes
      { tag: 'circle', attrs: { cx: 15, cy: 44.5, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 42.5, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M10.8 48.7 C11.5 46.5 18.5 46.5 19.2 48.7' }, role: 'surface' },

      { tag: 'circle', attrs: { cx: 32, cy: 44.5, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 42.5, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27.8 48.7 C28.5 46.5 35.5 46.5 36.2 48.7' }, role: 'surface' },

      { tag: 'circle', attrs: { cx: 49, cy: 44.5, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 49, cy: 42.5, r: 2.2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44.8 48.7 C45.5 46.5 52.5 46.5 53.2 48.7' }, role: 'surface' },
    ],
  },
  {
    id: 'governance-voting',
    index: 36,
    name: 'Governance Voting',
    category: 'Governance & Analytics',
    keywords: ['ballot box', 'proposal', 'vote', 'election', 'dao'],
    fixSummary: 'Centered ballot slip dropping cleanly into locked 3D governance ballot box.',
    primitives: [
      // Ballot box top & front
      { tag: 'polygon', attrs: { points: '17,24 47,24 51,31 13,31' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 27.5, x2: 43, y2: 27.5 }, role: 'stroke' },
      // Ballot paper entering slot
      { tag: 'rect', attrs: { x: 24, y: 10, width: 16, height: 17.5, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27.5, y1: 14, x2: 36.5, y2: 14 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 18, x2: 36.5, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27.5, y1: 22, x2: 33.5, y2: 22 }, role: 'stroke' },
      // Front box & keyhole plate
      { tag: 'rect', attrs: { x: 13, y: 31, width: 38, height: 21, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 36.5, width: 9, height: 10, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 32, y1: 41.5, x2: 32, y2: 44 }, role: 'stroke' },
    ],
  },
  {
    id: 'web3-authentication',
    index: 37,
    name: 'Web3 Authentication',
    category: 'Security & Keys',
    keywords: ['sign in', 'siwe', 'auth', 'passcode', 'wallet login'],
    fixSummary: 'Removed stray CYBER text from browser frame and aligned padlock, passcode pill, and wallet.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 35, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Padlock left
      { tag: 'path', attrs: { d: 'M17.5 29 V25.5 A3.5 3.5 0 0 1 24.5 25.5 V29' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 29, width: 12, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 33.5, r: 1.3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21, y1: 34.8, x2: 21, y2: 37.5 }, role: 'stroke' },
      // Passcode bar right
      { tag: 'rect', attrs: { x: 30, y: 24, width: 18, height: 6.5, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34, cy: 27.25, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 27.25, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 41, cy: 27.25, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 27.25, r: 1 }, role: 'surface' },
      // Wallet overlapping bottom-right
      { tag: 'rect', attrs: { x: 35, y: 36, width: 18, height: 14, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 40.5, width: 7, height: 5, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 43, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'node-monitoring',
    index: 38,
    name: 'Node Monitoring',
    category: 'Governance & Analytics',
    keywords: ['node dashboard', 'monitor', 'uptime', 'security', 'wallet'],
    fixSummary: 'Balanced dual security and wallet status modules inside clean browser dashboard frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 37, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Left lock panel
      { tag: 'rect', attrs: { x: 14.5, y: 23.5, width: 15.5, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M19.5 32 V29 A2.75 2.75 0 0 1 25 29 V32' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17.5, y: 32, width: 9.5, height: 7.5, rx: 1.5 }, role: 'accent' },
      // Right wallet panel
      { tag: 'rect', attrs: { x: 34, y: 23.5, width: 15.5, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36.5, y: 29.5, width: 10.5, height: 8.5, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 44, cy: 33.75, r: 1.2 }, role: 'surface' },
    ],
  },
  {
    id: 'network-telemetry',
    index: 39,
    name: 'Network Telemetry',
    category: 'Governance & Analytics',
    keywords: ['pulse', 'ecg', 'throughput', 'tps', 'metrics'],
    fixSummary: 'Disambiguated duplicate BLOCKCHAIN ANALYTICS label to reflect live pulse telemetry & bar metrics.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 38, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // ECG Pulse frame
      { tag: 'rect', attrs: { x: 14, y: 23, width: 18, height: 14, rx: 1.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '16,30 19,30 21,25.5 23.5,34.5 26,27.5 28,30 30,30' }, role: 'stroke' },
      // Top-right KPI lines
      { tag: 'line', attrs: { x1: 36, y1: 25, x2: 50, y2: 25 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 29, x2: 46, y2: 29 }, role: 'stroke' },
      // Bottom-left indicators
      { tag: 'line', attrs: { x1: 14, y1: 41.5, x2: 24, y2: 41.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 45, x2: 20, y2: 45 }, role: 'stroke' },
      // Bottom-right bars
      { tag: 'rect', attrs: { x: 35, y: 40, width: 3.5, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 37, width: 3.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 34, width: 3.5, height: 12 }, role: 'accent' },
    ],
  },
  {
    id: 'blockchain-analytics',
    index: 40,
    name: 'Blockchain Analytics',
    category: 'Governance & Analytics',
    keywords: ['on-chain analytics', 'chart', 'audit', 'inspect', 'metrics'],
    fixSummary: 'Aligned bar chart columns inside analytics dashboard under verified magnifying lens.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 35, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Bar chart
      { tag: 'rect', attrs: { x: 15, y: 32, width: 4.5, height: 10 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 27, width: 4.5, height: 15 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 23, width: 4.5, height: 19 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 25, width: 4.5, height: 17 }, role: 'accent' },
      // Magnifying glass with check
      { tag: 'line', attrs: { x1: 39.5, y1: 42.5, x2: 47.5, y2: 51.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 36, r: 8.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '30,36 33,39 38.5,33' }, role: 'stroke' },
    ],
  },
  {
    id: 'tokenization',
    index: 41,
    name: 'Tokenization',
    category: 'Wallets & Tokens',
    keywords: ['rwa', 'fractional', 'asset split', 'bank', 'tradfi'],
    fixSummary: 'Cleaned classical bank columns with crisp diagonal fractionalization slice.',
    primitives: [
      // Pediment & cornice
      { tag: 'polygon', attrs: { points: '32,11 11,22 53,22' }, role: 'accent' },
      // 3 Classical columns
      { tag: 'rect', attrs: { x: 16, y: 22, width: 6, height: 22 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 29, y: 22, width: 6, height: 22 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 22, width: 6, height: 22 }, role: 'surface' },
      // Base steps
      { tag: 'rect', attrs: { x: 11, y: 44, width: 42, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 9, y: 48, width: 46, height: 4 }, role: 'accent' },
      // Crisp diagonal fractionalization cut lines
      { tag: 'line', attrs: { x1: 15, y1: 47, x2: 39, y2: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 49, x2: 46, y2: 14 }, role: 'stroke' },
    ],
  },
  {
    id: 'digital-ownership',
    index: 42,
    name: 'Digital Ownership',
    category: 'Security & Keys',
    keywords: ['deed', 'property', 'stamp', 'hand', 'rights'],
    fixSummary: 'Balanced open hand holding locked title deed with clean notary stamp seal on right.',
    primitives: [
      // Title document
      { tag: 'rect', attrs: { x: 21, y: 10, width: 22, height: 28, rx: 1.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M29 19 V16.5 A3 3 0 0 1 35 16.5 V19' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 27, y: 19, width: 10, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 31, x2: 36, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 34.5, x2: 34, y2: 34.5 }, role: 'stroke' },
      // Stamp
      { tag: 'path', attrs: { d: 'M43 27 C41 27 40 28.5 41 31 L42 35 H46 L47 31 C48 28.5 47 27 45 27 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38, y: 35, width: 12, height: 4, rx: 1 }, role: 'accent' },
      // Supporting hand
      { tag: 'rect', attrs: { x: 10, y: 42, width: 7, height: 11, rx: 1 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17 44 H27 L31 46 H45 C47.5 46 47.5 49 44.5 50 L31 53 H17 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'ownership-verification',
    index: 43,
    name: 'Ownership Verification',
    category: 'Security & Keys',
    keywords: ['protected title', 'shield', 'keyhole', 'certificate', 'deed'],
    fixSummary: 'Disambiguated duplicate DIGITAL OWNERSHIP label and refined deed lock with keyhole shield.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 10, width: 27, height: 39, rx: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M24 20 V17 A3.5 3.5 0 0 1 31 17 V20' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 20, width: 11, height: 9, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 24.5, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 34, x2: 33, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 39, x2: 30, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 44, x2: 28, y2: 44 }, role: 'stroke' },
      // Security shield with keyhole
      { tag: 'path', attrs: { d: 'M34 31 L43 27.5 L52 31 V40 C52 46.5 47.5 50.5 43 53.5 C38.5 50.5 34 46.5 34 40 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 38.5, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 43, y1: 40.7, x2: 43, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'wallet-security',
    index: 44,
    name: 'Wallet Security',
    category: 'Wallets & Tokens',
    keywords: ['secure wallet', 'clasp', 'cold storage', 'vault', 'funds'],
    fixSummary: 'Symmetrized heavy vault-style wallet clasp flap and crisp top banknote folds.',
    primitives: [
      { tag: 'polygon', attrs: { points: '17,22 39,11 45,22' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,22 44,14 48,22' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 22, width: 37, height: 29, rx: 3.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 43, y2: 27 }, role: 'stroke' },
      // Snap clasp
      { tag: 'rect', attrs: { x: 39, y: 31.5, width: 13, height: 10, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 36.5, r: 1.8 }, role: 'solid' },
    ],
  },
  {
    id: 'transaction-history',
    index: 45,
    name: 'Transaction History',
    category: 'Governance & Analytics',
    keywords: ['history', 'clock', 'statement', 'log', 'ledger'],
    fixSummary: 'Converted currency symbols to crisp vector paths beside a clean top-left history clock.',
    primitives: [
      { tag: 'rect', attrs: { x: 21, y: 16, width: 31, height: 35, rx: 2 }, role: 'surface' },
      // Header bar
      { tag: 'rect', attrs: { x: 26, y: 20, width: 21, height: 4, rx: 0.8 }, role: 'accent' },
      // Two vector $ emblems + line entries (no <text>)
      { tag: 'path', attrs: { d: 'M32.5 29 C30 29 30 31.5 32 31.5 C34 31.5 34 34 31.5 34 M32 28 V35' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 31.5, x2: 47, y2: 31.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32.5 39 C30 39 30 41.5 32 41.5 C34 41.5 34 44 31.5 44 M32 38 V45' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 41.5, x2: 47, y2: 41.5 }, role: 'stroke' },
      // Clock dial top-left
      { tag: 'circle', attrs: { cx: 20, cy: 22, r: 10 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 22, r: 7 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '20,17.5 20,22 23.5,24' }, role: 'stroke' },
    ],
  },
  {
    id: 'crypto-payment',
    index: 46,
    name: 'Crypto Payment',
    category: 'Wallets & Tokens',
    keywords: ['tap to pay', 'nfc', 'card', 'mobile pay', 'pos'],
    fixSummary: 'Aligned contactless NFC waves inside smartphone screen with crisp crypto payment card.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 10, width: 22, height: 44, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17, y: 15, width: 16, height: 33, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 23, y1: 12.5, x2: 27, y2: 12.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 51, r: 1.2 }, role: 'solid' },
      // NFC waves left
      { tag: 'path', attrs: { d: 'M20 29 A3.5 3.5 0 0 1 20 34' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22.5 26.5 A6.5 6.5 0 0 1 22.5 36.5' }, role: 'stroke' },
      // Overlapping card
      { tag: 'rect', attrs: { x: 25, y: 21, width: 27, height: 18, rx: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28.5, y1: 32, x2: 41, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 26.5, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'network-protocol',
    index: 47,
    name: 'Network Protocol',
    category: 'Networks & Nodes',
    keywords: ['layer 1', 'layer 2', 'stack', 'protocol', 'architecture'],
    fixSummary: 'Symmetrized 4 isometric diamond protocol layers with uniform vertical spacing.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,37 49,44 32,51 15,44' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,29 49,36 32,43 15,36' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,21 49,28 32,35 15,28' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '32,12 49,19 32,26 15,19' }, role: 'surface' },
    ],
  },
  {
    id: 'decentralized-storage',
    index: 48,
    name: 'Decentralized Storage',
    category: 'Networks & Nodes',
    keywords: ['ipfs', 'filecoin', 'cloud', 'distributed storage', 'sync'],
    fixSummary: 'Centered cloud sync arrows above paired 2-tier decentralized storage cylinders.',
    primitives: [
      { tag: 'path', attrs: { d: 'M18 26 H46 A5.5 5.5 0 0 0 47 15.2 A8 8 0 0 0 32.5 12 A6.5 6.5 0 0 0 21.5 16 A5 5 0 0 0 18 26 Z' }, role: 'accent' },
      // Sync arrows
      { tag: 'line', attrs: { x1: 26, y1: 35, x2: 26, y2: 28 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23.5,30.5 26,28 28.5,30.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 28, x2: 38, y2: 35 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35.5,32.5 38,35 40.5,32.5' }, role: 'stroke' },
      // Left cylinder stack
      { tag: 'path', attrs: { d: 'M11 45 V50 A9.5 3 0 0 0 30 50 V45' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 40 V45 A9.5 3 0 0 0 30 45 V40' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 20.5, cy: 40, rx: 9.5, ry: 3 }, role: 'surface' },
      // Right cylinder stack
      { tag: 'path', attrs: { d: 'M34 45 V50 A9.5 3 0 0 0 53 50 V45' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 40 V45 A9.5 3 0 0 0 53 45 V40' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 43.5, cy: 40, rx: 9.5, ry: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'blockchain-storage',
    index: 49,
    name: 'Blockchain Storage',
    category: 'Networks & Nodes',
    keywords: ['replication', 'state sync', 'database', 'backup', 'nodes'],
    fixSummary: 'Symmetrized dual database cylinder stacks linked by stepped bidirectional replication arrows.',
    primitives: [
      // Bidirectional stepped arrows
      { tag: 'path', attrs: { d: 'M20.5 31 V18 H30' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18,21 20.5,18 23,21' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 18 H43.5 V31' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,28 43.5,31 46,28' }, role: 'stroke' },
      // Left cylinder stack
      { tag: 'path', attrs: { d: 'M11 44 V50 A9.5 3 0 0 0 30 50 V44' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 37 V44 A9.5 3 0 0 0 30 44 V37' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 20.5, cy: 37, rx: 9.5, ry: 3 }, role: 'surface' },
      // Right cylinder stack
      { tag: 'path', attrs: { d: 'M34 44 V50 A9.5 3 0 0 0 53 50 V44' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M34 37 V44 A9.5 3 0 0 0 53 44 V37' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 43.5, cy: 37, rx: 9.5, ry: 3 }, role: 'surface' },
    ],
  },
  {
    id: 'blockchain-infrastructure',
    index: 50,
    name: 'Blockchain Infrastructure',
    category: 'Networks & Nodes',
    keywords: ['cluster', 'cube lattice', 'architecture', 'web3', 'core'],
    fixSummary: 'Constructed exact 7-cube isometric hexagonal lattice with uniform structural connectors.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 16, x2: 32, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 24, x2: 46, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 24, x2: 18, y2: 40 }, role: 'stroke' },
      ...infraCubes.flatMap((c) => [
        { tag: 'path' as const, attrs: { d: c.top }, role: 'surface' as const },
        { tag: 'path' as const, attrs: { d: c.left }, role: 'accent' as const },
        { tag: 'path' as const, attrs: { d: c.right }, role: 'accent' as const },
      ]),
    ],
  },
];
