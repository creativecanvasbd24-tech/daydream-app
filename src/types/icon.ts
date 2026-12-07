export type IconPackId = 'business-management' | 'digital-marketing-suite' | 'commerce-retail' | 'communication-messaging' | 'data-analytics-suite' | 'popular-essentials' | 'web-dev-coding' | 'ai-agent' | 'cyber-protection' | 'pm-workflow' | 'startup' | 'personal-finance' | 'legal-courtroom' | 'lab-equipment' | 'recycling-waste' | 'home-renovation' | 'real-estate-inspection' | 'meeting-presentation' | 'coworking' | 'doc-workflow' | 'data-privacy' | 'quality-assurance' | 'asset-tracking' | 'purchasing' | 'tax-compliance' | 'procurement' | 'accounting' | 'cold-chain' | 'freight-customs' | 'maritime-cargo' | 'fleet-management' | 'ev-infrastructure' | 'automotive-workshop' | 'telecom' | 'solar-installation' | 'electrical' | 'plumbing' | 'civil-machinery' | 'agriculture' | 'robotics' | 'manufacturing' | 'fulfillment' | 'accessibility' | 'construction' | 'mobile-ui' | 'digital-marketing' | 'data-center' | 'blockchain' | 'logistics' | 'smart-home' | 'ev-charging' | 'renewable-energy' | 'healthcare' | 'hr' | 'project-management' | 'ecommerce' | 'fintech' | 'saas' | 'cyber' | 'analytics' | 'developer' | 'ai-ml';

export type IconCategory = string;

export type PrimitiveRole =
  | 'stroke'
  | 'accent'
  | 'surface'
  | 'solid'
  | 'accentFill'
  | 'headerWash'
  | 'mutedSurface'
  | 'mutedStroke'
  | 'blueAccent'
  | 'blueStroke'
  | 'blueSolid'
  | 'inverseStroke'
  | 'inverseSolid';

export interface SvgPrimitive {
  tag: 'path' | 'rect' | 'circle' | 'ellipse' | 'line' | 'polygon' | 'polyline' | 'text';
  attrs: Record<string, string | number>;
  role?: PrimitiveRole;
  noStroke?: boolean;
  textContent?: string;
}

export interface IconDefinition {
  id: string;
  index: number;
  name: string;
  category: string;
  keywords: string[];
  fixSummary: string;
  primitives: SvgPrimitive[];
}

export interface IconPackMeta {
  id: IconPackId;
  label: string;
  title: string;
  description: string;
  originalImagePath: string;
  gridCols: number;
  categories: string[];
  icons: IconDefinition[];
}

export interface IconRenderOptions {
  duotone: boolean;
  strokeColor: string;
  accentColor: string;
  surfaceColor: string;
  strokeWidth: number;
}
