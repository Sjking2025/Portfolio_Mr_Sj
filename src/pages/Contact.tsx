import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import SpotlightCard from '../components/SpotlightCard';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Linkedin,
  Github,
  Instagram,
  Send,
  CheckCircle,
  XCircle,
  Copy,
  Check,
  Sparkles,
} from 'lucide-react';
import { toast } from 'sonner';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [isOrbitActive, setIsOrbitActive] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const istTime = now.toLocaleTimeString('en-IN', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      const istDate = now.toLocaleDateString('en-IN', {
        timeZone: 'Asia/Kolkata',
        weekday: 'long',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
      setCurrentTime(istTime);
      setCurrentDate(istDate);
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const WEB3FORMS_ACCESS_KEY = '512c6a71-ccd7-4d84-aa23-63442b890a14';

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          from_name: 'Portfolio Contact Form',
        }),
      });

      const result = await response.json();

      if (result.success) {
        setIsSubmitted(true);
        reset();
        toast.success('Message delivered! Sanjay will get back to you shortly.');
        setTimeout(() => setIsSubmitted(false), 5000);
      } else {
        setError('Failed to send message. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = (label: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedField(label);
    toast.success(`${label} copied: ${value}`);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email',
      value: 'sanjayias91@gmail.com',
      description: 'Send me an email anytime',
      copyable: true,
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 6383824086',
      description: 'Call during business hours (IST)',
      copyable: true,
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Chennai, Tamil Nadu',
      description: 'Available for remote & local roles',
      copyable: false,
    },
  ];

  const socialLinks = [
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/sanjayr005/', icon: <Linkedin className="w-5 h-5" />, color: '#0077B5' },
    { name: 'GitHub', url: 'https://github.com/Sjking2025/', icon: <Github className="w-5 h-5" />, color: '#181717' },
    { name: 'Instagram', url: 'https://www.instagram.com/itz_me_sj20/', icon: <Instagram className="w-5 h-5" />, color: '#E4405F' },
    { name: 'Email', url: 'mailto:sanjayias91@gmail.com', icon: <Mail className="w-5 h-5" />, color: '#8b5cf6' },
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
          <p className="text-xs font-mono uppercase tracking-widest text-primary">Start a Conversation</p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            <span className="gradient-text">Get In Touch</span>
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Ready to start your next project or discuss an engineering opportunity? Reach out directly below.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Contact Form */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold tracking-tight">Send a message</h2>
              <p className="text-sm text-muted-foreground">Typical response time: under 24 hours.</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-sm font-medium">
                    Name <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    autoComplete="name"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    {...register('name', { required: 'Name is required' })}
                    className="w-full px-4 py-3.5 bg-background/60 border border-white/15 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="Your name"
                  />
                  {errors.name && (
                    <span id="contact-name-error" role="alert" className="block text-red-400 text-xs">
                      {errors.name.message}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-sm font-medium">
                    Email <span className="text-primary">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^\S+@\S+\.\S+$/i,
                        message: 'Please enter a valid email address',
                      },
                    })}
                    className="w-full px-4 py-3.5 bg-background/60 border border-white/15 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                    placeholder="you@company.com"
                  />
                  {errors.email && (
                    <span id="contact-email-error" role="alert" className="block text-red-400 text-xs">
                      {errors.email.message}
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-subject" className="block text-sm font-medium">
                  Subject <span className="text-primary">*</span>
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  aria-invalid={!!errors.subject}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  {...register('subject', { required: 'Subject is required' })}
                  className="w-full px-4 py-3.5 bg-background/60 border border-white/15 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all"
                  placeholder="Project inquiry, SDE opportunity, or collaboration"
                />
                {errors.subject && (
                  <span id="contact-subject-error" role="alert" className="block text-red-400 text-xs">
                    {errors.subject.message}
                  </span>
                )}
              </div>

              <div className="space-y-2">
                <label htmlFor="contact-message" className="block text-sm font-medium">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  {...register('message', { required: 'Message is required' })}
                  className="w-full px-4 py-3.5 bg-background/60 border border-white/15 rounded-xl text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                  placeholder="Tell me about your timeline, goals, and stack..."
                />
                {errors.message && (
                  <span id="contact-message-error" role="alert" className="block text-red-400 text-xs">
                    {errors.message.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3.5 px-6 bg-primary text-primary-foreground rounded-xl font-semibold shadow-lg shadow-primary/25 hover:opacity-95 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
              >
                {isLoading ? (
                  <>
                    <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-4 h-4" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-emerald-400 text-sm flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Message sent successfully! I&apos;ll get back to you soon.</span>
                </motion.div>
              )}
            </AnimatePresence>

            <AnimatePresence>
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="p-4 bg-red-500/15 border border-red-500/30 rounded-xl text-red-400 text-sm flex items-center justify-center gap-2"
                >
                  <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </SpotlightCard>

          {/* Contact Details + Live IST Clock + Solar Orbit */}
          <div className="lg:col-span-5 space-y-5">
            {/* Highlighted Live IST Clock */}
            <SpotlightCard className="p-5 surface-elevated border-primary/30">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary shrink-0">
                  <Clock className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-primary font-semibold">
                      Local Time (IST)
                    </span>
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                  </div>
                  <p className="text-xl sm:text-2xl font-bold font-mono gradient-text tabular-nums mt-0.5">
                    {currentTime || 'Loading...'}
                  </p>
                  <p className="text-xs text-muted-foreground">{currentDate || 'India Standard Time'}</p>
                </div>
              </div>
            </SpotlightCard>

            {/* Contact Method Cards with One-Click Copy */}
            {contactMethods.map((method) => {
              const Icon = method.icon;
              const isCopied = copiedField === method.title;
              return (
                <SpotlightCard key={method.title} className="p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-11 h-11 rounded-2xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-primary shrink-0">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                          {method.title}
                        </h3>
                        <p className="text-sm sm:text-base font-semibold text-foreground truncate">
                          {method.value}
                        </p>
                        <p className="text-xs text-muted-foreground">{method.description}</p>
                      </div>
                    </div>

                    {method.copyable && (
                      <button
                        type="button"
                        onClick={() => handleCopy(method.title, method.value)}
                        aria-label={`Copy ${method.title}`}
                        className="p-2.5 rounded-xl border border-white/10 bg-white/[0.04] hover:bg-white/10 text-muted-foreground hover:text-primary transition-colors cursor-pointer shrink-0"
                      >
                        {isCopied ? (
                          <Check className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                        ) : (
                          <Copy className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                    )}
                  </div>
                </SpotlightCard>
              );
            })}

            {/* Interactive Social Connect Orbit */}
            <SpotlightCard className="p-6">
              <div
                className="relative h-64 flex items-center justify-center group/orbit"
                onMouseEnter={() => setIsOrbitActive(true)}
                onMouseLeave={() => setIsOrbitActive(false)}
                onClick={() => setIsOrbitActive((prev) => !prev)}
              >
                <motion.button
                  type="button"
                  aria-label="Toggle social orbit links"
                  className="relative z-10 w-24 h-24 rounded-full flex flex-col items-center justify-center cursor-pointer border border-white/20"
                  animate={{
                    background: isOrbitActive
                      ? 'radial-gradient(circle, #FDE047 0%, #F59E0B 60%, #EA580C 100%)'
                      : 'linear-gradient(135deg, hsl(var(--primary)), hsl(var(--accent)))',
                    boxShadow: isOrbitActive
                      ? '0 0 40px rgba(245, 158, 11, 0.55)'
                      : '0 8px 24px hsl(var(--primary) / 0.3)',
                    scale: isOrbitActive ? 1.06 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {isOrbitActive ? (
                    <Sparkles className="w-6 h-6 text-amber-950" aria-hidden="true" />
                  ) : (
                    <span className="text-xs font-bold text-white text-center leading-tight">
                      Let&apos;s
                      <br />
                      Connect
                    </span>
                  )}
                </motion.button>

                <motion.div
                  aria-hidden="true"
                  className="absolute w-52 h-52 rounded-full border border-dashed"
                  animate={{
                    opacity: isOrbitActive ? 1 : 0.15,
                    scale: isOrbitActive ? 1 : 0.7,
                    borderColor: isOrbitActive ? 'hsl(var(--primary) / 0.45)' : 'rgba(255,255,255,0.1)',
                  }}
                  transition={{ duration: 0.3 }}
                />

                <div className={`absolute w-52 h-52 pointer-events-none ${isOrbitActive ? 'animate-orbit' : ''}`}>
                  {socialLinks.map((social, index) => {
                    const angle = (index * 360) / socialLinks.length;
                    const radius = 104;
                    const targetX = Math.cos(((angle - 90) * Math.PI) / 180) * radius;
                    const targetY = Math.sin(((angle - 90) * Math.PI) / 180) * radius;

                    return (
                      <motion.a
                        key={social.name}
                        href={social.url}
                        target={social.url.startsWith('http') ? '_blank' : undefined}
                        rel={social.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        aria-label={`Connect on ${social.name}`}
                        onClick={(e) => e.stopPropagation()}
                        className="pointer-events-auto absolute w-11 h-11 rounded-full flex items-center justify-center hover:scale-115 transition-transform shadow-lg"
                        style={{
                          backgroundColor: social.color === '#181717' ? '#ffffff' : social.color,
                          color: social.color === '#181717' ? '#181717' : '#ffffff',
                          left: 'calc(50% - 22px)',
                          top: 'calc(50% - 22px)',
                        }}
                        animate={{
                          x: isOrbitActive ? targetX : 0,
                          y: isOrbitActive ? targetY : 0,
                          scale: isOrbitActive ? 1 : 0,
                          opacity: isOrbitActive ? 1 : 0,
                        }}
                        transition={{
                          type: 'spring',
                          stiffness: 260,
                          damping: 22,
                          delay: isOrbitActive ? index * 0.06 : 0,
                        }}
                      >
                        <span className={isOrbitActive ? 'animate-counter-orbit' : ''}>
                          {social.icon}
                        </span>
                      </motion.a>
                    );
                  })}
                </div>
              </div>

              <p className="text-center text-xs text-muted-foreground">
                {isOrbitActive ? 'Click any icon to connect' : 'Hover or tap center to reveal social links'}
              </p>
            </SpotlightCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
