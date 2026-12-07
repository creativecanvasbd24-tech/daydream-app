import { IconDefinition } from '../types/icon';
import { gearPath } from './svgGeometry';

export const DIGITAL_MARKETING_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'website-audit',
    index: 21,
    name: 'Website Audit',
    category: 'SEO & Content',
    keywords: ['seo audit', 'checklist', 'inspection', 'browser', 'qa'],
    fixSummary: 'Aligned clipboard check items behind browser card inspected by magnifying glass.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 13, width: 25, height: 36, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18.5, y: 10.5, width: 10, height: 5, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '15,23 17,25 20.5,21' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 23.5, x2: 31, y2: 23.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '15,31 17,33 20.5,29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 31.5, x2: 29, y2: 31.5 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 15, y: 38, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 23, y1: 40.25, x2: 29, y2: 40.25 }, role: 'stroke' },
      // Overlapping browser card
      { tag: 'rect', attrs: { x: 28, y: 24, width: 24, height: 19, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 28, y: 24, width: 24, height: 5, rx: 2 }, role: 'accent' },
      // Magnifier
      { tag: 'line', attrs: { x1: 46, y1: 43, x2: 53, y2: 50 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 37, r: 8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 37, r: 5.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'competitor-analysis',
    index: 22,
    name: 'Competitor Analysis',
    category: 'Analytics & CRO',
    keywords: ['binoculars', 'benchmark', 'intelligence', 'charts', 'market watch'],
    fixSummary: 'Symmetrized binocular lenses framing crisp line-trend graph on left and ascending bar chart on right.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 28 L19 16 H27 V28 M49 28 L45 16 H37 V28' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 21, width: 10, height: 6, rx: 1 }, role: 'accent' },
      // Left barrel & line graph
      { tag: 'circle', attrs: { cx: 21, cy: 38, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21, cy: 38, r: 7.5 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '15.5,40 18.5,36 21,39 24.5,34.5 26.5,37' }, role: 'stroke' },
      // Right barrel & bar chart
      { tag: 'circle', attrs: { cx: 43, cy: 38, r: 11 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43, cy: 38, r: 7.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38, y: 39, width: 2.2, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 41.8, y: 36, width: 2.2, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 45.6, y: 33.5, width: 2.2, height: 9.5 }, role: 'accent' },
    ],
  },
  {
    id: 'content-calendar',
    index: 23,
    name: 'Content Calendar',
    category: 'SEO & Content',
    keywords: ['editorial calendar', 'schedule', 'publishing', 'planner', 'pen'],
    fixSummary: 'Replaced blurry garbled squiggle inside calendar grid with clean highlighted schedule cells beside pen.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 35, height: 34, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 15, width: 35, height: 7.5, rx: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18.5, y1: 11, x2: 18.5, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36.5, y1: 11, x2: 36.5, y2: 17 }, role: 'stroke' },
      // 3x3 crisp calendar cells
      { tag: 'rect', attrs: { x: 14, y: 26, width: 7, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 26, width: 7, height: 5.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 34, y: 26, width: 7, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 33.5, width: 7, height: 5.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 33.5, width: 7, height: 5.5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 33.5, width: 7, height: 5.5, rx: 0.8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 41, width: 7, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24, y: 41, width: 7, height: 5, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 34, y: 41, width: 7, height: 5, rx: 0.8 }, role: 'surface' },
      // Vertical pen right
      { tag: 'path', attrs: { d: 'M50 15 A2 2 0 0 1 54 15 V44 L52 51 L50 44 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 50, y1: 21, x2: 54, y2: 21 }, role: 'stroke' },
    ],
  },
  {
    id: 'marketing-automation',
    index: 24,
    name: 'Marketing Automation',
    category: 'Social & Email',
    keywords: ['drip campaign', 'workflow', 'gears', 'email', 'trigger'],
    fixSummary: 'Aligned twin gears via gearPath behind automated email sequence card and verified badge.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(18, 22, 8.5, 5.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 18, cy: 22, r: 2.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(19, 41, 7.5, 5.2, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 19, cy: 41, r: 2.5 }, role: 'surface' },
      // Envelope + inner message
      { tag: 'polygon', attrs: { points: '23,25 38,15 53,25 53,48 23,48' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28, y: 17, width: 20, height: 21, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 22.5, x2: 44, y2: 22.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 27, x2: 41, y2: 27 }, role: 'stroke' },
      { tag: 'polygon', attrs: { points: '23,25 38,37 53,25 53,48 23,48' }, role: 'accent' },
      // Verified badge
      { tag: 'circle', attrs: { cx: 48, cy: 45, r: 6.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '44.5,45 47,47.5 51.5,42.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'brand-monitoring',
    index: 25,
    name: 'Brand Monitoring',
    category: 'Social & Email',
    keywords: ['reputation', 'social listening', 'eye', 'shield', 'award'],
    fixSummary: 'Symmetrized shield emblem, ribbon badge, and eye icon inspected under magnifying glass.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 17 L32 11 L49 17 V31 C49 41.5 41.5 48 32 52 C22.5 48 15 41.5 15 31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 20 L32 15.5 L45 20 V30.5 C45 38.5 39.5 43.8 32 47 C24.5 43.8 19 38.5 19 30.5 Z' }, role: 'surface' },
      // Quality seal ribbon bottom-left
      { tag: 'circle', attrs: { cx: 18, cy: 41, r: 5.5 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '15.5,41 17.5,43 20.5,39.5' }, role: 'stroke' },
      // Eye + magnifier center
      { tag: 'line', attrs: { x1: 42, y1: 41, x2: 52, y2: 51 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 33, r: 10.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M26 33 Q34 26 42 33 Q34 40 26 33 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34, cy: 33, r: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'ad-performance',
    index: 26,
    name: 'Ad Performance',
    category: 'Ads & Campaigns',
    keywords: ['roas', 'dial gauge', 'target', 'bars', 'efficiency'],
    fixSummary: 'Aligned segmented gauge arc pointing cleanly to bullseye target alongside ascending bar chart.',
    primitives: [
      // Semicircular performance arc
      { tag: 'path', attrs: { d: 'M11 39 A18 18 0 0 1 47 39 H41 A12 12 0 0 0 17 39 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 29, y1: 21, x2: 29, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16.5, y1: 26.5, x2: 20.5, y2: 30.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 29, cy: 39, r: 2.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 29, y1: 39, x2: 39, y2: 28 }, role: 'stroke' },
      // Bullseye target top-right
      { tag: 'circle', attrs: { cx: 45, cy: 20, r: 8.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 45, cy: 20, r: 4.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 45, y1: 20, x2: 53.5, y2: 11.5 }, role: 'stroke' },
      // Ascending bars bottom-right
      { tag: 'rect', attrs: { x: 35, y: 47, width: 3.5, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40.5, y: 43, width: 3.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 46, y: 39, width: 3.5, height: 13 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 51.5, y: 35, width: 3.5, height: 17 }, role: 'accent' },
    ],
  },
  {
    id: 'remarketing',
    index: 27,
    name: 'Remarketing',
    category: 'Ads & Campaigns',
    keywords: ['retargeting', 'cart recovery', 'loop', 'users', 'cycle'],
    fixSummary: 'Symmetrized top and bottom curved retargeting arrows connecting left/right users around shopping cart.',
    primitives: [
      // Curved orbit arrows
      { tag: 'path', attrs: { d: 'M17 20 Q32 10 47 20' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43.5,20.5 47.5,20 46.5,16' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M47 44 Q32 54 17 44' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17.5,48 16.5,44 20.5,43.5' }, role: 'stroke' },
      // Left & right users
      { tag: 'circle', attrs: { cx: 15, cy: 32, r: 6 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 30, r: 2 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M11.5 35.5 C12.2 33.5 17.8 33.5 18.5 35.5' }, role: 'surface' },

      { tag: 'circle', attrs: { cx: 49, cy: 32, r: 6 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49, cy: 30, r: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M45.5 35.5 C46.2 33.5 51.8 33.5 52.5 35.5' }, role: 'accent' },
      // Shopping cart center
      { tag: 'path', attrs: { d: 'M24 26 H27 L29.5 37 H39.5 L41.5 29 H28' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 30.5, cy: 40, r: 1.5 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 38.5, cy: 40, r: 1.5 }, role: 'solid' },
    ],
  },
  {
    id: 'influencer-campaign',
    index: 28,
    name: 'Influencer Campaign',
    category: 'Social & Email',
    keywords: ['creator', 'social media', 'likes', 'megaphone', 'smartphone'],
    fixSummary: 'Balanced central smartphone framed by broadcasting megaphone and crisp heart/star engagement bubbles.',
    primitives: [
      { tag: 'rect', attrs: { x: 21, y: 10, width: 22, height: 43, rx: 3 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23.5, y: 14.5, width: 17, height: 32.5, rx: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 50, r: 1.2 }, role: 'solid' },
      // Overlapping megaphone left
      { tag: 'polygon', attrs: { points: '10,29 26,20 26,41 10,34' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26, y: 19, width: 3.5, height: 23, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,35 17,35 19,44 15,44' }, role: 'accent' },
      // Heart reaction bubble right
      { tag: 'rect', attrs: { x: 38, y: 18, width: 15, height: 12, rx: 2 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M45.5 27 C45.5 27 41.5 24.5 41.5 22.3 A1.9 1.9 0 0 1 45 21.3 L45.5 22 L46 21.3 A1.9 1.9 0 0 1 49.5 22.3 C49.5 24.5 45.5 27 45.5 27 Z' }, role: 'surface' },
      // Star reaction bubble lower-right
      { tag: 'rect', attrs: { x: 38, y: 33, width: 15, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '45.5,35.2 46.6,37.4 49,37.7 47.2,39.4 47.7,41.8 45.5,40.6 43.3,41.8 43.8,39.4 42,37.7 44.4,37.4' }, role: 'accent' },
    ],
  },
  {
    id: 'email-analytics',
    index: 29,
    name: 'Email Analytics',
    category: 'Social & Email',
    keywords: ['open rate', 'ctr', 'email report', 'envelope', 'charts'],
    fixSummary: 'Centered open envelope revealing ascending bar columns and line chart inside report sheet.',
    primitives: [
      { tag: 'polygon', attrs: { points: '13,26 32,12 51,26 51,52 13,52' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 13, width: 28, height: 27, rx: 1.5 }, role: 'surface' },
      // Chart inside mail insert
      { tag: 'polyline', attrs: { points: '22,25 27,21 33,23 41,17' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 22, y: 29, width: 3.5, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 26, width: 3.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33, y: 28, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 38.5, y: 23, width: 3.5, height: 12 }, role: 'accent' },
      // Envelope front
      { tag: 'polygon', attrs: { points: '13,26 32,40 51,26 51,52 13,52' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 13, y1: 52, x2: 26, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 51, y1: 52, x2: 38, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'marketing-report',
    index: 30,
    name: 'Marketing Report',
    category: 'Analytics & CRO',
    keywords: ['executive summary', 'documents', 'pie chart', 'checklist', 'kpi'],
    fixSummary: 'Layered front and back marketing report sheets with crisp pie chart, check items, and bar metrics.',
    primitives: [
      // Back sheet
      { tag: 'rect', attrs: { x: 32, y: 12, width: 21, height: 34, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36, y1: 18, x2: 49, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 36, y1: 23, x2: 47, y2: 23 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 39, y: 36, width: 2.5, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 33, width: 2.5, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 47, y: 30, width: 2.5, height: 12 }, role: 'accent' },
      // Front sheet
      { tag: 'rect', attrs: { x: 11, y: 14, width: 26, height: 38, rx: 1.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 23, r: 5.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 23 V17.5 A5.5 5.5 0 0 1 25.5 23 Z' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 28, y1: 20, x2: 34, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 24, x2: 33, y2: 24 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,33 16.5,35 20,31.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 34, x2: 34, y2: 34 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,40 16.5,42 20,38.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 41, x2: 34, y2: 41 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '14.5,47 16.5,49 20,45.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 48, x2: 31, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'organic-traffic',
    index: 31,
    name: 'Organic Traffic',
    category: 'SEO & Content',
    keywords: ['organic growth', 'seo sprout', 'plant', 'browser', 'trending up'],
    fixSummary: 'Aligned leafy sprout plant beside thick ascending organic growth arrow inside browser frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 37, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Leafy sprout left
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 22, y2: 44 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 36 C16 36 12 31 12 27 C18 27 22 30 22 36 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M22 33 C22 27 27 23 33 23 C33 29 28 33 22 33 Z' }, role: 'accent' },
      // Upward growth arrow
      { tag: 'polygon', attrs: { points: '25,49 34,39 39,43 49,31 45.5,28.5 54,28 53,36.5 49.5,34 39,47 34,43 29,49' }, role: 'accent' },
    ],
  },
  {
    id: 'paid-search',
    index: 32,
    name: 'Paid Search',
    category: 'Ads & Campaigns',
    keywords: ['ppc', 'sem', 'sponsored ads', 'bidding', 'search bar'],
    fixSummary: 'Replaced raster search bar text and dollar coins with crisp pure-vector query bar and $ badges.',
    primitives: [
      // Search bar top (zero <text>)
      { tag: 'rect', attrs: { x: 11, y: 11, width: 42, height: 9, rx: 4.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 11 H48.5 A4.5 4.5 0 0 1 48.5 20 H43 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 15.2, r: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 15.5, x2: 33, y2: 15.5 }, role: 'stroke' },
      // Paid ad result 1
      { tag: 'circle', attrs: { cx: 14, cy: 27, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M15 25 C13 25 13 27 14 27 C15 27 15 29 13 29 M14 24.3 V29.7' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 24, width: 22, height: 6, rx: 1.5 }, role: 'accent' },
      // Paid ad result 2
      { tag: 'circle', attrs: { cx: 49, cy: 36, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M50 34 C48 34 48 36 49 36 C50 36 50 38 48 38 M49 33.3 V38.7' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 24, y: 33, width: 18, height: 6, rx: 1.5 }, role: 'surface' },
      // Paid ad result 3
      { tag: 'circle', attrs: { cx: 14, cy: 46, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M15 44 C13 44 13 46 14 46 C15 46 15 48 13 48 M14 43.3 V48.7' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 21, y: 43, width: 22, height: 6, rx: 1.5 }, role: 'accent' },
    ],
  },
  {
    id: 'conversion-optimization',
    index: 33,
    name: 'Conversion Optimization',
    category: 'Analytics & CRO',
    keywords: ['cro', 'funnel rate', 'target', 'growth', 'gear'],
    fixSummary: 'Symmetrized top-left target, pure-vector % badge, growth trend bars, and gearPath cogwheel.',
    primitives: [
      // Target top-left
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 9 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 20, cy: 20, r: 1.8 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 20, y1: 20, x2: 29, y2: 11 }, role: 'stroke' },
      // % Badge top-right
      { tag: 'circle', attrs: { cx: 46, cy: 19, r: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 16.5, r: 1.4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 21.5, r: 1.4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 48.5, y1: 16, x2: 43.5, y2: 22 }, role: 'stroke' },
      // Ascending bars & trend arrow bottom-left
      { tag: 'rect', attrs: { x: 12, y: 46, width: 3.5, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 17.5, y: 42, width: 3.5, height: 11 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 38, width: 3.5, height: 15 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 28.5, y: 34, width: 3.5, height: 19 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '12,38 20,33 25,35 34,27' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '30,27 34.5,27 34,31.5' }, role: 'stroke' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(46, 44, 8.5, 5.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46, cy: 44, r: 2.8 }, role: 'surface' },
    ],
  },
  {
    id: 'customer-journey',
    index: 34,
    name: 'Customer Journey',
    category: 'Strategy & Audience',
    keywords: ['user flow', 'touchpoints', 'path', 'conversion', 'map'],
    fixSummary: 'Smoothed dashed customer journey trail connecting discovery lens, cart stage, and conversion checkmark.',
    primitives: [
      // Discovery magnifier top-left
      { tag: 'line', attrs: { x1: 21, y1: 22, x2: 26, y2: 27 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 17, r: 6.5 }, role: 'surface' },
      // Dashed trail
      { tag: 'line', attrs: { x1: 25, y1: 17, x2: 37, y2: 17, 'stroke-dasharray': '3 3' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '34.5,14.5 37.5,17 34.5,19.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M46 27 C46 34 15 30 15 39 C15 47 26 47 36 47', 'stroke-dasharray': '3 3' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '33.5,44.5 36.5,47 33.5,49.5' }, role: 'stroke' },
      // Shopping cart top-right
      { tag: 'path', attrs: { d: 'M39 12 H42 L44.5 21 H52.5 L54 15 H43' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 23.5, r: 1.3 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 51.5, cy: 23.5, r: 1.3 }, role: 'solid' },
      // Conversion check bottom-right
      { tag: 'circle', attrs: { cx: 46, cy: 46, r: 7 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '42.5,46 45,48.5 50,43.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'social-engagement',
    index: 35,
    name: 'Social Engagement',
    category: 'Social & Email',
    keywords: ['likes', 'comments', 'shares', 'laptop', 'community'],
    fixSummary: 'Aligned laptop display featuring bold thumbs-up emblem alongside comment and heart reaction bubbles.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 15, width: 38, height: 29, rx: 2 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 15, y: 18, width: 32, height: 23, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '9,44 55,44 52,50 12,50' }, role: 'accent' },
      // Heart bubble top-right
      { tag: 'rect', attrs: { x: 37, y: 12, width: 16, height: 15, rx: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M45 23.5 C45 23.5 40.5 20.5 40.5 18.2 A2.1 2.1 0 0 1 44.5 17.2 L45 18 L45.5 17.2 A2.1 2.1 0 0 1 49.5 18.2 C49.5 20.5 45 23.5 45 23.5 Z' }, role: 'surface' },
      // Comment bubble top-left
      { tag: 'rect', attrs: { x: 17, y: 11, width: 15, height: 11, rx: 2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 21.5, cy: 16.5, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 16.5, r: 1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 16.5, r: 1 }, role: 'surface' },
      // Thumbs up center
      { tag: 'rect', attrs: { x: 22, y: 31, width: 4.5, height: 9, rx: 0.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M26.5 31 L30 24.5 A2 2 0 0 1 33.5 25.5 V30 H39 A2.5 2.5 0 0 1 41.3 33.2 L39.5 38.8 A2.5 2.5 0 0 1 37 40.5 H26.5 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'marketing-dashboard',
    index: 36,
    name: 'Marketing Dashboard',
    category: 'Analytics & CRO',
    keywords: ['kpi', 'cockpit', 'metrics', 'gauges', 'analytics'],
    fixSummary: 'Replaced raster KPI card text with crisp geometric metric readout bars inside browser dashboard.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 6.5, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.25, r: 1.1 }, role: 'surface' },
      // Pie chart, speedometer, mini dial
      { tag: 'circle', attrs: { cx: 18, cy: 26, r: 5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18 26 V21 A5 5 0 0 1 23 26 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M26 29 A6.5 6.5 0 0 1 39 29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32.5, y1: 29, x2: 35.5, y2: 24.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 26, r: 4.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46, y1: 26, x2: 48.5, y2: 23.5 }, role: 'stroke' },
      // Bars bottom-left
      { tag: 'rect', attrs: { x: 14, y: 42, width: 2.8, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18.2, y: 39, width: 2.8, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22.4, y: 41, width: 2.8, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 26.6, y: 37, width: 2.8, height: 11 }, role: 'accent' },
      // KPI card bottom-right (zero <text>)
      { tag: 'rect', attrs: { x: 34, y: 36, width: 16, height: 12, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36.5, y: 38.5, width: 11, height: 3, rx: 0.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 37, y1: 44.5, x2: 47, y2: 44.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'keyword-tracking',
    index: 37,
    name: 'Keyword Tracking',
    category: 'SEO & Content',
    keywords: ['rank tracker', 'serp monitor', 'key', 'trend', 'target'],
    fixSummary: 'Aligned diagonal rank key along upward arrow above concentric tracking reticle.',
    primitives: [
      // Rising arrow path behind key
      { tag: 'polyline', attrs: { points: '17,44 33,28 38,31 51,14' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '45.5,14 51.5,13.5 51,19.5' }, role: 'stroke' },
      // Key
      { tag: 'circle', attrs: { cx: 17, cy: 44, r: 7 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 44, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 22, y1: 39, x2: 37, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 30, x2: 34.5, y2: 33.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 26.5, x2: 38, y2: 30 }, role: 'stroke' },
      // Target reticle bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 42, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 42, r: 5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 43, y1: 30.5, x2: 43, y2: 53.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31.5, y1: 42, x2: 54.5, y2: 42 }, role: 'stroke' },
    ],
  },
  {
    id: 'campaign-budget',
    index: 38,
    name: 'Campaign Budget',
    category: 'Ads & Campaigns',
    keywords: ['ad spend', 'roi', 'budget bag', 'coins', 'gears'],
    fixSummary: 'Converted money bag $ to pure vector path beside twin gearPath cogwheels and coin stacks.',
    primitives: [
      // Money bag left
      { tag: 'polygon', attrs: { points: '18,12 29,12 26,19 21,19' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M20 20 C13 24 10 34 11 45 C11.5 50 16 52 23.5 52 C31 52 35.5 50 36 45 C37 34 34 24 27 20 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 36, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M25 33.3 C22 33.3 22 36 23.5 36 C25 36 25 38.7 22 38.7 M23.5 32.2 V39.8' }, role: 'stroke' },
      // Twin small gears top-right
      { tag: 'path', attrs: { d: gearPath(37, 20, 5.8, 3.8, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 37, cy: 20, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(48, 17, 5, 3.3, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 17, r: 1.5 }, role: 'surface' },
      // Coin stacks bottom-right
      { tag: 'path', attrs: { d: 'M33 45 V50 A6.5 2.5 0 0 0 46 50 V45' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M33 40 V45 A6.5 2.5 0 0 0 46 45 V40' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 39.5, cy: 40, rx: 6.5, ry: 2.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M42 47 V51 A6.5 2.5 0 0 0 55 51 V47' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M42 41 V47 A6.5 2.5 0 0 0 55 47 V41' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M42 35 V41 A6.5 2.5 0 0 0 55 41 V35' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 48.5, cy: 35, rx: 6.5, ry: 2.5 }, role: 'surface' },
    ],
  },
  {
    id: 'website-performance',
    index: 39,
    name: 'Website Performance',
    category: 'Analytics & CRO',
    keywords: ['page speed', 'core web vitals', 'speedometer', 'bolt', 'latency'],
    fixSummary: 'Aligned browser header card overlapping symmetrical bottom speedometer gauge and lightning bolt.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 32, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 6.5, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 15.25, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 15.25, r: 1.1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 22, width: 14, height: 9, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 31, y1: 23.5, x2: 48, y2: 23.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 27.5, x2: 45, y2: 27.5 }, role: 'stroke' },
      // Speedometer gauge
      { tag: 'path', attrs: { d: 'M14 51 A14 14 0 0 1 42 51 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M14 51 A14 14 0 0 1 42 51' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 28, y1: 51, x2: 34, y2: 43 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 28, cy: 51, r: 2 }, role: 'solid' },
      // Speed bolt
      { tag: 'polygon', attrs: { points: '48,36 42.5,45 46.5,45 44.5,54 53,43.5 48.5,43.5' }, role: 'accent' },
    ],
  },
  {
    id: 'digital-strategy',
    index: 40,
    name: 'Digital Strategy',
    category: 'Strategy & Audience',
    keywords: ['chess knight', 'plan', 'roadmap', 'idea bulb', 'gear'],
    fixSummary: 'Balanced chess knight strategy piece linked via curved roadmap path to gearPath cogwheel and lightbulb.',
    primitives: [
      // Chess knight left
      { tag: 'path', attrs: { d: 'M15 47 C15 39 18 33 21 30 C18 29 14 29 12 26 C14 22 17 19 20 18 L21 14 L25 18 C30 20 31 28 29 37 L30 47 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 47, width: 20, height: 5, rx: 1 }, role: 'surface' },
      // Strategy routing curve
      { tag: 'path', attrs: { d: 'M32 23 H36 C39 23 39 32 36 32 C33 32 33 43 37 43 H41' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '38.5,20.5 41,23 38.5,25.5' }, role: 'stroke' },
      // Gear top-right
      { tag: 'path', attrs: { d: gearPath(47, 19, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 47, cy: 19, r: 2.2 }, role: 'surface' },
      // Idea lightbulb bottom-right
      { tag: 'path', attrs: { d: 'M42 42 A6 6 0 1 1 52 42 C52 44.5 50 45.5 50 48 H44 C44 45.5 42 44.5 42 42 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44.5, y: 48, width: 5, height: 3.5, rx: 0.8 }, role: 'surface' },
    ],
  },
];
