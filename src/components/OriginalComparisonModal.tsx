import React, { useState } from 'react';
import { X } from 'lucide-react';
import { IconPackMeta, IconRenderOptions } from '../types/icon';
import { VectorIcon } from './VectorIcon';

interface OriginalComparisonModalProps {
  pack: IconPackMeta;
  options: IconRenderOptions;
  onClose: () => void;
}

export const OriginalComparisonModal: React.FC<OriginalComparisonModalProps> = ({
  pack,
  options,
  onClose,
}) => {
  const [viewMode, setViewMode] = useState<'split' | 'vector' | 'original'>('split');
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <h2 id="comparison-modal-title" className="text-base font-bold text-slate-900">
              Original Raster Sheet vs. Perfected SVG Sheet ({pack.icons.length} Icons)
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Fixed garbled labels, disambiguated duplicates, normalized backgrounds, and aligned geometry on a 64×64 grid.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-1">
              <button
                type="button"
                onClick={() => setViewMode('split')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'split'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Side-by-Side
              </button>
              <button
                type="button"
                onClick={() => setViewMode('vector')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'vector'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Perfected SVG ({pack.icons.length})
              </button>
              <button
                type="button"
                onClick={() => setViewMode('original')}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'original'
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Original Image
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close comparison modal"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-auto p-6">
          <div
            className={`grid gap-6 ${
              viewMode === 'split' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
            }`}
          >
            {(viewMode === 'split' || viewMode === 'original') && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-slate-600">
                  Original Raster Attachment
                </span>
                <div className="flex items-center justify-center overflow-hidden rounded-lg border border-slate-200 bg-slate-50 p-3">
                  {!imgError ? (
                    <img
                      src={pack.originalImagePath}
                      alt={`${pack.label} original raster icon sheet`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgError(true)}
                      className="max-h-[540px] w-full rounded object-contain"
                    />
                  ) : (
                    <div className="flex h-64 w-full items-center justify-center text-xs text-slate-500">
                      Original reference image preview unavailable
                    </div>
                  )}
                </div>
              </div>
            )}

            {(viewMode === 'split' || viewMode === 'vector') && (
              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-slate-600">
                  Perfected Vector SVG Sheet
                </span>
                <div
                  className={`grid gap-2 rounded-lg border border-slate-200 bg-white p-4 ${
                    pack.gridCols === 10 ? 'grid-cols-5 sm:grid-cols-10' : 'grid-cols-4 sm:grid-cols-8'
                  }`}
                >
                  {pack.icons.map((icon) => (
                    <div
                      key={icon.id}
                      className="flex flex-col items-center justify-center rounded-md border border-slate-100 bg-slate-50/50 p-1 text-center"
                      title={icon.name}
                    >
                      <VectorIcon icon={icon} options={options} size={30} />
                      <span className="mt-1 w-full truncate text-[8.5px] font-medium text-slate-600">
                        {icon.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
