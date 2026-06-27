import { motion } from 'framer-motion';
import { Target, Eye, Cpu, Brain, Layers, LifeBuoy, CheckCircle2 } from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';
import logo from '../assets/logo.jpeg';

const trustCards = [
  { icon: Cpu, title: 'Modern Technology Expertise', description: 'We stay at the cutting edge — React, Spring Boot, Node.js, Docker, AWS — so your product is built on proven, future-ready tech.' },
  { icon: Brain, title: 'Problem-Solving Mindset', description: 'We dig deeper than surface requirements. Every line of code is a considered answer to a real business challenge.' },
  { icon: Layers, title: 'Scalable Solutions', description: 'Architecture designed to grow with you — from MVP to enterprise scale without painful rewrites or technical debt.' },
  { icon: LifeBuoy, title: 'Long-Term Support', description: 'We build lasting partnerships. Post-launch support, iterations, and ongoing maintenance — we are in it for the long run.' },
];

const timeline = [
  { year: '2019', title: 'Founded in Pune', desc: 'Vyom Tech was established with a mission to build quality software for growing businesses.' },
  { year: '2020', title: 'First Enterprise Client', desc: 'Delivered our first enterprise-scale solution, marking a major milestone in our journey.' },
  { year: '2022', title: 'Cloud & DevOps Practice', desc: 'Expanded services to include full cloud deployment, CI/CD, and DevOps automation.' },
  { year: '2024', title: 'Growing Team & Portfolio', desc: 'Scaled our team and crossed 50+ successful project deliveries across multiple industries.' },
];

export default function About() {
  return (
    <div className="pt-20 overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050508 0%, #08080f 100%)' }} />
        <div className="absolute inset-0 circuit-bg opacity-50" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-72 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.10) 0%, transparent 70%)' }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px"
          style={{ background: 'linear-gradient(90deg, transparent, rgba(201,130,26,0.5), transparent)' }} />

        <div className="relative max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-copper-400 text-xs font-semibold uppercase tracking-[0.2em] mb-6"
            style={{ background: 'rgba(201,130,26,0.08)', border: '1px solid rgba(201,130,26,0.25)' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-copper-400 animate-pulse" />
            Our Story
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-white">We Build Software</span>
            <br />
            <span className="gradient-text text-glow">That Matters</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Vyom Tech is a Pune-based technology company focused on building scalable software solutions,
            enterprise systems, and digital products for businesses ready to compete and grow.
          </motion.p>
        </div>
      </section>

      {/* ── WHO WE ARE ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none"
          style={{ background: 'radial-gradient(circle at right, rgba(201,130,26,0.07), transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* Left text */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-3 mb-5">
                <div className="h-px w-8 bg-gradient-to-r from-transparent to-copper-500" />
                <span className="text-copper-400 text-xs font-semibold uppercase tracking-[0.25em]">Who We Are</span>
              </div>
              <h2 className="text-4xl font-bold text-white mb-6 leading-tight">
                A technology partner,<br />
                <span className="gradient-text">not just a vendor</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed text-[15px]">
                <p>Vyom Tech was founded on a simple belief: great software should be accessible to every ambitious business. We are a team of engineers, architects, and strategists who care deeply about the craft of building reliable digital products.</p>
                <p>Based in Pune — India's thriving tech hub — we work with startups, SMEs, and enterprises to deliver software that solves real problems. From web applications to enterprise platforms, our work powers businesses across industries.</p>
                <p>We believe in transparency, engineering excellence, and long-term client relationships. When you work with Vyom Tech, you're not just hiring developers — you're gaining a technical co-pilot.</p>
              </div>
              <div className="mt-8 grid grid-cols-2 gap-3">
                {['Agile methodology', 'Clean code standards', 'Thorough code reviews', 'Documentation-first', 'Security conscious', 'Performance optimized'].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-sm text-gray-400">
                    <CheckCircle2 size={14} className="text-copper-500 flex-shrink-0" />
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: logo + stats grid */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="space-y-5"
            >
              {/* Logo card */}
              <div className="relative rounded-2xl overflow-hidden flex items-center justify-center h-52"
                style={{ background: 'linear-gradient(135deg, #0f0f14, #13131a)', border: '1px solid rgba(201,130,26,0.2)' }}>
                <div className="absolute inset-0 circuit-bg opacity-40" />
                <div className="absolute inset-0"
                  style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.12) 0%, transparent 70%)' }} />
                <motion.img
                  src={logo} alt="Vyom Tech"
                  animate={{ scale: [1, 1.03, 1] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 h-36 object-contain drop-shadow-2xl"
                />
              </div>

              {/* Stats grid */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '50+', label: 'Projects Delivered' },
                  { value: '30+', label: 'Happy Clients' },
                  { value: '5+', label: 'Years Experience' },
                  { value: '99%', label: 'Satisfaction Rate' },
                ].map(({ value, label }) => (
                  <div key={label} className="card-dark rounded-2xl p-6 text-center hover:glow-copper-sm">
                    <div className="font-display text-3xl font-bold gradient-text mb-1">{value}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-widest">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VISION & MISSION ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #050507 0%, #080810 100%)' }}>
        <div className="absolute inset-0 circuit-bg opacity-40" />
        <div className="absolute top-0 left-0 right-0 h-px copper-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px copper-line" />

        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="Direction" title="Vision & Mission"
            subtitle="Everything we build is guided by where we are headed and what we stand for." />
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: Eye,
                title: 'Our Vision',
                text: 'To become a trusted technology partner helping businesses innovate and grow through modern software solutions — empowering organizations of every size to compete in a digital world.',
                accent: 'from-copper-500 to-copper-700',
              },
              {
                icon: Target,
                title: 'Our Mission',
                text: 'To deliver high-quality, scalable, and future-ready digital products while maintaining strong client relationships and engineering excellence at every step of the journey.',
                accent: 'from-copper-400 to-amber-600',
              },
            ].map(({ icon: Icon, title, text, accent }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative rounded-2xl p-8 overflow-hidden group hover:glow-copper-sm transition-all"
                style={{ background: '#0f0f16', border: '1px solid rgba(201,130,26,0.18)' }}
              >
                <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none opacity-30 group-hover:opacity-50 transition-opacity"
                  style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.2), transparent 70%)' }} />
                <div className={`w-13 w-12 h-12 rounded-xl bg-gradient-to-br ${accent} flex items-center justify-center mb-5 glow-copper-sm`}>
                  <Icon size={22} className="text-white" strokeWidth={1.8} />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
                <p className="text-gray-400 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-12" />
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-64 h-64 pointer-events-none"
          style={{ background: 'radial-gradient(circle at left, rgba(201,130,26,0.06), transparent 70%)' }} />
        <div className="relative max-w-4xl mx-auto">
          <SectionTitle eyebrow="Journey" title="Our Story So Far" />
          <div className="relative pl-6">
            {/* Vertical copper line */}
            <div className="absolute left-6 top-0 bottom-0 w-px"
              style={{ background: 'linear-gradient(180deg, rgba(201,130,26,0.6) 0%, rgba(201,130,26,0.1) 100%)' }} />
            <div className="space-y-8">
              {timeline.map(({ year, title, desc }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-6 pl-10 relative"
                >
                  {/* Dot */}
                  <div className="absolute left-0 w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 glow-copper-sm"
                    style={{ background: 'linear-gradient(135deg, #C9821A, #9B6014)', border: '2px solid rgba(201,130,26,0.4)' }}>
                    <span className="font-display text-white text-xs font-bold">{year.slice(2)}</span>
                  </div>
                  {/* Card */}
                  <div className="card-dark rounded-2xl p-6 flex-1 hover:glow-copper-sm transition-all">
                    <div className="text-copper-400 text-xs font-semibold tracking-[0.2em] uppercase mb-1">{year}</div>
                    <h3 className="font-semibold text-white mb-1.5">{title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST CARDS ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #050507 0%, #08080d 100%)' }}>
        <div className="absolute inset-0 circuit-bg opacity-35" />
        <div className="absolute top-0 left-0 right-0 h-px copper-line" />
        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="Why Trust Us" title="What Sets Us Apart" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {trustCards.map(({ icon: Icon, title, description }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card-dark rounded-2xl p-7 group hover:glow-copper-sm transition-all"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-all"
                  style={{ background: 'rgba(201,130,26,0.1)', border: '1px solid rgba(201,130,26,0.2)' }}>
                  <Icon size={20} className="text-copper-400 group-hover:text-copper-300 transition-colors" strokeWidth={1.8} />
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
