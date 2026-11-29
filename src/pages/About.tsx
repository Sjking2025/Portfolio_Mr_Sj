import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import SpotlightCard from '../components/SpotlightCard';
import GlassIcons from '../components/GlassIcons';
import { Rocket, Users, Cpu, Sparkles, MapPin, ArrowRight, FileDown } from 'lucide-react';

const About = () => {
  const navigate = useNavigate();

  const achievements = [
    {
      title: 'Full-Stack Architecture',
      description: 'End-to-end engineering with React, TypeScript, Node.js, Spring Boot, and PostgreSQL.',
      icon: Rocket,
    },
    {
      title: 'Real-Time & AI Systems',
      description: 'Building sub-millisecond Socket.IO arenas, NLP chatbots, and AI roadmap analyzers.',
      icon: Cpu,
    },
    {
      title: 'Team Leadership',
      description: 'Led cross-functional engineering squads of 5+ developers from blueprint to deployment.',
      icon: Users,
    },
    {
      title: 'UI/UX Craftsmanship',
      description: 'Obsessed with 60fps micro-interactions, accessible contrast, and clean visual systems.',
      icon: Sparkles,
    },
  ];

  const coreStack = [
    'React 19',
    'TypeScript',
    'Node.js',
    'Spring Boot',
    'Python',
    'PostgreSQL',
    'MongoDB',
    'Socket.IO',
    'AWS',
    'Docker',
  ];

  return (
    <div className="min-h-screen px-4 pt-28 md:pt-36 pb-20">
      <div className="container mx-auto max-w-6xl space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center space-y-4 max-w-3xl mx-auto"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Profile &amp; Story</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">About Me</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Passionate software engineer dedicated to building fast, thoughtful digital products that solve real-world problems.
          </p>
        </motion.div>

        {/* Bento Bio + Story Grid */}
        <div className="grid lg:grid-cols-12 gap-6 items-stretch">
          {/* Identity Card */}
          <SpotlightCard className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="relative w-full aspect-square max-w-[280px] mx-auto rounded-3xl overflow-hidden border border-white/10">
                <img
                  src="/profile.jpg"
                  alt="Sanjay R portrait"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between rounded-xl bg-background/80 backdrop-blur-md border border-white/10 px-3 py-2 text-xs">
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                    Available
                  </span>
                  <span className="flex items-center gap-1 text-muted-foreground">
                    <MapPin className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                    Chennai, IN
                  </span>
                </div>
              </div>

              <div className="text-center space-y-1.5">
                <h2 className="text-2xl font-bold tracking-tight">SANJAY R</h2>
                <p className="text-sm font-medium text-primary">
                  Full-Stack Developer &amp; Creative Technologist
                </p>
                <p className="text-xs text-muted-foreground font-mono">
                  Final-Year CSE @ UCET • RKS INFOTECH
                </p>
              </div>
            </div>

            <a
              href="/resume.pdf"
              download="SANJAY_R_Resume.pdf"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-4 py-3 text-sm font-semibold hover:bg-white/[0.1] hover:border-primary/40 transition-all"
            >
              <FileDown className="w-4 h-4 text-primary" aria-hidden="true" />
              <span>Download Full Resume</span>
            </a>
          </SpotlightCard>

          {/* Journey & Stack Card */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-primary">
                <span>Engineering Journey</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
                From curiosity to shipping production platforms.
              </h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed max-w-[65ch]">
                <p>
                  My journey into software engineering began with a simple curiosity about how websites work under the hood. What started as tinkering with HTML and CSS rapidly evolved into a deep focus on designing full-stack web applications that solve tangible problems.
                </p>
                <p>
                  Today, I architect scalable platforms with React, TypeScript, Node.js, Spring Boot, and modern cloud infrastructure — from print-shop command centers with Razorpay reconciliation to millisecond-accurate WebSocket competition arenas.
                </p>
                <p>
                  Beyond shipping production code, I enjoy sharing engineering insights through technical writing and mentoring fellow developers on clean architecture and interface craft.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.08]">
              <p className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                Core Technologies
              </p>
              <div className="flex flex-wrap gap-2">
                {coreStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3.5 py-1.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-xs font-medium text-foreground/90 hover:border-primary/40 hover:bg-primary/10 transition-colors"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </div>

        {/* Key Pillars (4-column symmetrical grid) */}
        <section aria-label="Key Strengths" className="space-y-8">
          <div className="text-center space-y-2">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">What I Bring</p>
            <h3 className="text-3xl font-bold tracking-tight">Core Engineering Pillars</h3>
          </div>

          <div className="py-2">
            <GlassIcons
              size={64}
              gap={48}
              columns={4}
              labels="always"
              plate="tilt"
              hover="lift"
              items={[
                { icon: <Rocket />, color: 'purple', label: 'Architecture' },
                { icon: <Cpu />, color: 'blue', label: 'Real-Time & AI' },
                { icon: <Users />, color: 'teal', label: 'Leadership' },
                { icon: <Sparkles />, color: 'pink', label: 'UI/UX Craft' },
              ]}
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <SpotlightCard key={achievement.title} className="p-6 space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <h4 className="text-lg font-bold">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {achievement.description}
                  </p>
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* Working CTA Card */}
        <SpotlightCard className="p-8 sm:p-10 text-center space-y-6">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Let&apos;s Build Something Exceptional Together
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Have an ambitious product idea, an open engineering role, or a complex UI challenge? Let&apos;s connect.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-primary-foreground rounded-2xl font-semibold shadow-lg shadow-primary/25 hover:opacity-95 transition-opacity cursor-pointer"
            >
              <span>Get In Touch</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => navigate('/projects')}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl border border-white/10 bg-white/5 font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span>Browse Projects</span>
            </button>
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default About;
