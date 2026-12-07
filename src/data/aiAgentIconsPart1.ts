import { IconDefinition } from '../types/icon';
import { chamferRectPath, gearPath, isoCubeFaces, octagonBadgePath, sparklePath } from './svgGeometry';

export const AI_AGENT_ICONS_PART_1: IconDefinition[] = [
  {
    id: 'aa-autonomous-ai-agent',
    index: 1,
    name: 'Autonomous AI Agent',
    category: 'Agents & Assistants',
    keywords: ['autonomous agent', 'ai', 'gear', 'orbital', 'automation'],
    fixSummary:
      'Replaced raster "AI" text with a crisp 4-point cobalt spark inside a symmetric 8-tooth gear orbited by three autonomous nodes.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 19 }, role: 'mutedStroke' },
      { tag: 'path', attrs: { d: gearPath(32, 32, 13.5, 10.2, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 6.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: sparklePath(32, 32, 4.2) }, role: 'blueSolid' },
      // 3 orbital agent nodes
      { tag: 'circle', attrs: { cx: 32, cy: 13, r: 3.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 15.5, cy: 41.5, r: 3.5 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 48.5, cy: 41.5, r: 3.5 }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'aa-personal-ai-assistant',
    index: 2,
    name: 'Personal AI Assistant',
    category: 'Agents & Assistants',
    keywords: ['personal assistant', 'robot', 'copilot', 'sparkle', 'avatar'],
    fixSummary:
      'Constructed a clean geometric robot assistant paired with a cobalt octagonal AI spark medallion.',
    primitives: [
      { tag: 'line', attrs: { x1: 23, y1: 12, x2: 23, y2: 16 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 23, cy: 11, r: 1.5 }, role: 'blueSolid' },
      { tag: 'rect', attrs: { x: 14, y: 16, width: 18, height: 13, rx: 4 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 19.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 26.5, cy: 22.5, r: 1.5 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M12 37 C12 32.5 16 31 23 31 C30 31 34 32.5 34 37 V51 H12 Z' }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 23, cy: 41, r: 3.5 }, role: 'blueAccent' },
      // Floating assistant badge right
      { tag: 'path', attrs: { d: 'M34 40 C38 39 42 36 45 31' }, role: 'stroke' },
      { tag: 'path', attrs: { d: octagonBadgePath(46, 22, 8) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: sparklePath(46, 22, 4.2) }, role: 'inverseSolid' },
    ],
  },
  {
    id: 'aa-multi-agent-collaboration',
    index: 3,
    name: 'Multi-Agent Collaboration',
    category: 'Agents & Assistants',
    keywords: ['multi-agent', 'swarm', 'collaboration', 'robots', 'sync'],
    fixSummary:
      'Symmetrized three autonomous agent nodes linked in a triangular loop via bidirectional cobalt sync arcs.',
    primitives: [
      // Sync arcs
      { tag: 'line', attrs: { x1: 25, y1: 19, x2: 39, y2: 19 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '27.5,16.5 24.5,19 27.5,21.5' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '36.5,16.5 39.5,19 36.5,21.5' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M15 29 C14 36 17 42 22 45' }, role: 'stroke' },
      { tag: 'path', attrs: { d: 'M49 29 C50 36 47 42 42 45' }, role: 'blueStroke' },
      // Top-left agent
      { tag: 'rect', attrs: { x: 11, y: 13, width: 11, height: 9, rx: 3 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14.5, cy: 17.5, r: 1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 18.5, cy: 17.5, r: 1 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M10 28 C10 24.5 13 23.5 16.5 23.5 C20 23.5 23 24.5 23 28' }, role: 'mutedSurface' },
      // Top-right agent
      { tag: 'rect', attrs: { x: 42, y: 13, width: 11, height: 9, rx: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 45.5, cy: 17.5, r: 1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 49.5, cy: 17.5, r: 1 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M41 28 C41 24.5 44 23.5 47.5 23.5 C51 23.5 54 24.5 54 28' }, role: 'mutedSurface' },
      // Bottom center agent
      { tag: 'rect', attrs: { x: 26.5, y: 37, width: 11, height: 9, rx: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 30, cy: 41.5, r: 1 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 34, cy: 41.5, r: 1 }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M25 52 C25 48.5 28 47.5 32 47.5 C36 47.5 39 48.5 39 52' }, role: 'surface' },
    ],
  },
  {
    id: 'aa-ai-agent-network',
    index: 4,
    name: 'AI Agent Network',
    category: 'Agents & Assistants',
    keywords: ['agent network', 'mesh', 'graph', 'nodes', 'cube'],
    fixSummary:
      'Constructed a symmetric hexagonal agent mesh centering a cobalt-topped isometric AI block.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,12 50,22 50,42 32,52 14,42 14,22' }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 12, x2: 32, y2: 52 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 14, y1: 22, x2: 50, y2: 42 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 22, x2: 14, y2: 42 }, role: 'mutedStroke' },
      // Outer nodes
      { tag: 'circle', attrs: { cx: 32, cy: 12, r: 3.2 }, role: 'blueSolid' },
      { tag: 'circle', attrs: { cx: 50, cy: 22, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 50, cy: 42, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 52, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 42, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 14, cy: 22, r: 3.2 }, role: 'surface' },
      // Central isometric cube
      { tag: 'path', attrs: { d: isoCubeFaces(32, 32, 9.5).top }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 32, 9.5).left }, role: 'surface' },
      { tag: 'path', attrs: { d: isoCubeFaces(32, 32, 9.5).right }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'aa-voice-ai-assistant',
    index: 5,
    name: 'Voice AI Assistant',
    category: 'Speech, Memory & Context',
    keywords: ['voice ai', 'microphone', 'speech', 'audio', 'waveform'],
    fixSummary:
      'Constructed a clean capsule microphone with cobalt neural core flanked by crisp equalized voice waveforms.',
    primitives: [
      { tag: 'rect', attrs: { x: 25, y: 12, width: 14, height: 24, rx: 7 }, role: 'headerWash' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 4.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 32, y1: 18.5, x2: 32, y2: 27.5 }, role: 'blueStroke' },
      // Stand & cradle
      { tag: 'path', attrs: { d: 'M21 29 C21 36.5 26 40 32 40 C38 40 43 36.5 43 29' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 40, x2: 32, y2: 50 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 50, x2: 40, y2: 50 }, role: 'stroke' },
      // Waveforms left & right
      { tag: 'line', attrs: { x1: 11, y1: 25, x2: 11, y2: 31 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 14.5, y1: 21, x2: 14.5, y2: 35 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 18, y1: 24, x2: 18, y2: 32 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 46, y1: 24, x2: 46, y2: 32 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 49.5, y1: 21, x2: 49.5, y2: 35 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 53, y1: 25, x2: 53, y2: 31 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-voice-recognition-ai',
    index: 6,
    name: 'Voice Recognition AI',
    category: 'Speech, Memory & Context',
    keywords: ['voice recognition', 'speech to text', 'audio', 'microphone', 'nlp'],
    fixSummary:
      'Disambiguated duplicate "Conversational AI" label to Voice Recognition AI with perforated studio capsule and cobalt acoustic waves.',
    primitives: [
      { tag: 'rect', attrs: { x: 24, y: 12, width: 16, height: 25, rx: 8 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 29, cy: 19, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 35, cy: 19, r: 1 }, role: 'solid' },
      { tag: 'circle', attrs: { cx: 32, cy: 23, r: 1 }, role: 'solid' },
      { tag: 'rect', attrs: { x: 27, y: 27, width: 10, height: 7, rx: 3.5 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M20 30 C20 37.5 25.5 41 32 41 C38.5 41 44 37.5 44 30' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 32, y1: 41, x2: 32, y2: 50 }, role: 'stroke' },
      { tag: 'rect', attrs: { x: 23, y: 49, width: 18, height: 3.5, rx: 1.5 }, role: 'blueAccent' },
      // Acoustic pulse bars
      { tag: 'line', attrs: { x1: 11, y1: 26, x2: 11, y2: 30 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 22, x2: 15, y2: 34 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 22, x2: 49, y2: 34 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 53, y1: 26, x2: 53, y2: 30 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-conversational-ai',
    index: 7,
    name: 'Conversational AI',
    category: 'Speech, Memory & Context',
    keywords: ['conversational ai', 'chatbot', 'dialogue', 'llm', 'messages'],
    fixSummary:
      'Constructed dual chamfered dialogue callouts featuring a cobalt AI processor chip and clean message rules.',
    primitives: [
      // Left chamfered AI chip bubble
      { tag: 'path', attrs: { d: chamferRectPath(11, 13, 24, 19, 4.5, 0, 2) }, role: 'headerWash' },
      { tag: 'polygon', attrs: { points: '15,32 13,37 20,32' }, role: 'surface' },
      { tag: 'rect', attrs: { x: 18, y: 17.5, width: 10, height: 10, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 15.5, y1: 20.5, x2: 18, y2: 20.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15.5, y1: 24.5, x2: 18, y2: 24.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 20.5, x2: 30.5, y2: 20.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 28, y1: 24.5, x2: 30.5, y2: 24.5 }, role: 'blueStroke' },
      // Right response bubble
      { tag: 'path', attrs: { d: chamferRectPath(28, 28, 25, 19, 4.5, 0, 2) }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '46,47 50,52 42,47' }, role: 'surface' },
      { tag: 'line', attrs: { x1: 33, y1: 34, x2: 47, y2: 34 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 39, x2: 44, y2: 39 }, role: 'stroke' },
      // Exchange arc top-right
      { tag: 'path', attrs: { d: 'M38 14 C44 14 47 17 47 23' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44.5,20.5 47,23.5 49.5,20.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-ai-memory-system',
    index: 8,
    name: 'AI Memory System',
    category: 'Speech, Memory & Context',
    keywords: ['ai memory', 'vector store', 'context', 'history', 'layers'],
    fixSummary:
      'Constructed stacked isometric memory tiers crowned by a neural core and a solid cobalt octagonal recall badge.',
    primitives: [
      // Bottom & middle isometric diamond layers
      { tag: 'polygon', attrs: { points: '32,33 50,41 32,49 14,41' }, role: 'mutedSurface' },
      { tag: 'polygon', attrs: { points: '32,25 50,33 32,41 14,33' }, role: 'surface' },
      { tag: 'polygon', attrs: { points: '32,12 50,21 32,30 14,21' }, role: 'blueAccent' },
      // Brain core on top layer
      { tag: 'ellipse', attrs: { cx: 32, cy: 21, rx: 6, ry: 4 }, role: 'surface' },
      { tag: 'line', attrs: { x1: 32, y1: 17, x2: 32, y2: 25 }, role: 'blueStroke' },
      // Solid cobalt octagonal recall badge bottom-right
      { tag: 'path', attrs: { d: octagonBadgePath(46, 45, 8.5) }, role: 'blueSolid' },
      { tag: 'path', attrs: { d: 'M43.5 43 A3.5 3.5 0 1 1 43.5 47.5' }, role: 'inverseStroke' },
      { tag: 'polyline', attrs: { points: '41.5,42 43.5,44 45.5,42' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'aa-context-aware-ai',
    index: 9,
    name: 'Context-Aware AI',
    category: 'Speech, Memory & Context',
    keywords: ['context-aware', 'neural', 'signals', 'reasoning', 'nodes'],
    fixSummary:
      'Symmetrized six radial context sensor nodes feeding a central cobalt-accented neural brain.',
    primitives: [
      { tag: 'line', attrs: { x1: 14, y1: 19, x2: 50, y2: 45 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 50, y1: 19, x2: 14, y2: 45 }, role: 'mutedStroke' },
      { tag: 'line', attrs: { x1: 11, y1: 32, x2: 53, y2: 32 }, role: 'mutedStroke' },
      // 6 context nodes
      { tag: 'circle', attrs: { cx: 14, cy: 19, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 50, cy: 19, r: 3.2 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 11, cy: 32, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 53, cy: 32, r: 3.2 }, role: 'surface' },
      { tag: 'circle', attrs: { cx: 14, cy: 45, r: 3.2 }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 50, cy: 45, r: 3.2 }, role: 'mutedSurface' },
      // Central neural brain
      {
        tag: 'path',
        attrs: { d: 'M32 19 C25.5 19 22 23.5 23 29 C20.5 31.5 21 36 24.5 37.5 C26 41 29.5 42.5 32 42.5 C34.5 42.5 38 41 39.5 37.5 C43 36 43.5 31.5 41 29 C42 23.5 38.5 19 32 19 Z' },
        role: 'blueAccent',
      },
      { tag: 'line', attrs: { x1: 32, y1: 20, x2: 32, y2: 42 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-visual-perception-ai',
    index: 10,
    name: 'Visual Perception AI',
    category: 'Speech, Memory & Context',
    keywords: ['visual perception', 'computer vision', 'eye', 'awareness', 'focus'],
    fixSummary:
      'Disambiguated duplicate #10 "Context-Aware AI" to Visual Perception AI with clean eye iris and radial cobalt awareness vectors.',
    primitives: [
      // Outward awareness arrows
      { tag: 'line', attrs: { x1: 32, y1: 11, x2: 32, y2: 19 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29.5,14 32,11 34.5,14' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 45, x2: 32, y2: 53 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29.5,50 32,53 34.5,50' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 16, x2: 20, y2: 21 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 16, x2: 44, y2: 21 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 15, y1: 48, x2: 20, y2: 43 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 49, y1: 48, x2: 44, y2: 43 }, role: 'blueStroke' },
      // Eye
      { tag: 'path', attrs: { d: 'M12 32 C17 22 47 22 52 32 C47 42 17 42 12 32 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 3 }, role: 'blueSolid' },
    ],
  },
  {
    id: 'aa-ai-decision-engine',
    index: 11,
    name: 'AI Decision Engine',
    category: 'Workflows & Orchestration',
    keywords: ['decision engine', 'logic', 'gear', 'routing', 'rules'],
    fixSummary:
      'Constructed a precision cobalt decision gear radiating six symmetric directional routing arrows.',
    primitives: [
      { tag: 'path', attrs: { d: gearPath(32, 32, 14, 10.5, 8) }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 6.5 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.5 }, role: 'blueSolid' },
      // 6 radiating arrows
      { tag: 'line', attrs: { x1: 32, y1: 10, x2: 32, y2: 18 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29,13 32,10 35,13' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 32, y1: 46, x2: 32, y2: 54 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29,51 32,54 35,51' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 11, y1: 24, x2: 19, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 11, y1: 40, x2: 19, y2: 37 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 24, x2: 45, y2: 27 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 53, y1: 40, x2: 45, y2: 37 }, role: 'stroke' },
    ],
  },
  {
    id: 'aa-human-ai-collaboration',
    index: 12,
    name: 'Human-AI Collaboration',
    category: 'Agents & Assistants',
    keywords: ['human ai', 'handshake', 'robot hand', 'code', 'partnership'],
    fixSummary:
      'Constructed a crisp human-to-robotic handshake beneath a chamfered vector "</>" badge.',
    primitives: [
      // Chamfered </> header card
      { tag: 'path', attrs: { d: chamferRectPath(21, 11, 22, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '28,15.5 25.5,17.5 28,19.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 15, x2: 31, y2: 20 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '36,15.5 38.5,17.5 36,19.5' }, role: 'blueStroke' },
      // Human hand left
      { tag: 'path', attrs: { d: 'M10 31 L20 28 L31 35 L23 44 L13 38 Z' }, role: 'surface' },
      // Robotic hand right
      { tag: 'path', attrs: { d: 'M54 31 L44 28 L33 35 L41 44 L51 38 Z' }, role: 'mutedSurface' },
      { tag: 'circle', attrs: { cx: 47, cy: 36, r: 1.5 }, role: 'blueSolid' },
      // Handshake clasp
      { tag: 'rect', attrs: { x: 27, y: 34, width: 10, height: 7, rx: 2 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 30, y1: 37.5, x2: 34, y2: 37.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-automated-workflow',
    index: 13,
    name: 'Automated Workflow',
    category: 'Workflows & Orchestration',
    keywords: ['automated workflow', 'pipeline', 'steps', 'nodes', 'sequence'],
    fixSummary:
      'Aligned a crisp serpentine 4-node workflow sequence with chamfered blocks and cobalt flow connectors.',
    primitives: [
      { tag: 'rect', attrs: { x: 11, y: 15, width: 13, height: 10, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 38, y: 15, width: 13, height: 10, rx: 2 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 11, y: 39, width: 13, height: 10, rx: 2 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 38, y: 39, width: 13, height: 10, rx: 2 }, role: 'blueAccent' },
      // Flow connectors
      { tag: 'line', attrs: { x1: 24, y1: 20, x2: 38, y2: 20 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '34.5,17 38,20 34.5,23' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M44.5 25 V32 H17.5 V39' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 24, y1: 44, x2: 38, y2: 44 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '34.5,41 38,44 34.5,47' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-task-automation',
    index: 14,
    name: 'Task Automation',
    category: 'Workflows & Orchestration',
    keywords: ['task automation', 'robotic arm', 'checklist', 'rpa', 'execution'],
    fixSummary:
      'Constructed an articulated robotic arm with cobalt joints holding a chamfered verified task card.',
    primitives: [
      { tag: 'path', attrs: { d: 'M11 51 H27 L24.5 46 H13.5 Z' }, role: 'mutedSurface' },
      { tag: 'line', attrs: { x1: 18, y1: 46, x2: 15, y2: 30 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 15, y1: 30, x2: 27, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 27, y1: 16, x2: 41, y2: 21 }, role: 'stroke' },
      { tag: 'circle', attrs: { cx: 15, cy: 30, r: 3 }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 27, cy: 16, r: 3 }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: 'M41 21 V26 M37 28 L41 26 L45 28' }, role: 'blueStroke' },
      // Chamfered verified task card
      { tag: 'path', attrs: { d: chamferRectPath(32, 29, 20, 22, 4, 2.5, 1.5) }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 37, y: 35, width: 10, height: 10, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'polyline', attrs: { points: '39.5,40 41.5,42 45,38' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-no-code-automation',
    index: 15,
    name: 'No-Code Automation',
    category: 'Workflows & Orchestration',
    keywords: ['no-code', 'low-code', 'visual builder', 'blocks', 'zap'],
    fixSummary:
      'Converted raster "</>" into geometric vector brackets inside a visual 5-block no-code automation flow.',
    primitives: [
      // Top nodes
      { tag: 'rect', attrs: { x: 11, y: 12, width: 10, height: 9, rx: 2 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 27, y: 12, width: 10, height: 9, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 12, width: 10, height: 9, rx: 2 }, role: 'mutedSurface' },
      // Center </> capsule
      { tag: 'rect', attrs: { x: 22, y: 27, width: 20, height: 10, rx: 2 }, role: 'headerWash' },
      { tag: 'polyline', attrs: { points: '28,30 25.5,32 28,34' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 29.5, x2: 31, y2: 34.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '36,30 38.5,32 36,34' }, role: 'blueStroke' },
      // Bottom nodes
      { tag: 'rect', attrs: { x: 11, y: 43, width: 10, height: 9, rx: 2 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 27, y: 43, width: 10, height: 9, rx: 2 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 43, y: 43, width: 10, height: 9, rx: 2 }, role: 'blueAccent' },
      // Connectors
      { tag: 'line', attrs: { x1: 21, y1: 16.5, x2: 27, y2: 16.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 37, y1: 16.5, x2: 43, y2: 16.5 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '48,21 48,32 42,32' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '22,32 16,32 16,43' }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 21, y1: 47.5, x2: 27, y2: 47.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 37, y1: 47.5, x2: 43, y2: 47.5 }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-trigger-based-automation',
    index: 16,
    name: 'Trigger-Based Automation',
    category: 'Workflows & Orchestration',
    keywords: ['trigger', 'event-driven', 'play', 'gears', 'webhook'],
    fixSummary:
      'Replaced circular play button with a solid cobalt octagonal trigger badge driving three interlocking precision gears.',
    primitives: [
      // Solid cobalt octagonal play trigger
      { tag: 'path', attrs: { d: octagonBadgePath(16, 32, 7.5) }, role: 'blueSolid' },
      { tag: 'polygon', attrs: { points: '14.2,28.5 14.2,35.5 20,32' }, role: 'inverseSolid' },
      { tag: 'line', attrs: { x1: 23.5, y1: 32, x2: 29, y2: 32 }, role: 'blueStroke' },
      // Interlocking gears
      { tag: 'path', attrs: { d: gearPath(37, 32, 11, 8, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 37, cy: 32, r: 3.5 }, role: 'surface' },
      { tag: 'path', attrs: { d: gearPath(49, 19, 6.5, 4.6, 6) }, role: 'mutedSurface' },
      { tag: 'path', attrs: { d: gearPath(49, 45, 6.5, 4.6, 6) }, role: 'mutedSurface' },
    ],
  },
  {
    id: 'aa-conditional-workflow',
    index: 17,
    name: 'Conditional Workflow',
    category: 'Workflows & Orchestration',
    keywords: ['conditional', 'branching', 'if-else', 'decision', 'diamond'],
    fixSummary:
      'Constructed a balanced decision diamond branching into parallel left and right workflow blocks.',
    primitives: [
      { tag: 'polygon', attrs: { points: '32,11 41,20 32,29 23,20' }, role: 'blueAccent' },
      // Branch paths
      { tag: 'polyline', attrs: { points: '23,20 17,20 17,32' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '41,20 47,20 47,32' }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 11, y: 32, width: 12, height: 8, rx: 1.5 }, role: 'headerWash' },
      { tag: 'rect', attrs: { x: 41, y: 32, width: 12, height: 8, rx: 1.5 }, role: 'blueAccent' },
      { tag: 'line', attrs: { x1: 17, y1: 40, x2: 17, y2: 45 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 47, y1: 40, x2: 47, y2: 45 }, role: 'blueStroke' },
      { tag: 'rect', attrs: { x: 11, y: 45, width: 12, height: 8, rx: 1.5 }, role: 'mutedSurface' },
      { tag: 'rect', attrs: { x: 41, y: 45, width: 12, height: 8, rx: 1.5 }, role: 'surface' },
    ],
  },
  {
    id: 'aa-smart-scheduling',
    index: 18,
    name: 'Smart Scheduling',
    category: 'Workflows & Orchestration',
    keywords: ['smart scheduling', 'calendar', 'clock', 'planner', 'time'],
    fixSummary:
      'Styled directly from the reference calendar icons with chamfered ice-blue top header, cobalt active date cell, and octagonal clock badge.',
    primitives: [
      { tag: 'path', attrs: { d: chamferRectPath(11, 14, 38, 36, 6, 4, 2.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 11, y1: 22, x2: 49, y2: 22 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 20, y1: 10.5, x2: 20, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 30, y1: 10.5, x2: 30, y2: 16 }, role: 'stroke' },
      { tag: 'line', attrs: { x1: 40, y1: 10.5, x2: 40, y2: 16 }, role: 'stroke' },
      // Calendar grid cells
      { tag: 'rect', attrs: { x: 16, y: 27, width: 5.5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.5, y: 27, width: 5.5, height: 5, rx: 1 }, role: 'blueAccent' },
      { tag: 'rect', attrs: { x: 33, y: 27, width: 5.5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 16, y: 36, width: 5.5, height: 5, rx: 1 }, role: 'surface' },
      { tag: 'rect', attrs: { x: 24.5, y: 36, width: 5.5, height: 5, rx: 1 }, role: 'surface' },
      // Solid cobalt octagonal clock badge
      { tag: 'path', attrs: { d: octagonBadgePath(46, 45, 9) }, role: 'blueSolid' },
      { tag: 'polyline', attrs: { points: '46,40.5 46,45 49.5,46.5' }, role: 'inverseStroke' },
    ],
  },
  {
    id: 'aa-repetitive-task-automation',
    index: 19,
    name: 'Repetitive Task Automation',
    category: 'Workflows & Orchestration',
    keywords: ['repetitive', 'loop', 'cron', 'batch', 'code'],
    fixSummary:
      'Constructed split cobalt/ink loop arcs encircling a chamfered "</>" script window.',
    primitives: [
      { tag: 'path', attrs: { d: 'M16 26 A17 17 0 0 1 48 26' }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '44.5,23 48.5,26.5 44.5,29' }, role: 'blueStroke' },
      { tag: 'path', attrs: { d: 'M48 38 A17 17 0 0 1 16 38' }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '19.5,41 15.5,37.5 19.5,35' }, role: 'stroke' },
      // Inner chamfered </> window
      { tag: 'path', attrs: { d: chamferRectPath(22, 23, 20, 18, 4, 2, 1.5) }, role: 'headerWash' },
      { tag: 'line', attrs: { x1: 22, y1: 28, x2: 42, y2: 28 }, role: 'stroke' },
      { tag: 'polyline', attrs: { points: '28,32.5 25.5,34.5 28,36.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 33, y1: 32, x2: 31, y2: 37 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '36,32.5 38.5,34.5 36,36.5' }, role: 'blueStroke' },
    ],
  },
  {
    id: 'aa-cross-app-integration',
    index: 20,
    name: 'Cross-App Integration',
    category: 'Workflows & Orchestration',
    keywords: ['cross-app', 'ipaas', 'webhooks', 'connectors', 'hub'],
    fixSummary:
      'Connected four chamfered 3-dot app tiles symmetrically into a central cobalt integration gear.',
    primitives: [
      // Connector spokes
      { tag: 'polyline', attrs: { points: '18,24 18,32 25,32' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '46,24 46,32 39,32' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '18,40 18,32 25,32' }, role: 'mutedStroke' },
      { tag: 'polyline', attrs: { points: '46,40 46,32 39,32' }, role: 'mutedStroke' },
      // 4 corner chamfered app tiles
      { tag: 'path', attrs: { d: chamferRectPath(10, 11, 16, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(38, 11, 16, 13, 3.5, 0, 1.5) }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: chamferRectPath(10, 40, 16, 13, 3.5, 0, 1.5) }, role: 'blueAccent' },
      { tag: 'path', attrs: { d: chamferRectPath(38, 40, 16, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      // Center gear hub
      { tag: 'path', attrs: { d: gearPath(32, 32, 8.5, 6, 8) }, role: 'blueAccent' },
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 2.8 }, role: 'surface' },
    ],
  },
  {
    id: 'aa-automated-data-transfer',
    index: 21,
    name: 'Automated Data Transfer',
    category: 'Data, RAG & Compute',
    keywords: ['data transfer', 'etl', 'sync', 'globe', 'documents'],
    fixSummary:
      'Balanced two chamfered endpoints exchanging documents across a central cobalt globe.',
    primitives: [
      { tag: 'circle', attrs: { cx: 32, cy: 32, r: 7.5 }, role: 'blueAccent' },
      { tag: 'ellipse', attrs: { cx: 32, cy: 32, rx: 3.3, ry: 7.5 }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 24.5, y1: 32, x2: 39.5, y2: 32 }, role: 'blueStroke' },
      // Top-left screen & bottom-right screen
      { tag: 'path', attrs: { d: chamferRectPath(10, 13, 18, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      { tag: 'path', attrs: { d: chamferRectPath(36, 38, 18, 13, 3.5, 0, 1.5) }, role: 'headerWash' },
      // Top-right doc & bottom-left doc
      { tag: 'path', attrs: { d: chamferRectPath(40, 12, 11, 14, 3, 0, 1.2) }, role: 'surface' },
      { tag: 'path', attrs: { d: chamferRectPath(13, 38, 11, 14, 3, 0, 1.2) }, role: 'surface' },
      // Transfer arrows
      { tag: 'line', attrs: { x1: 29, y1: 19, x2: 38, y2: 19 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '35,16.5 38,19 35,21.5' }, role: 'blueStroke' },
      { tag: 'line', attrs: { x1: 35, y1: 45, x2: 26, y2: 45 }, role: 'blueStroke' },
      { tag: 'polyline', attrs: { points: '29,42.5 26,45 29,47.5' }, role: 'blueStroke' },
    ],
  },
];
