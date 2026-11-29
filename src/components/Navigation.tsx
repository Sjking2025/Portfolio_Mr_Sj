import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, User, Rocket, Zap, FileText, Code2, Mail, Search, X, Menu } from 'lucide-react';

interface NavigationProps {
  onOpenCommandPalette?: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ onOpenCommandPalette }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'About', path: '/about', icon: User },
    { name: 'Projects', path: '/projects', icon: Rocket },
    { name: 'Skills', path: '/skills', icon: Zap },
    { name: 'Articles', path: '/articles', icon: FileText },
    { name: 'Profiles', path: '/profiles', icon: Code2 },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  return (
    <>
      {/* Desktop Floating Pill Dock (Flex-centered wrapper immune to Framer Motion transform override) */}
      <div className="fixed top-4 inset-x-0 z-50 hidden md:flex justify-center px-4 pointer-events-none">
        <motion.header
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="pointer-events-auto w-full max-w-5xl"
        >
          <nav
            aria-label="Primary navigation"
            className="surface-elevated rounded-2xl px-4 py-2 grid grid-cols-[auto_1fr_auto] items-center gap-3"
          >
            {/* Brand Monogram */}
            <button
              type="button"
              onClick={() => handleNavigation('/')}
              aria-label="Sanjay R Portfolio Home"
              className="flex items-center gap-2.5 px-2 py-1 rounded-xl hover:bg-white/5 transition-colors cursor-pointer shrink-0 justify-self-start"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 font-serif italic text-sm font-semibold text-primary">
                SR
              </span>
              <span className="font-serif text-base font-medium tracking-tight text-foreground hidden lg:inline">
                Sanjay<span className="text-primary">.</span>
              </span>
            </button>

            {/* Centered Nav Links with Sliding Active Pill */}
            <div className="flex items-center justify-center gap-0.5 lg:gap-1 justify-self-center">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <button
                    key={item.path}
                    type="button"
                    onClick={() => handleNavigation(item.path)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative px-3 py-2 rounded-xl text-[13px] lg:text-sm font-medium transition-colors duration-200 flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-white/[0.06]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 rounded-xl bg-primary shadow-md shadow-primary/25 -z-10"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{item.name}</span>
                  </button>
                );
              })}
            </div>

            {/* Command Palette Trigger */}
            <div className="justify-self-end">
              {onOpenCommandPalette && (
                <button
                  type="button"
                  onClick={onOpenCommandPalette}
                  aria-label="Open quick search command palette"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:border-white/20 hover:bg-white/[0.08] transition-all cursor-pointer shrink-0"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  <span className="hidden lg:inline">Search</span>
                  <kbd className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-foreground">
                    ⌘K
                  </kbd>
                </button>
              )}
            </div>
          </nav>
        </motion.header>
      </div>

      {/* Mobile Navigation Header */}
      <header className="fixed top-3 left-3 right-3 z-50 md:hidden">
        <div className="surface-elevated rounded-2xl px-4 py-2.5 flex items-center justify-between">
          <button
            type="button"
            onClick={() => handleNavigation('/')}
            aria-label="Sanjay R Portfolio Home"
            className="flex items-center gap-2.5 min-h-[44px] cursor-pointer"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/15 border border-primary/30 font-serif italic text-sm font-semibold text-primary">
              SR
            </span>
            <span className="font-serif text-base font-medium tracking-tight">
              Sanjay<span className="text-primary">.</span>
            </span>
          </button>

          <div className="flex items-center gap-2">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open quick search"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              >
                <Search className="w-5 h-5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isOpen}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/10 bg-white/5 text-foreground hover:bg-white/10 transition-colors cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-background/85 backdrop-blur-xl z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          >
            <motion.nav
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              className="absolute right-0 top-0 h-full w-72 surface-elevated border-l border-white/10 p-6 flex flex-col justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="mt-20 space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;
                  return (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => handleNavigation(item.path)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full min-h-[48px] text-left px-4 py-3 rounded-xl transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-md shadow-primary/25 font-semibold'
                          : 'hover:bg-white/10 text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      <Icon className="w-5 h-5 shrink-0" aria-hidden="true" />
                      <span className="text-base">{item.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-muted-foreground space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 font-medium">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>Available for new projects</span>
                </div>
                <p className="font-mono">sanjayias91@gmail.com</p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
