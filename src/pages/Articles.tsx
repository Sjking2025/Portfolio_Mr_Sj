import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SpotlightCard from '../components/SpotlightCard';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { ArrowRight, BookOpen, Calendar, Clock, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface Article {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  image: string;
  content: string[];
}

const Articles = () => {
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const articles: Article[] = [
    {
      id: 1,
      title: 'Building Scalable React Applications with TypeScript',
      excerpt: 'Learn how to structure and build maintainable React applications using strict TypeScript patterns, modular state, and type-safe APIs.',
      date: '2026-03-15',
      readTime: '8 min read',
      category: 'React',
      image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&auto=format&fit=crop&q=75',
      content: [
        'As frontend applications scale beyond a handful of screens, implicit contracts between components and backend payloads become the number-one source of runtime regressions. Strict TypeScript turns those invisible assumptions into compile-time guarantees.',
        'Start by isolating domain types from UI component props. Keep API DTOs validated at the boundary using lightweight schema parsers like Zod, then map them cleanly into view models.',
        'Pair compound component patterns with custom hooks so state transitions remain predictable, testable, and decoupled from presentation markup.',
      ],
    },
    {
      id: 2,
      title: 'Designing Millisecond-Accurate Real-Time Web Apps with Socket.IO',
      excerpt: 'Lessons from building BUZZER.IO: handling concurrent WebSocket events, timestamp arbitration, and responsive client state synchronization.',
      date: '2026-05-10',
      readTime: '10 min read',
      category: 'Real-Time',
      image: 'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&auto=format&fit=crop&q=75',
      content: [
        'When multiple participants hit a live competitive buzzer within milliseconds of each other, naive last-write-wins state updates fall apart immediately.',
        'The server must act as the authoritative clock and queue arbiter. By recording high-resolution event timestamps, deduplicating double-presses, and broadcasting minimal delta payloads over Socket.IO rooms, latency stays consistently under 10ms.',
        'On the client, optimistic visual states paired with automatic reconnect recovery keep participants locked in even on unreliable venue Wi-Fi.',
      ],
    },
    {
      id: 3,
      title: 'Eliminating Input Latency in Motion-Heavy Web Portfolios',
      excerpt: 'How to achieve 60fps animations by ditching spring cursor hijacking, moving spotlight effects to GPU CSS variables, and optimizing particle physics.',
      date: '2026-07-05',
      readTime: '7 min read',
      category: 'Performance',
      image: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&auto=format&fit=crop&q=75',
      content: [
        'Beautiful visuals lose their magic the moment scrolling feels floaty or button hovers lag behind the mouse pointer.',
        'The biggest culprit in modern creative websites is overriding the native hardware cursor with JavaScript spring physics, coupled with React state updates inside mousemove listeners.',
        'By keeping the native cursor active, updating GPU-composited CSS custom properties inside requestAnimationFrame, and eliminating O(N²) particle collisions, your UI feels instant while keeping rich visual craft intact.',
      ],
    },
    {
      id: 4,
      title: 'Architecting Payment-Verified Order Queues with Spring Boot & Razorpay',
      excerpt: 'Deep dive into PrintFlow: webhook reconciliation, idempotency keys, priority queue sorting, and role-based dashboards.',
      date: '2026-09-20',
      readTime: '12 min read',
      category: 'Backend',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&auto=format&fit=crop&q=75',
      content: [
        'In multi-tenant service marketplaces like campus print shops, payment verification cannot trust client-side redirects alone. Network drops right after UPI confirmation happen daily.',
        'Combining synchronous checkout verification with asynchronous Razorpay webhook reconciliation ensures every paid job enters the production queue exactly once.',
        'Layering urgency tiers on top of PostgreSQL-backed status transitions lets shop operators process critical rush jobs without losing track of standard queues.',
      ],
    },
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Please enter a valid email address.');
      return;
    }
    setSubscribed(true);
    setEmail('');
    toast.success('Subscribed! Thanks for joining the engineering newsletter.');
  };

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
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Writing &amp; Notes</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Featured Articles</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Deep dives into frontend architecture, real-time systems, UI performance, and full-stack engineering.
          </p>
        </motion.div>

        {/* Articles Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {articles.map((article) => (
            <SpotlightCard
              key={article.id}
              onClick={() => setSelectedArticle(article)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedArticle(article);
                }
              }}
              className="p-4 flex flex-col justify-between cursor-pointer group"
            >
              <div className="space-y-4">
                <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 bg-background/50">
                  <img
                    src={article.image}
                    alt={article.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 rounded-full bg-background/85 backdrop-blur-md border border-white/15 text-xs font-semibold text-primary">
                      {article.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 px-1">
                  <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-primary" aria-hidden="true" />
                      {article.readTime}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors leading-snug">
                    {article.title}
                  </h2>

                  <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
              </div>

              <div className="pt-4 mt-5 border-t border-white/[0.08] px-1 flex items-center justify-between text-sm font-semibold text-primary">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  Read Article
                </span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Newsletter Signup */}
        <SpotlightCard className="p-8 sm:p-10 text-center space-y-5">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Stay Updated</h3>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Subscribe to receive occasional notes on full-stack engineering, performance tuning, and new project breakdowns.
          </p>

          {subscribed ? (
            <div className="inline-flex items-center gap-2 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-3 text-sm font-medium text-emerald-400">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>You&apos;re subscribed! Welcome aboard.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="flex-1 px-4 py-3 rounded-xl bg-background/60 border border-white/15 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl text-sm font-semibold shadow-md shadow-primary/25 hover:opacity-95 transition-opacity cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </SpotlightCard>
      </div>

      {/* Article Reader Dialog */}
      <Dialog open={!!selectedArticle} onOpenChange={(open) => !open && setSelectedArticle(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto surface-elevated border-white/15">
          {selectedArticle && (
            <div className="space-y-5">
              <div className="relative h-48 rounded-xl overflow-hidden border border-white/10">
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-primary/90 text-primary-foreground text-xs font-semibold">
                  {selectedArticle.category}
                </span>
              </div>

              <DialogHeader className="space-y-2 text-left">
                <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground">
                  <span>{selectedArticle.date}</span>
                  <span>•</span>
                  <span>{selectedArticle.readTime}</span>
                </div>
                <DialogTitle className="text-2xl font-bold font-display leading-snug">
                  {selectedArticle.title}
                </DialogTitle>
                <DialogDescription className="text-sm text-muted-foreground">
                  {selectedArticle.excerpt}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4 pt-2 border-t border-white/10 text-sm sm:text-base text-foreground/90 leading-relaxed">
                {selectedArticle.content.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Articles;
