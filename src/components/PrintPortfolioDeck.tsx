import React from 'react';
import {
  DESIGNER_PROFILE,
  SERVICES,
  STUDIO_COMMITMENTS,
  type PortfolioItem,
} from '../data/portfolioData';

interface PrintPortfolioDeckProps {
  items: PortfolioItem[];
}

export const PrintPortfolioDeck: React.FC<PrintPortfolioDeckProps> = ({
  items,
}) => {
  const wideItems = items.filter(
    (item) => item.aspect === '16:9' || item.aspect === '4:3',
  );
  const verticalOrSquare = items.filter(
    (item) => item.aspect === '1:1' || item.aspect === '3:4',
  );

  // Group widescreen thumbnails in clean pairs of 2 per landscape page
  const widePages: PortfolioItem[][] = [];
  for (let i = 0; i < wideItems.length; i += 2) {
    widePages.push(wideItems.slice(i, i + 2));
  }

  return (
    <div className="print-only bg-[#08080A] text-[#F4F4F5]">
      {/* Page 1: Editorial Cover Sheet */}
      <section className="print-page flex flex-col justify-between min-h-[180mm] p-8 border border-white/10 rounded-xl bg-[#08080A]">
        <div className="flex items-center justify-between border-b border-white/15 pb-5">
          <span className="font-display text-xl font-semibold tracking-tight text-[#F4F4F5]">
            {DESIGNER_PROFILE.name}
          </span>
          <span className="text-xs text-[#A1A1AA]">
            {DESIGNER_PROFILE.role} · 2026
          </span>
        </div>

        <div className="grid grid-cols-12 gap-8 items-center my-8">
          <div className="col-span-6 space-y-5">
            <p className="text-xs font-semibold text-[#F2B705]">
              Selected Client Portfolio
            </p>
            <h1 className="font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#F4F4F5]">
              Thumbnails built to stop the scroll and win the click.
            </h1>
            <p className="text-sm leading-relaxed text-[#A1A1AA] max-w-md">
              High-contrast documentary covers, viral creator thumbnails, and
              vertical poster artwork designed for maximum feed clarity and
              instant viewer intrigue.
            </p>
            <p className="text-xs text-[#F4F4F5] pt-2">
              {DESIGNER_PROFILE.email}
            </p>
          </div>
          <div className="col-span-6 space-y-4">
            {items[0] && (
              <div className="rounded-xl overflow-hidden border border-white/15 aspect-video bg-[#111115]">
                <img
                  src={items[0].imageUrl}
                  alt={items[0].imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              {STUDIO_COMMITMENTS.map((item) => (
                <div
                  key={item.metric}
                  className="p-3 rounded-lg bg-[#111115] border border-white/10"
                >
                  <p className="font-display text-lg font-semibold text-[#F2B705] tabular-nums">
                    {item.metric}
                  </p>
                  <p className="text-[11px] text-[#A1A1AA] leading-snug mt-0.5">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-white/15 pt-4 text-xs text-[#71717A]">
          <span>{DESIGNER_PROFILE.location}</span>
          <span>{items.length} Featured Works</span>
        </div>
      </section>

      {/* Widescreen Thumbnail Showcase Pages (2 per page) */}
      {widePages.map((pair, pageIdx) => (
        <section
          key={`wide-page-${pageIdx}`}
          className="print-page flex flex-col justify-between min-h-[180mm] p-8 border border-white/10 rounded-xl bg-[#08080A]"
        >
          <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-6">
            <span className="font-display text-sm font-semibold text-[#F4F4F5]">
              Featured Thumbnails
            </span>
            <span className="text-xs text-[#A1A1AA] tabular-nums">
              Page {pageIdx + 2}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-8 flex-1 items-start">
            {pair.map((item) => (
              <div key={item.id} className="space-y-3">
                <div className="rounded-xl overflow-hidden border border-white/15 aspect-video bg-[#111115]">
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${
                      item.objectPosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] text-[#F2B705]">
                    {item.category} · {item.year}
                  </p>
                  <h2 className="font-display text-lg font-semibold text-[#F4F4F5]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#A1A1AA] leading-relaxed">
                    {item.approach}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-[#71717A]">
            <span>{DESIGNER_PROFILE.name}</span>
            <span>{DESIGNER_PROFILE.email}</span>
          </div>
        </section>
      ))}

      {/* Vertical Poster & Series Sheet Page */}
      {verticalOrSquare.length > 0 && (
        <section className="print-page flex flex-col justify-between min-h-[180mm] p-8 border border-white/10 rounded-xl bg-[#08080A]">
          <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-6">
            <span className="font-display text-sm font-semibold text-[#F4F4F5]">
              Series Sheet &amp; Vertical Cover Art
            </span>
            <span className="text-xs text-[#A1A1AA] tabular-nums">
              Page {widePages.length + 2}
            </span>
          </div>

          <div className="grid grid-cols-12 gap-8 items-start flex-1">
            {verticalOrSquare.map((item) => (
              <div
                key={item.id}
                className={
                  item.aspect === '1:1'
                    ? 'col-span-7 space-y-3'
                    : 'col-span-5 space-y-3'
                }
              >
                <div
                  className={`rounded-xl overflow-hidden border border-white/15 bg-[#111115] ${
                    item.aspect === '1:1' ? 'aspect-square max-h-[118mm]' : 'aspect-[3/4] max-h-[118mm]'
                  }`}
                >
                  <img
                    src={item.imageUrl}
                    alt={item.imageAlt}
                    className={`w-full h-full object-cover ${
                      item.objectPosition === 'top' ? 'object-top' : 'object-center'
                    }`}
                  />
                </div>
                <div className="space-y-1">
                  <p className="text-[11px] text-[#F2B705]">
                    {item.category} · {item.year}
                  </p>
                  <h2 className="font-display text-base font-semibold text-[#F4F4F5]">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#A1A1AA]">{item.client}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between border-t border-white/15 pt-3 text-[11px] text-[#71717A]">
            <span>{DESIGNER_PROFILE.name}</span>
            <span>{DESIGNER_PROFILE.email}</span>
          </div>
        </section>
      )}

      {/* Final Page: Services & Contact */}
      <section className="print-page flex flex-col justify-between min-h-[180mm] p-8 border border-white/10 rounded-xl bg-[#08080A]">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <span className="font-display text-sm font-semibold text-[#F4F4F5]">
            Services &amp; Contact
          </span>
          <span className="text-xs text-[#F2B705]">
            {DESIGNER_PROFILE.availability}
          </span>
        </div>

        <div className="space-y-6 my-6">
          <h2 className="font-display text-3xl font-semibold text-[#F4F4F5]">
            Work With {DESIGNER_PROFILE.name}
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.number}
                className="p-5 rounded-xl bg-[#111115] border border-white/10 space-y-2"
              >
                <p className="font-display text-sm font-semibold text-[#F2B705] tabular-nums">
                  {service.number}
                </p>
                <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                  {service.title}
                </h3>
                <p className="text-xs text-[#A1A1AA] leading-relaxed">
                  {service.summary}
                </p>
                <p className="text-[11px] text-[#F4F4F5] pt-2 border-t border-white/10">
                  Turnaround: {service.turnaround}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 rounded-xl bg-[#111115] border border-white/15 flex items-center justify-between">
          <div>
            <p className="text-xs text-[#A1A1AA]">Start a Project</p>
            <p className="font-display text-2xl font-semibold text-[#F4F4F5] mt-1">
              {DESIGNER_PROFILE.email}
            </p>
          </div>
          <p className="text-xs text-[#A1A1AA] max-w-xs text-right">
            Replies usually arrive within 24 hours for single thumbnails, series
            packs, and monthly creator retainers.
          </p>
        </div>
      </section>
    </div>
  );
};
