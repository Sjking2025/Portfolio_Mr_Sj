import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { useDemo } from '@/contexts/DemoContext';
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

  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const thumbStripRef = useRef<HTMLDivElement>(null);

  const total = screenshots.length;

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

  // Keep active thumbnail centered in the bottom filmstrip
  useEffect(() => {
    if (viewMode !== 'carousel' || !thumbStripRef.current) return;
    const activeBtn = thumbStripRef.current.children[currentIndex] as HTMLElement | undefined;
    activeBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }, [currentIndex, viewMode]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isZoomed) {
          setIsZoomed(false);
        } else if (viewMode === 'grid') {
          setViewMode('carousel');
        } else {
          onClose();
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
  }, [goToPrev, goToNext, onClose, viewMode, isZoomed]);

  // Autoplay timer
  useEffect(() => {
    if (viewMode !== 'carousel' || !isAutoPlay || isZoomed) return;
    const interval = setInterval(goToNext, 3500);
    return () => clearInterval(interval);
  }, [goToNext, viewMode, isAutoPlay, isZoomed]);

  const getIndex = (offset: number) => (currentIndex + offset + total) % total;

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
    return `${projectTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.local`;
  })();

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 140 : -140,
      opacity: 0,
      scale: 0.97,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -140 : 140,
      opacity: 0,
      scale: 0.97,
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
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-[99999] flex flex-col overflow-hidden bg-[#050811]/95 backdrop-blur-2xl"
    >
      {/* Subtle dynamic ambient glow matching active theme */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${hexToRgba(primaryColor, 0.22)}, transparent 62%)`,
        }}
      />

      {/* ================= HEADER TOOLBAR ================= */}
      <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-background/40 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery and return to projects"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/[0.05] text-xs sm:text-sm font-medium text-foreground hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Projects</span>
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base sm:text-lg font-bold font-display text-white truncate">
                {projectTitle}
              </h2>
              <span className="hidden md:inline-flex items-center rounded-md bg-white/[0.06] border border-white/10 px-2 py-0.5 text-[11px] font-mono text-muted-foreground tabular-nums">
                {total} Screens
              </span>
            </div>
            {technologies.length > 0 && (
              <div className="hidden lg:flex items-center gap-1.5 mt-0.5">
                {technologies.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-[11px] text-muted-foreground">
                    {tech}
                    <span className="ml-1.5 text-white/20">•</span>
                  </span>
                ))}
                <span className="text-[11px] font-mono text-primary/80">
                  ← → Navigate • G Grid • F Zoom
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Carousel vs Grid Switcher */}
          <div
            role="tablist"
            aria-label="Gallery view mode"
            className="inline-flex items-center p-1 rounded-xl border border-white/10 bg-white/[0.04]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'carousel'}
              onClick={() => setViewMode('carousel')}
              className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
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
              className={`relative px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer ${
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
              <span className="hidden sm:inline">All ({total})</span>
            </button>
          </div>

          {/* Autoplay Toggle (Carousel mode only) */}
          {viewMode === 'carousel' && (
            <button
              type="button"
              onClick={() => setIsAutoPlay((prev) => !prev)}
              aria-label={isAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-medium transition-colors cursor-pointer ${
                isAutoPlay
                  ? 'border-primary/50 bg-primary/15 text-primary'
                  : 'border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10'
              }`}
            >
              {isAutoPlay ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span className="hidden md:inline">{isAutoPlay ? 'Playing' : 'Auto'}</span>
            </button>
          )}

          {/* GitHub Link */}
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${projectTitle} on GitHub`}
              className="hidden sm:inline-flex items-center justify-center p-2 rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}

          {/* Live App Link */}
          {liveUrl && liveUrl !== '#' && (
            <a
              href={liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
            >
              <span className="hidden sm:inline">Live App</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery"
            className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* ================= STAGE / CAROUSEL MODE ================= */}
      {viewMode === 'carousel' ? (
        <div className="relative z-10 flex-1 flex flex-col justify-between min-h-0 px-3 sm:px-6 py-4 gap-3">
          {/* 3D Coverflow Stage */}
          <div
            className="flex-1 flex items-center justify-center relative min-h-0 w-full max-w-7xl mx-auto"
            style={{ perspective: '1400px' }}
          >
            {/* Left Side-Peek Card (Desktop) */}
            {total > 2 && (
              <button
                type="button"
                onClick={goToPrev}
                aria-label={`Previous: ${screenshots[getIndex(-1)].title}`}
                className="hidden xl:block absolute left-2 w-[340px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#0b101b] opacity-35 hover:opacity-60 transition-all duration-300 cursor-pointer z-0 shadow-2xl"
                style={{
                  transform: 'translateX(-15%) scale(0.84) rotateY(16deg)',
                }}
              >
                <img
                  src={screenshots[getIndex(-1)].url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale-[40%]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-background/60" />
              </button>
            )}

            {/* Right Side-Peek Card (Desktop) */}
            {total > 2 && (
              <button
                type="button"
                onClick={goToNext}
                aria-label={`Next: ${screenshots[getIndex(1)].title}`}
                className="hidden xl:block absolute right-2 w-[340px] aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-[#0b101b] opacity-35 hover:opacity-60 transition-all duration-300 cursor-pointer z-0 shadow-2xl"
                style={{
                  transform: 'translateX(15%) scale(0.84) rotateY(-16deg)',
                }}
              >
                <img
                  src={screenshots[getIndex(1)].url}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale-[40%]"
                />
                <div className="absolute inset-0 bg-gradient-to-l from-background/80 via-transparent to-background/60" />
              </button>
            )}

            {/* Prev Arrow Button */}
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous screenshot"
              className="hidden sm:flex absolute left-2 md:left-6 z-30 w-11 h-11 rounded-2xl border border-white/15 bg-background/80 backdrop-blur-xl hover:bg-white/15 hover:border-white/30 text-white items-center justify-center transition-all shadow-xl cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Center Browser Mockup Viewport (Draggable / Swipeable) */}
            <div className="relative z-20 w-full max-w-4xl h-full max-h-[58vh] flex items-center justify-center px-1 sm:px-14">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.18}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60 || info.velocity.x < -300) {
                      goToNext();
                    } else if (info.offset.x > 60 || info.velocity.x > 300) {
                      goToPrev();
                    }
                  }}
                  className="w-full h-full flex flex-col rounded-2xl overflow-hidden border bg-[#0b0f19] shadow-2xl cursor-grab active:cursor-grabbing"
                  style={{
                    borderColor: hexToRgba(primaryColor, 0.35),
                    boxShadow: `0 28px 70px -15px rgba(0,0,0,0.85), 0 0 50px -15px ${hexToRgba(primaryColor, 0.3)}`,
                  }}
                >
                  {/* Realistic Browser Window Chrome */}
                  <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 border-b border-white/[0.08] bg-white/[0.03] shrink-0">
                    <div className="flex items-center gap-1.5" aria-hidden="true">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>

                    <div className="flex-1 max-w-md mx-auto flex items-center justify-center gap-2 rounded-lg bg-black/40 border border-white/[0.07] px-3 py-1 text-[11px] font-mono text-muted-foreground truncate">
                      <span className="truncate">{displayHost}</span>
                      <span className="text-white/20">/</span>
                      <span className="text-primary font-semibold tabular-nums shrink-0">
                        {String(currentIndex + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsZoomed(true)}
                      aria-label="Inspect screenshot fullscreen"
                      title="Expand fullscreen (F)"
                      className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-white transition-colors cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Autoplay Progress Strip */}
                  {isAutoPlay && (
                    <div className="h-0.5 w-full bg-white/5 overflow-hidden shrink-0">
                      <motion.div
                        key={`progress-${currentIndex}`}
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 3.5, ease: 'linear' }}
                        className="h-full"
                        style={{ backgroundColor: primaryColor }}
                      />
                    </div>
                  )}

                  {/* Image Canvas */}
                  <div
                    onDoubleClick={() => setIsZoomed(true)}
                    className="relative flex-1 min-h-0 flex items-center justify-center bg-[#070a12] p-2 sm:p-3 overflow-hidden"
                  >
                    <img
                      src={currentShot.url}
                      alt={currentShot.title}
                      draggable={false}
                      className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg select-none"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Next Arrow Button */}
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next screenshot"
              className="hidden sm:flex absolute right-2 md:right-6 z-30 w-11 h-11 rounded-2xl border border-white/15 bg-background/80 backdrop-blur-xl hover:bg-white/15 hover:border-white/30 text-white items-center justify-center transition-all shadow-xl cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          {/* Caption & Mobile Nav */}
          <div className="max-w-3xl mx-auto w-full text-center space-y-1.5 shrink-0 px-2">
            <div className="flex items-center justify-center gap-2 sm:hidden pb-1">
              <button
                type="button"
                onClick={goToPrev}
                className="px-3.5 py-1.5 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" /> Prev
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className="px-3.5 py-1.5 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" /> Zoom
              </button>
              <button
                type="button"
                onClick={goToNext}
                className="px-3.5 py-1.5 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium inline-flex items-center gap-1 cursor-pointer"
              >
                Next <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2.5">
              <span className="px-2 py-0.5 rounded-md bg-primary/15 border border-primary/30 text-[11px] font-mono font-semibold text-primary tabular-nums">
                #{String(currentIndex + 1).padStart(2, '0')}
              </span>
              <h3 className="text-base sm:text-xl font-bold font-display text-white">
                {currentShot.title}
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
              {currentShot.description || `Interface view of ${currentShot.title}.`}
            </p>
          </div>

          {/* Synchronized Bottom Thumbnail Filmstrip */}
          <div className="w-full max-w-5xl mx-auto shrink-0">
            <div
              ref={thumbStripRef}
              className="flex items-center gap-2.5 overflow-x-auto py-1.5 px-1"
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
                    className={`group relative shrink-0 w-24 sm:w-28 h-14 sm:h-16 rounded-xl overflow-hidden border-2 transition-all duration-150 cursor-pointer ${
                      isActive
                        ? 'opacity-100 scale-[1.04]'
                        : 'opacity-45 hover:opacity-85 border-white/10'
                    }`}
                    style={{
                      borderColor: isActive ? primaryColor : undefined,
                      boxShadow: isActive ? `0 0 16px ${hexToRgba(primaryColor, 0.45)}` : undefined,
                    }}
                  >
                    <img
                      src={shot.url}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 px-1.5 py-0.5 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between text-[9px] font-mono text-white/90">
                      <span className="truncate max-w-[70px]">{shot.title}</span>
                      <span className="tabular-nums opacity-75">{idx + 1}</span>
                    </div>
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

      {/* ================= FULLSCREEN ZOOM LIGHTBOX ================= */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIsZoomed(false)}
            className="fixed inset-0 z-[100000] bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-center p-4 sm:p-8"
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
              className="max-w-[94vw] max-h-[84vh] w-auto h-auto object-contain rounded-xl border border-white/15 shadow-2xl"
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
