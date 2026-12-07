import React, { useMemo, useState } from 'react';
import { Check, Copy, Download, Grid, X } from 'lucide-react';
import { IconDefinition, IconRenderOptions } from '../types/icon';
import { renderIconToReactTsx, renderIconToSvgString } from '../data/iconRegistry';
import { VectorIcon } from './VectorIcon';

interface IconInspectorProps {
  icon: IconDefinition;
  options: IconRenderOptions;
  onCopyText: (text: string) => Promise<void>;
  onDownloadSvg: (icon: IconDefinition) => void;
  onCloseMobile?: () => void;
}

export const IconInspector: React.FC<IconInspectorProps> = ({
  icon,
  options,
  onCopyText,
  onDownloadSvg,
  onCloseMobile,
}) => {
  const [codeTab, setCodeTab] = useState<'svg' | 'tsx'>('svg');
  const [showGrid, setShowGrid] = useState(true);
  const [copiedCode, setCopiedCode] = useState(false);

  const svgCode = useMemo(() => renderIconToSvgString(icon, options, 64), [icon, options]);
  const tsxCode = useMemo(() => renderIconToReactTsx(icon, options), [icon, options]);
  const activeCode = codeTab === 'svg' ? svgCode : tsxCode;

  const handleCopy = async () => {
    await onCopyText(activeCode);
    setCopiedCode(true);
    window.setTimeout(() => setCopiedCode(false), 1500);
  };

  return (
    <aside className="flex flex-col rounded-xl border border-slate-200 bg-white">
      <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-5 py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-mono tabular-nums">#{String(icon.index).padStart(2, '0')}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{icon.category}</span>
          </div>
          <h2 className="mt-1 truncate text-lg font-bold tracking-tight text-slate-900">
            {icon.name}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            title="Toggle 8px vector grid"
            aria-pressed={showGrid}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              showGrid
                ? 'border-slate-300 bg-slate-100 text-slate-900'
                : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            <Grid className="h-3.5 w-3.5" />
            <span>Grid</span>
          </button>
          {onCloseMobile && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close inspector"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 xl:hidden"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Vector Stage */}
      <div className="border-b border-slate-200 p-5">
        <div
          className={`relative flex h-44 items-center justify-center rounded-lg border border-slate-200 bg-slate-50/70 ${
            showGrid ? 'vector-grid-bg' : ''
          }`}
        >
          <VectorIcon icon={icon} options={options} size={112} />
          <span className="absolute bottom-2 right-2.5 font-mono text-[11px] text-slate-400 tabular-nums">
            64 × 64 viewBox
          </span>
        </div>

        {/* Multi-scale clarity check */}
        <div className="mt-4 flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50/50 px-4 py-2.5">
          <span className="text-xs font-medium text-slate-500">Scale Check</span>
          <div className="flex items-end gap-4">
            <div className="flex flex-col items-center gap-1">
              <VectorIcon icon={icon} options={options} size={20} />
              <span className="font-mono text-[10px] text-slate-400 tabular-nums">20px</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <VectorIcon icon={icon} options={options} size={28} />
              <span className="font-mono text-[10px] text-slate-400 tabular-nums">28px</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <VectorIcon icon={icon} options={options} size={40} />
              <span className="font-mono text-[10px] text-slate-400 tabular-nums">40px</span>
            </div>
          </div>
        </div>

        {/* Repair audit note */}
        <div className="mt-4">
          <p className="text-xs font-semibold text-slate-700">Vector Corrections Applied</p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">{icon.fixSummary}</p>
        </div>
      </div>

      {/* Export Actions & Code */}
      <div className="flex flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setCodeTab('svg')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                codeTab === 'svg'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              SVG Markup
            </button>
            <button
              type="button"
              onClick={() => setCodeTab('tsx')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                codeTab === 'tsx'
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              React TSX
            </button>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0"
            >
              {copiedCode ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => onDownloadSvg(icon)}
              className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-slate-900 px-3 text-xs font-medium text-white hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" />
              <span>.svg</span>
            </button>
          </div>
        </div>

        <pre className="max-h-56 overflow-auto rounded-lg border border-slate-200 bg-slate-950 p-3.5 font-mono text-[11px] leading-relaxed text-slate-200">
          <code>{activeCode}</code>
        </pre>
      </div>
    </aside>
  );
};
