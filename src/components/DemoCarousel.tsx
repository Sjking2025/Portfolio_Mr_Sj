import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { useDemo } from '@/contexts/DemoContext';
import GridMotion from '@/components/GridMotion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Grid2x2,
  Images,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  X,
} from 'lucide-react';

interface Screenshot {
  id: number;
  url: string;
  title: string;
  description?: string;
}

interface DemoCarouselProps {
  screenshots: Screenshot[];
  projectTitle: string;
  liveUrl?: string;
  githubUrl?: string;
  technologies?: string[];
  onClose: () => void;
}

const DemoCarousel: React.FC<DemoCarouselProps> = ({
  screenshots,
  projectTitle,
  liveUrl,
  githubUrl,
  technologies = [],
  onClose,
}) => {
  const { currentTheme } = useTheme();
  const primaryColor = currentTheme.preview.primary;

  const { setDemoActive } = useDemo();
  useEffect(() => {
    setDemoActive(true);
    return () => setDemoActive(false);
  }, [setDemoActive]);

  const [phase, setPhase] = useState<'intro' | 'carousel'>('intro');
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const thumbStripRef = useRef<HTMLDivElement>(null);

  const total = screenshots.length;

  const gridItems = useMemo(
    () => screenshots.map((shot) => ({ src: shot.url, alt: shot.title })),
    [screenshots]
  );

  useEffect(() => {
    setPhase('intro');
    const timer = window.setTimeout(() => {
      setPhase('carousel');
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [screenshots]);

  const goToPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goToNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % total);
  }, [total]);

  const goToIndex = useCallback(
    (idx: number) => {
      setDirection(idx > currentIndex ? 1 : -1);
      setCurrentIndex(idx);
    },
    [currentIndex]
  );

  useEffect(() => {
    if (phase !== 'carousel' || viewMode !== 'carousel' || !thumbStripRef.current) return;
    const activeBtn = thumbStripRef.current.children[currentIndex] as HTMLElement | undefined;
    activeBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [currentIndex, phase, viewMode]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else if (phase === 'carousel' && viewMode === 'grid') {
          setViewMode('carousel');
        } else {
          onClose();
        }
        return;
      }
      if (phase === 'intro') {
        if (e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          setPhase('carousel');
        }
        return;
      }
      if (e.key === 'ArrowLeft' && (viewMode === 'carousel' || isZoomed)) {
        goToPrev();
      } else if (e.key === 'ArrowRight' && (viewMode === 'carousel' || isZoomed)) {
        goToNext();
      } else if (e.key === ' ' && viewMode === 'carousel' && !isZoomed) {
        e.preventDefault();
        setIsAutoPlay((prev) => !prev);
      } else if (e.key.toLowerCase() === 'g' && !isZoomed) {
        setViewMode((prev) => (prev === 'carousel' ? 'grid' : 'carousel'));
      } else if ((e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'z') && viewMode === 'carousel') {
        setIsZoomed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToPrev, goToNext, onClose, phase, viewMode, isZoomed]);

  useEffect(() => {
    if (phase !== 'carousel' || viewMode !== 'carousel' || !isAutoPlay || isZoomed) return;
    const interval = setInterval(goToNext, 3500);
    return () => clearInterval(interval);
  }, [goToNext, phase, viewMode, isAutoPlay, isZoomed]);

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const displayHost = (() => {
    if (liveUrl && liveUrl !== '#') {
      try {
        return new URL(liveUrl).hostname;
      } catch {
        return liveUrl;
      }
    }
    return `${projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.app`;
  })();

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 36 : -36,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -36 : 36,
      opacity: 0,
    }),
  };

  const currentShot = screenshots[currentIndex];
  if (!currentShot) return null;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} interactive screenshot gallery`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      className="fixed inset-0 z-[99999] flex flex-col overflow-hidden bg-[#050811]/98 backdrop-blur-2xl"
    >
      {/* Subtle dynamic ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-25"
        style={{
          background: `radial-gradient(ellipse at 50% 45%, ${hexToRgba(primaryColor, 0.2)}, transparent 65%)`,
        }}
      />

      {/* ================= COMPACT TOP TOOLBAR ================= */}
      <header className="relative z-20 flex items-center justify-between gap-3 px-4 sm:px-6 py-2.5 border-b border-white/[0.08] bg-background/50 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery and return to projects"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-white/10 bg-white/[0.05] text-xs font-medium text-foreground hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="min-w-0 flex items-center gap-2.5">
            <h2 className="text-sm sm:text-base font-bold font-display text-white truncate">
              {projectTitle}
            </h2>
            {technologies.length > 0 && (
              <div className="hidden xl:flex items-center gap-1.5">
                {technologies.slice(0, 3).map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.08] text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {phase === 'intro' ? (
            <button
              type="button"
              onClick={() => setPhase('carousel')}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/15 bg-white/[0.06] text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <span>Skip Intro</span>
              <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          ) : (
            <>
              {/* Stage vs All Grid Switcher */}
              <div
                role="tablist"
                aria-label="Gallery view mode"
                className="inline-flex items-center p-0.5 rounded-xl border border-white/10 bg-white/[0.04]"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'carousel'}
                  onClick={() => setViewMode('carousel')}
                  className={`relative px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'carousel' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {viewMode === 'carousel' && (
                    <motion.span
                      layoutId="gallery-view-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary -z-10"
                    />
                  )}
                  <Images className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Stage</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === 'grid'}
                  onClick={() => setViewMode('grid')}
                  className={`relative px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
                    viewMode === 'grid' ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {viewMode === 'grid' && (
                    <motion.span
                      layoutId="gallery-view-pill"
                      transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-primary -z-10"
                    />
                  )}
                  <Grid2x2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden sm:inline">Grid ({total})</span>
                </button>
              </div>

              {viewMode === 'carousel' && (
                <button
                  type="button"
                  onClick={() => setIsAutoPlay((prev) => !prev)}
                  aria-label={isAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                    isAutoPlay
                      ? 'border-primary/50 bg-primary/15 text-primary'
                      : 'border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10'
                  }`}
                >
                  {isAutoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span className="hidden md:inline">{isAutoPlay ? 'Pause' : 'Play'}</span>
                </button>
              )}
            </>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${projectTitle} on GitHub`}
              className="hidden sm:inline-flex items-center justify-center p-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}

          {liveUrl && liveUrl !== '#' && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
            >
              <span className="hidden sm:inline">Live App</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="p-1.5 rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence mode="wait">
        {phase === 'intro' ? (
          <motion.div
            key="grid-intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setPhase('carousel')}
            role="button"
            tabIndex={0}
            aria-label={`Previewing ${projectTitle} screens, click to enter demo`}
            className="relative z-10 flex-1 min-h-0 overflow-hidden cursor-pointer select-none"
          >
            <GridMotion
              items={gridItems}
              rows={4}
              aspectRatio={1.55}
              gap={16}
              radius={14}
              angle={-10}
              tilt={8}
              speed={44}
              direction="alternate"
              parallax={0.6}
              spotlight={0.75}
              dim={0.22}
              fade={0.55}
              theme="dark"
              tileColor="#0b101d"
              className="w-full h-full"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
              style={{
                background:
                  'radial-gradient(circle at center, rgba(5, 8, 17, 0.72) 0%, rgba(5, 8, 17, 0.34) 55%, transparent 100%)',
              }}
            >
              <motion.div
                initial={{ opacity: 0, y: 12, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="px-6 py-4 rounded-2xl border border-white/15 bg-[#050811]/80 backdrop-blur-xl shadow-2xl max-w-lg"
              >
                <span className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full border border-white/10 bg-white/[0.06] text-[11px] font-mono uppercase tracking-[0.18em] text-primary mb-2">
                  {total} Interactive Screens
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold font-display tracking-tight text-white">
                  {projectTitle}
                </h3>
                <p className="mt-1.5 text-xs text-muted-foreground">
                  Launching demo stage &mdash; click anywhere to enter immediately
                </p>
              </motion.div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="gallery-stage"
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex-1 flex flex-col min-h-0"
          >
            {/* ================= MAX-VIEWPORT STAGE MODE ================= */}
            {viewMode === 'carousel' ? (
        <div className="relative z-10 flex-1 flex flex-col min-h-0 px-3 sm:px-6 pt-3 pb-3 gap-2.5">
          {/* Primary Viewport (fills maximum available space cleanly) */}
          <div className="relative flex-1 min-h-0 w-full max-w-[1440px] mx-auto flex items-center justify-center gap-2 sm:gap-3">
            {/* Previous Button */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous screenshot"
              className="hidden sm:flex shrink-0 w-10 h-10 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/15 hover:border-white/30 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Full-Size Browser Mockup Stage */}
            <div className="flex-1 h-full min-h-0 flex items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.14}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -50 || info.velocity.x < -250) {
                      goToNext();
                    } else if (info.offset.x > 50 || info.velocity.x > 250) {
                      goToPrev();
                    }
                  }}
                  className="w-full h-full flex flex-col rounded-2xl overflow-hidden border bg-[#090d16] shadow-2xl cursor-grab active:cursor-grabbing"
                  style={{
                    borderColor: hexToRgba(primaryColor, 0.3),
                    boxShadow: `0 25px 60px -15px rgba(0,0,0,0.8), 0 0 40px -15px ${hexToRgba(primaryColor, 0.2)}`,
                  }}
                >
                  {/* Slim Browser Chrome */}
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2 border-b border-white/[0.07] bg-white/[0.025] shrink-0">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/75" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/75" />
                    </div>

                    <div className="flex-1 max-w-lg mx-auto flex items-center justify-center gap-2 rounded-md bg-black/40 border border-white/[0.06] px-3 py-0.5 text-[11px] font-mono text-muted-foreground truncate">
                      <span className="truncate">{displayHost}</span>
                      <span className="text-white/20">/</span>
                      <span className="text-primary font-semibold tabular-nums shrink-0">
                        {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsZoomed(true)}
                      aria-label="Expand screenshot fullscreen"
                      title="Expand fullscreen (F)"
                      className="p-1 rounded-md hover:bg-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Clean Unobstructed Image Viewport */}
                  <div
                    onDoubleClick={() => setIsZoomed(true)}
                    className="relative flex-1 min-h-0 flex items-center justify-center bg-[#060911] p-1.5 sm:p-2 overflow-hidden"
                  >
                    <img
                      src={currentShot.url}
                      alt={currentShot.title}
                      draggable={false}
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded-md select-none"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Button */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next screenshot"
              className="hidden sm:flex shrink-0 w-10 h-10 rounded-xl border border-white/15 bg-white/[0.05] hover:bg-white/15 hover:border-white/30 text-white items-center justify-center transition-all cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Compact Footer: Caption + Slim Filmstrip */}
          <div className="max-w-[1440px] w-full mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 px-1 shrink-0">
            {/* Active Screen Title & Description */}
            <div className="min-w-0 lg:max-w-xl space-y-0.5">
              <div className="flex items-center justify-between sm:justify-start gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-1.5 py-0.5 rounded bg-primary/15 border border-primary/30 text-[10px] font-mono font-semibold text-primary tabular-nums shrink-0">
                    {String(currentIndex + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold font-display text-white truncate">
                    {currentShot.title}
                  </h3>
                </div>

                {/* Mobile inline nav */}
                <div className="flex sm:hidden items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={goToPrev}
                    aria-label="Previous"
                    className="p-1.5 rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goToNext}
                    aria-label="Next"
                    className="p-1.5 rounded-lg border border-white/15 bg-white/5 text-white cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">
                {currentShot.description || `Interface preview of ${currentShot.title}.`}
              </p>
            </div>

            {/* Slim Thumbnail Strip */}
            <div
              ref={thumbStripRef}
              className="flex items-center gap-2 overflow-x-auto py-1 lg:max-w-2xl"
            >
              {screenshots.map((shot, idx) => {
                const isActive = idx === currentIndex;
                return (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() => goToIndex(idx)}
                    title={shot.title}
                    aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative shrink-0 w-16 sm:w-20 h-10 sm:h-11 rounded-lg overflow-hidden border transition-all duration-150 cursor-pointer ${
                      isActive ? 'opacity-100 scale-105' : 'opacity-45 hover:opacity-85 border-white/10'
                    }`}
                    style={{
                      borderColor: isActive ? primaryColor : undefined,
                      boxShadow: isActive ? `0 0 12px ${hexToRgba(primaryColor, 0.45)}` : undefined,
                    }}
                  >
                    <img
                      src={shot.url}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ================= ALL SCREENS GRID OVERVIEW MODE ================= */
        <div className="relative z-10 flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {screenshots.map((shot, idx) => {
              const isActive = idx === currentIndex;
              return (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => {
                    goToIndex(idx);
                    setViewMode('carousel');
                  }}
                  className={`group text-left rounded-2xl overflow-hidden border bg-white/[0.03] hover:bg-white/[0.06] transition-all duration-200 flex flex-col cursor-pointer ${
                    isActive ? 'border-primary ring-1 ring-primary/50' : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#070a12] border-b border-white/[0.07]">
                    <img
                      src={shot.url}
                      alt={shot.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md border border-white/15 text-[10px] font-mono text-white tabular-nums">
                      #{String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="p-4 space-y-1.5 flex-1">
                    <h3 className="text-sm font-bold font-display text-white group-hover:text-primary transition-colors line-clamp-1">
                      {shot.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                      {shot.description || `View of ${shot.title}.`}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FULLSCREEN ZOOM LIGHTBOX ================= */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-[100000] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-3 sm:p-6"
          >
            <div className="absolute top-4 right-4 flex items-center gap-2 z-20">
              <span className="px-3 py-1.5 rounded-xl border border-white/15 bg-white/10 text-xs font-mono text-white tabular-nums">
                {String(currentIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')} — {currentShot.title}
              </span>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Exit fullscreen zoom"
                className="p-2.5 rounded-xl border border-white/15 bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToPrev();
              }}
              aria-label="Previous zoomed screenshot"
              className="absolute left-3 sm:left-6 z-20 p-3 rounded-2xl border border-white/15 bg-black/70 hover:bg-white/15 text-white cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={currentShot.url}
              alt={currentShot.title}
              onClick={(e) => e.stopPropagation()}
              className="max-w-[96vw] max-h-[88vh] w-auto h-auto object-contain rounded-xl border border-white/15 shadow-2xl"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              aria-label="Next zoomed screenshot"
              className="absolute right-3 sm:right-6 z-20 p-3 rounded-2xl border border-white/15 bg-black/70 hover:bg-white/15 text-white cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default DemoCarousel;
