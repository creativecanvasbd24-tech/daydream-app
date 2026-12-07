import { IconDefinition } from '../types/icon';
import { gearPath, isoCubeFaces } from './svgGeometry';

const explorerCubes = [
  isoCubeFaces(14, 38, 6.2),
  isoCubeFaces(27, 29, 6.5),
  isoCubeFaces(37, 29, 6.5),
  isoCubeFaces(50, 23, 6.2),
];

const dexCubes = [
  isoCubeFaces(16, 17, 6.2),
  isoCubeFaces(48, 17, 6.2),
  isoCubeFaces(16, 47, 6.2),
  isoCubeFaces(48, 47, 6.2),
];

const encNetCubes = [
  isoCubeFaces(15, 17, 5.5),
  isoCubeFaces(49, 17, 5.5),
  isoCubeFaces(15, 47, 5.5),
  isoCubeFaces(49, 47, 5.5),
];

export const BLOCKCHAIN_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'blockchain-network',
    index: 1,
    name: 'Blockchain Network',
    category: 'Networks & Nodes',
    keywords: ['mesh', 'nodes', 'web3', 'p2p', 'decentralized'],
    fixSummary: 'Symmetrized 7-node hexagonal mesh geometry with uniform perimeter and inner radial edges.',
    primitives: [
      // Outer hexagon & diagonal chords
      { tag: 'polygon', attrs: { points: '32,11 50,21.5 50,42.5 32,53 14,42.5 14,21.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '32,11 50,42.5 14,42.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '32,53 50,21.5 14,21.5' }, role: 'stroke' },
      // Radial spokes
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 53 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 21.5, x2: 50, y2: 42.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 50, y1: 21.5, x2: 14, y2: 42.5 }, role: 'stroke' },
      // 7 Nodes
      { tag: 'circle', attrs: { cx: 32, cy: 11, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 21.5, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 42.5, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 53, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 42.5, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 21.5, r: 3.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3.6 }, role: 'accent' },
    ],
  },
  {
    id: 'distributed-ledger',
    index: 2,
    name: 'Distributed Ledger',
    category: 'Networks & Nodes',
    keywords: ['dlt', 'ledger', 'nodes', 'sync', 'database'],
    fixSummary: 'Aligned 2x2 ledger server blocks with crisp header dots and centered chain-link connector.',
    primitives: [
      // Connectors
      { tag: 'line', attrs: { x1: 28, y1: 18, x2: 36, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 46, x2: 36, y2: 46 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 26, x2: 19, y2: 38 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 26, x2: 45, y2: 38 }, role: 'stroke' },
      // 4 Ledger server cards
      { tag: 'rect', attrs: { x: 11, y: 11, width: 17, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 11, width: 17, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 19.5, x2: 25, y2: 19.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 22.5, x2: 22, y2: 22.5 }, role: 'stroke' },

      { tag: 'rect', attrs: { x: 36, y: 11, width: 17, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 11, width: 17, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 19.5, x2: 50, y2: 19.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 22.5, x2: 47, y2: 22.5 }, role: 'stroke' },

      { tag: 'rect', attrs: { x: 11, y: 38, width: 17, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 38, width: 17, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 14, y1: 46.5, x2: 25, y2: 46.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 49.5, x2: 22, y2: 49.5 }, role: 'stroke' },

      { tag: 'rect', attrs: { x: 36, y: 38, width: 17, height: 15, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 36, y: 38, width: 17, height: 5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39, y1: 46.5, x2: 50, y2: 46.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 49.5, x2: 47, y2: 49.5 }, role: 'stroke' },

      // Center chain link
      { tag: 'path', attrs: { d: 'M28.5 35.5 L31.5 32.5 M32.5 31.5 L35.5 28.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26, y: 29, width: 7, height: 4.5, rx: 2, transform: 'rotate(-45 29.5 31.25)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 30.5, width: 7, height: 4.5, rx: 2, transform: 'rotate(-45 34.5 32.75)' }, role: 'surface' },
    ],
  },
  {
    id: 'smart-contract',
    index: 3,
    name: 'Smart Contract',
    category: 'Security & Keys',
    keywords: ['solidity', 'evm', 'contract', 'gear', 'padlock'],
    fixSummary: 'Symmetrized gear teeth overlapping folded contract document and crisp padlock seal.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(18, 32, 9.5, 6.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 32, r: 3.2 }, role: 'surface' },
      // Document
      { tag: 'path', attrs: { d: 'M21 10 H41 L48 17 V51 H21 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M41 10 V17 H48' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 18, x2: 37, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 22.5, x2: 43, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 27, x2: 43, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 42, x2: 36, y2: 42 }, role: 'stroke' },
      // Inner execution gear
      { tag: 'path', attrs: { d: gearPath(31, 34, 6.2, 4.3, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 34, r: 2 }, role: 'surface' },
      // Padlock
      { tag: 'path', attrs: { d: 'M42 40 V37 A4 4 0 0 1 50 37 V40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 13, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 46.5, x2: 46, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'decentralized-app',
    index: 4,
    name: 'Decentralized App',
    category: 'DeFi & NFTs',
    keywords: ['dapp', 'web3 app', 'mobile', 'interface', 'blocks'],
    fixSummary: 'Replaced garbled bar artifacts in top status panel with clean geometric dApp tiles.',
    primitives: [
      { tag: 'rect', attrs: { x: 18, y: 9, width: 28, height: 46, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 21, y: 14, width: 22, height: 35, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 11.5, x2: 35, y2: 11.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 1.2 }, role: 'solid' },
      // Top app widget
      { tag: 'rect', attrs: { x: 23.5, y: 17, width: 17, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 26, y1: 20, x2: 34, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 23, x2: 38, y2: 23 }, role: 'stroke' },
      // 3 dApp module squares
      { tag: 'rect', attrs: { x: 23.5, y: 29, width: 4.5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29.75, y: 29, width: 4.5, height: 4.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 29, width: 4.5, height: 4.5, rx: 0.8 }, role: 'accent' },
      // Action rows
      { tag: 'rect', attrs: { x: 23.5, y: 37, width: 17, height: 4, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23.5, y: 43, width: 17, height: 3.5, rx: 1 }, role: 'accent' },
    ],
  },
  {
    id: 'mobile-wallet',
    index: 5,
    name: 'Mobile Wallet',
    category: 'Wallets & Tokens',
    keywords: ['wallet app', 'mobile', 'card', 'crypto app', 'portfolio'],
    fixSummary: 'Disambiguated duplicate CRYPTO WALLET label and replaced garbled badge glyphs with vector card emblem.',
    primitives: [
      { tag: 'rect', attrs: { x: 16, y: 9, width: 27, height: 46, rx: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 19, y: 14, width: 21, height: 35, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 11.5, x2: 32, y2: 11.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 52, r: 1.2 }, role: 'solid' },
      // Top balance panel
      { tag: 'rect', attrs: { x: 21.5, y: 17, width: 16, height: 8, rx: 1 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 33, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 22.8, x2: 30, y2: 22.8 }, role: 'stroke' },
      // Bottom action icons
      { tag: 'rect', attrs: { x: 21.5, y: 40, width: 4.2, height: 4.2, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.4, y: 40, width: 4.2, height: 4.2, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.3, y: 40, width: 4.2, height: 4.2, rx: 0.8 }, role: 'accent' },
      // Overlapping token badge card right
      { tag: 'rect', attrs: { x: 32, y: 26, width: 20, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 32, r: 3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 42.5, y1: 30, x2: 49, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 34, x2: 47, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'crypto-wallet',
    index: 6,
    name: 'Crypto Wallet',
    category: 'Wallets & Tokens',
    keywords: ['wallet', 'cold wallet', 'key', 'funds', 'cash'],
    fixSummary: 'Cleaned bi-fold wallet silhouette, top folded banknote flap, and crisp front key emblem.',
    primitives: [
      // Folded banknotes peeking from top
      { tag: 'polygon', attrs: { points: '17,22 39,11 45,22' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '25,22 44,14 48,22' }, role: 'accent' },
      // Wallet body
      { tag: 'rect', attrs: { x: 12, y: 22, width: 37, height: 29, rx: 3.5 }, role: 'accent' },
      // Clasp right
      { tag: 'rect', attrs: { x: 40, y: 31, width: 12, height: 9, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 45.5, cy: 35.5, r: 1.5 }, role: 'solid' },
      // Key emblem on front
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 25, cy: 32, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 25, y1: 36.5, x2: 25, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 42, x2: 28.5, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 45.5, x2: 29.5, y2: 45.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'digital-token',
    index: 7,
    name: 'Digital Token',
    category: 'Wallets & Tokens',
    keywords: ['coin', 'cryptocurrency', 'token', 'binary', 'currency'],
    fixSummary: 'Converted binary bezel text to radial vector pulse dots with a crisp geometric C-token emblem.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 23 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 19 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 11.5 }, role: 'accent' },
      // Symmetrical 8-point radial binary track markers (no <text>)
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 17.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46.5, x2: 32, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 17.5, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.5, y1: 32, x2: 49, y2: 32 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 20.5, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 20.5, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 20.5, cy: 43.5, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 43.5, r: 1.2 }, role: 'solid' },
      // Center C-coin vector emblem
      { tag: 'path', attrs: { d: 'M36 27.5 A6.2 6.2 0 1 0 36 36.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 23.5, x2: 32, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 38, x2: 32, y2: 40.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'token-transfer',
    index: 8,
    name: 'Token Transfer',
    category: 'Wallets & Tokens',
    keywords: ['send crypto', 'wallet transfer', 'p2p', 'swap', 'remittance'],
    fixSummary: 'Balanced top-left and bottom-right wallets linked by mirrored bidirectional transfer arrows.',
    primitives: [
      // Top-left wallet
      { tag: 'path', attrs: { d: 'M13 13 L26 9 L29 13' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 13, width: 22, height: 16, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 18, width: 8, height: 5.5, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 28.5, cy: 20.75, r: 1 }, role: 'solid' },
      // Bottom-right wallet
      { tag: 'path', attrs: { d: 'M35 36 L48 32 L51 36' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 32, y: 36, width: 22, height: 16, rx: 2.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 41, width: 8, height: 5.5, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50.5, cy: 43.75, r: 1 }, role: 'solid' },
      // Curved transfer arrows
      { tag: 'path', attrs: { d: 'M36 17 H44 A4 4 0 0 1 48 21 V29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,25.5 48,29.5 51.5,25.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M28 47 H20 A4 4 0 0 1 16 43 V35' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '12.5,38.5 16,34.5 19.5,38.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'validator-node',
    index: 9,
    name: 'Validator Node',
    category: 'Networks & Nodes',
    keywords: ['server', 'validator', 'staking node', 'verified', 'rack'],
    fixSummary: 'Aligned 3-tier server blade LEDs with bottom network bus and verified checkmark shield.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 11, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 21, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 31, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      // Indicator dots row 1-3
      { tag: 'circle', attrs: { cx: 14.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 15, x2: 39, y2: 15 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 25, x2: 39, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 35, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 35, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 35, r: 1.2 }, role: 'surface' },
      // Bus lines
      { tag: 'line', attrs: { x1: 27, y1: 39, x2: 27, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 47, x2: 36, y2: 47 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 47, r: 2.2 }, role: 'accent' },
      // Shield
      { tag: 'path', attrs: { d: 'M36 31 L45 28 L54 31 V40 C54 46 49.5 50 45 52.5 C40.5 50 36 46 36 40 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '40.5,40 43.8,43.2 50,36.8' }, role: 'stroke' },
    ],
  },
  {
    id: 'validator-security',
    index: 10,
    name: 'Validator Security',
    category: 'Networks & Nodes',
    keywords: ['node security', 'double shield', 'attestation', 'validator', 'protection'],
    fixSummary: 'Disambiguated duplicate VALIDATOR NODE label and refined double-layered attestation shield.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 11, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 21, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 31, width: 34, height: 8, rx: 1.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 15, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 15, x2: 39, y2: 15 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 25, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 31, y1: 25, x2: 39, y2: 25 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 35, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 35, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22.5, cy: 35, r: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 27, y1: 39, x2: 27, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 47, x2: 36, y2: 47 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 27, cy: 47, r: 2.2 }, role: 'accent' },
      // Layered security shield
      { tag: 'path', attrs: { d: 'M35 30 L45 26.5 L55 30 V40 C55 46.8 50 51.2 45 54 C40 51.2 35 46.8 35 40 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M38.5 32.2 L45 29.8 L51.5 32.2 V39.6 C51.5 44.6 48 47.8 45 49.8 C42 47.8 38.5 44.6 38.5 39.6 Z' }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '41.5,39.5 44,42.2 49,36.8' }, role: 'stroke' },
    ],
  },
  {
    id: 'consensus-mechanism',
    index: 11,
    name: 'Consensus Mechanism',
    category: 'Networks & Nodes',
    keywords: ['pos', 'pow', 'bft', 'agreement', 'quorum'],
    fixSummary: 'Symmetrized radial network to 8 exact 45-degree spokes connecting to central verified hub.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 12, y1: 32, x2: 52, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 17.9, y1: 17.9, x2: 46.1, y2: 46.1 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46.1, y1: 17.9, x2: 17.9, y2: 46.1 }, role: 'stroke' },
      // 8 outer nodes
      { tag: 'circle', attrs: { cx: 32, cy: 12, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.1, cy: 17.9, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 52, cy: 32, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.1, cy: 46.1, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17.9, cy: 46.1, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 12, cy: 32, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17.9, cy: 17.9, r: 3 }, role: 'accent' },
      // Center verified hub
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 9.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '27.5,32 30.8,35.2 37,29' }, role: 'stroke' },
    ],
  },
  {
    id: 'blockchain-explorer',
    index: 12,
    name: 'Blockchain Explorer',
    category: 'Networks & Nodes',
    keywords: ['block explorer', 'search', 'inspect', 'transactions', 'hash'],
    fixSummary: 'Aligned 4 isometric block cubes along a chain path framed cleanly by a magnifying lens.',
    primitives: [
      // Left & right outside blocks
      { tag: 'path', attrs: { d: explorerCubes[0].top }, role: 'surface' },
      { tag: 'path', attrs: { d: explorerCubes[0].left }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[0].right }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[3].top }, role: 'surface' },
      { tag: 'path', attrs: { d: explorerCubes[3].left }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[3].right }, role: 'accent' },
      // Magnifier rim & handle
      { tag: 'path', attrs: { d: 'M38.5 37.5 L51.5 50.5' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 43.5, y: 39.5, width: 5, height: 13, rx: 2, transform: 'rotate(-45 46 46)' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29, cy: 28, r: 14 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 29, cy: 28, r: 11.5 }, role: 'stroke' },
      // Inspected blocks inside lens
      { tag: 'path', attrs: { d: explorerCubes[1].top }, role: 'surface' },
      { tag: 'path', attrs: { d: explorerCubes[1].left }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[1].right }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[2].top }, role: 'surface' },
      { tag: 'path', attrs: { d: explorerCubes[2].left }, role: 'accent' },
      { tag: 'path', attrs: { d: explorerCubes[2].right }, role: 'accent' },
    ],
  },
  {
    id: 'decentralized-exchange',
    index: 13,
    name: 'Decentralized Exchange',
    category: 'DeFi & NFTs',
    keywords: ['dex', 'swap', 'amm', 'exchange', 'peer-to-peer'],
    fixSummary: 'Symmetrized 4 corner isometric block cubes with perimeter flow arrows and central dual swap arcs.',
    primitives: [
      ...dexCubes.flatMap((c) => [
        { tag: 'path' as const, attrs: { d: c.top }, role: 'surface' as const },
        { tag: 'path' as const, attrs: { d: c.left }, role: 'accent' as const },
        { tag: 'path' as const, attrs: { d: c.right }, role: 'accent' as const },
      ]),
      // Perimeter arrows
      { tag: 'line', attrs: { x1: 25, y1: 16, x2: 39, y2: 16 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36.5,13.5 39,16 36.5,18.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 25, x2: 48, y2: 39 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45.5,36.5 48,39 50.5,36.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 48, x2: 25, y2: 48 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '27.5,45.5 25,48 27.5,50.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 39, x2: 16, y2: 25 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '13.5,27.5 16,25 18.5,27.5' }, role: 'stroke' },
      // Center swap arrows
      { tag: 'path', attrs: { d: 'M25.5 29 A7.5 7.5 0 0 1 38.5 29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '35.5,29 38.5,29 38.5,26' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M38.5 35 A7.5 7.5 0 0 1 25.5 35' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28.5,35 25.5,35 25.5,38' }, role: 'stroke' },
    ],
  },
  {
    id: 'liquidity-pool',
    index: 14,
    name: 'Liquidity Pool',
    category: 'DeFi & NFTs',
    keywords: ['lp', 'pool', 'amm', 'liquidity', 'droplets'],
    fixSummary: 'Balanced large and small liquidity droplets with smooth interwoven flow arrows.',
    primitives: [
      { tag: 'path', attrs: { d: 'M23 12 C23 12 34 25.5 34 33.5 A11 11 0 1 1 12 33.5 C12 25.5 23 12 23 12 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M17.5 35 A5.5 5.5 0 0 0 22.5 39.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M43 13 C43 13 50 22 50 27 A7 7 0 1 1 36 27 C36 22 43 13 43 13 Z' }, role: 'accent' },
      // Interwoven flow arrows
      { tag: 'path', attrs: { d: 'M18 44 Q33 49 49 36' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45.5,35.5 49.5,35.5 49,39.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M30 41 Q41 44 49 49' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45.5,50 49.5,49.5 48.5,45.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'staking',
    index: 15,
    name: 'Staking',
    category: 'Wallets & Tokens',
    keywords: ['stake', 'lock', 'apy', 'coin', 'growth'],
    fixSummary: 'Symmetrized C-token coin, upward reward arrow, and bottom-right lock.',
    primitives: [
      // Growth arrow
      { tag: 'polygon', attrs: { points: '38,10 29,21 34,21 34,42 42,42 42,21 47,21' }, role: 'accent' },
      // Token coin
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 36, r: 10.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M27.5 32.5 A4.8 4.8 0 1 0 27.5 39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 29, x2: 24, y2: 31.2 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 40.8, x2: 24, y2: 43 }, role: 'stroke' },
      // Lock
      { tag: 'path', attrs: { d: 'M42 40 V36.5 A4 4 0 0 1 50 36.5 V40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 13, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 46.5, x2: 46, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'staking-rewards',
    index: 16,
    name: 'Staking Rewards',
    category: 'Wallets & Tokens',
    keywords: ['rewards', 'stacked coins', 'compound', 'staking', 'lock'],
    fixSummary: 'Disambiguated duplicate YIELD FARMING label to represent stacked coin rewards with growth arrow and lock.',
    primitives: [
      { tag: 'polygon', attrs: { points: '42,10 34,20 38.5,20 38.5,41 45.5,41 45.5,20 50,20' }, role: 'accent' },
      // Coin stack
      { tag: 'path', attrs: { d: 'M12 43 V48 A13 4.5 0 0 0 38 48 V43' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 38 V43 A13 4.5 0 0 0 38 43 V38' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 33 V38 A13 4.5 0 0 0 38 38 V33' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 28 V33 A13 4.5 0 0 0 38 33 V28' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M12 23 V28 A13 4.5 0 0 0 38 28 V23' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 25, cy: 23, rx: 13, ry: 4.5 }, role: 'surface' },
      { tag: 'ellipse', attrs: { cx: 25, cy: 23, rx: 6, ry: 2 }, role: 'accent' },
      // Padlock
      { tag: 'path', attrs: { d: 'M42 40 V36.5 A4 4 0 0 1 50 36.5 V40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 13, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 45, r: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46, y1: 46.5, x2: 46, y2: 49 }, role: 'stroke' },
    ],
  },
  {
    id: 'yield-farming',
    index: 17,
    name: 'Yield Farming',
    category: 'Wallets & Tokens',
    keywords: ['defi yield', 'farming', 'sprout', 'coins', 'harvest'],
    fixSummary: 'Aligned three coin columns beneath a symmetrical twin-leaf yield sprout.',
    primitives: [
      // Plant stem & 2 leaves
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 32, y2: 30 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 23 C25 23 19 18 19 13 C26 13 32 17 32 23 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M32 21 C32 15 38 11 46 11 C46 17 40 21 32 21 Z' }, role: 'accent' },
      // Left stack (3 coins)
      { tag: 'path', attrs: { d: 'M11 45 V49 A7.5 2.8 0 0 0 26 49 V45' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 41 V45 A7.5 2.8 0 0 0 26 45 V41' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 18.5, cy: 41, rx: 7.5, ry: 2.8 }, role: 'surface' },
      // Right stack (3 coins)
      { tag: 'path', attrs: { d: 'M38 45 V49 A7.5 2.8 0 0 0 53 49 V45' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M38 41 V45 A7.5 2.8 0 0 0 53 45 V41' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 45.5, cy: 41, rx: 7.5, ry: 2.8 }, role: 'surface' },
      // Center taller stack (4 coins)
      { tag: 'path', attrs: { d: 'M24.5 46 V50 A7.5 2.8 0 0 0 39.5 50 V46' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24.5 41 V46 A7.5 2.8 0 0 0 39.5 46 V41' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24.5 36 V41 A7.5 2.8 0 0 0 39.5 41 V36' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M24.5 31 V36 A7.5 2.8 0 0 0 39.5 36 V31' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 31, rx: 7.5, ry: 2.8 }, role: 'surface' },
    ],
  },
  {
    id: 'token-minting',
    index: 18,
    name: 'Token Minting',
    category: 'Wallets & Tokens',
    keywords: ['mint', 'forge', 'coin press', 'issue token', 'creation'],
    fixSummary: 'Centered hydraulic minting press over C-coin blank and flat anvil base.',
    primitives: [
      // Die press stamp
      { tag: 'path', attrs: { d: 'M22 10 H42 L39 17 H25 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 17, width: 12, height: 5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 22, width: 28, height: 4, rx: 1 }, role: 'accent' },
      // Minted coin
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 37, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34.5 34.5 A3.3 3.3 0 1 0 34.5 39.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 32, x2: 32, y2: 33.8 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 40.2, x2: 32, y2: 42 }, role: 'stroke' },
      // Anvil base
      { tag: 'rect', attrs: { x: 14, y: 47, width: 36, height: 6, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'nft-collectible',
    index: 19,
    name: 'NFT Collectible',
    category: 'DeFi & NFTs',
    keywords: ['digital art', 'nft', 'collectible', 'artwork', 'price tag'],
    fixSummary: 'Disambiguated duplicate NFT MARKETPLACE label and converted hanging tag NFT text to crisp vector strokes.',
    primitives: [
      // Scalloped outer frame
      { tag: 'path', attrs: { d: 'M12 12 Q21 15 30 12 Q39 15 48 12 Q45 21 48 30 Q45 39 48 48 Q39 45 30 48 Q21 45 12 48 Q15 39 12 30 Q15 21 12 12 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 16.5, y: 16.5, width: 27, height: 27, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '17.5,42.5 26,28 33,38 37.5,32 42.5,42.5' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 35, cy: 23.5, r: 2.8 }, role: 'accent' },
      // Hanging price tag with pure-vector NFT monogram
      { tag: 'polygon', attrs: { points: '34,40 41,38 54,50 47,56 35,45' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 39, cy: 42.5, r: 1 }, role: 'surface' },
      // Vector tag bars
      { tag: 'line', attrs: { x1: 42, y1: 44.5, x2: 47.5, y2: 49.8 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 46.8, x2: 44.5, y2: 51.2 }, role: 'stroke' },
    ],
  },
  {
    id: 'nft-marketplace',
    index: 20,
    name: 'NFT Marketplace',
    category: 'DeFi & NFTs',
    keywords: ['nft store', 'cart', 'marketplace', 'buy nft', 'shop'],
    fixSummary: 'Converted badge NFT letters into pure geometric vector strokes above symmetrical shopping cart.',
    primitives: [
      // Cart handle & basket
      { tag: 'path', attrs: { d: 'M10 19 H16 L21 41 H48 L52 24 H17.5' }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '17.5,24 52,24 48,41 21,41' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 20, y1: 30, x2: 50, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 35.5, x2: 49, y2: 35.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 24, x2: 28, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 24, x2: 35, y2: 41 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 24, x2: 42, y2: 41 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M21 41 L20 46 H47' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 50.5, r: 3 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 50.5, r: 3 }, role: 'accent' },
      // Faceted NFT badge on top
      { tag: 'polygon', attrs: { points: '35,9 46,12 49,21 42,27 28,27 21,21 24,12' }, role: 'accent' },
      // Pure-vector N F T strokes (no <text>)
      { tag: 'polyline', attrs: { points: '27.5,21 27.5,15 31.5,21 31.5,15' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M34 21 V15 H37.5 M34 18 H36.8' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M39.5 15 H43.5 M41.5 15 V21' }, role: 'stroke' },
    ],
  },
  {
    id: 'digital-asset',
    index: 21,
    name: 'Digital Asset',
    category: 'Wallets & Tokens',
    keywords: ['ethereum', 'diamond', 'crypto asset', 'eth', 'token'],
    fixSummary: 'Aligned faceted diamond octahedron symmetry with duotone left/right plane shading.',
    primitives: [
      // Upper pyramid facets
      { tag: 'polygon', attrs: { points: '32,10 17,33 32,26' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,10 47,33 32,26' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '17,33 32,26 32,41' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '47,33 32,26 32,41' }, role: 'surface' },
      // Lower chevron facets
      { tag: 'polygon', attrs: { points: '17,37 32,45 32,54' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '47,37 32,45 32,54' }, role: 'accent' },
    ],
  },
  {
    id: 'crypto-transaction',
    index: 22,
    name: 'Crypto Transaction',
    category: 'Governance & Analytics',
    keywords: ['receipt', 'ledger slip', 'tx', 'audit', 'record'],
    fixSummary: 'Replaced raster LEDGER text with crisp header bar and aligned receipt grid rows.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 14 A3.5 3.5 0 0 1 20.5 10.5 H44 A3.5 3.5 0 0 1 47.5 14 V52 L42.5 48.5 L37.5 52 L32 48.5 L26.5 52 L21.5 48.5 L17 52 Z' }, role: 'surface' },
      // Top scroll fold
      { tag: 'rect', attrs: { x: 14, y: 10.5, width: 6.5, height: 6.5, rx: 3.25 }, role: 'accent' },
      // Crisp header bar instead of LEDGER text
      { tag: 'rect', attrs: { x: 23, y: 14.5, width: 20, height: 4, rx: 1 }, role: 'accent' },
      // Table grid
      { tag: 'rect', attrs: { x: 21, y: 22, width: 22, height: 14, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 28.3, y1: 22, x2: 28.3, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.7, y1: 22, x2: 35.7, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 29, x2: 43, y2: 29 }, role: 'stroke' },
      // Summary lines
      { tag: 'line', attrs: { x1: 21, y1: 40.5, x2: 34, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 40.5, x2: 43, y2: 40.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 44.5, x2: 31, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'wallet-connection',
    index: 23,
    name: 'Wallet Connection',
    category: 'Wallets & Tokens',
    keywords: ['connect wallet', 'plug', 'dapp link', 'bridge', 'session'],
    fixSummary: 'Aligned wallet silhouette on left with horizontal dApp connector plug and twin prongs on right.',
    primitives: [
      { tag: 'polygon', attrs: { points: '15,23 32,14 37,23' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '22,23 37,16 40,23' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 10, y: 23, width: 31, height: 24, rx: 3 }, role: 'accent' },
      // Connector cord & plug
      { tag: 'line', attrs: { x1: 41, y1: 35, x2: 46, y2: 35 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 29 H50 A3 3 0 0 1 53 32 V38 A3 3 0 0 1 50 41 H46 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 53, y1: 32.5, x2: 56.5, y2: 32.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 37.5, x2: 56.5, y2: 37.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 36, cy: 35, r: 2 }, role: 'surface' },
    ],
  },
  {
    id: 'encrypted-network',
    index: 24,
    name: 'Encrypted Network',
    category: 'Security & Keys',
    keywords: ['cloud security', 'encrypted nodes', 'private net', 'cubes', 'lock'],
    fixSummary: 'Disambiguated duplicate PRIVATE KEY label and symmetrically linked 4 isometric nodes to central encrypted cloud.',
    primitives: [
      { tag: 'line', attrs: { x1: 15, y1: 17, x2: 49, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 49, y1: 17, x2: 15, y2: 47 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 32, x2: 49, y2: 32 }, role: 'stroke' },
      ...encNetCubes.flatMap((c) => [
        { tag: 'path' as const, attrs: { d: c.top }, role: 'surface' as const },
        { tag: 'path' as const, attrs: { d: c.left }, role: 'accent' as const },
        { tag: 'path' as const, attrs: { d: c.right }, role: 'accent' as const },
      ]),
      // Central encrypted cloud
      { tag: 'path', attrs: { d: 'M24 37 H40 A4.5 4.5 0 0 0 41 28.2 A6.5 6.5 0 0 0 28.5 26 A5.5 5.5 0 0 0 24 37 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 45 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,42.5 32,45 34.5,42.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'private-key',
    index: 25,
    name: 'Private Key',
    category: 'Security & Keys',
    keywords: ['secret key', 'cryptography', 'seed', 'keypair', 'security'],
    fixSummary: 'Converted noisy 01/011 binary text into symmetrical vector binary dot-dash columns flanking key & lock.',
    primitives: [
      // Left & right geometric binary dot-dash columns (zero <text>)
      { tag: 'circle', attrs: { cx: 12, cy: 17, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16, y1: 17, x2: 19, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 24, x2: 15, y2: 24 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 24, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 12, cy: 31, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16, y1: 31, x2: 19, y2: 31 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 38, x2: 15, y2: 38 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 38, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 12, cy: 45, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 16, y1: 45, x2: 19, y2: 45 }, role: 'stroke' },

      { tag: 'circle', attrs: { cx: 45, cy: 17, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 49, y1: 17, x2: 52, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 24, x2: 48, y2: 24 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 51, cy: 24, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 45, cy: 31, r: 1.5 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 49, y1: 31, x2: 52, y2: 31 }, role: 'stroke' },

      // Center vertical key
      { tag: 'circle', attrs: { cx: 31, cy: 19, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 19, r: 2.3 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28.5, y: 26, width: 5, height: 26, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.5, y: 37, width: 4.5, height: 3.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.5, y: 45, width: 4.5, height: 3.5 }, role: 'accent' },
      // Lock bottom-right
      { tag: 'path', attrs: { d: 'M43 40 V36.5 A3.5 3.5 0 0 1 50 36.5 V40' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 40.5, y: 40, width: 12, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 45, r: 1.4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 46.5, y1: 46.4, x2: 46.5, y2: 49 }, role: 'stroke' },
    ],
  },
];
