import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Code2, Globe, Building2, Cloud, Zap, Lightbulb,
  ArrowRight, CheckCircle2, Layers, Gauge, Wrench, Users, ChevronRight,
} from 'lucide-react';
import ServiceCard from '../components/ServiceCard';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import logo from '../assets/logo.jpeg';

const services = [
  { icon: Code2, title: 'Custom Software Development', description: 'Tailor-made software solutions built around your specific business needs and workflows.' },
  { icon: Globe, title: 'Web Application Development', description: 'Modern, responsive web applications that deliver exceptional experiences on every device.' },
  { icon: Building2, title: 'Enterprise Solutions', description: 'Robust, enterprise-grade systems designed to scale with your growing organization.' },
  { icon: Cloud, title: 'Cloud & DevOps', description: 'Cloud deployment, CI/CD pipelines, and automation strategies for maximum scalability.' },
  { icon: Zap, title: 'API Development', description: 'Secure, high-performance API design and third-party integrations for seamless connectivity.' },
  { icon: Lightbulb, title: 'IT Consulting', description: 'Strategic technology guidance and architecture planning aligned with your business goals.' },
];

const features = [
  { icon: Layers, title: 'Scalable Architecture', description: 'Built to grow from startup to enterprise without costly rewrites or technical debt.' },
  { icon: Gauge, title: 'High Performance', description: 'Optimised at every layer — fast load times, efficient queries, smooth user experiences.' },
  { icon: Wrench, title: 'Clean & Maintainable', description: 'Well-documented, modular code that\'s easy to extend and a pleasure to maintain.' },
  { icon: Users, title: 'Client-Focused Delivery', description: 'Transparent communication, on-time delivery, and close collaboration throughout.' },
];

const stats = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '30+', label: 'Happy Clients' },
  { value: '5+', label: 'Years of Expertise' },
  { value: '99%', label: 'Client Satisfaction' },
];

/* ── Animated orbit rings SVG ── */
function OrbitalGraphic() {
  return (
    <div className="relative w-full max-w-[500px] mx-auto aspect-square flex items-center justify-center">
      {/* Outer glow */}
      <div className="absolute inset-0 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle, rgba(201,130,26,0.4) 0%, transparent 70%)' }} />

      {/* Orbit rings */}
      {[260, 200, 150].map((size, i) => (
        <motion.div
          key={size}
          className="absolute rounded-full"
          style={{
            width: size, height: size,
            border: `1px solid rgba(201,130,26,${0.15 + i * 0.08})`,
          }}
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{ duration: 18 + i * 6, repeat: Infinity, ease: 'linear' }}
        >
          {/* Dot on ring */}
          <div
            className="absolute w-2.5 h-2.5 rounded-full"
            style={{
              background: `rgba(201,130,26,${0.5 + i * 0.2})`,
              boxShadow: `0 0 8px rgba(201,130,26,0.6)`,
              top: -5, left: '50%', transform: 'translateX(-50%)',
            }}
          />
        </motion.div>
      ))}

      {/* Center logo */}
      <motion.div
        animate={{ scale: [1, 1.04, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 w-36 h-36 rounded-3xl overflow-hidden glow-copper"
        style={{ border: '2px solid rgba(201,130,26,0.4)' }}
      >
        <img src={logo} alt="Vyom Tech" className="w-full h-full object-cover scale-110" />
      </motion.div>

      {/* Floating tech badges */}
      {[
        { label: 'React', top: '8%', left: '68%' },
        { label: 'Spring Boot', top: '72%', left: '72%' },
        { label: 'AWS', top: '72%', left: '8%' },
        { label: 'Docker', top: '8%', left: '8%' },
      ].map(({ label, top, left }, i) => (
        <motion.div
          key={label}
          className="absolute px-3 py-1.5 rounded-full text-xs font-semibold text-copper-300 tracking-wide"
          style={{
            top, left,
            background: 'rgba(15,15,20,0.9)',
            border: '1px solid rgba(201,130,26,0.3)',
            boxShadow: '0 0 12px rgba(201,130,26,0.1)',
          }}
          animate={{ y: [0, -6, 0] }}
          transition={{ duration: 3 + i * 0.7, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
        >
          {label}
        </motion.div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        {/* Multi-layer background */}
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050508 0%, #08080f 60%, #050507 100%)' }} />
        <div className="absolute inset-0 circuit-bg opacity-60" />
        <div className="absolute inset-0 dot-grid opacity-20" />
        {/* Radial spotlight */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.09) 0%, transparent 70%)' }} />
        {/* Scanline overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-30"
          style={{ backgroundImage: 'repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.06) 2px,rgba(0,0,0,0.06) 4px)' }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Left content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-copper-400 text-xs font-semibold uppercase tracking-[0.2em] mb-8"
                style={{ background: 'rgba(201,130,26,0.08)', border: '1px solid rgba(201,130,26,0.25)' }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-copper-400 animate-pulse" />
                IT Services · Pune, India
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
              >
                <span className="text-white">Engineering</span>
                <br />
                <span className="gradient-text text-glow">Digital</span>
                <br />
                <span className="text-white">Possibilities</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="text-gray-400 text-lg leading-relaxed mb-10 max-w-md"
              >
                Vyom Tech delivers scalable software solutions, modern web applications,
                cloud-ready systems, and digital transformation services that help businesses grow.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link to="/contact" className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl btn-primary text-white font-semibold">
                  Get in Touch
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/services" className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl btn-outline text-gray-200 font-semibold">
                  Explore Services
                  <ChevronRight size={18} className="group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="flex flex-wrap gap-5 mt-10"
              >
                {['Enterprise Ready', 'Pune Based', 'Full-Stack Team'].map((tag) => (
                  <div key={tag} className="flex items-center gap-2 text-sm text-gray-500">
                    <CheckCircle2 size={14} className="text-copper-500 flex-shrink-0" />
                    {tag}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right – orbital graphic */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:flex items-center justify-center"
            >
              <OrbitalGraphic />
            </motion.div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, transparent, #050507)' }} />
      </section>

      {/* ── STATS BAR ── */}
      <section className="py-12 relative overflow-hidden" style={{ background: 'rgba(201,130,26,0.04)', borderTop: '1px solid rgba(201,130,26,0.12)', borderBottom: '1px solid rgba(201,130,26,0.12)' }}>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map(({ value, label }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-3xl sm:text-4xl font-bold gradient-text mb-1 text-glow">{value}</div>
                <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="absolute top-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.06), transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="What We Do" title="Services Built for Scale"
            subtitle="From concept to production, we deliver engineering excellence across the full software lifecycle." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {services.map((s, i) => <ServiceCard key={s.title} {...s} index={i} />)}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #050507 0%, #08080d 100%)' }}>
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.07) 0%, transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="Why Vyom Tech" title="Engineering That Stands Apart"
            subtitle="We don't just write code — we build reliable digital foundations your business can grow on." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-dark rounded-2xl p-7 group hover:glow-copper-sm"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all"
                  style={{ background: 'rgba(201,130,26,0.1)', border: '1px solid rgba(201,130,26,0.2)' }}>
                  <Icon size={21} className="text-copper-400" strokeWidth={1.8} />
                </div>
                <h3 className="font-semibold text-white mb-2.5 group-hover:text-copper-200 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
