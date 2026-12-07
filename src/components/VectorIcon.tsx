import React, { useId } from 'react';
import { IconDefinition, IconRenderOptions, SvgPrimitive } from '../types/icon';
import { resolvePrimitiveStyle } from '../data/iconRegistry';

interface VectorIconProps {
  icon: IconDefinition;
  options: IconRenderOptions;
  size?: number;
  className?: string;
}

const ATTR_NAME_MAP: Record<string, string> = {
  'stroke-dasharray': 'strokeDasharray',
  'stroke-width': 'strokeWidth',
  'stroke-linecap': 'strokeLinecap',
  'stroke-linejoin': 'strokeLinejoin',
  'fill-opacity': 'fillOpacity',
  'stroke-opacity': 'strokeOpacity',
  'font-size': 'fontSize',
  'font-weight': 'fontWeight',
  'text-anchor': 'textAnchor',
};

function renderPrimitive(
  primitive: SvgPrimitive,
  index: number,
  options: IconRenderOptions,
  headerGradId: string
): React.ReactElement {
  const { fill, stroke } = resolvePrimitiveStyle(primitive, options, headerGradId);
  const mappedAttrs: Record<string, string | number | undefined> = {};

  for (const [key, val] of Object.entries(primitive.attrs)) {
    const reactKey = ATTR_NAME_MAP[key] ?? key;
    mappedAttrs[reactKey] = key === 'stroke-dasharray' ? String(val) : val;
  }

  const commonProps: Record<string, string | number | undefined> = {
    key: index,
    ...mappedAttrs,
    fill,
    stroke: stroke === 'none' ? undefined : stroke,
  };

  switch (primitive.tag) {
    case 'path':
      return <path {...commonProps} />;
    case 'rect':
      return <rect {...commonProps} />;
    case 'circle':
      return <circle {...commonProps} />;
    case 'ellipse':
      return <ellipse {...commonProps} />;
    case 'line':
      return <line {...commonProps} />;
    case 'polygon':
      return <polygon {...commonProps} />;
    case 'polyline':
      return <polyline {...commonProps} />;
    case 'text':
      return <text {...commonProps}>{primitive.textContent ?? ''}</text>;
  }
}

export const VectorIcon: React.FC<VectorIconProps> = ({
  icon,
  options,
  size = 56,
  className = '',
}) => {
  const rawId = useId().replace(/:/g, '');
  const headerGradId = `hdr-${rawId}`;
  const usesHeaderWash = icon.primitives.some((p) => p.role === 'headerWash');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      strokeWidth={options.strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role="img"
      aria-label={icon.name}
    >
      {usesHeaderWash && options.duotone && (
        <defs>
          <linearGradient id={headerGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c7d7fe" />
            <stop offset="52%" stopColor="#eef3ff" />
            <stop offset="100%" stopColor={options.surfaceColor} />
          </linearGradient>
        </defs>
      )}
      {icon.primitives.map((primitive, idx) =>
        renderPrimitive(primitive, idx, options, headerGradId)
      )}
    </svg>
  );
};
