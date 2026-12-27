import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { ArtworkRenderer } from './ArtworkRenderer';

interface AnimatedThumbnailCardProps {
  item: PortfolioItem;
  index: number;
  isWide?: boolean;
  onSelect: (item: PortfolioItem) => void;
}

function aspectClassFor(item: PortfolioItem, isWide: boolean): string {
  if (isWide) return 'aspect-[16/9]';
  if (item.aspect === '1:1') return 'aspect-square';
  if (item.aspect === '3:4') return 'aspect-[3/4]';
  if (item.aspect === '4:3') return 'aspect-[4/3]';
  return 'aspect-[16/9]';
}

export const AnimatedThumbnailCard: React.FC<AnimatedThumbnailCardProps> = ({
  item,
  index,
  isWide = false,
  onSelect,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovering: false });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 7).toFixed(2)),
      ry: Number((px * 8).toFixed(2)),
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovering: false });
  };

  const staggerDelay = Math.min(index * 70, 420);

  return (
    <article
      className="group flex flex-col animate-card-reveal"
      style={{ animationDelay: `${staggerDelay}ms` }}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="text-left w-full flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-2xl"
      >
        <div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="w-full"
          style={{ perspective: '1000px' }}
        >
          <div
            className={`w-full rounded-2xl overflow-hidden border transition-[border-color,box-shadow,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] bg-[#111115] ${
              tilt.hovering
                ? 'border-[#F2B705]/55 shadow-[0_24px_55px_-18px_rgba(242,183,5,0.22)]'
                : 'border-white/[0.09] shadow-none'
            } ${aspectClassFor(item, isWide)}`}
            style={{
              transform: tilt.hovering
                ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, -4px, 0)`
                : 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
            }}
          >
            <ArtworkRenderer
              item={item}
              interactive
              kenBurns={Boolean(isWide)}
              showSheen
            />
          </div>
        </div>

        <div className="pt-4 flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <p className="text-xs text-[#A1A1AA]">
              <span>{item.category}</span>
              <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
              <span className="tabular-nums">{item.year}</span>
              {item.isCustom && (
                <>
                  <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                  <span className="text-[#F2B705]">Uploaded</span>
                </>
              )}
            </p>
            <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-[#F4F4F5] group-hover:text-[#F2B705] transition-colors truncate">
              {item.title}
            </h3>
            <p className="text-sm text-[#71717A] truncate">{item.client}</p>
          </div>

          <span className="mt-1 inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/10 text-[#A1A1AA] group-hover:text-[#08080A] group-hover:bg-[#F2B705] group-hover:border-[#F2B705] group-hover:rotate-12 transition-all duration-200 shrink-0">
            <ArrowUpRight className="w-4 h-4" />
          </span>
        </div>
      </button>
    </article>
  );
};
