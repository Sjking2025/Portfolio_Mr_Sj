import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import GlassIcons from '../components/GlassIcons';
import { Palette, Settings, Cloud, Wrench, Award, Eye, ArrowUpRight } from 'lucide-react';

interface Skill {
  name: string;
  level: number;
  color: string;
}

interface SkillCategoryData {
  category: string;
  subtitle: string;
  icon: React.ReactNode;
  skills: Skill[];
}

interface Certificate {
  title: string;
  issuer: string;
  year: string;
  file: string;
  thumbnail: string;
}

const Skills = () => {
  const skillCategories: SkillCategoryData[] = [
    {
      category: 'Frontend Development',
      subtitle: 'Interfaces, Motion & Design Systems',
      icon: <Palette className="w-5 h-5 text-cyber-blue" aria-hidden="true" />,
      skills: [
        { name: 'React.js', level: 95, color: '#61DAFB' },
        { name: 'TypeScript', level: 90, color: '#3178C6' },
        { name: 'Tailwind CSS', level: 94, color: '#06B6D4' },
        { name: 'CSS / SCSS', level: 92, color: '#38BDF8' },
      ],
    },
    {
      category: 'Backend Development',
      subtitle: 'APIs, Real-Time & Business Logic',
      icon: <Settings className="w-5 h-5 text-neon-green" aria-hidden="true" />,
      skills: [
        { name: 'Node.js', level: 92, color: '#339933' },
        { name: 'Express.js', level: 90, color: '#A3E635' },
        { name: 'Python', level: 88, color: '#3776AB' },
        { name: 'REST APIs & Socket.IO', level: 93, color: '#FF6B35' },
      ],
    },
    {
      category: 'Database & Cloud',
      subtitle: 'Persistence, Storage & Infra',
      icon: <Cloud className="w-5 h-5 text-cyber-purple" aria-hidden="true" />,
      skills: [
        { name: 'MongoDB', level: 87, color: '#47A248' },
        { name: 'PostgreSQL / SQL', level: 85, color: '#F59E0B' },
        { name: 'AWS', level: 88, color: '#38BDF8' },
        { name: 'Supabase', level: 86, color: '#3ECF8E' },
      ],
    },
    {
      category: 'Tools & Craft',
      subtitle: 'Workflow, Design & Deployment',
      icon: <Wrench className="w-5 h-5 text-electric-pink" aria-hidden="true" />,
      skills: [
        { name: 'Git & GitHub', level: 95, color: '#F05032' },
        { name: 'Figma', level: 85, color: '#F24E1E' },
        { name: 'Linux', level: 87, color: '#FCC624' },
        { name: 'CI / CD', level: 83, color: '#60A5FA' },
      ],
    },
  ];

  return (
    <div className="min-h-screen px-4 pt-28 md:pt-36 pb-20">
      <div className="container mx-auto max-w-6xl space-y-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-center space-y-4 max-w-3xl mx-auto"
        >
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Technical Arsenal</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Skills &amp; Credentials</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Core engineering stack, cloud infrastructure capabilities, and verified industry certifications.
          </p>
        </motion.div>

        {/* GlassIcons Domain Showcase */}
        <div className="py-2">
          <GlassIcons
            size={66}
            gap={48}
            columns={4}
            labels="always"
            plate="tilt"
            hover="lift"
            items={[
              { icon: <Palette />, color: 'blue', label: 'Frontend' },
              { icon: <Settings />, color: 'green', label: 'Backend' },
              { icon: <Cloud />, color: 'purple', label: 'Cloud & DB' },
              { icon: <Wrench />, color: 'pink', label: 'Tools & CI/CD' },
            ]}
          />
        </div>

        {/* 2x2 Bento Grid of Skill Categories */}
        <section aria-label="Technical Skills" className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <SkillCategoryCard
              key={category.category}
              category={category}
              index={categoryIndex}
            />
          ))}
        </section>

        {/* Certifications */}
        <CertificationsSection />
      </div>
    </div>
  );
};

const SkillCategoryCard = ({ category, index }: { category: SkillCategoryData; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <div ref={ref}>
      <SpotlightCard className="p-6 sm:p-7 h-full space-y-6">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center shrink-0">
            {category.icon}
          </div>
          <div>
            <h2 className="text-xl font-bold tracking-tight">{category.category}</h2>
            <p className="text-xs text-muted-foreground">{category.subtitle}</p>
          </div>
        </div>

        <div className="space-y-4">
          {category.skills.map((skill, skillIndex) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              index={skillIndex + index * 2}
              isInView={isInView}
            />
          ))}
        </div>
      </SpotlightCard>
    </div>
  );
};

const SkillBar = ({ skill, index, isInView }: { skill: Skill; index: number; isInView: boolean }) => {
  const [displayCount, setDisplayCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let frameId: number;
    const start = performance.now();
    const duration = 650;
    const delay = Math.min(index * 45, 250);

    const tick = (now: number) => {
      const elapsed = now - start - delay;
      if (elapsed < 0) {
        frameId = requestAnimationFrame(tick);
        return;
      }
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayCount(Math.round(eased * skill.level));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [isInView, skill.level, index]);

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-sm">
        <span className="font-medium text-foreground/95">{skill.name}</span>
        <span className="font-mono text-xs text-primary font-semibold tabular-nums">
          {displayCount}%
        </span>
      </div>

      <div className="h-2 bg-white/[0.06] rounded-full overflow-hidden border border-white/[0.04]">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 0.7, delay: Math.min(index * 0.04, 0.2), ease: 'easeOut' }}
          className="h-full rounded-full relative"
          style={{
            backgroundColor: skill.color,
            boxShadow: `0 0 12px ${skill.color}55`,
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/25 rounded-full" />
        </motion.div>
      </div>
    </div>
  );
};

const CertificationsSection = () => {
  const certificates: Certificate[] = [
    { title: 'Google Cloud Data Analytics', issuer: 'Naan Mudhalvan', year: '2024', file: '/certificates/Google_Cloud_Data_Analytics_NM_SANJAY R.pdf', thumbnail: '/certificates/Google_Cloud_Data_Analytics_NM_SANJAY R_page-0001.jpg' },
    { title: 'Google Cloud Engineering', issuer: 'Naan Mudhalvan', year: '2024', file: '/certificates/Google_Cloud_Engineering_NM_SANJAY R.pdf', thumbnail: '/certificates/Google_Cloud_Engineering_NM_SANJAY R_page-0001.jpg' },
    { title: 'Salesforce Developer', issuer: 'SmartBridge / Naan Mudhalvan', year: '2024', file: '/certificates/Salesforce_Developer_SmartBridge_NM_SANJAY R.pdf', thumbnail: '/certificates/Salesforce_Developer_SmartBridge_NM_SANJAY R_page-0001.jpg' },
    { title: 'Java Development', issuer: 'Besant Technologies', year: '2024', file: '/certificates/SANJAY_R_Java_Besant_Technologies.png', thumbnail: '/certificates/SANJAY_R_Java_Besant_Technologies.png' },
    { title: 'Experience Based Project Learning', issuer: 'Naan Mudhalvan', year: '2024', file: '/certificates/Experience Based Project Learning_NM_SANJAY R.pdf', thumbnail: '/certificates/Experience Based Project Learning_NM_SANJAY R_page-0001.jpg' },
    { title: 'Microsoft Office Essentials', issuer: 'Naan Mudhalvan', year: '2024', file: '/certificates/Microsoft Office Essentials_NM_SANJAY R.pdf', thumbnail: '/certificates/Microsoft Office Essentials_NM_SANJAY R_page-0001.jpg' },
    { title: 'Young Turks 2025 - Round 1', issuer: 'Naukri Campus', year: '2025', file: '/certificates/young_turks25_round_1_achievement.pdf', thumbnail: '/certificates/young_turks25_round_1_achievement_page-0001.jpg' },
    { title: 'CodeQuest Participation', issuer: 'Naukri Campus', year: '2024', file: '/certificates/NaukriCampus_CodeQuest_Certificate_Participation.pdf', thumbnail: '/certificates/NaukriCampus_CodeQuest_Certificate_Participation_page-0001.jpg' },
    { title: 'BrandQuest Participation', issuer: 'Naukri Campus', year: '2024', file: '/certificates/NaukriCampus_BrandQuest_Certificate_Participation.pdf', thumbnail: '/certificates/NaukriCampus_BrandQuest_Certificate_Participation_page-0001.jpg' },
  ];

  return (
    <section aria-label="Certifications and Awards" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Verified Credentials</p>
          <h2 className="text-3xl font-bold tracking-tight">Certifications &amp; Awards</h2>
        </div>
        <span className="text-xs font-mono text-muted-foreground border border-white/10 bg-white/5 px-3 py-1.5 rounded-full self-start sm:self-auto">
          {certificates.length} Verified Certificates
        </span>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {certificates.map((cert) => (
          <a
            key={cert.title}
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="block group rounded-3xl focus-visible:outline-none"
          >
            <SpotlightCard className="p-4 h-full flex flex-col justify-between transition-transform duration-200 group-hover:-translate-y-1">
              <div className="space-y-4">
                <div className="relative h-40 rounded-2xl overflow-hidden border border-white/10 bg-background/50">
                  <img
                    src={cert.thumbnail}
                    alt={`${cert.title} certificate preview`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-background/20 to-transparent" />
                  <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-background/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-primary flex items-center gap-1">
                    <Eye className="w-3 h-3" aria-hidden="true" />
                    <span>View</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 px-1">
                  <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 shrink-0">
                    <Award className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-bold text-base leading-snug group-hover:text-primary transition-colors">
                      {cert.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">{cert.issuer}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center pt-3 mt-4 border-t border-white/[0.08] px-1 text-xs">
                <span className="font-mono font-semibold text-primary tabular-nums">{cert.year}</span>
                <span className="inline-flex items-center gap-1 font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  <span>Open Certificate</span>
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </span>
              </div>
            </SpotlightCard>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Skills;
