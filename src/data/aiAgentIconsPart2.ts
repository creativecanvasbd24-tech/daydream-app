import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, isoCubeFaces, octagonBadgePath, sparklePath } from './svgGeometry';

export const AI_AGENT_ICONS_PART_2: IconDefinition[] = [
  {
    id: 'aa-workflow-monitoring',
    index: 22,
    name: 'Workflow Monitoring',
    category: 'Data, RAG & Compute',
    keywords: ['workflow monitoring', 'observability', 'telemetry', 'dashboard', 'metrics'],
    fixSummary:
      'Framed inside a chamfered 3-dot telemetry dashboard with cobalt donut gauge and rising bar metrics.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 44, 38, 6, 3.5, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 54, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 21, cy: 16.5, r: 0.9 }, role: 'solid' },
      // Donut gauge left
      { tag: 'circle', attrs: { cx: 21, cy: 31, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M21 24.5 A6.5 6.5 0 1 1 15 33.5' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 21, cy: 31, r: 2.5 }, role: 'blueAccent' },
      // Status rows bottom-left
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 28, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 46, x2: 25, y2: 46 }, role: 'blueStroke' },
      // Vertical bars right
      { tag: 'rect', attrs: { x: 34, y: 39, width: 3.5, height: 8, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 39.5, y: 35, width: 3.5, height: 12, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 45, y: 31, width: 3.5, height: 16, rx: 0.6 }, role: 'blueAccent' },
    ],
  },
  {
    id: 'aa-ai-api-integration',
    index: 23,
    name: 'AI API Integration',
    category: 'Data, RAG & Compute',
    keywords: ['ai api', 'endpoints', 'brain', 'sdk', 'webhooks'],
    fixSummary:
      'Constructed a central cobalt neural core radiating six crisp symmetric API endpoint pins.',
    primitives: [
      { tag: 'polyline', attrs: { points: '23,26 17,20 12,20' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 32, x2: 12, y2: 32 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '23,38 17,44 12,44' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,26 47,20 52,20' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 32, x2: 52, y2: 32 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '41,38 47,44 52,44' }, role: 'stroke' },
      // Endpoint nodes
      { tag: 'circle', attrs: { cx: 11, cy: 20, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 11, cy: 32, r: 2.4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 11, cy: 44, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 53, cy: 20, r: 2.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 53, cy: 32, r: 2.4 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 53, cy: 44, r: 2.2 }, role: 'surface' },
      // Central neural brain
      {
        tag: 'path',
        attrs: { d: 'M32 20 C26 20 22.5 24 23.5 29.5 C21.5 32 22 36.5 25 38 C26.5 41.5 29.5 43 32 43 C34.5 43 37.5 41.5 39 38 C42 36.5 42.5 32 40.5 29.5 C41.5 24 38 20 32 20 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 32, y1: 21, x2: 32, y2: 42 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-tool-calling',
    index: 24,
    name: 'AI Tool Calling',
    category: 'Agents & Assistants',
    keywords: ['tool calling', 'function calling', 'agent', 'wrench', 'actions'],
    fixSummary:
      'Paired a crisp robot agent with a solid cobalt octagonal tool-calling badge.',
    primitives: [
      { tag: 'line', attrs: { x1: 23, y1: 12, x2: 23, y2: 16 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 11, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 14, y: 16, width: 18, height: 13, rx: 4 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M12 37 C12 32.5 16 31 23 31 C30 31 34 32.5 34 37 V51 H12 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 41, r: 3.2 }, role: 'blueAccent' },
      // Solid cobalt octagonal tool badge top-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 22, 9) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 42.5, y1: 25.5, x2: 49.5, y2: 18.5 }, role: 'inverseStroke' },
      { tag: 'line', attrs: { x1: 42.5, y1: 18.5, x2: 49.5, y2: 25.5 }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'aa-ai-knowledge-base',
    index: 25,
    name: 'AI Knowledge Base',
    category: 'Data, RAG & Compute',
    keywords: ['knowledge base', 'documents', 'search', 'embeddings', 'library'],
    fixSummary:
      'Framed stacked chamfered knowledge sheets inspected by a cobalt magnifying glass.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(19, 10, 26, 36, 5, 0, 1.8) }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: chamferRectPath(14, 14, 27, 36, 5, 3, 1.8) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 19, y1: 22, x2: 34, y2: 22 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 19, y1: 27.5, x2: 35, y2: 27.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 33, x2: 31, y2: 33 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 38.5, x2: 28, y2: 38.5 }, role: 'stroke' },
      // Magnifying glass bottom-right
      { tag: 'line', attrs: { x1: 47, y1: 46, x2: 54, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41, cy: 40, r: 9 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 41, cy: 40, r: 4.5 }, role: 'surface' },
    ],
  },
  {
    id: 'aa-rag',
    index: 26,
    name: 'Retrieval-Augmented Generation (RAG)',
    category: 'Data, RAG & Compute',
    keywords: ['rag', 'retrieval', 'vector cube', 'chip', 'generation'],
    fixSummary:
      'Replaced raster "AI" chip label with a pure geometric spark core receiving vector document cubes through a cobalt retrieval loop.',
    primitives: [
      // Source doc + vector cube left
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 19, 25, 4.5, 2.5, 1.5) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: isoCubeFaces(20, 26, 6.5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(20, 26, 6.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(20, 26, 6.5).right }, role: 'mutedSurface' },
      // Transfer arrow
      { tag: 'line', attrs: { x1: 29, y1: 28, x2: 36, y2: 28 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '33.5,25.5 36.5,28 33.5,30.5' }, role: 'blueStroke' },
      // AI processor chip right
      { tag: 'rect', attrs: { x: 38, y: 20, width: 14, height: 16, rx: 2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(45, 28, 3.8) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 42, y1: 16.5, x2: 42, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 16.5, x2: 48, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 42, y1: 36, x2: 42, y2: 39.5 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 48, y1: 36, x2: 48, y2: 39.5 }, role: 'stroke' },
      // Feedback loop bottom
      { tag: 'path', attrs: { d: 'M45 43 V49 H20 V42' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '17.5,44.5 20,41.5 22.5,44.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-data-processing',
    index: 27,
    name: 'AI Data Processing',
    category: 'Data, RAG & Compute',
    keywords: ['data processing', 'etl', 'chip', 'cubes', 'compute'],
    fixSummary:
      'Symmetrized four isometric data blocks feeding a central cobalt AI processor core.',
    primitives: [
      { tag: 'path', attrs: { d: isoCubeFaces(16, 20, 5.5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 20, 5.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 20, 5.5).right }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 20, 5.5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 20, 5.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 20, 5.5).right }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 44, 5.5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 44, 5.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(16, 44, 5.5).right }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 44, 5.5).top }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 44, 5.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(48, 44, 5.5).right }, role: 'mutedSurface' },
      // Central processor
      { tag: 'rect', attrs: { x: 25, y: 25, width: 14, height: 14, rx: 2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(32, 32, 3.8) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 22 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 42, x2: 32, y2: 52 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-intelligent-document-processing',
    index: 28,
    name: 'Intelligent Document Processing',
    category: 'Data, RAG & Compute',
    keywords: ['idp', 'ocr', 'scanner', 'document', 'extraction'],
    fixSummary:
      'Constructed a sleek flatbed OCR scanner with cobalt scan bar ingesting a chamfered document sheet.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(20, 11, 24, 21, 5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 24, y1: 18, x2: 38, y2: 18 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24, y1: 23, x2: 40, y2: 23 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 28, x2: 35, y2: 28 }, role: 'stroke' },
      // Scanner bed + body
      { tag: 'polygon', attrs: { points: '16,32 48,32 53,42 11,42' }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 11, y: 42, width: 42, height: 9, rx: 2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 45, cy: 46.5, r: 1.3 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 17, y1: 46.5, x2: 28, y2: 46.5 }, role: 'stroke' },
    ],
  },
  {
    id: 'aa-ai-web-research',
    index: 29,
    name: 'AI Web Research',
    category: 'Data, RAG & Compute',
    keywords: ['web research', 'search', 'browser', 'crawling', 'lens'],
    fixSummary:
      'Framed inside a chamfered 3-dot search browser inspected by a cobalt magnifying lens.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 39, 34, 5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 20, x2: 49, y2: 20 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 16.5, r: 0.9 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 15, y: 24, width: 28, height: 5.5, rx: 1.2 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 15, y1: 35, x2: 30, y2: 35 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 40, x2: 28, y2: 40 }, role: 'stroke' },
      // Search lens bottom-right
      { tag: 'line', attrs: { x1: 47, y1: 46, x2: 54, y2: 53 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 41, cy: 40, r: 8.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 37, y1: 39, x2: 45, y2: 39 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 37, y1: 42, x2: 43, y2: 42 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-code-generation',
    index: 30,
    name: 'AI Code Generation',
    category: 'Data, RAG & Compute',
    keywords: ['code generation', 'copilot', 'ide', 'brain', 'programming'],
    fixSummary:
      'Built on a chamfered 3-dot code editor window paired with an overlapping cobalt neural brain core.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 34, 35, 5, 3, 2) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 10, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 14, cy: 17.5, r: 0.9 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 17.5, cy: 17.5, r: 0.9 }, role: 'solid' },
      { tag: 'line', attrs: { x1: 15, y1: 27, x2: 29, y2: 27 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18, y1: 32, x2: 32, y2: 32 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 18, y1: 37, x2: 30, y2: 37 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 42, x2: 27, y2: 42 }, role: 'stroke' },
      // Overlapping neural brain right
      {
        tag: 'path',
        attrs: { d: 'M43 22 C37.5 22 34.5 26 35.5 31 C33.5 33.5 34 38 37 39.5 C38.5 43 41.5 44.5 44 44.5 C46.5 44.5 49.5 43 51 39.5 C54 38 54.5 33.5 52.5 31 C53.5 26 49.5 22 43 22 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 44, y1: 23, x2: 44, y2: 43.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-model-orchestration',
    index: 31,
    name: 'AI Model Orchestration',
    category: 'Workflows & Orchestration',
    keywords: ['model orchestration', 'routing', 'llm router', 'nodes', 'pipeline'],
    fixSummary:
      'Replaced 5 raster "AI" text blocks with crisp geometric spark/node tiles orchestrated around a central cobalt hub.',
    primitives: [
      // Orchestration routing lines
      { tag: 'polyline', attrs: { points: '22,16 32,16 32,26' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '42,16 32,16' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,48 32,48 32,38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '42,48 32,48' }, role: 'blueStroke' },
      // 4 corner model tiles
      { tag: 'rect', attrs: { x: 11, y: 11, width: 11, height: 10, rx: 1.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 42, y: 11, width: 11, height: 10, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 11, y: 43, width: 11, height: 10, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 42, y: 43, width: 11, height: 10, rx: 1.5 }, role: 'headerWash' },
      // Center orchestrator tile
      { tag: 'rect', attrs: { x: 25, y: 26, width: 14, height: 12, rx: 2 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(32, 32, 3.6) }, role: 'blueSolid' },
    ],
  },
  {
    id: 'aa-real-time-ai-processing',
    index: 32,
    name: 'Real-Time AI Processing',
    category: 'Data, RAG & Compute',
    keywords: ['real-time', 'cpu', 'inference', 'latency', 'streaming'],
    fixSummary:
      'Replaced raster "CPU" label with a crisp vector processor core flanked by real-time cobalt signal arcs.',
    primitives: [
      // Chip pins
      { tag: 'line', attrs: { x1: 26, y1: 15, x2: 26, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 15, x2: 38, y2: 20 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 26, y1: 44, x2: 26, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 44, x2: 32, y2: 49 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 38, y1: 44, x2: 38, y2: 49 }, role: 'stroke' },
      // Chip housing + core
      { tag: 'rect', attrs: { x: 20, y: 20, width: 24, height: 24, rx: 3 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 25, y: 25, width: 14, height: 14, rx: 1.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(32, 32, 3.8) }, role: 'blueSolid' },
      // Real-time pulse arcs left & right
      { tag: 'path', attrs: { d: 'M15 26 A8 8 0 0 0 15 38' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M11 23 A12 12 0 0 0 11 41' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M49 26 A8 8 0 0 1 49 38' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M53 23 A12 12 0 0 1 53 41' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-autonomous-business-operations',
    index: 33,
    name: 'Autonomous Business Operations',
    category: 'Enterprise & Security',
    keywords: ['business operations', 'enterprise', 'automation', 'buildings', 'ai'],
    fixSummary:
      'Constructed clean enterprise towers connected overhead by an automated cobalt AI arch.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 29 V17 H26' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M49 29 V17 H38' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 26, y: 12, width: 12, height: 9, rx: 1.8 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: sparklePath(32, 16.5, 2.8) }, role: 'blueSolid' },
      // Left, center, right enterprise towers
      { tag: 'rect', attrs: { x: 10, y: 31, width: 11, height: 20, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 24, y: 25, width: 16, height: 26, rx: 1.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 43, y: 31, width: 11, height: 20, rx: 1 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 29.5, y: 42, width: 5, height: 9, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 28, y1: 31, x2: 36, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 36, x2: 36, y2: 36 }, role: 'stroke' },
    ],
  },
  {
    id: 'aa-ai-customer-support',
    index: 34,
    name: 'AI Customer Support',
    category: 'Agents & Assistants',
    keywords: ['customer support', 'helpdesk', 'headset', 'chatbot', 'service'],
    fixSummary:
      'Symmetrized sleek agent headset earcups around a chamfered cobalt chat bubble with three typing dots.',
    primitives: [
      { tag: 'path', attrs: { d: 'M15 30 C15 18 49 18 49 30' }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 12, y: 27, width: 5, height: 11, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 47, y: 27, width: 5, height: 11, rx: 2 }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: 'M49 38 C49 45 43 48 36 48' }, role: 'blueStroke' },
      // Central chamfered chat bubble
      { tag: 'path', attrs: { d: chamferRectPath(21, 24, 22, 16, 4, 0, 2) }, role: 'blueAccent' },
      { tag: 'polygon', attrs: { points: '25,40 23,44.5 29,40' }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 27.5, cy: 32, r: 1.3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 1.3 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 36.5, cy: 32, r: 1.3 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'aa-automated-email-management',
    index: 35,
    name: 'Automated Email Management',
    category: 'Enterprise & Security',
    keywords: ['email automation', 'inbox', 'triage', 'envelope', 'filter'],
    fixSummary:
      'Unified an open chamfered email envelope with bidirectional triage arrows and a solid cobalt octagonal filter badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(19, 11, 22, 19, 4, 0, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 26, y1: 17, x2: 26, y2: 25 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '23.5,19.5 26,17 28.5,19.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 34, y1: 17, x2: 34, y2: 25 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '31.5,22.5 34,25 36.5,22.5' }, role: 'stroke' },
      // Envelope body
      { tag: 'rect', attrs: { x: 13, y: 26, width: 34, height: 22, rx: 2 }, role: 'mutedSurface' },
      { tag: 'polyline', attrs: { points: '13,26 30,38 47,26' }, role: 'stroke' },
      // Solid cobalt octagonal filter badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(47, 45, 8) }, role: 'blueSolid' },
      { tag: 'polygon', attrs: { points: '43,41.5 51,41.5 48,45 48,48.5 46,48.5 46,45' }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'aa-ai-sales-automation',
    index: 36,
    name: 'AI Sales Automation',
    category: 'Enterprise & Security',
    keywords: ['sales automation', 'funnel', 'leads', 'conversion', 'revenue'],
    fixSummary:
      'Constructed a translucent cobalt sales funnel converting incoming lead particles into a geometric "$" revenue coin.',
    primitives: [
      { tag: 'circle', attrs: { cx: 25, cy: 13, r: 2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 32, cy: 11, r: 2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 39, cy: 14, r: 2 }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 32, y1: 15, x2: 32, y2: 20 }, role: 'blueStroke' },
      // Funnel
      { tag: 'ellipse', attrs: { cx: 32, cy: 22, rx: 16, ry: 4 }, role: 'headerWash' },
      { tag: 'path', attrs: { d: 'M16 22 L28.5 38 V46 L35.5 49 V38 L48 22' }, role: 'blueAccent' },
      // Converted $ coin bottom
      { tag: 'circle', attrs: { cx: 43, cy: 48, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: 'M43 44.5 V51.5 M44.8 46 C44.3 45.2 41.2 45.2 41.2 46.7 C41.2 48 44.8 48 44.8 49.3 C44.8 50.8 41.2 50.8 40.8 50' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-lead-qualification-agent',
    index: 37,
    name: 'Lead Qualification Agent',
    category: 'Agents & Assistants',
    keywords: ['lead qualification', 'sdr', 'robot', 'verified', 'scoring'],
    fixSummary:
      'Paired a crisp robot SDR agent with a solid cobalt octagonal qualification check badge and scoring lines.',
    primitives: [
      { tag: 'line', attrs: { x1: 23, y1: 12, x2: 23, y2: 16 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 11, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 14, y: 16, width: 18, height: 13, rx: 4 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M12 37 C12 32.5 16 31 23 31 C30 31 34 32.5 34 37 V51 H12 Z' }, role: 'surface' },
      // Cobalt octagonal check badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 22, 8) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '42.5,22.2 45,24.7 49.5,19.8' }, role: 'inverseStroke' },
      // Qualification lines
      { tag: 'line', attrs: { x1: 39, y1: 36, x2: 53, y2: 36 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 39, y1: 42, x2: 50, y2: 42 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 39, y1: 48, x2: 47, y2: 48 }, role: 'stroke' },
    ],
  },
  {
    id: 'aa-automated-report-generation',
    index: 38,
    name: 'Automated Report Generation',
    category: 'Enterprise & Security',
    keywords: ['report generation', 'analytics', 'charts', 'document', 'growth'],
    fixSummary:
      'Constructed a chamfered report sheet with ice-blue top wash, crisp bar metrics, and cobalt growth badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(13, 11, 31, 41, 6, 4, 2) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 19, y: 26, width: 4, height: 8, rx: 0.6 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 25, y: 21, width: 4, height: 13, rx: 0.6 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 31, y: 23, width: 4, height: 11, rx: 0.6 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 19, y1: 40, x2: 34, y2: 40 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 19, y1: 45, x2: 31, y2: 45 }, role: 'stroke' },
      // Growth trend badge bottom-right
      { tag: 'circle', attrs: { cx: 45, cy: 43, r: 8.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '39.5,45.5 43.5,41.5 46,43.5 50,39' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-fraud-detection',
    index: 39,
    name: 'AI Fraud Detection',
    category: 'Enterprise & Security',
    keywords: ['fraud detection', 'payment security', 'credit card', 'brain', 'alert'],
    fixSummary:
      'Paired a chamfered payment card with a neural-core inspection lens and solid cobalt octagonal alert badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(10, 14, 34, 23, 4.5, 2.5, 2) }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 10, y1: 21, x2: 44, y2: 21 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 14, y: 25, width: 7, height: 5, rx: 1 }, role: 'blueAccent' },
      // Magnifying glass with neural core
      { tag: 'line', attrs: { x1: 46, y1: 40, x2: 53, y2: 47 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 9.5 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 40, cy: 33, r: 5.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 40, y1: 27.5, x2: 40, y2: 38.5 }, role: 'blueStroke' },
      // Solid cobalt octagonal ! alert badge bottom-left
      { tag: 'path', attrs: { d: octagonBadgePath(18, 46, 7.5) }, role: 'blueSolid' },
      { tag: 'line', attrs: { x1: 18, y1: 42.2, x2: 18, y2: 46.8 }, role: 'inverseStroke' },
      { tag: 'circle', attrs: { cx: 18, cy: 49.4, r: 0.9 }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'aa-predictive-ai-analytics',
    index: 40,
    name: 'Predictive AI Analytics',
    category: 'Enterprise & Security',
    keywords: ['predictive analytics', 'forecasting', 'bars', 'trend', 'brain'],
    fixSummary:
      'Constructed ascending forecast bars topped by a cobalt neural brain and crisp upward prediction arrow.',
    primitives: [
      { tag: 'line', attrs: { x1: 12, y1: 50, x2: 52, y2: 50 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 14, y: 40, width: 5.5, height: 10, rx: 0.8 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 22.5, y: 34, width: 5.5, height: 16, rx: 0.8 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 31, y: 29, width: 5.5, height: 21, rx: 0.8 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 39.5, y: 22, width: 5.5, height: 28, rx: 0.8 }, role: 'blueAccent' },
      // Rising forecast arrow
      { tag: 'polyline', attrs: { points: '13,34 26,25 34,27 50,14' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44.5,13.5 50.5,13.5 50,19.5' }, role: 'blueStroke' },
      // Brain top-left
      { tag: 'circle', attrs: { cx: 23, cy: 17, r: 6 }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 23, y1: 11, x2: 23, y2: 23 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-security-shield',
    index: 41,
    name: 'AI Security Shield',
    category: 'Enterprise & Security',
    keywords: ['ai security', 'shield', 'guardrails', 'safety', 'brain'],
    fixSummary:
      'Centered a cobalt neural brain emblem inside a layered protective shield with crisp guard accents.',
    primitives: [
      {
        tag: 'path',
        attrs: { d: 'M32 10 L50 16.5 V31 C50 42 42 49.5 32 53 C22 49.5 14 42 14 31 V16.5 Z' },
        role: 'headerWash',
      },
      {
        tag: 'path',
        attrs: { d: 'M32 16 L44 20.5 V30.5 C44 38.5 38.5 44 32 47 C25.5 44 20 38.5 20 30.5 V20.5 Z' },
        role: 'blueAccent',
      },
      { tag: 'circle', attrs: { cx: 32, cy: 31, r: 7 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 24, x2: 32, y2: 38 }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M28 29 C30 30 30 32 28 33 M36 29 C34 30 34 32 36 33' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-quantum-ai-computing',
    index: 42,
    name: 'Quantum AI Computing',
    category: 'Data, RAG & Compute',
    keywords: ['quantum ai', 'qubits', 'processor', 'brain', 'compute'],
    fixSummary:
      'Paired a quantum atom orbital processor chip with an integrated cobalt neural hemisphere.',
    primitives: [
      // Left pins
      { tag: 'line', attrs: { x1: 11, y1: 24, x2: 16, y2: 24 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 32, x2: 16, y2: 32 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 11, y1: 40, x2: 16, y2: 40 }, role: 'stroke' },
      // Top & bottom pins
      { tag: 'line', attrs: { x1: 22, y1: 14, x2: 22, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 14, x2: 29, y2: 18 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 22, y1: 46, x2: 22, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 29, y1: 46, x2: 29, y2: 50 }, role: 'stroke' },
      // Processor housing + quantum orbits
      { tag: 'rect', attrs: { x: 16, y: 18, width: 20, height: 28, rx: 2 }, role: 'headerWash' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 32, rx: 6.5, ry: 2.8, transform: 'rotate(45 26 32)' }, role: 'blueStroke' },
      { tag: 'ellipse', attrs: { cx: 26, cy: 32, rx: 6.5, ry: 2.8, transform: 'rotate(-45 26 32)' }, role: 'blueStroke' },
      { tag: 'circle', attrs: { cx: 26, cy: 32, r: 1.8 }, role: 'blueSolid' },
      // Neural right hemisphere
      {
        tag: 'path',
        attrs: { d: 'M36 16 C45 16 51 22.5 51 32 C51 41.5 45 48 36 48 Z' },
        role: 'blueAccent',
      },
      { tag: 'path', attrs: { d: 'M40 24 C44 25 45 28 42 31 C45 34 44 38 40 39' }, role: 'blueStroke' },
    ],
  },
];
