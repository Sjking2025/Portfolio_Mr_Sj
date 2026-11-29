import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, ArrowUpRight, Command } from 'lucide-react';
import GlassIcons from './GlassIcons';

interface FooterProps {
  onOpenCommandPalette?: () => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenCommandPalette }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-background/40 backdrop-blur-md">
      <div className="container mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand & Availability */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-3">
              <span className="font-display text-lg font-bold tracking-tight gradient-text">
                SANJAY R
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Opportunities
              </span>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              Full-Stack Developer &amp; Creative Technologist crafting high-performance web applications in Chennai, India.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <Link to="/about" className="hover:text-foreground transition-colors">About</Link>
            <Link to="/projects" className="hover:text-foreground transition-colors">Projects</Link>
            <Link to="/skills" className="hover:text-foreground transition-colors">Skills</Link>
            <Link to="/articles" className="hover:text-foreground transition-colors">Articles</Link>
            <Link to="/contact" className="hover:text-foreground transition-colors">Contact</Link>
          </nav>

          {/* Actions & GlassIcons Socials */}
          <div className="flex flex-wrap items-center gap-4">
            {onOpenCommandPalette && (
              <button
                type="button"
                onClick={onOpenCommandPalette}
                aria-label="Open command palette"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs font-mono text-muted-foreground hover:text-foreground hover:border-white/20 transition-colors cursor-pointer"
              >
                <Command className="h-3.5 w-3.5" />
                <span>K</span>
              </button>
            )}
            <GlassIcons
              size={38}
              gap={16}
              columns={3}
              labels="hover"
              plate="tilt"
              hover="lift"
              items={[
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
                  icon: <Mail />,
                  color: 'purple',
                  label: 'Email',
                  href: 'mailto:sanjayias91@gmail.com',
                },
              ]}
            />
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-sm hover:opacity-90 transition-opacity"
            >
              <span>Hire Me</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>&copy; {currentYear} Sanjay R. Designed &amp; engineered with React, TypeScript &amp; Tailwind CSS.</p>
          <a
            href="mailto:sanjayias91@gmail.com"
            className="inline-flex items-center gap-1.5 font-mono hover:text-foreground transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-primary" />
            <span>sanjayias91@gmail.com</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
