import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Navigation from './Navigation';
import ParticleBackground from './ParticleBackground';
import Footer from './Footer';
import { useDemo } from '@/contexts/DemoContext';

interface LayoutProps {
  children: React.ReactNode;
  onOpenCommandPalette?: () => void;
}

const pageVariants = {
  initial: {
    opacity: 0,
    y: 12,
  },
  in: {
    opacity: 1,
    y: 0,
  },
  out: {
    opacity: 0,
    y: -8,
  },
};

const pageTransition = {
  type: 'tween' as const,
  ease: 'easeOut' as const,
  duration: 0.18,
};

const Layout: React.FC<LayoutProps> = ({ children, onOpenCommandPalette }) => {
  const location = useLocation();
  const { isDemoActive } = useDemo();

  return (
    <div className="min-h-screen flex flex-col relative overflow-x-clip">
      {/* Skip to main content accessibility link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-xl focus:bg-primary focus:text-primary-foreground focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Subtle architectural grid & ambient glow backdrop */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 bg-grid-subtle opacity-60 -z-20" />
      <ParticleBackground />

      {/* Hide main navigation when demo is active */}
      {!isDemoActive && <Navigation onOpenCommandPalette={onOpenCommandPalette} />}

      <AnimatePresence mode="wait">
        <motion.main
          id="main-content"
          key={location.pathname}
          initial="initial"
          animate="in"
          exit="out"
          variants={pageVariants}
          transition={pageTransition}
          className="relative z-10 flex-1"
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {!isDemoActive && <Footer onOpenCommandPalette={onOpenCommandPalette} />}
    </div>
  );
};

export default Layout;
