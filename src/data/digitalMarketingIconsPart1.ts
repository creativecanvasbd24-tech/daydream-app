import { IconDefinition } from '../types/icon';
import { gearPath, sparklePath } from './svgGeometry';

export const DIGITAL_MARKETING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'seo-analysis',
    index: 1,
    name: 'SEO Analysis',
    category: 'SEO & Content',
    keywords: ['seo', 'search ranking', 'magnifying glass', 'growth', 'browser'],
    fixSummary: 'Removed outer tile border and converted SEO label to pure-vector strokes alongside rising bar chart & search lens.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 35, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 42, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Pure-vector S-E-O strokes (zero <text>)
      { tag: 'path', attrs: { d: 'M18 23 H14.8 A1.5 1.5 0 0 0 14.8 26 H17 A1.5 1.5 0 0 1 17 29 H13.5' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M24 23 H20.5 V29 H24 M20.5 26 H23.2' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 26.5, y: 23, width: 4, height: 6, rx: 2 }, role: 'stroke' },
      // Bar chart
      { tag: 'rect', attrs: { x: 14, y: 40, width: 4.5, height: 11 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 37, width: 4.5, height: 14 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 34, width: 4.5, height: 17 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 33.5, y: 31, width: 4.5, height: 20 }, role: 'accent' },
      // Magnifier inspecting growth arrow
      { tag: 'line', attrs: { x1: 45, y1: 37, x2: 53.5, y2: 45.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 30, r: 8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 36.5, y1: 33.5, x2: 43, y2: 27 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39.5,27 43,27 43,30.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'keyword-research',
    index: 2,
    name: 'Keyword Research',
    category: 'SEO & Content',
    keywords: ['keywords', 'search key', 'seo', 'research', 'discovery'],
    fixSummary: 'Symmetrized diagonal keyword key overlapping magnifier lens with crisp query stream lines.',
    primitives: [
      // Keyword stream lines top-right
      { tag: 'line', attrs: { x1: 36, y1: 12, x2: 52, y2: 12 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 16.5, x2: 53, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 44, y1: 21, x2: 52, y2: 21 }, role: 'stroke' },
      // Magnifying glass
      { tag: 'line', attrs: { x1: 40, y1: 38, x2: 52, y2: 50 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 45, y: 40, width: 4.5, height: 12, rx: 2, transform: 'rotate(-45 47.25 46)' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 31, cy: 29, r: 12.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 31, cy: 29, r: 9.5 }, role: 'stroke' },
      // Diagonal key passing through lens
      { tag: 'circle', attrs: { cx: 17, cy: 43, r: 6.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 17, cy: 43, r: 2.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 21.6, y1: 38.4, x2: 37, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 31, y1: 29, x2: 34, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 25.5, x2: 37.5, y2: 28.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'search-ranking',
    index: 3,
    name: 'Search Ranking',
    category: 'SEO & Content',
    keywords: ['serp', 'podium', 'top rank', 'position 1', 'growth'],
    fixSummary: 'Replaced podium raster numerals with crisp geometric rank tiers and star badge above search bar.',
    primitives: [
      // Search bar top
      { tag: 'rect', attrs: { x: 12, y: 10, width: 40, height: 8.5, rx: 4.25 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 10 H47.75 A4.25 4.25 0 0 1 47.75 18.5 H43 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 14, r: 2 }, role: 'surface' },
      // Rising trend zigzag arrow
      { tag: 'polyline', attrs: { points: '14,29 25,23 32,26 44,19' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39.5,19 44.5,19 43.5,24' }, role: 'stroke' },
      // Podium tiers (left #2, center #1, right #3)
      { tag: 'rect', attrs: { x: 11, y: 39, width: 13, height: 13, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 24, y: 31, width: 16, height: 21, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 40, y: 42, width: 13, height: 10, rx: 1 }, role: 'accent' },
      // Geometric tier dots/bars (zero <text>)
      { tag: 'line', attrs: { x1: 32, y1: 37, x2: 32, y2: 45 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 45.5, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 45.5, r: 1.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43.5, cy: 47, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 46.5, cy: 47, r: 1.1 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 47, r: 1.1 }, role: 'surface' },
    ],
  },
  {
    id: 'website-traffic',
    index: 4,
    name: 'Website Traffic',
    category: 'Analytics & CRO',
    keywords: ['visitors', 'audience', 'pageviews', 'chart', 'browser'],
    fixSummary: 'Aligned 3-person visitor cluster with rising trend line and ascending bar columns inside browser frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 11, width: 44, height: 42, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 11, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 14.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 14.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 14.5, r: 1.2 }, role: 'surface' },
      // 3 Visitors top-left
      { tag: 'circle', attrs: { cx: 17.5, cy: 23.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 29.5, cy: 23.5, r: 2.2 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23.5, cy: 22.5, r: 2.7 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M13.5 31 C14 27.5 21 27.5 21.5 31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M25.5 31 C26 27.5 33 27.5 33.5 31 Z' }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M18.5 31.5 C19.5 26.8 27.5 26.8 28.5 31.5 Z' }, role: 'accent' },
      // Lines top-right
      { tag: 'line', attrs: { x1: 37, y1: 23, x2: 50, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 27, x2: 47, y2: 27 }, role: 'stroke' },
      // Ascending bar columns & line chart
      { tag: 'rect', attrs: { x: 15, y: 44, width: 4, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 22, y: 42, width: 4, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 29, y: 40, width: 4, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 37, width: 4, height: 12 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 43, y: 34, width: 4, height: 15 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '17,39 24,36 31,37.5 38,33 48,29' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,28.5 48.5,28.8 47.5,32.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'backlink-analysis',
    index: 5,
    name: 'Backlink Analysis',
    category: 'SEO & Content',
    keywords: ['backlinks', 'link building', 'chain', 'domain authority', 'anchor'],
    fixSummary: 'Symmetrized diagonal hyperlink chain inspected inside browser frame by magnifying glass.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 39, height: 34, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11, y: 12, width: 39, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 15, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 19, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Chain link
      { tag: 'rect', attrs: { x: 15, y: 27, width: 17, height: 8, rx: 4, transform: 'rotate(-45 23.5 31)' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 25, y: 21, width: 17, height: 8, rx: 4, transform: 'rotate(-45 33.5 25)' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 24.5, y1: 31, x2: 32, y2: 23.5 }, role: 'stroke' },
      // Magnifier bottom-right
      { tag: 'line', attrs: { x1: 45, y1: 43, x2: 53, y2: 51 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 38, r: 7.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 38, r: 5 }, role: 'stroke' },
    ],
  },
  {
    id: 'content-optimization',
    index: 6,
    name: 'Content Optimization',
    category: 'SEO & Content',
    keywords: ['copywriting', 'editing', 'seo content', 'pencil', 'gear'],
    fixSummary: 'Symmetrized optimization gears via gearPath and sparklePath beside document & diagonal pencil.',
    primitives: [
      // Left partial gear behind sheet
      { tag: 'path', attrs: { d: gearPath(16, 33, 7, 4.8, 8) }, role: 'accent' },
      // Document sheet
      { tag: 'path', attrs: { d: 'M18 11 H40 L47 18 V52 H18 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M40 11 V18 H47' }, role: 'accent' },
      // Embedded gear
      { tag: 'path', attrs: { d: gearPath(28, 22, 6, 4.1, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 28, cy: 22, r: 2 }, role: 'surface' },
      // Copy lines
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 40, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 37, x2: 38, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 42, x2: 35, y2: 42 }, role: 'stroke' },
      // Sparkle top-right
      { tag: 'path', attrs: { d: sparklePath(50, 16, 4.2) }, role: 'accent' },
      // Diagonal pencil
      { tag: 'polygon', attrs: { points: '35,44 49,25 54,29 40,48 33,49' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 46.5, y1: 28.5, x2: 51, y2: 32 }, role: 'stroke' },
    ],
  },
  {
    id: 'marketing-analytics',
    index: 7,
    name: 'Marketing Analytics',
    category: 'Analytics & CRO',
    keywords: ['dashboard', 'charts', 'pie chart', 'kpi', 'reporting'],
    fixSummary: 'Aligned 4-quadrant analytics cards (pie, ascending bar, vertical columns, line trend) inside browser frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 40, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Top-left pie chart
      { tag: 'circle', attrs: { cx: 21, cy: 29, r: 6.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M21 29 V22.5 A6.5 6.5 0 0 1 27.5 29 Z' }, role: 'surface' },
      // Bottom-left mini bars
      { tag: 'rect', attrs: { x: 14, y: 44, width: 3, height: 4 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18.5, y: 42, width: 3, height: 6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 23, y: 40, width: 3, height: 8 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27.5, y: 38, width: 3, height: 10 }, role: 'accent' },
      // Top-right bars
      { tag: 'rect', attrs: { x: 35, y: 28, width: 3, height: 5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39.5, y: 24, width: 3, height: 9 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 44, y: 26, width: 3, height: 7 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 48.5, y: 22, width: 3, height: 11 }, role: 'accent' },
      // Bottom-right line chart
      { tag: 'polyline', attrs: { points: '34,47 39,42 44,44 50,38' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 34, cy: 47, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 39, cy: 42, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 44, cy: 44, r: 1.2 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 50, cy: 38, r: 1.2 }, role: 'solid' },
    ],
  },
  {
    id: 'campaign-management',
    index: 8,
    name: 'Campaign Management',
    category: 'Ads & Campaigns',
    keywords: ['megaphone', 'checklist', 'planner', 'launch', 'gear'],
    fixSummary: 'Aligned campaign megaphone on left with clipboard checklist and gearPath cogwheel on right.',
    primitives: [
      // Megaphone left
      { tag: 'polygon', attrs: { points: '12,26 27,18 27,36 12,30' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 17, width: 3, height: 20, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '14,31 18,31 19.5,39 15.5,39' }, role: 'accent' },
      // Clipboard right
      { tag: 'rect', attrs: { x: 33, y: 13, width: 19, height: 32, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 38.5, y: 11, width: 8, height: 4, rx: 1 }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '36,23 37.5,24.5 40,21.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 23, x2: 49, y2: 23 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '36,30 37.5,31.5 40,28.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 30, x2: 49, y2: 30 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 36, y: 36, width: 3.5, height: 3.5, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 42, y1: 37.75, x2: 49, y2: 37.75 }, role: 'stroke' },
      // Gear bottom-right
      { tag: 'path', attrs: { d: gearPath(50, 46, 6.5, 4.4, 8) }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 50, cy: 46, r: 2.1 }, role: 'surface' },
    ],
  },
  {
    id: 'email-marketing',
    index: 9,
    name: 'Email Marketing',
    category: 'Social & Email',
    keywords: ['newsletter', 'campaign mail', 'megaphone', 'envelope', 'outreach'],
    fixSummary: 'Centered open envelope revealing newsletter announcement card with embedded megaphone.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,24 32,10 52,24 52,52 12,52' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 18, y: 15, width: 28, height: 26, rx: 1.5 }, role: 'surface' },
      // Inner megaphone
      { tag: 'polygon', attrs: { points: '24,25 36,19 36,31 24,27' }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '26,28 29,28 30,33 27,33' }, role: 'accent' },
      // Envelope front flaps
      { tag: 'polygon', attrs: { points: '12,24 32,39 52,24 52,52 12,52' }, role: 'accent' },
      { tag: 'polyline', attrs: { points: '12,52 27,36' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '52,52 37,36' }, role: 'stroke' },
    ],
  },
  {
    id: 'social-media-scheduling',
    index: 10,
    name: 'Social Media Scheduling',
    category: 'Social & Email',
    keywords: ['calendar', 'buffer', 'auto post', 'clock', 'schedule'],
    fixSummary: 'Aligned calendar grid with ring bindings, top-right social post bubble, and bottom-right timer clock.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 15, width: 32, height: 30, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 15, width: 32, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 18, y1: 11, x2: 18, y2: 17 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 11, x2: 34, y2: 17 }, role: 'stroke' },
      // Calendar grid tiles
      { tag: 'rect', attrs: { x: 14, y: 25, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 25, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 25, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 31.5, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 31.5, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 31.5, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 14, y: 38, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20.5, y: 38, width: 4.5, height: 4.5, rx: 0.6 }, role: 'accent' },
      // Social speech bubble top-right
      { tag: 'path', attrs: { d: 'M34 11 H52 A2.5 2.5 0 0 1 54.5 13.5 V24.5 A2.5 2.5 0 0 1 52 27 H41 L36 31 V27 H34 A2.5 2.5 0 0 1 31.5 24.5 V13.5 A2.5 2.5 0 0 1 34 11 Z' }, role: 'accent' },
      { tag: 'line', attrs: { x1: 35.5, y1: 16.5, x2: 50, y2: 16.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35.5, y1: 21, x2: 47, y2: 21 }, role: 'stroke' },
      // Clock bottom-right
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 9.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 43, r: 6.8 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,38.5 43,43 46.5,44.5' }, role: 'stroke' },
    ],
  },
  {
    id: 'advertising-campaign',
    index: 11,
    name: 'Advertising Campaign',
    category: 'Ads & Campaigns',
    keywords: ['ads', 'bullseye', 'broadcast', 'megaphone', 'promotion'],
    fixSummary: 'Balanced megaphone cone aiming directly at concentric target rings with center-hit dart.',
    primitives: [
      // Concentric target right
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 13.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 4.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 1.5 }, role: 'solid' },
      // Target dart
      { tag: 'line', attrs: { x1: 40, y1: 33, x2: 53, y2: 20 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '49,19 52.5,20.5 54,24' }, role: 'stroke' },
      // Megaphone left
      { tag: 'polygon', attrs: { points: '10,30 27,20 27,42 10,35' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 27, y: 19, width: 3.5, height: 24, rx: 1 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '13,36 17.5,36 19.5,46 15,46' }, role: 'accent' },
    ],
  },
  {
    id: 'conversion-tracking',
    index: 12,
    name: 'Conversion Tracking',
    category: 'Analytics & CRO',
    keywords: ['pixel', 'goal', 'cro', 'target', 'browser'],
    fixSummary: 'Aligned bullseye reticle, dual checkmarks, and downward conversion arrow breaking browser frame.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 34, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Target
      { tag: 'circle', attrs: { cx: 24, cy: 32.5, r: 9.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 24, cy: 32.5, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24, cy: 32.5, r: 2 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 24, y1: 32.5, x2: 33.5, y2: 23 }, role: 'stroke' },
      // Checkmarks right
      { tag: 'polyline', attrs: { points: '39,25.5 41.5,28 46,23.5' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '39,34 41.5,36.5 46,32' }, role: 'stroke' },
      // Down conversion arrow
      { tag: 'polygon', attrs: { points: '41,39 47,39 47,46 51,46 44,54 37,46 41,46' }, role: 'accent' },
    ],
  },
  {
    id: 'audience-targeting',
    index: 13,
    name: 'Audience Targeting',
    category: 'Strategy & Audience',
    keywords: ['persona', 'demographics', 'bullseye', 'users', 'segment'],
    fixSummary: 'Centered 3 foreground audience silhouettes directly over symmetrical reticle crosshair rings.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 14 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 9 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 25, r: 4 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 32, y1: 9, x2: 32, y2: 34 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 25, x2: 48, y2: 25 }, role: 'stroke' },
      // Left user
      { tag: 'circle', attrs: { cx: 17, cy: 38, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M10 51 C10.5 44.5 23.5 44.5 24 51 Z' }, role: 'accent' },
      // Right user
      { tag: 'circle', attrs: { cx: 47, cy: 38, r: 4 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M40 51 C40.5 44.5 53.5 44.5 54 51 Z' }, role: 'accent' },
      // Center front user
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 32, cy: 39, r: 3.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M23.5 53 C24.5 45.5 39.5 45.5 40.5 53 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'customer-segmentation',
    index: 14,
    name: 'Customer Segmentation',
    category: 'Strategy & Audience',
    keywords: ['cohorts', 'groups', 'quadrants', 'users', 'crm'],
    fixSummary: 'Aligned 4 mirrored user pair cohorts divided cleanly by dashed quadrant crosshairs.',
    primitives: [
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 53, 'stroke-dasharray': '3 3' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 32, x2: 53, y2: 32, 'stroke-dasharray': '3 3' }, role: 'stroke' },
      // Top-left pair
      { tag: 'circle', attrs: { cx: 16, cy: 16, r: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 25 C11.5 21 20.5 21 21 25 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 17, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 25 C19.5 21.5 26.5 21.5 27 25 Z' }, role: 'accent' },
      // Top-right pair
      { tag: 'circle', attrs: { cx: 41, cy: 17, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M37 25 C37.5 21.5 44.5 21.5 45 25 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 25 C43.5 21 52.5 21 53 25 Z' }, role: 'accent' },
      // Bottom-left pair
      { tag: 'circle', attrs: { cx: 16, cy: 39, r: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M11 48 C11.5 44 20.5 44 21 48 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 23, cy: 40, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M19 48 C19.5 44.5 26.5 44.5 27 48 Z' }, role: 'accent' },
      // Bottom-right pair
      { tag: 'circle', attrs: { cx: 41, cy: 40, r: 2.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M37 48 C37.5 44.5 44.5 44.5 45 48 Z' }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 39, r: 3 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43 48 C43.5 44 52.5 44 53 48 Z' }, role: 'accent' },
    ],
  },
  {
    id: 'marketing-funnel',
    index: 15,
    name: 'Marketing Funnel',
    category: 'Ads & Campaigns',
    keywords: ['sales funnel', 'pipeline', 'conversion', 'leads', 'revenue'],
    fixSummary: 'Symmetrized conversion funnel above pure-vector $ output coin and twin flanking droplets.',
    primitives: [
      // 3 Incoming arrows
      { tag: 'line', attrs: { x1: 21, y1: 11, x2: 21, y2: 19 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '18.5,16.5 21,19 23.5,16.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 9, x2: 32, y2: 19 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '29.5,16.5 32,19 34.5,16.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 43, y1: 11, x2: 43, y2: 19 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '40.5,16.5 43,19 45.5,16.5' }, role: 'stroke' },
      // Funnel cone
      { tag: 'polygon', attrs: { points: '14,22 50,22 36,36 36,42 28,42 28,36' }, role: 'accent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 22, rx: 18, ry: 3 }, role: 'surface' },
      // Center $ coin (zero <text>)
      { tag: 'circle', attrs: { cx: 32, cy: 49, r: 5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M33.2 46.8 C30.8 46.8 30.8 49 32 49 C33.2 49 33.2 51.2 30.8 51.2 M32 45.8 V52.2' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 22, cy: 46, r: 2.3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 42, cy: 46, r: 2.3 }, role: 'surface' },
    ],
  },
  {
    id: 'lead-generation',
    index: 16,
    name: 'Lead Generation',
    category: 'Ads & Campaigns',
    keywords: ['magnet', 'prospects', 'inbound', 'leads', 'capture'],
    fixSummary: 'Aligned tilted U-magnet attracting three clean user avatar tokens with pull arrow.',
    primitives: [
      // Tilted U magnet bottom-left
      { tag: 'path', attrs: { d: 'M24 27 L14 37 A8.5 8.5 0 0 0 26 49 L36 39' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M22 25 L12 35 A11.5 11.5 0 0 0 28 51 L38 41 L34 37 L25 46 A6 6 0 0 1 17 37.5 L26 29 Z' }, role: 'accent' },
      { tag: 'rect', attrs: { x: 20, y: 24, width: 5.5, height: 4.5, rx: 0.8, transform: 'rotate(45 22.75 26.25)' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 37, width: 5.5, height: 4.5, rx: 0.8, transform: 'rotate(45 35.75 39.25)' }, role: 'surface' },
      // Incoming arrow
      { tag: 'line', attrs: { x1: 37, y1: 24, x2: 31, y2: 30 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '31,26.5 31,30 34.5,30' }, role: 'stroke' },
      // 3 Target lead avatars top-right
      { tag: 'circle', attrs: { cx: 34, cy: 16, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 34, cy: 14.5, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M30.5 19.5 C31.2 17.5 36.8 17.5 37.5 19.5' }, role: 'surface' },

      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 5.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 14.5, r: 1.8 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M44.5 19.5 C45.2 17.5 50.8 17.5 51.5 19.5' }, role: 'accent' },

      { tag: 'circle', attrs: { cx: 48, cy: 31, r: 5.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 48, cy: 29.5, r: 1.8 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M44.5 34.5 C45.2 32.5 50.8 32.5 51.5 34.5' }, role: 'surface' },
    ],
  },
  {
    id: 'landing-page',
    index: 17,
    name: 'Landing Page',
    category: 'Analytics & CRO',
    keywords: ['web page', 'cta button', 'hero', 'conversion', 'ui'],
    fixSummary: 'Replaced CTA button raster text with crisp button bars and aligned hero media & pointer cursors.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 39, rx: 2.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 12, width: 44, height: 7, rx: 2.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 18, cy: 15.5, r: 1.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 22, cy: 15.5, r: 1.2 }, role: 'surface' },
      // Hero image panel
      { tag: 'rect', attrs: { x: 14, y: 23, width: 17, height: 13, rx: 1.5 }, role: 'accent' },
      { tag: 'polygon', attrs: { points: '15.5,35 20,28.5 23.5,33 26.5,30 29.5,35' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 26, cy: 26.5, r: 1.5 }, role: 'surface' },
      // Copy lines right
      { tag: 'line', attrs: { x1: 35, y1: 24.5, x2: 50, y2: 24.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 28.5, x2: 47, y2: 28.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 35, y1: 32.5, x2: 43, y2: 32.5 }, role: 'stroke' },
      // CTA button (pure geometric bars instead of text)
      { tag: 'rect', attrs: { x: 21, y: 40, width: 19, height: 7.5, rx: 2 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 25, y1: 43.75, x2: 36, y2: 43.75 }, role: 'stroke' },
      // Click pointer cursor
      { tag: 'polygon', attrs: { points: '37,43 44,50 40.5,51 39,54.5' }, role: 'surface' },
    ],
  },
  {
    id: 'a-b-testing',
    index: 18,
    name: 'A/B Testing',
    category: 'Analytics & CRO',
    keywords: ['split test', 'experiment', 'variant', 'cro', 'comparison'],
    fixSummary: 'Converted variant A and B labels to pure-vector geometric path strokes above split UI layouts.',
    primitives: [
      { tag: 'line', attrs: { x1: 25, y1: 16, x2: 39, y2: 16, 'stroke-dasharray': '3 2.5' }, role: 'stroke' },
      // Variant A badge
      { tag: 'circle', attrs: { cx: 18.5, cy: 16, r: 6.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M16 19.5 L18.5 12.5 L21 19.5 M16.8 17.5 H20.2' }, role: 'stroke' },
      // Variant B badge
      { tag: 'circle', attrs: { cx: 45.5, cy: 16, r: 6.5 }, role: 'accent' },
      { tag: 'path', attrs: { d: 'M43.5 12.5 V19.5 H46.5 A1.7 1.7 0 0 0 46.5 16 H43.5 H46 A1.6 1.6 0 0 0 46 12.5 Z' }, role: 'stroke' },
      // Arrows down
      { tag: 'line', attrs: { x1: 18.5, y1: 22.5, x2: 18.5, y2: 29.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '16,27 18.5,29.5 21,27' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 22.5, x2: 45.5, y2: 29.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,27 45.5,29.5 48,27' }, role: 'stroke' },
      // Left variant card
      { tag: 'rect', attrs: { x: 10, y: 33, width: 17, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 33, width: 17, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 12, y: 40, width: 6, height: 9, rx: 0.8 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 20, y1: 42, x2: 25, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 46, x2: 25, y2: 46 }, role: 'stroke' },
      // Right variant card
      { tag: 'rect', attrs: { x: 37, y: 33, width: 17, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 17, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 12, height: 4, rx: 0.6 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 39.5, y1: 47, x2: 51.5, y2: 47 }, role: 'stroke' },
    ],
  },
  {
    id: 'click-through-rate',
    index: 19,
    name: 'Click-Through Rate',
    category: 'Analytics & CRO',
    keywords: ['ctr', 'percentage', 'cta click', 'cursor', 'performance'],
    fixSummary: 'Replaced font text % CTR inside action pill with pure-vector % emblem and bar indicator.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 17, width: 42, height: 16, rx: 3.5 }, role: 'accent' },
      // Pure-vector % glyph
      { tag: 'circle', attrs: { cx: 18.5, cy: 22.5, r: 1.8 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 24.5, cy: 27.5, r: 1.8 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 24.5, y1: 21.5, x2: 18.5, y2: 28.5 }, role: 'stroke' },
      // Metric bars inside CTA button
      { tag: 'line', attrs: { x1: 30, y1: 23, x2: 47, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 27, x2: 43, y2: 27 }, role: 'stroke' },
      // Clicking hand pointer
      { tag: 'path', attrs: { d: 'M34 40 V28 A2 2 0 0 1 38 28 V36 L45.5 37.5 A3 3 0 0 1 48 40.5 V47 A6 6 0 0 1 42 53 H36 A6 6 0 0 1 31 50 L27 43.5 A2 2 0 0 1 30 41 L34 44 Z' }, role: 'surface' },
    ],
  },
  {
    id: 'search-engine-indexing',
    index: 20,
    name: 'Search Engine Indexing',
    category: 'SEO & Content',
    keywords: ['web crawler', 'spider', 'bot', 'indexing', 'sitemap'],
    fixSummary: 'Symmetrized 8-leg search crawler spider connected to stacked index servers and browser page.',
    primitives: [
      // Crawler spider left
      { tag: 'ellipse', attrs: { cx: 20, cy: 38, rx: 5, ry: 7.5 }, role: 'accent' },
      { tag: 'circle', attrs: { cx: 20, cy: 29, r: 3 }, role: 'accent' },
      // 4 Left & 4 right symmetrical legs
      { tag: 'polyline', attrs: { points: '16,33 11,30 10,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '15,36 10,36 9,39' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '15,40 10,43 10,47' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,44 13,49 14,53' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '24,33 29,30 30,26' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '25,36 30,36 31,39' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '25,40 30,43 30,47' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '23,44 27,49 26,53' }, role: 'stroke' },
      // Connection from crawler to server stack
      { tag: 'path', attrs: { d: 'M20 26 V15 H36' }, role: 'stroke' },
      // Server stack top-right
      { tag: 'rect', attrs: { x: 36, y: 10, width: 17, height: 6.5, rx: 1 }, role: 'accent' },
      { tag: 'rect', attrs: { x: 36, y: 18, width: 17, height: 6.5, rx: 1 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 44.5, y1: 24.5, x2: 44.5, y2: 33 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,30.5 44.5,33 47,30.5' }, role: 'stroke' },
      // Indexed web page bottom-right
      { tag: 'rect', attrs: { x: 35, y: 35, width: 18, height: 16, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35, y: 35, width: 18, height: 4.5, rx: 1.5 }, role: 'accent' },
      { tag: 'line', attrs: { x1: 38, y1: 43, x2: 49, y2: 43 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 46.5, x2: 44, y2: 46.5 }, role: 'stroke' },
    ],
  },
];
