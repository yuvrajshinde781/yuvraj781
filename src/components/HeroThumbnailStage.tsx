import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { ArtworkRenderer } from './ArtworkRenderer';

interface HeroThumbnailStageProps {
  items: PortfolioItem[];
  onInspect: (item: PortfolioItem) => void;
}

export const HeroThumbnailStage: React.FC<HeroThumbnailStageProps> = ({
  items,
  onInspect,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const stageRef = useRef<HTMLDivElement | null>(null);

  const safeItems = items.slice(0, 4);
  const current = safeItems[activeIndex % Math.max(1, safeItems.length)];

  useEffect(() => {
    if (isPaused || safeItems.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % safeItems.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused, safeItems.length]);

  if (!current) return null;

  const nextIndex = (activeIndex + 1) % safeItems.length;
  const thirdIndex = (activeIndex + 2) % safeItems.length;

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 6).toFixed(2)),
      ry: Number((px * 7).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
    setIsPaused(false);
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full flex flex-col justify-center"
    >
      {/* 3D Layered Animated Deck */}
      <div
        className="relative w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] animate-hero-float"
        style={{ perspective: '1200px' }}
      >
        <div
          className="relative w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Back Layer Card 3 */}
          {safeItems[thirdIndex] && safeItems.length > 2 && (
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.08] bg-[#111115] opacity-35 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: 'translate3d(18px, -18px, 0) scale(0.92) rotate(2.2deg)',
              }}
            >
              <ArtworkRenderer item={safeItems[thirdIndex]} />
            </div>
          )}

          {/* Middle Layer Card 2 */}
          {safeItems[nextIndex] && safeItems.length > 1 && (
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-2xl overflow-hidden border border-white/[0.12] bg-[#14141A] opacity-60 pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: 'translate3d(10px, -10px, 0) scale(0.96) rotate(1.1deg)',
              }}
            >
              <ArtworkRenderer item={safeItems[nextIndex]} />
            </div>
          )}

          {/* Active Foreground Animated Thumbnail */}
          <button
            type="button"
            onClick={() => onInspect(current)}
            aria-label={`Inspect ${current.title} in fullscreen`}
            className="group absolute inset-0 w-full h-full rounded-2xl overflow-hidden border border-white/[0.18] bg-[#111115] shadow-[0_28px_70px_-20px_rgba(0,0,0,0.85)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
          >
            <div
              key={current.id}
              className="w-full h-full animate-lightbox-enter"
            >
              <ArtworkRenderer item={current} kenBurns showSheen />
            </div>

            {/* Measured Bottom Contrast Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/15 to-transparent pointer-events-none" />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-4 text-left">
              <div className="min-w-0">
                <p className="text-xs text-[#F4F4F5]/75">
                  <span>{current.category}</span>
                  <span aria-hidden="true" className="mx-1.5 text-[#F4F4F5]/40">·</span>
                  <span>{current.client}</span>
                </p>
                <p className="font-display text-lg sm:text-xl font-semibold text-[#F4F4F5] truncate mt-0.5">
                  {current.title}
                </p>
              </div>
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#F2B705] text-[#08080A] transition-transform duration-200 group-hover:scale-110 shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Interactive Reel Selector Rail Below Deck */}
      <div className="mt-5 flex items-center justify-between gap-4">
        <div className="grid grid-cols-4 gap-2 flex-1">
          {safeItems.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Show ${item.title}`}
                className="group text-left space-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-sm py-1"
              >
                <div className="h-[2px] w-full bg-white/15 overflow-hidden rounded-full">
                  {isActive && !isPaused ? (
                    <div
                      key={`${item.id}-${activeIndex}`}
                      className="h-full w-full bg-[#F2B705] animate-progress-fill"
                    />
                  ) : isActive ? (
                    <div className="h-full w-full bg-[#F2B705]" />
                  ) : null}
                </div>
                <p
                  className={`text-[11px] truncate transition-colors ${
                    isActive
                      ? 'text-[#F4F4F5] font-medium'
                      : 'text-[#71717A] group-hover:text-[#A1A1AA]'
                  }`}
                >
                  {item.title}
                </p>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsPaused((prev) => !prev)}
          aria-label={isPaused ? 'Play showcase reel' : 'Pause showcase reel'}
          className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-white/12 bg-white/5 hover:border-[#F2B705] text-[#A1A1AA] hover:text-[#F2B705] transition-colors shrink-0"
        >
          {isPaused ? (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          ) : (
            <Pause className="w-3.5 h-3.5" />
          )}
        </button>
      </div>
    </div>
  );
};
