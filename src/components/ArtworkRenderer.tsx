import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';

interface ArtworkRendererProps {
  item: PortfolioItem;
  className?: string;
  interactive?: boolean;
  kenBurns?: boolean;
  showSheen?: boolean;
}

export const ArtworkRenderer: React.FC<ArtworkRendererProps> = ({
  item,
  className = '',
  interactive = false,
  kenBurns = false,
  showSheen = false,
}) => {
  const [imageError, setImageError] = useState(false);

  const positionClass =
    item.objectPosition === 'top' ? 'object-top' : 'object-center';

  const hoverClass = interactive
    ? 'transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]'
    : '';

  const motionClass = kenBurns ? 'animate-ken-burns' : '';

  if (!item.imageUrl || imageError) {
    return (
      <div
        className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#17171D] via-[#111115] to-[#0C0C0F] flex flex-col items-center justify-center p-6 text-center ${className}`}
      >
        <Layers className="w-8 h-8 text-[#F2B705]/70 mb-3" strokeWidth={1.5} />
        <p className="font-display text-sm font-medium text-[#F4F4F5] max-w-xs">
          {item.title}
        </p>
        <p className="text-xs text-[#71717A] mt-1">{item.category}</p>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-[#111115] ${className}`}>
      <img
        src={item.imageUrl}
        alt={item.imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`w-full h-full object-cover ${positionClass} ${motionClass} ${hoverClass}`}
      />
      {showSheen && <span className="thumbnail-sheen" aria-hidden="true" />}
    </div>
  );
};
