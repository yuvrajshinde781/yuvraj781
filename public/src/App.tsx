import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  Mail,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { AnimatedThumbnailCard } from './components/AnimatedThumbnailCard';
import { ArtworkRenderer } from './components/ArtworkRenderer';
import { HeroThumbnailStage } from './components/HeroThumbnailStage';
import { InquiryModal } from './components/InquiryModal';
import { LightboxModal } from './components/LightboxModal';
import { PrintPortfolioDeck } from './components/PrintPortfolioDeck';
import { UploadWorkModal } from './components/UploadWorkModal';
import {
  DESIGNER_PROFILE,
  HERO_REEL_IDS,
  INITIAL_PORTFOLIO_ITEMS,
  MARQUEE_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  STORAGE_KEYS,
  STUDIO_COMMITMENTS,
  WORK_CATEGORIES,
  type ClientInquiry,
  type PortfolioItem,
  type WorkCategory,
} from './data/portfolioData';

function loadPortfolioItems(): PortfolioItem[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.portfolio);
    if (!saved) return INITIAL_PORTFOLIO_ITEMS;
    const parsed = JSON.parse(saved) as PortfolioItem[];
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : INITIAL_PORTFOLIO_ITEMS;
  } catch {
    return INITIAL_PORTFOLIO_ITEMS;
  }
}

function loadInquiries(): ClientInquiry[] {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEYS.inquiries);
    if (!saved) return [];
    const parsed = JSON.parse(saved) as ClientInquiry[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [items, setItems] = useState<PortfolioItem[]>(loadPortfolioItems);
  const [inquiries, setInquiries] = useState<ClientInquiry[]>(loadInquiries);
  const [activeCategory, setActiveCategory] = useState<'All' | WorkCategory>('All');
  const [lightboxItemId, setLightboxItemId] = useState<string | null>(null);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryService, setInquiryService] = useState<string | undefined>(undefined);
  const [expandedService, setExpandedService] = useState<string | null>('01');
  const [emailCopied, setEmailCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [studioImageFailed, setStudioImageFailed] = useState(false);

  const hasCustomChanges = useMemo(() => {
    if (items.length !== INITIAL_PORTFOLIO_ITEMS.length) return true;
    return items.some((item, idx) => {
      const base = INITIAL_PORTFOLIO_ITEMS[idx];
      return (
        !base ||
        item.id !== base.id ||
        item.imageUrl !== base.imageUrl ||
        item.title !== base.title ||
        item.isCustom
      );
    });
  }, [items]);

  const heroItems = useMemo(() => {
    const preferred = HERO_REEL_IDS.map((id) =>
      items.find((item) => item.id === id),
    ).filter((entry): entry is PortfolioItem => Boolean(entry));
    if (preferred.length >= 2) return preferred;
    return items.filter((item) => item.aspect === '16:9').slice(0, 4);
  }, [items]);

  const reelItems = useMemo(() => {
    const wide = items.filter((item) => item.aspect === '16:9');
    const source = wide.length >= 3 ? wide : items;
    return [...source, ...source];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const allViewSplit = useMemo(() => {
    if (activeCategory !== 'All') {
      return { widescreen: filteredItems, editorialPair: [] as PortfolioItem[] };
    }
    const widescreen = filteredItems.filter(
      (item) => item.aspect === '16:9' || item.aspect === '4:3',
    );
    const editorialPair = filteredItems.filter(
      (item) => item.aspect === '1:1' || item.aspect === '3:4',
    );
    return { widescreen, editorialPair };
  }, [activeCategory, filteredItems]);

  const lightboxIndex = useMemo(() => {
    if (!lightboxItemId) return -1;
    return items.findIndex((item) => item.id === lightboxItemId);
  }, [items, lightboxItemId]);

  const lightboxItem = lightboxIndex >= 0 ? items[lightboxIndex] : null;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.portfolio, JSON.stringify(items));
    } catch {
      setToastMessage('Browser storage is full. Try uploading a smaller image.');
    }
  }, [items]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.inquiries, JSON.stringify(inquiries));
    } catch {
      // Ignore storage quota issues for inquiry log
    }
  }, [inquiries]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const openInquiry = (service?: string) => {
    setInquiryService(service);
    setInquiryOpen(true);
  };

  const handleSaveWork = (savedItem: PortfolioItem, isReplacement: boolean) => {
    setItems((prev) => {
      if (isReplacement) {
        return prev.map((existing) =>
          existing.id === savedItem.id ? savedItem : existing,
        );
      }
      return [savedItem, ...prev];
    });
    if (!isReplacement) {
      setActiveCategory('All');
    }
    setToastMessage(
      isReplacement
        ? 'Thumbnail updated in your gallery.'
        : 'New thumbnail added to your portfolio.',
    );
  };

  const handleDeleteCustomItem = (target: PortfolioItem) => {
    setItems((prev) => prev.filter((item) => item.id !== target.id));
    setLightboxItemId(null);
    setToastMessage('Removed item from portfolio.');
  };

  const handleResetGallery = () => {
    setItems(INITIAL_PORTFOLIO_ITEMS);
    setActiveCategory('All');
    setToastMessage('Restored featured thumbnails.');
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DESIGNER_PROFILE.email);
      setEmailCopied(true);
      setToastMessage('Email address copied to clipboard.');
      window.setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setToastMessage(DESIGNER_PROFILE.email);
    }
  };

  const handlePrevLightbox = () => {
    if (items.length < 2 || lightboxIndex < 0) return;
    const nextIdx = (lightboxIndex - 1 + items.length) % items.length;
    setLightboxItemId(items[nextIdx].id);
  };

  const handleNextLightbox = () => {
    if (items.length < 2 || lightboxIndex < 0) return;
    const nextIdx = (lightboxIndex + 1) % items.length;
    setLightboxItemId(items[nextIdx].id);
  };

  const handleExportPdf = () => {
    setLightboxItemId(null);
    setUploadOpen(false);
    setInquiryOpen(false);
    setToastMessage('Opening print dialog — choose "Save as PDF".');
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <PrintPortfolioDeck items={items} />
      <div className="no-print min-h-screen bg-[#08080A] text-[#F4F4F5] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 w-full bg-[#08080A]/90 backdrop-blur-md border-b border-white/[0.08]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-semibold tracking-tight text-[#F4F4F5] whitespace-nowrap shrink-0 hover:text-[#F2B705] transition-colors"
          >
            {DESIGNER_PROFILE.name}
          </a>

          {/* Zone 2: 4 concise single-line text nav links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]"
          >
            <a
              href="#work"
              className="whitespace-nowrap shrink-0 hover:text-[#F4F4F5] underline-offset-8 hover:underline decoration-[#F2B705] transition-colors"
            >
              Work
            </a>
            <a
              href="#services"
              className="whitespace-nowrap shrink-0 hover:text-[#F4F4F5] underline-offset-8 hover:underline decoration-[#F2B705] transition-colors"
            >
              Services
            </a>
            <a
              href="#process"
              className="whitespace-nowrap shrink-0 hover:text-[#F4F4F5] underline-offset-8 hover:underline decoration-[#F2B705] transition-colors"
            >
              Process
            </a>
            <a
              href="#contact"
              className="whitespace-nowrap shrink-0 hover:text-[#F4F4F5] underline-offset-8 hover:underline decoration-[#F2B705] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openInquiry()}
              className="py-2 px-4 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080A]"
            >
              Hire Me
            </button>
          </div>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section with Animated 3D Thumbnail Stage */}
        <section className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 sm:pt-14 lg:pt-20 pb-12 sm:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Typographic Column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-8">
              <div className="space-y-5">
                <p className="text-xs sm:text-sm text-[#A1A1AA]">
                  <span>{DESIGNER_PROFILE.role}</span>
                  <span aria-hidden="true" className="mx-2 text-[#52525B]">·</span>
                  <span>{DESIGNER_PROFILE.location}</span>
                </p>

                <h1 className="font-display text-[clamp(2.5rem,4.4vw,4.15rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5] text-balance">
                  Thumbnails built to stop the scroll and win the click.
                </h1>

                <p className="text-base leading-[1.65] text-[#A1A1AA] max-w-[46ch]">
                  High-contrast documentary covers, viral creator hooks, and
                  editorial collage artwork crafted to turn passing impressions
                  into loyal viewers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  className="inline-flex items-center gap-2 py-3 px-6 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <a
                  href="#work"
                  className="py-3 px-2 text-sm font-medium text-[#F4F4F5] hover:text-[#F2B705] underline underline-offset-8 decoration-white/25 hover:decoration-[#F2B705] transition-colors whitespace-nowrap shrink-0"
                >
                  View All Thumbnails
                </a>
              </div>
            </div>

            {/* Right Animated 3D Stacked Thumbnail Showreel */}
            <div className="lg:col-span-7">
              <HeroThumbnailStage
                items={heroItems}
                onInspect={(item) => setLightboxItemId(item.id)}
              />
            </div>
          </div>

          {/* Full-Width 4-Column Commitment Strip Below Hero Split */}
          <div className="mt-14 sm:mt-16 pt-8 pb-8 border-y border-white/[0.09] grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STUDIO_COMMITMENTS.map((entry) => (
              <div key={entry.metric} className="space-y-1.5">
                <p className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#F4F4F5] tabular-nums">
                  {entry.metric}
                </p>
                <p className="text-xs sm:text-sm leading-snug text-[#A1A1AA] max-w-[24ch]">
                  {entry.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Infinite Animated Thumbnail Motion Reel */}
        <section
          aria-label="Thumbnail motion reel"
          className="w-full overflow-hidden border-b border-white/[0.08] bg-[#0B0B0E] py-8 sm:py-10"
        >
          <div className="reel-track gap-5 sm:gap-6 px-3">
            {reelItems.map((item, idx) => (
              <button
                key={`${item.id}-reel-${idx}`}
                type="button"
                onClick={() => setLightboxItemId(item.id)}
                aria-label={`Open ${item.title}`}
                className="group relative w-[280px] sm:w-[340px] aspect-[16/9] rounded-xl overflow-hidden border border-white/[0.1] hover:border-[#F2B705]/70 bg-[#111115] transition-[border-color,transform] duration-300 hover:-translate-y-1 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <ArtworkRenderer item={item} interactive showSheen />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3.5 text-left">
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-[#F4F4F5] truncate">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-[#F2B705]">{item.category}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Subtle Editorial Marquee Divider */}
        <div
          aria-hidden="true"
          className="w-full overflow-hidden border-b border-white/[0.08] py-3.5 bg-[#08080A]"
        >
          <div className="marquee-track">
            {marqueeLoop.map((label, index) => (
              <div
                key={`${label}-${index}`}
                className="flex items-center text-sm font-medium text-[#A1A1AA] whitespace-nowrap"
              >
                <span className="px-6">{label}</span>
                <span className="text-[#F2B705]">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Work / Animated Thumbnail Showcase */}
        <section
          id="work"
          className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="space-y-2.5 max-w-xl">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] text-balance">
                Featured Thumbnails
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Hover over any piece for depth motion and light sheen. Click to
                inspect at full size or test how it reads inside a mobile YouTube feed.
              </p>
            </div>

            {/* Workspace Toolbar */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {hasCustomChanges && (
                <button
                  type="button"
                  onClick={handleResetGallery}
                  className="inline-flex items-center gap-1.5 py-2 px-3.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Restore Featured
                </button>
              )}
              <button
                type="button"
                onClick={handleExportPdf}
                className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/15 hover:border-[#F2B705]/60 text-xs font-semibold text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <Download className="w-3.5 h-3.5 text-[#F2B705]" />
                Download PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditingItem(null);
                  setUploadOpen(true);
                }}
                className="inline-flex items-center gap-2 py-2 px-4 rounded-lg bg-[#17171D] hover:bg-[#1F1F27] border border-white/15 hover:border-[#F2B705]/60 text-xs font-semibold text-[#F4F4F5] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
              >
                <Upload className="w-3.5 h-3.5 text-[#F2B705]" />
                Add Thumbnail
              </button>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-10">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#111115] border border-white/[0.08]"
            >
              {WORK_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`py-1.5 px-3.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                      isActive
                        ? 'bg-[#F2B705] text-[#08080A] font-semibold'
                        : 'text-[#A1A1AA] hover:text-[#F4F4F5]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gallery Layout */}
          {filteredItems.length === 0 ? (
            <div className="rounded-2xl border border-white/[0.08] bg-[#111115] p-12 text-center space-y-4">
              <p className="font-display text-xl font-medium text-[#F4F4F5]">
                No projects in {activeCategory} yet
              </p>
              <p className="text-sm text-[#A1A1AA]">
                Upload a thumbnail or switch back to view all featured work.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory('All')}
                className="py-2 px-4 rounded-lg bg-[#F2B705] text-[#08080A] text-sm font-semibold"
              >
                Show All Work
              </button>
            </div>
          ) : activeCategory === 'All' ? (
            <div className="space-y-12 lg:space-y-16">
              {/* Lead Widescreen 16:9 Grid */}
              {allViewSplit.widescreen.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                  {allViewSplit.widescreen.map((item, idx) => (
                    <div
                      key={item.id}
                      className={idx === 0 ? 'md:col-span-2' : ''}
                    >
                      <AnimatedThumbnailCard
                        item={item}
                        index={idx}
                        isWide={idx === 0}
                        onSelect={(chosen) => setLightboxItemId(chosen.id)}
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Balanced Showcase Sheet (1:1) & Vertical Poster (3:4) Pair */}
              {allViewSplit.editorialPair.length > 0 && (
                <div className="pt-10 border-t border-white/[0.08]">
                  <p className="text-xs text-[#A1A1AA] mb-8">
                    Series Presentation &amp; Vertical Cover Art
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
                    {allViewSplit.editorialPair.map((item, idx) => {
                      const colSpan =
                        item.aspect === '1:1' ? 'md:col-span-7' : 'md:col-span-5';
                      return (
                        <div key={item.id} className={colSpan}>
                          <AnimatedThumbnailCard
                            item={item}
                            index={idx + 4}
                            onSelect={(chosen) => setLightboxItemId(chosen.id)}
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 items-start">
              {filteredItems.map((item, idx) => (
                <AnimatedThumbnailCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onSelect={(chosen) => setLightboxItemId(chosen.id)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Services Editorial Index */}
        <section
          id="services"
          className="border-t border-white/[0.08] bg-[#0B0B0E] scroll-mt-16"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
            <div className="max-w-xl mb-12 space-y-2.5">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5]">
                Services &amp; Capabilities
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Clear deliverables, predictable turnaround, and thumbnails crafted
                for how real viewers scroll and choose what to watch.
              </p>
            </div>

            <div className="divide-y divide-white/[0.09] border-y border-white/[0.09]">
              {SERVICES.map((service) => {
                const isExpanded = expandedService === service.number;
                return (
                  <div key={service.number} className="py-6 sm:py-8">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedService(isExpanded ? null : service.number)
                      }
                      aria-expanded={isExpanded}
                      className="w-full flex items-center justify-between gap-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] rounded-lg"
                    >
                      <div className="flex items-baseline gap-4 sm:gap-8 min-w-0">
                        <span className="font-display text-sm font-semibold text-[#F2B705] tabular-nums shrink-0">
                          {service.number}.
                        </span>
                        <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#F4F4F5]">
                          {service.title}
                        </h3>
                      </div>

                      <div className="flex items-center gap-6 shrink-0">
                        <span className="hidden sm:inline text-xs text-[#A1A1AA]">
                          {service.turnaround}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#A1A1AA] transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-[#F2B705]' : ''
                          }`}
                        />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="mt-5 sm:pl-14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        <div className="lg:col-span-6 space-y-3">
                          <p className="text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                            {service.summary}
                          </p>
                          <p className="text-xs text-[#71717A]">
                            Ideal for:{' '}
                            <span className="text-[#A1A1AA]">
                              {service.idealFor}
                            </span>
                          </p>
                        </div>

                        <div className="lg:col-span-4 space-y-2">
                          <p className="text-xs font-semibold text-[#F4F4F5]">
                            What&apos;s Included
                          </p>
                          <ul className="space-y-1.5">
                            {service.deliverables.map((entry) => (
                              <li
                                key={entry}
                                className="text-sm text-[#A1A1AA] flex items-start gap-2"
                              >
                                <span className="text-[#F2B705]">—</span>
                                <span>{entry}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="lg:col-span-2 flex lg:justify-end">
                          <button
                            type="button"
                            onClick={() => openInquiry(service.title)}
                            className="inline-flex items-center gap-1.5 py-2.5 px-4 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                          >
                            Inquire
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Process & Creative Approach */}
        <section
          id="process"
          className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24 scroll-mt-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            {/* Studio Visual */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#111115] border border-white/[0.08] min-h-[280px] sm:min-h-[360px]">
              {studioImageFailed ? (
                <div className="w-full h-full bg-gradient-to-br from-[#191920] to-[#0B0B0E] p-8 flex items-end">
                  <p className="font-serif-editorial italic text-xl text-[#F4F4F5]">
                    Precision lighting, clean hierarchy, fast turnaround.
                  </p>
                </div>
              ) : (
                <>
                  <img
                    src={DESIGNER_PROFILE.studioImage}
                    alt="Calibrated studio monitor and warm desk lamp displaying amber and monochrome geometric composition"
                    referrerPolicy="no-referrer"
                    onError={() => setStudioImageFailed(true)}
                    className="w-full h-full object-cover object-[18%_50%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <p className="absolute left-6 right-6 bottom-6 text-xs text-[#F4F4F5]/85">
                    Every thumbnail is checked for contrast and clarity at both full 4K and phone feed size.
                  </p>
                </>
              )}
            </div>

            {/* Process Steps & Editorial Quote */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-10">
              <div className="space-y-4">
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#F4F4F5] text-balance">
                  How We Work Together
                </h2>
                <blockquote className="font-serif-editorial italic text-xl sm:text-2xl leading-snug text-[#F4F4F5]/90 max-w-[38ch] pt-1">
                  &ldquo;Great thumbnails don&apos;t shout louder—they tell the
                  story in less than half a second.&rdquo;
                </blockquote>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 pt-8 border-t border-white/[0.09]">
                {PROCESS_STEPS.map((step) => (
                  <div key={step.number} className="space-y-2">
                    <p className="font-display text-sm font-semibold text-[#F2B705] tabular-nums">
                      {step.number}
                    </p>
                    <h3 className="font-display text-base font-semibold text-[#F4F4F5]">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Direct Client Contact Section */}
        <section
          id="contact"
          className="border-t border-white/[0.08] bg-[#0B0B0E] scroll-mt-16"
        >
          <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-16 sm:py-24">
            <div className="rounded-2xl border border-white/[0.09] bg-[#111115] p-8 sm:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
              <div className="space-y-4 max-w-xl">
                <p className="text-xs sm:text-sm text-[#F2B705] font-medium">
                  {DESIGNER_PROFILE.availability}
                </p>
                <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#F4F4F5] text-balance">
                  Let&apos;s make your next upload impossible to scroll past.
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                  Reach out for single thumbnails, documentary series packaging,
                  or ongoing channel partnerships. Replies usually arrive within 24 hours.
                </p>
              </div>

              <div className="flex flex-col gap-3 shrink-0 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => openInquiry()}
                  className="inline-flex items-center justify-center gap-2 py-3 px-6 rounded-lg bg-[#F2B705] hover:bg-[#FFCA28] text-[#08080A] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  Send Project Brief
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleExportPdf}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/12 text-xs sm:text-sm font-medium text-[#F4F4F5] transition-colors whitespace-nowrap"
                >
                  <Download className="w-4 h-4 text-[#F2B705]" />
                  Download Portfolio PDF
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={`mailto:${DESIGNER_PROFILE.email}`}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm font-medium text-[#F4F4F5] transition-colors whitespace-nowrap"
                  >
                    <Mail className="w-4 h-4 text-[#A1A1AA]" />
                    <span>{DESIGNER_PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyEmail()}
                    aria-label="Copy email address"
                    className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-[#A1A1AA] hover:text-[#F4F4F5] transition-colors shrink-0"
                  >
                    {emailCopied ? (
                      <Check className="w-4 h-4 text-[#F2B705]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {inquiries.length > 0 && (
                  <p className="text-xs text-[#71717A] text-center sm:text-right pt-1">
                    {inquiries.length}{' '}
                    {inquiries.length === 1 ? 'brief prepared' : 'briefs prepared'} on
                    this device
                  </p>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-white/[0.08] bg-[#08080A]">
        <div className="mx-auto max-w-[1240px] px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#71717A]">
          <p>
            © <span className="tabular-nums">2026</span> {DESIGNER_PROFILE.name}. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#work" className="hover:text-[#F4F4F5] transition-colors">
              Work
            </a>
            <a href="#services" className="hover:text-[#F4F4F5] transition-colors">
              Services
            </a>
            <a href="#process" className="hover:text-[#F4F4F5] transition-colors">
              Process
            </a>
            <a
              href={`mailto:${DESIGNER_PROFILE.email}`}
              className="hover:text-[#F4F4F5] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-lg bg-[#17171D] border border-white/15 text-xs font-medium text-[#F4F4F5] shadow-xl whitespace-nowrap"
        >
          {toastMessage}
        </div>
      )}

      {/* Fullscreen Lightbox with Feed Preview */}
      <LightboxModal
        item={lightboxItem}
        onClose={() => setLightboxItemId(null)}
        onPrev={handlePrevLightbox}
        onNext={handleNextLightbox}
        hasMultiple={items.length > 1}
        onReplaceThumbnail={(item) => {
          setLightboxItemId(null);
          setEditingItem(item);
          setUploadOpen(true);
        }}
        onDeleteItem={handleDeleteCustomItem}
        onBookSimilar={(item) => {
          setLightboxItemId(null);
          openInquiry(item.category);
        }}
      />

      {/* Upload / Replace Thumbnail Modal */}
      <UploadWorkModal
        isOpen={uploadOpen}
        editingItem={editingItem}
        onClose={() => {
          setUploadOpen(false);
          setEditingItem(null);
        }}
        onSave={handleSaveWork}
      />

      {/* Project Inquiry Modal */}
      <InquiryModal
        isOpen={inquiryOpen}
        defaultService={inquiryService}
        onClose={() => setInquiryOpen(false)}
        onSubmitInquiry={(inquiry) => {
          setInquiries((prev) => [inquiry, ...prev]);
        }}
      />
      </div>
    </>
  );
}
