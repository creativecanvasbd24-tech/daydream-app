import { IconDefinition } from '../types/icon';
import { chamferRectPath, octagonBadgePath } from './svgGeometry';

export const WEB_DEV_CODING_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'wd-responsive-web-design',
    index: 1,
    name: 'Responsive Web Design',
    category: 'Frontend & UI',
    keywords: ['responsive', 'desktop', 'mobile', 'viewport', 'breakpoint'],
    fixSummary:
      'Unified desktop monitor and foreground mobile viewport inside a crisp chamfered cobalt duotone hierarchy.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 36, 26, 5, 2.5, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 14, y: 15, width: 22, height: 15, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 28, y1: 37, x2: 28, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 45, x2: 36, y2: 45 }, role: 'stroke' },
      // Foreground tablet/phone device
      { tag: 'path', attrs: { d: chamferRectPath(36, 26, 18, 26, 4, 2, 1.8) }, role: 'surface' },
      { tag: 'rect', attrs: { x: 39.5, y: 31, width: 11, height: 14, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 43, y1: 48.5, x2: 47, y2: 48.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 28.5, r: 0.8 }, role: 'solid' },
    ],
  },
  {
    id: 'wd-html-markup',
    index: 2,
    name: 'HTML Markup',
    category: 'Frontend & UI',
    keywords: ['html', 'markup', 'tags', 'document', 'code'],
    fixSummary:
      'Constructed a chamfered document sheet with crisp geometric </> angle brackets and slash.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(16, 10, 32, 44, 8, 4, 2.2) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '27,27 21.5,32 27,37' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '37,27 42.5,32 37,37' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34.5, y1: 24.5, x2: 29.5, y2: 39.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 45.5, x2: 42, y2: 45.5 }, role: 'mutedStroke' },
    ],
  },
  {
    id: 'wd-css-styling',
    index: 3,
    name: 'CSS Styling',
    category: 'Frontend & UI',
    keywords: ['css', 'styling', 'swatches', 'sliders', 'theme'],
    fixSummary:
      'Balanced a chamfered 3-dot browser window containing swatch tiles and vertical style slider bars.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 44, 38, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 21, x2: 54, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 17, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 17, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 17, r: 0.9 }, role: 'solid' },
      // Top-left hero bar & swatch grid
      { tag: 'rect', attrs: { x: 14, y: 25, width: 22, height: 6, rx: 1.2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 14, y: 34, width: 5.5, height: 5.5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 22.2, y: 34, width: 5.5, height: 5.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 30.5, y: 34, width: 5.5, height: 5.5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 14, y: 42, width: 5.5, height: 5.5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 22.2, y: 42, width: 5.5, height: 5.5, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 30.5, y: 42, width: 5.5, height: 5.5, rx: 1 }, role: 'blueAccent' },
      // Right vertical slider panel
      { tag: 'rect', attrs: { x: 40, y: 25, width: 10, height: 22.5, rx: 1.5 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 45, y1: 28, x2: 45, y2: 44.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 45, cy: 34.5, r: 2.2 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'wd-javascript-development',
    index: 4,
    name: 'JavaScript Development',
    category: 'Frontend & UI',
    keywords: ['javascript', 'js', 'braces', 'runtime', 'reload'],
    fixSummary:
      'Constructed clean geometric curly braces inside a chamfered browser frame paired with a cobalt runtime sync badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 40, 34, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 50, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Geometric curly braces { }
      { tag: 'path', attrs: { d: 'M24.5 26 C22 26 22 28 22 30.5 C22 32 20.5 33 19.5 33 C20.5 33 22 34 22 35.5 C22 38 22 40 24.5 40' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M32.5 26 C35 26 35 28 35 30.5 C35 32 36.5 33 37.5 33 C36.5 33 35 34 35 35.5 C35 38 35 40 32.5 40' }, role: 'blueStroke' },
      // Cobalt octagonal runtime badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(45, 44, 9) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M41.5 43 A4 4 0 0 1 48.5 42.5' }, role: 'inverseStroke' },
      { tag: 'path', attrs: { d: 'M48.5 45 A4 4 0 0 1 41.5 45.5' }, role: 'inverseStroke' },
      { tag: 'polyline', attrs: { points: '46.5,40.5 49,42.5 46.5,43.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'wd-react-component',
    index: 5,
    name: 'React Component',
    category: 'Frontend & UI',
    keywords: ['react', 'component', 'props', 'tree', 'ui'],
    fixSummary:
      'Symmetrized a central chamfered component card linked to four outer prop/hook nodes.',
    primitives: [
      { tag: 'rect', attrs: { x: 14, y: 14, width: 36, height: 36, rx: 7 }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: chamferRectPath(21, 21, 22, 22, 4, 2.5, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 21, y1: 26.5, x2: 43, y2: 26.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 24, cy: 23.8, r: 0.7 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 23.8, r: 0.7 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 25.5, y: 30, width: 13, height: 9, rx: 1.5 }, role: 'blueAccent' },
      // 4 cardinal node squares
      { tag: 'rect', attrs: { x: 29.5, y: 11.5, width: 5, height: 5, rx: 1 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 29.5, y: 47.5, width: 5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 11.5, y: 29.5, width: 5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 47.5, y: 29.5, width: 5, height: 5, rx: 1 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'wd-web-ui-components',
    index: 6,
    name: 'Web UI Components',
    category: 'Frontend & UI',
    keywords: ['ui components', 'widgets', 'cards', 'controls', 'design system'],
    fixSummary:
      'Organized multi-widget UI controls—toggle pill, interactive card, and media preview—into a balanced 64×64 grid.',
    primitives: [
      // Top-left slider & toggle button
      { tag: 'rect', attrs: { x: 10, y: 12, width: 22, height: 7, rx: 3.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 14, cy: 15.5, r: 2 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 10, y: 23, width: 22, height: 9, rx: 2 }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '25,26 25,33.5 27.5,31.5 30,32.5' }, role: 'solid' },
      { tag: 'rect', attrs: { x: 10, y: 36, width: 22, height: 6.5, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 10, y: 46, width: 22, height: 6.5, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 14, cy: 49.2, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 49.2, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 49.2, r: 0.9 }, role: 'solid' },
      // Right stacked cards
      { tag: 'path', attrs: { d: chamferRectPath(36, 12, 18, 16, 4, 0, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 39.5, y1: 18, x2: 50.5, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39.5, y1: 22.5, x2: 48, y2: 22.5 }, role: 'stroke' },
      { tag: 'path', attrs: { d: chamferRectPath(36, 32, 18, 20.5, 4, 2, 1.8) }, role: 'surface' },
      { tag: 'polyline', attrs: { points: '38,49 42.5,43.5 46.5,46.5 50,42 52,49' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 47.5, cy: 37.5, r: 1.8 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'wd-css-grid-layout',
    index: 7,
    name: 'CSS Grid Layout',
    category: 'Frontend & UI',
    keywords: ['css grid', 'bento', 'columns', 'layout', 'blocks'],
    fixSummary:
      'Aligned a 3-column bento CSS grid with alternating slate and cobalt layout cells.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 12, width: 12, height: 22, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 11, y: 38, width: 12, height: 14, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 14, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 26, y: 30, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 26, y: 44, width: 12, height: 8, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 41, y: 12, width: 12, height: 10, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 41, y: 26, width: 12, height: 26, rx: 2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'wd-flexbox-layout',
    index: 8,
    name: 'Flexbox Layout',
    category: 'Frontend & UI',
    keywords: ['flexbox', 'flex wrap', 'rows', 'alignment', 'layout'],
    fixSummary:
      'Balanced three flex-wrapped rows of rounded containers with crisp cobalt highlight emphasis.',
    primitives: [
      // Row 1 (2 items)
      { tag: 'rect', attrs: { x: 11, y: 13, width: 23, height: 11, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 37, y: 13, width: 16, height: 11, rx: 2 }, role: 'blueAccent' },
      // Row 2 (3 items)
      { tag: 'rect', attrs: { x: 11, y: 27, width: 13, height: 11, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 27, y: 27, width: 12, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 42, y: 27, width: 11, height: 11, rx: 2 }, role: 'mutedSurface' },
      // Row 3 (2 items)
      { tag: 'rect', attrs: { x: 11, y: 41, width: 17, height: 11, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 41, width: 22, height: 11, rx: 2 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'wd-flexbox-component',
    index: 9,
    name: 'Flexbox Component',
    category: 'Frontend & UI',
    keywords: ['flex component', 'card layout', 'browser', 'wireframe', 'sections'],
    fixSummary:
      'Framed a two-row responsive card grid inside a chamfered 3-dot browser window.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Top flex pair
      { tag: 'rect', attrs: { x: 14, y: 24, width: 16, height: 11, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 34, y1: 26, x2: 49, y2: 26 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 30, x2: 47, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 34, x2: 44, y2: 34 }, role: 'mutedStroke' },
      // Bottom flex pair
      { tag: 'line', attrs: { x1: 14, y1: 40, x2: 29, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 44, x2: 27, y2: 44 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 48, x2: 24, y2: 48 }, role: 'mutedStroke' },
      { tag: 'rect', attrs: { x: 34, y: 38.5, width: 15, height: 10.5, rx: 1.5 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'wd-hero-media-layout',
    index: 10,
    name: 'Hero Media Layout',
    category: 'Frontend & UI',
    keywords: ['hero banner', 'media', 'image', 'landing page', 'showcase'],
    fixSummary:
      'Disambiguated duplicate "Website Navigation" label into a crisp mountain hero banner inside a chamfered 3-dot viewport.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Hero image canvas
      { tag: 'rect', attrs: { x: 14, y: 24, width: 36, height: 19, rx: 1.5 }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '15,42.5 24,31 32,38.5 39,33 49,42.5' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 36, cy: 28.5, r: 2 }, role: 'blueSolid' },
      // Bottom toolbar line + search lens
      { tag: 'line', attrs: { x1: 14, y1: 47.5, x2: 39, y2: 47.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 47, r: 2.3 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 47.8, y1: 48.8, x2: 49.8, y2: 50.8 }, role: 'stroke' },
    ],
  },
  {
    id: 'wd-website-navigation',
    index: 11,
    name: 'Website Navigation',
    category: 'Navigation, APIs & Data',
    keywords: ['navigation', 'search bar', 'address bar', 'cursor', 'url'],
    fixSummary:
      'Constructed a chamfered browser frame highlighting an interactive search/address bar with cobalt pointer cursor.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Search bar
      { tag: 'rect', attrs: { x: 15, y: 29, width: 34, height: 9, rx: 4.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 20, y1: 33.5, x2: 33, y2: 33.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 43, cy: 33.5, r: 2.3 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 44.7, y1: 35.2, x2: 46.5, y2: 37 }, role: 'stroke' },
      // Pointer cursor
      { tag: 'polygon', attrs: { points: '34,35 34,47 37.5,43.5 41.5,45.5' }, role: 'blueSolid' },
    ],
  },
  {
    id: 'wd-interactive-web-interface',
    index: 12,
    name: 'Interactive Web Interface',
    category: 'Frontend & UI',
    keywords: ['interactive', 'click', 'button', 'cursor', 'gesture'],
    fixSummary:
      'Sharpened an interactive pill control pressed by a clean geometric pointer hand with radial tap sparks.',
    primitives: [
      { tag: 'rect', attrs: { x: 10, y: 17, width: 38, height: 14, rx: 7 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 29, cy: 24, r: 3.5 }, role: 'blueAccent' },
      // Tap bursts
      { tag: 'line', attrs: { x1: 29, y1: 12, x2: 29, y2: 15 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21.5, y1: 15.5, x2: 24, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 36.5, y1: 15.5, x2: 34, y2: 18 }, role: 'blueStroke' },
      // Pointer hand
      {
        tag: 'path',
        attrs: { d: 'M27 25 V40 L23.5 36.5 C22 35 19.5 36.5 21 39 L27.5 49 H41 L43 36 C43.3 34 40 33.5 39.5 35 V33 C39.5 31.5 36.5 31.5 36 33 V31 C36 29.5 33 29.5 32.5 31 V25 C32.5 23 27 23 27 25 Z' },
        role: 'surface',
      },
    ],
  },
  {
    id: 'wd-server-side-development',
    index: 13,
    name: 'Server-Side Development',
    category: 'Navigation, APIs & Data',
    keywords: ['backend', 'server-side', 'script', 'rack', 'runtime'],
    fixSummary:
      'Layered a chamfered backend script document directly into stacked hardware server blades.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 10, 26, 34, 5.5, 2.5, 1.8) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '17,17 15,19 17,21' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 21, y1: 19, x2: 32, y2: 19 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 16, y1: 24.5, x2: 30, y2: 24.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 16, y1: 29.5, x2: 27, y2: 29.5 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17,34 15,36 17,38' }, role: 'blueStroke' },
      // Server rack stack right
      { tag: 'rect', attrs: { x: 31, y: 27, width: 22, height: 8, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 31, y: 36.5, width: 22, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 31, y: 46, width: 22, height: 8, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 48, cy: 31, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 48, cy: 40.5, r: 1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 48, cy: 50, r: 1 }, role: 'solid' },
    ],
  },
  {
    id: 'wd-api-development',
    index: 14,
    name: 'API Development',
    category: 'Navigation, APIs & Data',
    keywords: ['api', 'endpoints', 'gateway', 'cycle', 'integration'],
    fixSummary:
      'Replaced center "API" raster text with a cobalt hexagonal gateway node connecting 4 endpoint modules in a clockwise request cycle.',
    primitives: [
      { tag: 'rect', attrs: { x: 12, y: 12, width: 13, height: 11, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 39, y: 12, width: 13, height: 11, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 39, y: 41, width: 13, height: 11, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 12, y: 41, width: 13, height: 11, rx: 2 }, role: 'mutedSurface' },
      // Connecting cycle arrows
      { tag: 'line', attrs: { x1: 27, y1: 17.5, x2: 37, y2: 17.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '34.5,15 37.5,17.5 34.5,20' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 45.5, y1: 25, x2: 45.5, y2: 39 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '43,36.5 45.5,39.5 48,36.5' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 46.5, x2: 27, y2: 46.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29.5,44 26.5,46.5 29.5,49' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18.5, y1: 39, x2: 18.5, y2: 25 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '16,27.5 18.5,24.5 21,27.5' }, role: 'stroke' },
      // Central cobalt gateway emblem
      { tag: 'path', attrs: { d: octagonBadgePath(32, 32, 6) }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.2 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'wd-rest-api',
    index: 15,
    name: 'REST API',
    category: 'Navigation, APIs & Data',
    keywords: ['rest', 'json', 'request', 'response', 'http'],
    fixSummary:
      'Constructed clean request and JSON payload documents linked by bidirectional REST transfer arrows.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 10, 21, 25, 5, 2, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 27, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 23, x2: 25, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 28, x2: 22, y2: 28 }, role: 'stroke' },
      // Response payload doc bottom-right
      { tag: 'path', attrs: { d: chamferRectPath(32, 29, 21, 25, 5, 2, 1.8) }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M37.5 36.5 C36 36.5 36 38 36 40 C36 41 35 41.5 34.5 41.5 C35 41.5 36 42 36 43 C36 45 36 46.5 37.5 46.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M47.5 36.5 C49 36.5 49 38 49 40 C49 41 50 41.5 50.5 41.5 C50 41.5 49 42 49 43 C49 45 49 46.5 47.5 46.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 42.5, cy: 41.5, r: 1.4 }, role: 'blueSolid' },
      // Request/response arrows
      { tag: 'path', attrs: { d: 'M34 18 H44 V26' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,24 44,26.5 46.5,24' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M30 46 H20 V38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17.5,40 20,37.5 22.5,40' }, role: 'stroke' },
    ],
  },
  {
    id: 'wd-graphql-query',
    index: 16,
    name: 'GraphQL Query',
    category: 'Navigation, APIs & Data',
    keywords: ['graphql', 'query', 'nested', 'fields', 'payload'],
    fixSummary:
      'Constructed clean nested field query braces flowing between paired chamfered GraphQL documents.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 10, 21, 25, 5, 2, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 15, y1: 18, x2: 24, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18, y1: 23, x2: 27, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 28, x2: 25, y2: 28 }, role: 'stroke' },
      { tag: 'path', attrs: { d: chamferRectPath(32, 29, 21, 25, 5, 2, 1.8) }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 37, y1: 37, x2: 47, y2: 37 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 42, x2: 48, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 37, y1: 47, x2: 45, y2: 47 }, role: 'blueStroke' },
      // Arrows
      { tag: 'path', attrs: { d: 'M34 18 H44 V26' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41.5,24 44,26.5 46.5,24' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M30 46 H20 V38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '17.5,40 20,37.5 22.5,40' }, role: 'stroke' },
    ],
  },
  {
    id: 'wd-graphql-schema-graph',
    index: 17,
    name: 'GraphQL Schema Graph',
    category: 'Navigation, APIs & Data',
    keywords: ['graphql schema', 'graph', 'nodes', 'relations', 'resolver'],
    fixSummary:
      'Disambiguated duplicate "GraphQL Query" label into a query document connected to a branching cobalt schema node graph.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 19, 28, 4.5, 2, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 24, y2: 22 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 16, y1: 27, x2: 25, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 32, x2: 22, y2: 32 }, role: 'stroke' },
      // Graph edges
      { tag: 'line', attrs: { x1: 29, y1: 28, x2: 36, y2: 28 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 28, x2: 48, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 28, x2: 48, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 38, y1: 28, x2: 45, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 45, y1: 42, x2: 52, y2: 48 }, role: 'stroke' },
      // Nodes
      { tag: 'circle', attrs: { cx: 38, cy: 28, r: 3.4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 49, cy: 17, r: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 30, r: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 45, cy: 42, r: 3 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 52, cy: 49, r: 2.5 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'wd-database-management',
    index: 18,
    name: 'Database Management',
    category: 'Navigation, APIs & Data',
    keywords: ['database', 'storage', 'cylinders', 'sql', 'cluster'],
    fixSummary:
      'Constructed clean dual isometric cylindrical database drums with cobalt primary node accent.',
    primitives: [
      // Back main database drum
      { tag: 'path', attrs: { d: 'M13 18 V44 C13 47.5 21 50 29 50 C37 50 45 47.5 45 44 V18 Z' }, role: 'mutedSurface' },
      { tag: 'ellipse', attrs: { cx: 29, cy: 18, rx: 16, ry: 5.5 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M13 27 C13 30.5 21 33 29 33 C37 33 45 30.5 45 27' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M13 36 C13 39.5 21 42 29 42 C37 42 45 39.5 45 36' }, role: 'stroke' },
      // Foreground replica cylinder right
      { tag: 'path', attrs: { d: 'M34 31 V49 C34 51.5 39 53 44 53 C49 53 54 51.5 54 49 V31 Z' }, role: 'blueAccent' },
      { tag: 'ellipse', attrs: { cx: 44, cy: 31, rx: 10, ry: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M34 40 C34 42.5 39 44 44 44 C49 44 54 42.5 54 40' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'wd-sql-query',
    index: 19,
    name: 'SQL Query',
    category: 'Navigation, APIs & Data',
    keywords: ['sql', 'query', 'table', 'rows', 'results'],
    fixSummary:
      'Framed a SQL query header and structured results table cleanly inside a chamfered 3-dot viewport.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Query snippet left
      { tag: 'line', attrs: { x1: 14, y1: 25, x2: 27, y2: 25 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 29, x2: 23, y2: 29 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 35, x2: 19, y2: 35 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 39, x2: 19, y2: 39 }, role: 'mutedStroke' },
      // Result table right
      { tag: 'rect', attrs: { x: 23, y: 31, width: 27, height: 17, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 23, y: 31, width: 27, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 23, y1: 39.5, x2: 50, y2: 39.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 23, y1: 43.8, x2: 50, y2: 43.8 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 34, y1: 31, x2: 34, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'wd-database-table-grid',
    index: 20,
    name: 'Database Table Grid',
    category: 'Navigation, APIs & Data',
    keywords: ['database table', 'spreadsheet', 'schema', 'columns', 'records'],
    fixSummary:
      'Disambiguated duplicate "Cloud Database" label into a structured multi-column database table browser.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 15, y1: 25, x2: 33, y2: 25 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 14, y: 30, width: 36, height: 18, rx: 1.5 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 14, y: 30, width: 36, height: 4.5, rx: 1 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 14, y1: 39, x2: 50, y2: 39 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 14, y1: 43.5, x2: 50, y2: 43.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 30, x2: 26, y2: 48 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 30, x2: 38, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'wd-cloud-database',
    index: 21,
    name: 'Cloud Database',
    category: 'Navigation, APIs & Data',
    keywords: ['cloud database', 'sync', 'upload', 'managed db', 'cloud'],
    fixSummary:
      'Paired a crisp cloud sync envelope with an upward cobalt upload arrow and stacked cylindrical database.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M18 37 H16 C12 37 9.5 34 9.5 30.5 C9.5 27.2 11.8 24.5 15 24 C16.2 17.5 21.5 13 28.5 13 C35 13 40 17 41.5 22.5 C46 22.8 50.5 26 50.5 30.5 C50.5 34.5 47.5 37 44 37 H42' },
        role: 'headerWash',
      },
      // Database drum
      { tag: 'path', attrs: { d: 'M21 32 V49 C21 51.8 26 53.5 32 53.5 C38 53.5 43 51.8 43 49 V32 Z' }, role: 'mutedSurface' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 11, ry: 3.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M21 40.5 C21 43.3 26 45 32 45 C38 45 43 43.3 43 40.5' }, role: 'stroke' },
      // Upload arrow into cloud
      { tag: 'line', attrs: { x1: 32, y1: 28, x2: 32, y2: 18 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '28,22 32,18 36,22' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'wd-authentication-system',
    index: 22,
    name: 'Authentication System',
    category: 'Security & Analytics',
    keywords: ['authentication', 'login', 'password', 'verified', 'credentials'],
    fixSummary:
      'Framed login credential fields inside a chamfered auth card with a solid cobalt octagonal verified badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(12, 10, 38, 44, 6, 3.5, 2.2) }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 31, cy: 19.5, r: 4 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M24.5 26.5 C24.5 24 27.5 23 31 23 C34.5 23 37.5 24 37.5 26.5' }, role: 'stroke' },
      // Username & password bars
      { tag: 'rect', attrs: { x: 17, y: 30, width: 28, height: 6.5, rx: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 21, cy: 33.2, r: 1 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 24.5, y1: 33.2, x2: 36, y2: 33.2 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 17, y: 39.5, width: 28, height: 6.5, rx: 3.2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 21, cy: 42.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 25, cy: 42.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 29, cy: 42.8, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 33, cy: 42.8, r: 1 }, role: 'solid' },
      // Cobalt octagonal verified badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 46, 8) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '42.5,46 45,48.5 49.5,43.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'wd-user-authorization',
    index: 23,
    name: 'User Authorization',
    category: 'Security & Analytics',
    keywords: ['authorization', 'permissions', 'rbac', 'lock', 'access'],
    fixSummary:
      'Constructed a clean user identity emblem paired with permission rows and a cobalt security padlock.',
    primitives: [
      { tag: 'circle', attrs: { cx: 28, cy: 19, r: 5 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M18 32 C18 27 22.5 25.5 28 25.5 C33.5 25.5 38 27 38 32' }, role: 'surface' },
      // Credential permission bars
      { tag: 'rect', attrs: { x: 11, y: 35, width: 24, height: 7, rx: 2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 16, y1: 38.5, x2: 29, y2: 38.5 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 11, y: 44.5, width: 24, height: 7, rx: 2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 16, cy: 48, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 20, cy: 48, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 24, cy: 48, r: 1 }, role: 'solid' },
      // Padlock right
      { tag: 'path', attrs: { d: 'M40.5 34 V29.5 C40.5 26.5 48.5 26.5 48.5 29.5 V34' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 37, y: 34, width: 15, height: 16, rx: 2.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 44.5, cy: 41.5, r: 1.8 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 44.5, y1: 43.3, x2: 44.5, y2: 46 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'wd-web-server-architecture',
    index: 24,
    name: 'Web Server Architecture',
    category: 'Cloud, DevOps & Hosting',
    keywords: ['server architecture', 'topology', 'load balancer', 'nodes', 'rack'],
    fixSummary:
      'Balanced a symmetric top-to-bottom load-balanced server topology with central cobalt router hub.',
    primitives: [
      // Topology bus lines
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 36 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 46, y2: 36 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 36, x2: 18, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 46, y1: 36, x2: 46, y2: 40 }, role: 'stroke' },
      // Top server rack
      { tag: 'rect', attrs: { x: 23, y: 11, width: 18, height: 13, rx: 1.8 }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 26, y1: 15.5, x2: 34, y2: 15.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 19.5, x2: 34, y2: 19.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 37.5, cy: 17.5, r: 1 }, role: 'blueSolid' },
      // Central hub node
      { tag: 'circle', attrs: { cx: 32, cy: 36, r: 3.5 }, role: 'blueSolid' },
      // Left & right server nodes
      { tag: 'rect', attrs: { x: 11, y: 40, width: 14, height: 13, rx: 1.8 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 14, y1: 44.5, x2: 20, y2: 44.5 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 49, r: 1 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 39, y: 40, width: 14, height: 13, rx: 1.8 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 42, y1: 44.5, x2: 48, y2: 44.5 }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 46, cy: 49, r: 1 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'wd-code-editor',
    index: 25,
    name: 'Code Editor',
    category: 'Code, Git & Testing',
    keywords: ['code editor', 'ide', 'syntax', 'cursor', 'workspace'],
    fixSummary:
      'Replaced tiny 1–9 line-number numerals with a crisp gutter track and cobalt syntax-highlighted lines inside a chamfered IDE.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 12, 44, 40, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16, r: 0.9 }, role: 'solid' },
      // Gutter sidebar
      { tag: 'rect', attrs: { x: 10, y: 20, width: 8, height: 32 }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 14, y1: 25, x2: 14, y2: 47 }, role: 'mutedStroke' },
      // Code lines & I-beam cursor
      { tag: 'polyline', attrs: { points: '24,25 22,27 24,29' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 27, y1: 27, x2: 42, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 25, y1: 33, x2: 45, y2: 33 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 25, y1: 39, x2: 37, y2: 39 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,43 24,45 22,47' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 42, y1: 38, x2: 42, y2: 46 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 38, x2: 44, y2: 38 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 40, y1: 46, x2: 44, y2: 46 }, role: 'blueStroke' },
    ],
  },
];
