import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Palette, Check, X } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { useDemo } from '@/contexts/DemoContext';
import ActionSpark from '@/components/ActionSpark';

const ThemeSelector: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const closeTimerRef = useRef<number | null>(null);
    const { currentTheme, setTheme, themes } = useTheme();
    const { isDemoActive } = useDemo();

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setIsOpen(false);
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen]);

    useEffect(() => {
        return () => {
            if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
        };
    }, []);

    if (isDemoActive) return null;

    const handleThemeSelect = (themeId: string) => {
        setTheme(themeId);
        if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = window.setTimeout(() => {
            setIsOpen(false);
            closeTimerRef.current = null;
        }, 200);
    };

    return (
        <>
            {/* Floating Theme Button */}
            <motion.button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-2xl surface-elevated flex items-center justify-center shadow-lg hover:shadow-primary/25 transition-all duration-200 group cursor-pointer"
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.95 }}
                animate={{
                    boxShadow: isOpen
                        ? `0 0 24px ${currentTheme.preview.primary}45`
                        : `0 8px 24px -6px rgba(0,0,0,0.5)`
                }}
                aria-label="Toggle theme selector"
                aria-expanded={isOpen}
            >
                <Palette
                    className="w-5 h-5 text-primary transition-transform duration-200 group-hover:rotate-12"
                    aria-hidden="true"
                />
            </motion.button>

            {/* Theme Picker Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.15 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
                        />

                        {/* Modal */}
                        <motion.div
                            role="dialog"
                            aria-label="Theme color selector"
                            initial={{ opacity: 0, scale: 0.94, y: 12 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.94, y: 12 }}
                            transition={{ duration: 0.18, ease: 'easeOut' }}
                            className="fixed bottom-22 right-6 z-50 w-80 p-6 surface-elevated rounded-2xl shadow-2xl"
                            style={{ bottom: '5.5rem' }}
                        >
                            {/* Header */}
                            <div className="flex items-center justify-between mb-5">
                                <h3 className="text-base font-bold font-display gradient-text">Color Theme</h3>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close theme selector"
                                    className="p-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
                                >
                                    <X className="w-4 h-4 text-muted-foreground" />
                                </button>
                            </div>

                            {/* Theme Grid */}
                            <div className="grid grid-cols-5 gap-3">
                                {themes.map((theme) => (
                                    <ActionSpark
                                        key={theme.id}
                                        sparkColor={[theme.preview.primary, theme.preview.accent, '#ffffff']}
                                        sparkCount={10}
                                        sparkRadius={26}
                                        sparkSize={9}
                                        duration={380}
                                        shape="streak"
                                        ring
                                        glow={0.45}
                                        className="justify-center"
                                    >
                                        <motion.button
                                            type="button"
                                            onClick={() => handleThemeSelect(theme.id)}
                                            whileHover={{ scale: 1.15, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="relative group cursor-pointer"
                                            title={theme.name}
                                            aria-label={`Select ${theme.name} theme`}
                                        >
                                        {/* Theme Color Circle */}
                                        <div
                                            className="w-12 h-12 rounded-full relative overflow-hidden shadow-lg transition-all duration-300"
                                            style={{
                                                background: `linear-gradient(135deg, ${theme.preview.primary} 0%, ${theme.preview.accent} 100%)`,
                                                boxShadow: currentTheme.id === theme.id
                                                    ? `0 0 20px ${theme.preview.primary}80`
                                                    : `0 4px 12px ${theme.preview.primary}30`
                                            }}
                                        >
                                            {/* Selected Checkmark */}
                                            {currentTheme.id === theme.id && (
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="absolute inset-0 flex items-center justify-center bg-black/30"
                                                >
                                                    <Check className="w-5 h-5 text-white" />
                                                </motion.div>
                                            )}
                                        </div>

                                        {/* Theme Name Tooltip */}
                                            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                                <span className="text-[10px] text-muted-foreground whitespace-nowrap bg-background/80 px-2 py-1 rounded">
                                                    {theme.name}
                                                </span>
                                            </div>
                                        </motion.button>
                                    </ActionSpark>
                                ))}
                            </div>

                            {/* Current Theme Info */}
                            <div className="mt-8 pt-4 border-t border-white/10">
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-8 h-8 rounded-full shadow-md"
                                        style={{
                                            background: `linear-gradient(135deg, ${currentTheme.preview.primary} 0%, ${currentTheme.preview.accent} 100%)`
                                        }}
                                    />
                                    <div>
                                        <p className="text-sm font-medium">{currentTheme.name}</p>
                                        <p className="text-xs text-muted-foreground">Current theme</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

export default ThemeSelector;
