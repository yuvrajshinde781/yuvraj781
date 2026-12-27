import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Maximize2,
  Smartphone,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { ArtworkRenderer } from './ArtworkRenderer';

interface LightboxModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  hasMultiple: boolean;
  onReplaceThumbnail: (item: PortfolioItem) => void;
  onDeleteItem: (item: PortfolioItem) => void;
  onBookSimilar: (item: PortfolioItem) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  item,
  onClose,
  onPrev,
  onNext,
  hasMultiple,
  onReplaceThumbnail,
  onDeleteItem,
  onBookSimilar,
}) => {
  const [previewMode, setPreviewMode] = useState<'full' | 'feed'>('full');

  useEffect(() => {
    setPreviewMode('full');
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && hasMultiple) {
        onPrev();
      } else if (event.key === 'ArrowRight' && hasMultiple) {
        onNext();
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  const mediaAspectClass =
    item.aspect === '1:1'
      ? 'aspect-square max-h-[72vh] mx-auto w-auto max-w-full'
      : item.aspect === '3:4'
        ? 'aspect-[3/4] max-h-[74vh] mx-auto w-auto max-w-full'
        : item.aspect === '4:3'
          ? 'aspect-[4/3]'
          : 'aspect-video';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] bg-[#0F0F13] border border-white/10 rounded-2xl overflow-y-auto grid grid-cols-1 lg:grid-cols-12 animate-lightbox-enter"
        onClick={(event) => event.stopPropagation()}
      >
        {/* High-contrast Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview"
          className="absolute top-4 right-4 z-20 inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#08080A]/85 border border-white/15 text-[#F4F4F5] hover:bg-[#F2B705] hover:text-[#08080A] hover:border-[#F2B705] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Media Stage */}
        <div className="lg:col-span-8 relative bg-[#08080A] flex flex-col justify-between min-h-[300px] sm:min-h-[420px] lg:min-h-[560px] p-4 sm:p-6">
          {/* Top Mode Switcher: Full View vs Mobile Feed Preview */}
          <div className="flex items-center justify-between gap-4 pb-4 pr-12">
            <div className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#14141A] border border-white/10">
              <button
                type="button"
                onClick={() => setPreviewMode('full')}
                className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  previewMode === 'full'
                    ? 'bg-[#F2B705] text-[#08080A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Full View
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('feed')}
                className={`inline-flex items-center gap-1.5 py-1.5 px-3 rounded-md text-xs font-medium transition-colors whitespace-nowrap ${
                  previewMode === 'feed'
                    ? 'bg-[#F2B705] text-[#08080A] font-semibold'
                    : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                Feed Size
              </button>
            </div>
          </div>

          {/* Stage Body */}
          <div className="flex-1 flex items-center justify-center">
            {previewMode === 'feed' ? (
              <div className="w-full max-w-[340px] rounded-xl bg-[#0F0F0F] border border-white/10 overflow-hidden shadow-2xl animate-lightbox-enter">
                <div className="relative aspect-video bg-black">
                  <ArtworkRenderer item={item} />
                  <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/85 text-[10px] font-medium text-white tabular-nums">
                    14:28
                  </span>
                </div>
                <div className="p-3.5 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#F2B705] text-[#08080A] font-display text-xs font-bold flex items-center justify-center shrink-0">
                    YS
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[#F4F4F5] leading-snug line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-xs text-[#A1A1AA] mt-1">
                      {item.client} · Feed readability check
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div
                key={item.id}
                className={`w-full rounded-xl overflow-hidden border border-white/[0.08] animate-lightbox-enter ${mediaAspectClass}`}
              >
                <ArtworkRenderer item={item} kenBurns />
              </div>
            )}
          </div>

          {/* Prev / Next Controls */}
          {hasMultiple && (
            <div className="pt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={onPrev}
                aria-label="Previous project"
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-lg bg-[#14141A] border border-white/10 text-xs font-medium text-[#F4F4F5] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                Previous
              </button>
              <button
                type="button"
                onClick={onNext}
                aria-label="Next project"
                className="inline-flex items-center gap-2 py-2 px-3.5 rounded-lg bg-[#14141A] border border-white/10 text-xs font-medium text-[#F4F4F5] hover:border-[#F2B705] hover:text-[#F2B705] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                Next
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Project Details Rail */}
        <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between gap-8 border-t lg:border-t-0 lg:border-l border-white/10">
          <div className="space-y-6 pr-8">
            <div>
              <p className="text-xs text-[#A1A1AA] mb-2">
                <span>{item.category}</span>
                <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                <span className="tabular-nums">{item.year}</span>
                <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                <span>{item.aspect}</span>
              </p>
              <h3
                id="lightbox-title"
                className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F5] text-balance"
              >
                {item.title}
              </h3>
              <p className="text-sm text-[#A1A1AA] mt-2">{item.client}</p>
            </div>

            <div className="pt-5 border-t border-white/10 space-y-4">
              <div>
                <h4 className="text-xs font-semibold text-[#F4F4F5] mb-1.5">
                  The Brief
                </h4>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {item.brief}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold text-[#F4F4F5] mb-1.5">
                  Creative Direction
                </h4>
                <p className="text-sm leading-relaxed text-[#A1A1AA]">
                  {item.approach}
                </p>
              </div>
            </div>

            <div className="pt-5 border-t border-white/10">
              <h4 className="text-xs font-semibold text-[#F4F4F5] mb-2.5">
                Deliverables
              </h4>
              <ul className="space-y-1.5">
                {item.deliverables.map((deliverable) => (
                  <li
                    key={deliverable}
                    className="text-sm text-[#A1A1AA] flex items-start gap-2.5"
                  >
                    <span className="text-[#F2B705] mt-0.5">—</span>
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-white/10">
            <button
              type="button"
              onClick={() => onBookSimilar(item)}
              className="w-full py-2.5 px-5 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
            >
              Book Similar Work
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onReplaceThumbnail(item)}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#F4F4F5] text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <Upload className="w-3.5 h-3.5" />
                Replace Thumbnail
              </button>

              {item.isCustom && (
                <button
                  type="button"
                  onClick={() => onDeleteItem(item)}
                  aria-label="Remove custom project"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-red-500/15 border border-white/10 hover:border-red-500/40 text-[#A1A1AA] hover:text-red-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
