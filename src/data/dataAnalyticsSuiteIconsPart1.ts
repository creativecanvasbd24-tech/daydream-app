import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, octagonBadgePath } from './svgGeometry';

export const DATA_ANALYTICS_SUITE_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'da-bar-chart-analytics',
    index: 1,
    name: 'Bar Chart Analytics',
    category: 'Charts & Visuals',
    keywords: ['bar chart', 'analytics', 'columns', 'trend', 'metrics'],
    fixSummary:
      'Stripped tiny axis micro-numerals and built crisp bar columns topped by a cobalt growth trend line.',
    primitives: [
      { tag: 'polyline', attrs: { points: '12,14 12,50 52,50' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 6, height: 14, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 24.5, y: 29, width: 6, height: 21, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 33, y: 24, width: 6, height: 26, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41.5, y: 27, width: 6, height: 23, rx: 1 }, role: 'blueAccent' },
      // Overlay trend line
      { tag: 'polyline', attrs: { points: '17,29 27.5,21 36,18 48,14' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44,13.5 48.5,14 47.5,18.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 17, cy: 29, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 21, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 36, cy: 18, r: 2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'da-line-chart-trends',
    index: 2,
    name: 'Line Chart Trends',
    category: 'Charts & Visuals',
    keywords: ['line chart', 'trends', 'growth', 'series', 'forecast'],
    fixSummary:
      'Constructed clean dual ascending trend series with directional cobalt arrows on a tick-marked axis.',
    primitives: [
      { tag: 'polyline', attrs: { points: '12,13 12,49 52,49' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 49, x2: 20, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 49, x2: 30, y2: 52 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 49, x2: 40, y2: 52 }, role: 'stroke' },
      // Primary cobalt line
      { tag: 'polyline', attrs: { points: '16,35 24,25 32,29 42,15' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '37.5,15.5 42.5,14.5 42.5,19.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 16, cy: 35, r: 2.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 24, cy: 25, r: 2.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 2.2 }, role: 'blueSolid' },
      // Secondary line
      { tag: 'polyline', attrs: { points: '16,42 25,38 35,34 49,17' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '44.5,17.5 49.5,16.5 49.5,21.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 25, cy: 38, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 35, cy: 34, r: 2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'da-pie-chart-distribution',
    index: 3,
    name: 'Pie Chart Distribution',
    category: 'Charts & Visuals',
    keywords: ['pie chart', 'distribution', 'share', 'breakdown', 'segments'],
    fixSummary:
      'Stripped noisy outer percentage labels and constructed a crisp 5-slice pie chart with an exploded cobalt segment.',
    primitives: [
      { tag: 'path', attrs: { d: 'M31 33 L31 15 A18 18 0 0 0 14.5 26 Z' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M31 33 L14.5 26 A18 18 0 0 0 21 48 Z' }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M31 33 L21 48 A18 18 0 0 0 43 46.5 Z' }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M31 33 L43 46.5 A18 18 0 0 0 49 33 Z' }, role: 'mutedSurface' },
      // Exploded cobalt wedge top-right
      { tag: 'path', attrs: { d: 'M34.5 29.5 L34.5 11.5 A18 18 0 0 1 52.5 29.5 Z' }, role: 'blueAccent' },
    ],
  },
  {
    id: 'da-donut-chart-analysis',
    index: 4,
    name: 'Donut Chart Analysis',
    category: 'Charts & Visuals',
    keywords: ['donut chart', 'summary', 'allocation', 'ring', 'proportion'],
    fixSummary:
      'Replaced "2738 Summary" raster text inside the donut hole with clean geometric KPI summary bars.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 20 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M32 12 A20 20 0 0 1 52 32 L43 32 A11 11 0 0 0 32 21 Z' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M32 52 A20 20 0 0 1 12 32 L21 32 A11 11 0 0 0 32 43 Z' }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 11 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 26.5, y1: 29.5, x2: 37.5, y2: 29.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 34.5, x2: 36, y2: 34.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'da-scatter-plot-analysis',
    index: 5,
    name: 'Scatter Plot Analysis',
    category: 'Charts & Visuals',
    keywords: ['scatter plot', 'correlation', 'distribution', 'points', 'axis'],
    fixSummary:
      'Aligned a crisp grid scatter plot with balanced cobalt/slate sample dots and a diagonal trend arrow.',
    primitives: [
      { tag: 'line', attrs: { x1: 23, y1: 16, x2: 23, y2: 49 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 16, x2: 33, y2: 49 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 43, y1: 16, x2: 43, y2: 49 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 13, y1: 25, x2: 48, y2: 25 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 13, y1: 37, x2: 48, y2: 37 }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '13,13 13,49 51,49' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 45, x2: 49, y2: 14 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44,14 49,14 49,19' }, role: 'blueStroke' },
      // Dots
      { tag: 'circle', attrs: { cx: 19, cy: 40, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26, cy: 41, r: 2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 28, cy: 31, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 36, cy: 32, r: 2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 38, cy: 22, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 45, cy: 24, r: 2 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'da-heatmap-visualization',
    index: 6,
    name: 'Heatmap Visualization',
    category: 'Charts & Visuals',
    keywords: ['heatmap', 'matrix', 'intensity', 'density', 'cells'],
    fixSummary:
      'Stripped tiny color-scale digits and constructed a 4×4 duotone intensity heatmap paired with a vertical scale bar.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 14, width: 34, height: 34, rx: 1.5 }, role: 'surface' },
      // Row 1
      { tag: 'rect', attrs: { x: 10, y: 14, width: 8.5, height: 8.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 18.5, y: 14, width: 8.5, height: 8.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 27, y: 14, width: 8.5, height: 8.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 35.5, y: 14, width: 8.5, height: 8.5 }, role: 'headerWash' },
      // Row 2
      { tag: 'rect', attrs: { x: 10, y: 22.5, width: 8.5, height: 8.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 18.5, y: 22.5, width: 8.5, height: 8.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 27, y: 22.5, width: 8.5, height: 8.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 35.5, y: 22.5, width: 8.5, height: 8.5 }, role: 'blueAccent' },
      // Row 3
      { tag: 'rect', attrs: { x: 10, y: 31, width: 8.5, height: 8.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 18.5, y: 31, width: 8.5, height: 8.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 27, y: 31, width: 8.5, height: 8.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 35.5, y: 31, width: 8.5, height: 8.5 }, role: 'mutedSurface' },
      // Row 4
      { tag: 'rect', attrs: { x: 10, y: 39.5, width: 8.5, height: 8.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 18.5, y: 39.5, width: 8.5, height: 8.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 27, y: 39.5, width: 8.5, height: 8.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 35.5, y: 39.5, width: 8.5, height: 8.5 }, role: 'blueSolid' },
      // Legend scale bar right
      { tag: 'rect', attrs: { x: 48, y: 14, width: 5, height: 34, rx: 1.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 48, y: 14, width: 5, height: 11, rx: 1 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'da-geographic-data-mapping',
    index: 7,
    name: 'Geographic Data Mapping',
    category: 'Charts & Visuals',
    keywords: ['geographic', 'map', 'pins', 'spatial', 'regional'],
    fixSummary:
      'Replaced garbled map-card text ("I-MGE/S95%") with clean chamfered KPI bars over a crisp pinned region map.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M11 29 L18 20 L31 23 L41 18 L52 24 L50 38 L42 48 L33 43 L25 49 L14 42 Z' },
        role: 'mutedSurface',
      },
      // Floating telemetry card top-right
      { tag: 'path', attrs: { d: chamferRectPath(29, 11, 23, 19, 4.5, 2, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 33, y1: 17, x2: 46, y2: 17 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 21.5, x2: 44, y2: 21.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 25.5, x2: 41, y2: 25.5 }, role: 'mutedStroke' },
      // Map pins
      { tag: 'path', attrs: { d: 'M21 14 C17.5 14 15 16.5 15 19.8 C15 23.5 21 29 21 29 C21 29 27 23.5 27 19.8 C27 16.5 24.5 14 21 14 Z' }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 21, cy: 19.5, r: 2 }, role: 'inverseSolid' },
      { tag: 'path', attrs: { d: 'M42 30 C39 30 37 32 37 34.8 C37 38 42 42.5 42 42.5 C42 42.5 47 38 47 34.8 C47 32 45 30 42 30 Z' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 42, cy: 34.5, r: 1.6 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'da-real-time-data-dashboard',
    index: 8,
    name: 'Real-Time Data Dashboard',
    category: 'Charts & Visuals',
    keywords: ['real-time', 'dashboard', 'live', 'gauges', 'telemetry'],
    fixSummary:
      'Removed garbled micro-text ("GeaSet/98%/4.10%") and framed dual gauges, sparkline, and live sync badge inside a chamfered 3-dot frame.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Dual mini gauges
      { tag: 'path', attrs: { d: 'M15 32 A6.5 6.5 0 0 1 28 32' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 32, x2: 25, y2: 27.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M32 32 A6.5 6.5 0 0 1 45 32' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38.5, y1: 32, x2: 43, y2: 28 }, role: 'blueStroke' },
      // Trend sparkline bottom-left
      { tag: 'polyline', attrs: { points: '15,46 21,41 26,43 33,37' }, role: 'blueStroke' },
      // Live sync badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(45, 43, 6.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M42 42.5 A3.2 3.2 0 1 1 45 46' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'da-data-comparison',
    index: 9,
    name: 'Data Comparison',
    category: 'Charts & Visuals',
    keywords: ['comparison', 'benchmark', 'ab test', 'bars', 'delta'],
    fixSummary:
      'Stripped tiny "34%" and baseline barcode marks to present crisp A/B bar pairs linked by bidirectional comparison arrows.',
    primitives: [
      { tag: 'line', attrs: { x1: 11, y1: 50, x2: 26, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 50, x2: 53, y2: 50 }, role: 'stroke' },
      // Left bar pair
      { tag: 'rect', attrs: { x: 12, y: 31, width: 5.5, height: 19, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 19.5, y: 24, width: 5.5, height: 26, rx: 1 }, role: 'blueAccent' },
      // Right bar pair
      { tag: 'rect', attrs: { x: 39, y: 22, width: 5.5, height: 28, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 46.5, y: 17, width: 5.5, height: 33, rx: 1 }, role: 'blueSolid' },
      // Comparison arrows between
      { tag: 'line', attrs: { x1: 28, y1: 34, x2: 36, y2: 34 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '30.5,31.5 27.5,34 30.5,36.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 41, x2: 36, y2: 41 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '33.5,38.5 36.5,41 33.5,43.5' }, role: 'stroke' },
      // Trend arc top
      { tag: 'polyline', attrs: { points: '14,22 22,16 33,14' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-kpi-performance-metrics',
    index: 10,
    name: 'KPI Performance Metrics',
    category: 'Business & Growth',
    keywords: ['kpi', 'performance', 'gauge', 'score', 'target'],
    fixSummary:
      'Replaced "98%" raster text inside the KPI gauge with a clean cobalt progress pill and high-performance needle.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 19 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M18 35 A14.5 14.5 0 1 1 46 35' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 33, x2: 41, y2: 23 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 33, r: 3 }, role: 'blueSolid' },
      // Bottom KPI bar
      { tag: 'rect', attrs: { x: 18, y: 42, width: 28, height: 8, rx: 4 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 19.5, y: 43.5, width: 21, height: 5, rx: 2.5 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'da-business-intelligence',
    index: 11,
    name: 'Business Intelligence',
    category: 'Business & Growth',
    keywords: ['business intelligence', 'bi', 'brain', 'insights', 'gear'],
    fixSummary:
      'Paired a neural BI brain and gear mechanism with a magnifying lens inspecting ascending business metrics.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(26, 42, 9, 6.5, 8) }, role: 'mutedSurface' },
      {
        tag: 'path',
        attrs: { d: 'M24 14 C17 14 12.5 19 13.5 25 C11 28 11.5 34 15 36 C16.5 40 20 42 24 42 C28 42 31.5 40 33 36 C36.5 34 37 28 34.5 25 C35.5 19 31 14 24 14 Z' },
        role: 'headerWash',
      },
      { tag: 'line', attrs: { x1: 24, y1: 15, x2: 24, y2: 41 }, role: 'blueStroke' },
      // Magnifying glass & rising bars right
      { tag: 'line', attrs: { x1: 44, y1: 42, x2: 52, y2: 50 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 38, cy: 35, r: 10 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 33, y: 36, width: 2.8, height: 5, rx: 0.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 37, y: 33, width: 2.8, height: 8, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 41, y: 29, width: 2.8, height: 12, rx: 0.5 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '38,19 44,14 51,12' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-executive-analytics-report',
    index: 12,
    name: 'Executive Analytics Report',
    category: 'Business & Growth',
    keywords: ['executive report', 'summary', 'document', 'seal', 'board'],
    fixSummary:
      'Constructed a chamfered executive summary report containing pie/bar widgets and a solid cobalt ribbon seal.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(14, 10, 34, 42, 7, 3.5, 2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 24, cy: 22, r: 5.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M24 16.5 A5.5 5.5 0 0 1 29.5 22 H24 Z' }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 33, y1: 19, x2: 43, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 24, x2: 41, y2: 24 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 19, y: 34, width: 4, height: 8, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 25, y: 31, width: 4, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 31, y: 28, width: 4, height: 14, rx: 0.6 }, role: 'blueAccent' },
      // Seal bottom-right
      { tag: 'polyline', attrs: { points: '42,46 42,54 45.5,51.5 49,54 49,46' }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: octagonBadgePath(45.5, 42, 6.5) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '43,42 44.8,43.8 48.2,40.4' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'da-sales-performance-analysis',
    index: 13,
    name: 'Sales Performance Analysis',
    category: 'Business & Growth',
    keywords: ['sales', 'funnel', 'revenue', 'conversion', 'growth'],
    fixSummary:
      'Replaced "$" text tokens on coins with clean geometric coin medallions feeding a cobalt sales funnel and revenue bars.',
    primitives: [
      { tag: 'circle', attrs: { cx: 27, cy: 15, r: 4.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 36, cy: 18, r: 4.5 }, role: 'blueSolid' },
      { tag: 'polygon', attrs: { points: '19,22 43,22 34,34 34,42 28,44 28,34' }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 16, cy: 43, r: 5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 37, y: 40, width: 4.5, height: 10, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 43, y: 35, width: 4.5, height: 15, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 49, y: 30, width: 4.5, height: 20, rx: 0.8 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 18, y1: 35, x2: 18, y2: 26 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '15.5,28.5 18,26 20.5,28.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-customer-analytics',
    index: 14,
    name: 'Customer Analytics',
    category: 'Business & Growth',
    keywords: ['customer', 'crm', 'segments', 'behavior', 'retention'],
    fixSummary:
      'Symmetrized a central customer profile orb linked to four touchpoint badges along a cobalt orbital ring.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 19 }, role: 'mutedStroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 12 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 29, r: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M25.5 39 C25.5 35.5 28.5 34.5 32 34.5 C35.5 34.5 38.5 35.5 38.5 39' }, role: 'surface' },
      // 4 orbital segment nodes
      { tag: 'circle', attrs: { cx: 16, cy: 16, r: 4.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 48, cy: 16, r: 4.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 4.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48, cy: 48, r: 4.5 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'da-market-research-analytics',
    index: 15,
    name: 'Market Research Analytics',
    category: 'Business & Growth',
    keywords: ['market research', 'survey', 'insights', 'study', 'lens'],
    fixSummary:
      'Replaced "Research" header text with a clean cobalt header rule over a pie chart and bar report inspected by a magnifying glass.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(13, 10, 32, 41, 6, 3, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 18, y: 15, width: 16, height: 3.5, rx: 1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 24, cy: 27, r: 5.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M24 21.5 A5.5 5.5 0 0 1 29.5 27 H24 Z' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 38, width: 4, height: 7, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 24, y: 35, width: 4, height: 10, rx: 0.6 }, role: 'blueAccent' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 46, y1: 45, x2: 53, y2: 52 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 39, r: 9 }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '35,41 38.5,37 41,39.5 45,35' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-financial-data-analysis',
    index: 16,
    name: 'Financial Data Analysis',
    category: 'Business & Growth',
    keywords: ['financial data', 'ledger', 'revenue', 'audit', 'report'],
    fixSummary:
      'Converted "$" coin text to a clean geometric coin ring paired with ascending financial bars on a curled report sheet.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(16, 11, 32, 36, 6, 0, 2) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M13 47 H44 C46.5 47 48 48.5 48 51 H16 C13.5 51 12 49.5 12 47 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 25, cy: 22, r: 5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 25, y1: 19, x2: 25, y2: 25 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 29, y: 35, width: 4, height: 7, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 35, y: 31, width: 4, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 41, y: 27, width: 4, height: 15, rx: 0.6 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 52, y1: 42, x2: 52, y2: 23 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '49,26 52,22.5 55,26' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-inventory-analytics',
    index: 17,
    name: 'Inventory Analytics',
    category: 'Business & Growth',
    keywords: ['inventory', 'stock', 'warehouse', 'crates', 'analytics'],
    fixSummary:
      'Layered stacked inventory cartons in front of a chamfered stock-level trend panel.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(27, 13, 24, 21, 4.5, 2, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 31, y: 23, width: 3.5, height: 7, rx: 0.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 36.5, y: 20, width: 3.5, height: 10, rx: 0.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 42, y: 17, width: 3.5, height: 13, rx: 0.5 }, role: 'blueSolid' },
      // Stacked boxes foreground
      { tag: 'rect', attrs: { x: 17, y: 21, width: 13, height: 13, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 11, y: 34, width: 15, height: 16, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 34, width: 15, height: 16, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 11, y1: 50, x2: 53, y2: 50 }, role: 'stroke' },
    ],
  },
  {
    id: 'da-workforce-analytics',
    index: 18,
    name: 'Workforce Analytics',
    category: 'Business & Growth',
    keywords: ['workforce', 'hr analytics', 'headcount', 'productivity', 'team'],
    fixSummary:
      'Balanced a 3-person workforce cluster above a productivity gear and ascending cobalt bar chart.',
    primitives: [
      { tag: 'circle', attrs: { cx: 21, cy: 19, r: 4 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M14 29 C14 25.5 17 24.5 21 24.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 19, r: 4 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M50 29 C50 25.5 47 24.5 43 24.5' }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 32, cy: 17, r: 5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M24 30 C24 25.5 27.5 24 32 24 C36.5 24 40 25.5 40 30' }, role: 'headerWash' },
      // Gear bottom-left & bars bottom-right
      { tag: 'path', attrs: { d: gearPath(21, 44, 8, 5.5, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 21, cy: 44, r: 2.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 33, y: 45, width: 4.5, height: 6, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 39.5, y: 40, width: 4.5, height: 11, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 46, y: 35, width: 4.5, height: 16, rx: 0.6 }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '34,39 42,33 50,29' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'da-marketing-campaign-analytics',
    index: 19,
    name: 'Marketing Campaign Analytics',
    category: 'Business & Growth',
    keywords: ['marketing', 'campaign', 'megaphone', 'channels', 'reach'],
    fixSummary:
      'Replaced social letter logos ("f") on channel bubbles with clean geometric media, mail, and chat badges radiated from a megaphone.',
    primitives: [
      { tag: 'path', attrs: { d: 'M17 34 L19.5 45 H24.5 L22 34' }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M11 27 H19 L34 19 V40 L19 34 H11 C9.8 34 9 33 9 31.8 V29.2 C9 28 9.8 27 11 27 Z' }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 34, y: 18, width: 3.5, height: 23, rx: 1.5 }, role: 'blueAccent' },
      // Channel nodes
      { tag: 'circle', attrs: { cx: 43, cy: 14, r: 4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 51, cy: 22, r: 4 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 51, cy: 36, r: 4 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 43, cy: 46, r: 4 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 39, y1: 24, x2: 46, y2: 22 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39, y1: 32, x2: 46, y2: 34 }, role: 'stroke' },
    ],
  },
  {
    id: 'da-conversion-funnel-analysis',
    index: 20,
    name: 'Conversion Funnel Analysis',
    category: 'Business & Growth',
    keywords: ['conversion funnel', 'stages', 'drop-off', 'pipeline', 'cohort'],
    fixSummary:
      'Stripped tiny "30%/20%/10%/0%" stage text and styled a 4-tier layered conversion funnel with clean stage indicator ticks.',
    primitives: [
      { tag: 'polygon', attrs: { points: '12,13 44,13 40,21 16,21' }, role: 'blueSolid' },
      { tag: 'polygon', attrs: { points: '16.5,22 39.5,22 36,30 20,30' }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '20.5,31 35.5,31 32,39 24,39' }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '24.5,40 31.5,40 30.5,51 25.5,51' }, role: 'mutedSurface' },
      // Clean stage ticks right
      { tag: 'line', attrs: { x1: 45, y1: 17, x2: 52, y2: 17 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 41, y1: 26, x2: 49, y2: 26 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 37, y1: 35, x2: 46, y2: 35 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 33, y1: 45, x2: 43, y2: 45 }, role: 'mutedStroke' },
    ],
  },
];
