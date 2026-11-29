import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import ThreeScene from '../components/ThreeScene';
import SpotlightCard from '../components/SpotlightCard';
import GlassIcons from '../components/GlassIcons';
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Eye,
  FileDown,
  Github,
  Handshake,
  Layers,
  Linkedin,
  Mail,
  Rocket,
  Sparkles,
  Terminal,
  Zap,
} from 'lucide-react';

const Hero = () => {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const featuredHighlights = [
    {
      title: 'PrintFlow',
      tag: 'Full-Stack SaaS',
      summary: 'Digital command center for modern print shops with automated quoting, priority queue & Razorpay.',
      image: '/screenshots/printflow/cover.png',
      liveUrl: 'https://printflow-order-management-frontend.vercel.app/',
      stack: ['Spring Boot', 'React', 'PostgreSQL', 'Razorpay'],
    },
    {
      title: 'BUZZER.IO',
      tag: 'Real-Time WebSocket',
      summary: 'Millisecond-accurate competitive quiz buzzer arena with live queue ladder & public podium.',
      image: '/screenshots/buzzer-app/cover.png',
      liveUrl: 'https://buzzer-app-five.vercel.app/',
      stack: ['React 19', 'Socket.IO', 'Express 5', 'Tailwind'],
    },
    {
      title: 'Resume Builder Pro',
      tag: 'AI & Career Tech',
      summary: '18-template ATS resume studio, instant portfolio generator, and AI skill-gap roadmap analyzer.',
      image: '/screenshots/resume-builder/cover.png',
      liveUrl: 'https://resume-builder-pro-gilt.vercel.app/',
      stack: ['React', 'Python', 'AI / ML', 'PDF Engine'],
    },
  ];

  const capabilities = [
    {
      icon: Layers,
      title: 'Full-Stack Architecture',
      description: 'End-to-end systems built with React, TypeScript, Node.js, Spring Boot, and PostgreSQL.',
    },
    {
      icon: Zap,
      title: 'Real-Time & AI Systems',
      description: 'Sub-millisecond WebSocket apps, intelligent parsers, and automated workflow engines.',
    },
    {
      icon: Sparkles,
      title: 'Design Engineering',
      description: 'Accessible, tactile interfaces with cohesive design tokens, micro-interactions, and 60fps polish.',
    },
  ];

  return (
    <div className="min-h-screen px-4 pt-28 md:pt-36 pb-20">
      <div className="container mx-auto max-w-6xl space-y-28">
        {/* ================= HERO SECTION ================= */}
        <section aria-label="Introduction" className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left column - Editorial Intro & CTA Hierarchy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-7 space-y-7"
          >
            {/* Availability Status Pill */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for SDE &amp; Full-Stack Roles</span>
              <span className="text-white/20">•</span>
              <span className="font-mono text-primary">Chennai, IN</span>
            </div>

            {/* Display Headline (Architectural Geometric Outfit + Plus Jakarta Sans) */}
            <div className="space-y-4">
              <h1 className="font-display tracking-[-0.035em] leading-[1.02]">
                <span className="block text-foreground/75 font-medium text-2xl sm:text-3xl lg:text-4xl tracking-[-0.02em] mb-2">
                  Hi, I&apos;m
                </span>
                <span className="block text-5xl sm:text-6xl lg:text-[4.5rem] font-bold gradient-text pr-2">
                  Sanjay R.
                </span>
              </h1>
              <p className="text-lg sm:text-xl font-medium text-foreground/90 font-display tracking-tight">
                Full-Stack Developer &amp; Creative Technologist
              </p>
              <p className="text-base text-muted-foreground max-w-[56ch] leading-[1.7]">
                I design and engineer resilient, high-performance web products — pairing scalable
                full-stack architecture and real-time interactivity with refined interface craft.
              </p>
            </div>

            {/* Primary & Secondary CTA Row */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/projects')}
                className="inline-flex items-center gap-2 rounded-2xl bg-primary px-7 py-3.5 text-sm sm:text-base font-semibold text-primary-foreground shadow-lg shadow-primary/25 hover:opacity-95 transition-all cursor-pointer"
              >
                <span>Explore My Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/contact')}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                className="inline-flex items-center gap-2 rounded-2xl glass-effect px-6 py-3.5 text-sm sm:text-base font-semibold text-foreground hover:bg-white/[0.08] transition-all cursor-pointer"
              >
                <span>Let&apos;s Work Together</span>
                <Handshake
                  className={`w-4 h-4 text-primary transition-transform duration-200 ${
                    isHovered ? 'rotate-0 scale-110' : '-rotate-12 opacity-80'
                  }`}
                  aria-hidden="true"
                />
              </motion.button>
            </div>

            {/* Compact Resume Utility Row */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground pt-1">
              <a
                href="/resume.pdf"
                download="SANJAY_R_Resume.pdf"
                className="inline-flex items-center gap-1.5 font-medium text-foreground/85 hover:text-primary transition-colors py-1"
              >
                <FileDown className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
              <span className="text-white/15">|</span>
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-medium text-foreground/85 hover:text-primary transition-colors py-1"
              >
                <Eye className="w-4 h-4 text-primary" aria-hidden="true" />
                <span>Preview CV</span>
              </a>
            </div>

            {/* Symmetrical 3-Column Metrics Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-6 border-t border-white/[0.08] max-w-lg">
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-display gradient-text tabular-nums">
                  10+
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Shipped Projects</p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-display gradient-text tabular-nums">
                  3
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">Live SaaS Apps</p>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-bold font-display gradient-text tabular-nums">
                  169+
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">DSA Solved</p>
              </div>
            </div>
          </motion.div>

          {/* Right column - Framed 3D Creative Studio Viewport with Portrait */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="p-2.5 surface-elevated">
              <div
                className="relative h-[380px] sm:h-[440px] lg:h-[480px] rounded-[20px] overflow-hidden bg-background/60 border border-white/[0.08] flex items-center justify-center"
                style={{ perspective: '1000px' }}
              >
                {/* Ambient radial halo */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-radial from-primary/25 via-transparent to-transparent pointer-events-none"
                />

                {/* Interactive 3D WebGL Orbiting Scene behind/around portrait */}
                <ThreeScene className="absolute inset-0 z-0 opacity-85" />

                {/* Top Viewport Telemetry */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 z-20 flex items-center justify-between text-[11px] font-mono text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-background/75 backdrop-blur-md border border-white/10 px-2.5 py-1">
                    <Terminal className="w-3 h-3 text-primary" aria-hidden="true" />
                    <span>3D // STUDIO</span>
                  </span>
                  <span className="rounded-lg bg-background/75 backdrop-blur-md border border-white/10 px-2.5 py-1 text-emerald-400">
                    DRAG TO ORBIT
                  </span>
                </div>

                {/* Centered 3D Portrait Card */}
                <motion.div
                  whileHover={{ rotateY: 6, rotateX: -4, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 22 }}
                  className="relative z-10 w-52 sm:w-60 aspect-[4/5] rounded-2xl overflow-hidden border border-white/25 bg-background/40 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.85)]"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* Subtle primary rim glow */}
                  <div
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-primary/30 via-transparent to-cyber-blue/30 blur-md -z-10"
                  />

                  <img
                    src="/profile.jpg"
                    alt="Sanjay R — Full-Stack Developer"
                    className="w-full h-full object-cover object-top scale-[1.06]"
                  />

                  {/* Bottom Scrim & Identity Tag */}
                  <div className="absolute inset-x-0 bottom-0 p-3.5 bg-gradient-to-t from-background/95 via-background/70 to-transparent">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display text-sm font-bold text-white leading-tight">
                          Sanjay R
                        </p>
                        <p className="text-[11px] text-white/75">Full-Stack Engineer</p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        IST
                      </span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </SpotlightCard>
          </motion.div>
        </section>

        {/* ================= SELECTED FEATURED WORK ================= */}
        <section aria-label="Selected Featured Work" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-primary">Selected Work</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Flagship Production Builds
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer self-start sm:self-auto"
            >
              <span>View all 10 projects</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredHighlights.map((item) => (
              <SpotlightCard key={item.title} className="flex flex-col justify-between p-4">
                <div className="space-y-4">
                  <div
                    onClick={() => navigate('/projects')}
                    className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-white/10 bg-background/40 cursor-pointer group"
                  >
                    <img
                      src={item.image}
                      alt={`${item.title} interface preview`}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 left-2.5 rounded-full bg-background/80 backdrop-blur-md border border-white/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
                      {item.tag}
                    </span>
                  </div>

                  <div className="space-y-2 px-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xl font-bold">{item.title}</h3>
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${item.title} live deployment`}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-primary transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-white/[0.06] px-1 flex flex-wrap gap-1.5">
                  {item.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/[0.08] text-[11px] font-medium text-muted-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            ))}
          </div>
        </section>

        {/* ================= CORE CAPABILITIES BENTO ================= */}
        <section aria-label="Core Capabilities" className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-primary">Capabilities</p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                How I Build Software
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/skills')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer self-start sm:self-auto"
            >
              <span>Skills &amp; Certifications</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <SpotlightCard key={cap.title} className="p-6 space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-bold">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{cap.description}</p>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* ================= GLASS ICONS QUICK LAUNCHPAD ================= */}
        <section aria-label="Quick Launch Dock" className="space-y-6">
          <SpotlightCard className="p-8 sm:p-10 text-center space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-widest text-primary">Quick Launch</p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Explore &amp; Connect</h2>
            </div>

            <div className="py-2">
              <GlassIcons
                size={66}
                gap={44}
                columns={6}
                labels="always"
                plate="tilt"
                hover="lift"
                items={[
                  {
                    icon: <Rocket />,
                    color: 'purple',
                    label: 'Projects',
                    onClick: () => navigate('/projects'),
                  },
                  {
                    icon: <Zap />,
                    color: 'teal',
                    label: 'Skills',
                    onClick: () => navigate('/skills'),
                  },
                  {
                    icon: <Github />,
                    color: 'graphite',
                    label: 'GitHub',
                    href: 'https://github.com/Sjking2025/',
                    target: '_blank',
                  },
                  {
                    icon: <Linkedin />,
                    color: 'blue',
                    label: 'LinkedIn',
                    href: 'https://www.linkedin.com/in/sanjayr005/',
                    target: '_blank',
                  },
                  {
                    icon: <FileDown />,
                    color: 'orange',
                    label: 'Resume',
                    href: '/resume.pdf',
                    target: '_blank',
                  },
                  {
                    icon: <Mail />,
                    color: 'green',
                    label: 'Contact',
                    onClick: () => navigate('/contact'),
                  },
                ]}
              />
            </div>
          </SpotlightCard>
        </section>
      </div>
    </div>
  );
};

export default Hero;
