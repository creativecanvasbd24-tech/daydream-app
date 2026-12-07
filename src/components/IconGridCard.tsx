import React, { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { IconDefinition, IconRenderOptions } from '../types/icon';
import { VectorIcon } from './VectorIcon';

interface IconGridCardProps {
  icon: IconDefinition;
  options: IconRenderOptions;
  isSelected: boolean;
  onSelect: (icon: IconDefinition) => void;
  onCopySvg: (icon: IconDefinition) => Promise<void>;
  onDownloadSvg: (icon: IconDefinition) => void;
}

export const IconGridCard: React.FC<IconGridCardProps> = ({
  icon,
  options,
  isSelected,
  onSelect,
  onCopySvg,
  onDownloadSvg,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await onCopySvg(icon);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDownloadSvg(icon);
  };

  const formattedIndex = String(icon.index).padStart(2, '0');

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onSelect(icon)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(icon);
        }
      }}
      aria-pressed={isSelected}
      className={`group relative flex flex-col justify-between rounded-xl border bg-white p-4 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer ${
        isSelected
          ? 'border-blue-600 ring-2 ring-blue-600/15'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div className="flex items-center justify-between text-xs text-slate-400">
        <span className="font-mono tabular-nums">{formattedIndex}</span>
        <div className="flex items-center gap-1 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 transition-opacity duration-150">
          <button
            type="button"
            onClick={handleCopy}
            title={`Copy ${icon.name} SVG`}
            aria-label={`Copy ${icon.name} SVG`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={handleDownload}
            title={`Download ${icon.id}.svg`}
            aria-label={`Download ${icon.name} SVG`}
            className="inline-flex h-7 w-7 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-blue-600"
          >
            <Download className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="my-4 flex items-center justify-center py-2">
        <VectorIcon
          icon={icon}
          options={options}
          size={56}
          className="transition-transform duration-150 group-hover:scale-105"
        />
      </div>

      <div className="min-w-0">
        <p className="truncate text-sm font-semibold text-slate-900" title={icon.name}>
          {icon.name}
        </p>
        <p className="mt-0.5 truncate text-xs text-slate-500">{icon.category}</p>
      </div>
    </div>
  );
};
