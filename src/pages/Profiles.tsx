import React from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import GlassIcons from '../components/GlassIcons';
import {
  Github,
  Brain,
  Linkedin,
  Code,
  PenTool,
  FolderGit2,
  Puzzle,
  GitCommitHorizontal,
  Globe,
  ArrowUpRight,
} from 'lucide-react';

const Profiles = () => {
  const profiles = [
    {
      name: 'GitHub',
      handle: '@Sjking2025',
      description: 'Open-source repositories, full-stack systems, and continuous deployment experiments.',
      stats: '28+ repositories • 164+ commits • Since Nov 2023',
      icon: Github,
      url: 'https://github.com/Sjking2025/',
      color: '#E2E8F0',
      glassColor: 'graphite' as const,
      span: 'lg:col-span-3',
    },
    {
      name: 'LinkedIn',
      handle: 'in/sanjayr005',
      description: 'SDE | UI & UX | Final-Year @ UCET • RKS INFOTECH. Engineering journeys and technical insights.',
      stats: '196+ connections • 25K+ impressions • 9.4K+ reach',
      icon: Linkedin,
      url: 'https://www.linkedin.com/in/sanjayr005/',
      color: '#38BDF8',
      glassColor: 'blue' as const,
      span: 'lg:col-span-3',
    },
    {
      name: 'LeetCode',
      handle: 'u/Nzby4lhnVC',
      description: '100+ DSA problems solved with 50 Days Badge 2025.',
      stats: 'Easy: 41 • Medium: 42 • Hard: 17',
      icon: Brain,
      url: 'https://leetcode.com/u/Nzby4lhnVC/',
      color: '#FFA116',
      glassColor: 'orange' as const,
      span: 'lg:col-span-2',
    },
    {
      name: 'GeeksForGeeks',
      handle: 'sanjayb7pk',
      description: '69 problems solved • 280 coding score • 57 POTDs.',
      stats: 'Medium: 44 • Hard: 10 • Easy: 9',
      icon: Code,
      url: 'https://www.geeksforgeeks.org/profile/sanjayb7pk',
      color: '#2F8D46',
      glassColor: 'green' as const,
      span: 'lg:col-span-2',
    },
    {
      name: 'Dev.to',
      handle: 'Technical Blog',
      description: 'Technical articles, system architecture notes, and UI tips.',
      stats: 'Writing & Tutorials',
      icon: PenTool,
      url: 'https://dev.to',
      color: '#A78BFA',
      glassColor: 'purple' as const,
      span: 'lg:col-span-2',
    },
  ];

  const statsOverview = [
    { label: 'Total Repositories', value: '28+', icon: FolderGit2 },
    { label: 'Problems Solved', value: '169+', icon: Puzzle },
    { label: 'Contributions', value: '164+', icon: GitCommitHorizontal },
    { label: 'Community Reach', value: '9.4k+', icon: Globe },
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
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Developer Presence</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Coding Profiles</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Explore my open-source repositories, algorithmic problem solving, and engineering network.
          </p>
        </motion.div>

        {/* Balanced 6-column Bento Grid with GlassIcons inside each card */}
        <section aria-label="Developer Profiles" className="grid md:grid-cols-2 lg:grid-cols-6 gap-5">
          {profiles.map((profile) => {
            const Icon = profile.icon;
            return (
              <SpotlightCard
                key={profile.name}
                spotlightColor={`${profile.color}22`}
                className={`p-6 h-full flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${profile.span}`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-4">
                      <div className="pl-1 pt-1 shrink-0">
                        <GlassIcons
                          size={48}
                          gap={0}
                          columns={1}
                          labels="none"
                          plate="tilt"
                          hover="lift"
                          className="!m-0 shrink-0"
                          items={[
                            {
                              icon: <Icon />,
                              color: profile.glassColor,
                              label: profile.name,
                              href: profile.url,
                              target: '_blank',
                            },
                          ]}
                        />
                      </div>
                      <div>
                        <a
                          href={profile.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xl font-bold hover:text-primary transition-colors inline-block"
                        >
                          {profile.name}
                        </a>
                        <p className="text-xs font-mono text-muted-foreground">{profile.handle}</p>
                      </div>
                    </div>

                    <a
                      href={profile.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${profile.name} profile`}
                      className="p-2 rounded-xl border border-white/10 bg-white/[0.04] text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors shrink-0"
                    >
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {profile.description}
                  </p>
                </div>

                <div className="pt-4 mt-5 border-t border-white/[0.08] flex items-center justify-between gap-2">
                  <span className="text-xs font-mono font-medium text-primary">
                    {profile.stats}
                  </span>
                </div>
              </SpotlightCard>
            );
          })}
        </section>

        {/* Overall Engineering Metrics */}
        <SpotlightCard className="p-8 sm:p-10 space-y-8">
          <div className="text-center space-y-1.5">
            <p className="text-xs font-mono uppercase tracking-widest text-primary">Snapshot</p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Overall Engineering Metrics</h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {statsOverview.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] text-center space-y-2.5 flex flex-col items-center"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="text-2xl sm:text-3xl font-bold font-display gradient-text tabular-nums">
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </SpotlightCard>
      </div>
    </div>
  );
};

export default Profiles;
