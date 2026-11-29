import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/contexts/ThemeContext';
import { useDemo } from '@/contexts/DemoContext';
import { ChevronLeft, ChevronRight, ExternalLink, Pause, Play, X } from 'lucide-react';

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
    onClose: () => void;
}

const DemoCarousel: React.FC<DemoCarouselProps> = ({
    screenshots,
    projectTitle,
    liveUrl,
    onClose,
}) => {
    const { currentTheme } = useTheme();
    const primaryColor = currentTheme.preview.primary;

    const { setDemoActive } = useDemo();
    useEffect(() => {
        setDemoActive(true);
        return () => setDemoActive(false);
    }, [setDemoActive]);

    const [phase, setPhase] = useState<'pulling' | 'carousel'>('pulling');
    const [pulledCount, setPulledCount] = useState(0);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isAutoPlay, setIsAutoPlay] = useState(false);
    const thumbStripRef = useRef<HTMLDivElement>(null);

    // Snappy Tissue-Pull Intro (max 3 cards, click anywhere to skip)
    const maxPullCards = Math.min(screenshots.length, 3);
    useEffect(() => {
        if (phase === 'pulling' && pulledCount < maxPullCards) {
            const timer = setTimeout(() => {
                setPulledCount((prev) => prev + 1);
            }, 60);
            return () => clearTimeout(timer);
        } else if (phase === 'pulling' && pulledCount >= maxPullCards) {
            const timer = setTimeout(() => setPhase('carousel'), 180);
            return () => clearTimeout(timer);
        }
    }, [phase, pulledCount, maxPullCards]);

    const goToPrev = useCallback(() => {
        setDirection(-1);
        setCurrentIndex((prev) => (prev - 1 + screenshots.length) % screenshots.length);
    }, [screenshots.length]);

    const goToNext = useCallback(() => {
        setDirection(1);
        setCurrentIndex((prev) => (prev + 1) % screenshots.length);
    }, [screenshots.length]);

    const goToIndex = useCallback(
        (idx: number) => {
            setDirection(idx > currentIndex ? 1 : -1);
            setCurrentIndex(idx);
        },
        [currentIndex]
    );

    // Scroll active thumbnail into view smoothly
    useEffect(() => {
        if (phase !== 'carousel' || !thumbStripRef.current) return;
        const activeBtn = thumbStripRef.current.children[currentIndex] as HTMLElement | undefined;
        activeBtn?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }, [currentIndex, phase]);

    // Keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft' && phase === 'carousel') goToPrev();
            if (e.key === 'ArrowRight' && phase === 'carousel') goToNext();
            if (e.key === ' ' && phase === 'carousel') {
                e.preventDefault();
                setIsAutoPlay((prev) => !prev);
            }
            if (e.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [goToPrev, goToNext, onClose, phase]);

    // Optional Autoplay (off by default or controllable per accessibility standards)
    useEffect(() => {
        if (phase !== 'carousel' || !isAutoPlay) return;
        const interval = setInterval(goToNext, 3500);
        return () => clearInterval(interval);
    }, [goToNext, phase, isAutoPlay]);

    const slideVariants = {
        enter: (dir: number) => ({
            x: dir > 0 ? 120 : -120,
            opacity: 0,
            scale: 0.98,
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -120 : 120,
            opacity: 0,
            scale: 0.98,
        }),
    };

    const hexToRgba = (hex: string, alpha: number) => {
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label={`${projectTitle} interactive screenshot gallery`}
            className="fixed inset-0 z-[99999] flex flex-col overflow-hidden bg-[#060913]/95 backdrop-blur-2xl"
        >
            {/* Header Bar */}
            <header className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-white/[0.08] shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Back to projects"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/5 text-sm font-medium text-foreground hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                    >
                        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Back</span>
                    </button>
                    <div className="min-w-0">
                        <h2 className="text-base sm:text-xl font-bold font-display text-white truncate">
                            {projectTitle}
                        </h2>
                        <p className="text-xs font-mono text-muted-foreground hidden sm:block">
                            Interactive Gallery • Use ← → arrows or Esc
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {/* Screen Counter Badge */}
                    <span className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-xs font-mono text-foreground tabular-nums">
                        {String(currentIndex + 1).padStart(2, '0')} / {String(screenshots.length).padStart(2, '0')}
                    </span>

                    {/* Autoplay Toggle */}
                    {phase === 'carousel' && (
                        <button
                            type="button"
                            onClick={() => setIsAutoPlay(!isAutoPlay)}
                            aria-label={isAutoPlay ? 'Pause slideshow' : 'Play slideshow'}
                            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-white/10 bg-white/5 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer"
                        >
                            {isAutoPlay ? (
                                <>
                                    <Pause className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                                    <span className="hidden md:inline">Pause</span>
                                </>
                            ) : (
                                <>
                                    <Play className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                                    <span className="hidden md:inline">Autoplay</span>
                                </>
                            )}
                        </button>
                    )}

                    {/* External Live Link */}
                    {liveUrl && liveUrl !== '#' && (
                        <a
                            href={liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-semibold shadow-sm hover:opacity-90 transition-opacity"
                        >
                            <span className="hidden sm:inline">Open Live App</span>
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                    )}

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close gallery"
                        className="p-2 rounded-xl border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground hover:bg-white/10 transition-colors cursor-pointer"
                    >
                        <X className="w-5 h-5" aria-hidden="true" />
                    </button>
                </div>
            </header>

            {/* ========== SNAPPY TISSUE-PULL INTRO ========== */}
            {phase === 'pulling' && (
                <div
                    className="flex-1 flex flex-col items-center justify-center cursor-pointer select-none px-4"
                    onClick={() => setPhase('carousel')}
                >
                    <div className="relative w-80 sm:w-96 h-52 sm:h-60">
                        {screenshots.slice(0, Math.max(pulledCount, 1)).map((screenshot, idx) => {
                            const stackOffset = (pulledCount - 1 - idx) * 6;
                            return (
                                <motion.div
                                    key={screenshot.id}
                                    initial={{ y: 40, opacity: 0, scale: 0.95 }}
                                    animate={{
                                        y: -stackOffset,
                                        x: stackOffset * 0.5,
                                        opacity: 1,
                                        scale: 1,
                                    }}
                                    transition={{ duration: 0.16, ease: 'easeOut' }}
                                    className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl border border-white/15 bg-background"
                                    style={{ zIndex: idx }}
                                >
                                    <img
                                        src={screenshot.url}
                                        alt={screenshot.title}
                                        loading="eager"
                                        decoding="async"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                                        <p className="text-white font-medium text-sm">{screenshot.title}</p>
                                    </div>
                                </motion.div>
                            );
                        })}

                        <div
                            className="absolute -bottom-12 left-1/2 -translate-x-1/2 text-xs font-mono px-4 py-1.5 rounded-full border border-white/10 bg-white/5 whitespace-nowrap"
                            style={{ color: primaryColor }}
                        >
                            Loading gallery... (click to skip)
                        </div>
                    </div>
                </div>
            )}

            {/* ========== MAIN GALLERY LIGHTBOX VIEW ========== */}
            {phase === 'carousel' && (
                <div className="flex-1 flex flex-col justify-between min-h-0 px-4 py-4 sm:py-6 gap-4">
                    {/* Main Stage */}
                    <div className="flex-1 flex items-center justify-center relative min-h-0 max-w-6xl w-full mx-auto">
                        {/* Previous Button */}
                        <button
                            type="button"
                            onClick={goToPrev}
                            aria-label="Previous screenshot"
                            className="hidden sm:flex shrink-0 mr-4 w-11 h-11 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-white items-center justify-center transition-all cursor-pointer"
                        >
                            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                        </button>

                        {/* Viewport Frame */}
                        <div className="relative w-full h-full max-w-4xl max-h-[58vh] flex items-center justify-center">
                            <AnimatePresence mode="wait" custom={direction}>
                                <motion.div
                                    key={currentIndex}
                                    custom={direction}
                                    variants={slideVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ duration: 0.22, ease: 'easeOut' }}
                                    className="w-full h-full flex items-center justify-center rounded-2xl overflow-hidden border bg-[#0c111d] shadow-2xl"
                                    style={{
                                        borderColor: hexToRgba(primaryColor, 0.35),
                                        boxShadow: `0 25px 60px -15px rgba(0,0,0,0.8), 0 0 40px -10px ${hexToRgba(primaryColor, 0.25)}`,
                                    }}
                                >
                                    <img
                                        src={screenshots[currentIndex].url}
                                        alt={screenshots[currentIndex].title}
                                        className="max-w-full max-h-full w-auto h-auto object-contain"
                                    />
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Next Button */}
                        <button
                            type="button"
                            onClick={goToNext}
                            aria-label="Next screenshot"
                            className="hidden sm:flex shrink-0 ml-4 w-11 h-11 rounded-2xl border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 text-white items-center justify-center transition-all cursor-pointer"
                        >
                            <ChevronRight className="w-5 h-5" aria-hidden="true" />
                        </button>
                    </div>

                    {/* Caption + Mobile Controls */}
                    <div className="text-center max-w-2xl mx-auto space-y-1.5 shrink-0">
                        <div className="flex items-center justify-center gap-3 sm:hidden pb-1">
                            <button
                                type="button"
                                onClick={goToPrev}
                                aria-label="Previous screenshot"
                                className="px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium flex items-center gap-1 cursor-pointer"
                            >
                                <ChevronLeft className="w-4 h-4" /> Prev
                            </button>
                            <button
                                type="button"
                                onClick={goToNext}
                                aria-label="Next screenshot"
                                className="px-4 py-2 rounded-xl border border-white/15 bg-white/5 text-white text-xs font-medium flex items-center gap-1 cursor-pointer"
                            >
                                Next <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold font-display text-white">
                            {screenshots[currentIndex].title}
                        </h3>
                        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed line-clamp-2">
                            {screenshots[currentIndex].description ||
                                `Interface preview of ${screenshots[currentIndex].title}.`}
                        </p>
                    </div>

                    {/* Scrollable Thumbnail Filmstrip */}
                    <div className="w-full max-w-5xl mx-auto shrink-0">
                        <div
                            ref={thumbStripRef}
                            className="flex items-center gap-2.5 overflow-x-auto py-2 px-1 scrollbar-thin"
                        >
                            {screenshots.map((shot, idx) => {
                                const isActive = idx === currentIndex;
                                return (
                                    <button
                                        key={shot.id}
                                        type="button"
                                        onClick={() => goToIndex(idx)}
                                        aria-label={`View screenshot ${idx + 1}: ${shot.title}`}
                                        aria-current={isActive ? 'true' : undefined}
                                        className={`relative shrink-0 w-24 h-14 rounded-xl overflow-hidden border-2 transition-all duration-150 cursor-pointer ${
                                            isActive
                                                ? 'opacity-100 scale-105'
                                                : 'opacity-50 hover:opacity-85 border-white/10'
                                        }`}
                                        style={{
                                            borderColor: isActive ? primaryColor : undefined,
                                            boxShadow: isActive ? `0 0 14px ${hexToRgba(primaryColor, 0.5)}` : undefined,
                                        }}
                                    >
                                        <img
                                            src={shot.url}
                                            alt=""
                                            loading="lazy"
                                            decoding="async"
                                            className="w-full h-full object-cover"
                                        />
                                        <span className="absolute bottom-1 right-1 rounded bg-black/75 px-1 py-0.5 text-[9px] font-mono text-white tabular-nums">
                                            {idx + 1}
                                        </span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default DemoCarousel;
