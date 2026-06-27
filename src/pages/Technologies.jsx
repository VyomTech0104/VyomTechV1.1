import { motion } from 'framer-motion';
import TechCard from '../components/TechCard';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';

const categories = [
  {
    label: 'Frontend',
    eyebrow: 'User Interfaces',
    color: '#61DAFB',
    techs: [
      { name: 'React', icon: '⚛️', color: '#61DAFB' },
      { name: 'JavaScript', icon: '🟨', color: '#F7DF1E' },
      { name: 'TypeScript', icon: '🔷', color: '#3178C6' },
      { name: 'Tailwind CSS', icon: '💨', color: '#06B6D4' },
    ],
  },
  {
    label: 'Backend',
    eyebrow: 'Server-Side',
    color: '#6DB33F',
    techs: [
      { name: 'Java', icon: '☕', color: '#F89820' },
      { name: 'Spring Boot', icon: '🌱', color: '#6DB33F' },
      { name: 'Node.js', icon: '🟢', color: '#339933' },
      { name: 'REST APIs', icon: '🔗', color: '#C9821A' },
    ],
  },
  {
    label: 'Database',
    eyebrow: 'Data Storage',
    color: '#A855F7',
    techs: [
      { name: 'MySQL', icon: '🐬', color: '#00758F' },
      { name: 'MongoDB', icon: '🍃', color: '#47A248' },
      { name: 'PostgreSQL', icon: '🐘', color: '#336791' },
      { name: 'Redis', icon: '🔴', color: '#DC382D' },
    ],
  },
  {
    label: 'DevOps',
    eyebrow: 'Infrastructure',
    color: '#FF9900',
    techs: [
      { name: 'Docker', icon: '🐳', color: '#2496ED' },
      { name: 'AWS', icon: '☁️', color: '#FF9900' },
      { name: 'GitHub Actions', icon: '⚙️', color: '#2088FF' },
      { name: 'Linux', icon: '🐧', color: '#FCC624' },
    ],
  },
];

const philosophy = [
  { icon: '🛡️', title: 'Battle-Tested', desc: 'We use technologies with proven track records in production environments at scale — no experimental frameworks in critical paths.' },
  { icon: '🌐', title: 'Community-Backed', desc: 'Strong ecosystems mean better libraries, better documentation, and better long-term support for every project we deliver.' },
  { icon: '🎯', title: 'Right Tool, Right Job', desc: 'We evaluate each project individually and select the stack that genuinely fits — not just the one we are most comfortable with.' },
];

export default function Technologies() {
  return (
    <div className="pt-20 overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050508 0%, #08080f 100%)' }} />
        <div className="absolute inset-0 circuit-bg opacity-55" />
        {/* Animated floating tech dots */}
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              background: 'rgba(201,130,26,0.5)',
              left: `${8 + i * 8}%`,
              top: `${20 + (i % 4) * 18}%`,
              boxShadow: '0 0 6px rgba(201,130,26,0.6)',
            }}
            animate={{ y: [0, -12, 0], opacity: [0.3, 0.8, 0.3] }}
            transition={{ duration: 3 + i * 0.4, repeat: Infinity, delay: i * 0.3, ease: 'easeInOut' }}
          />
        ))}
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
            Our Stack
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-white">Built With the</span>
            <br />
            <span className="gradient-text text-glow">Right Tools</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            We choose technologies that are proven, well-supported, and right for the job —
            not just trendy. Every tool in our stack earns its place.
          </motion.p>
        </div>
      </section>

      {/* ── TECH CATEGORIES ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.05) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto space-y-16">
          {categories.map(({ label, eyebrow, color, techs }, ci) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: ci * 0.08 }}
            >
              {/* Category header */}
              <div className="flex items-center gap-4 mb-8">
                <div
                  className="px-5 py-2 rounded-xl text-sm font-bold tracking-widest shadow-lg"
                  style={{
                    background: `${color}18`,
                    border: `1px solid ${color}35`,
                    color,
                    boxShadow: `0 0 20px ${color}18`,
                  }}
                >
                  {label}
                </div>
                <span className="text-gray-600 text-xs uppercase tracking-[0.2em]">{eyebrow}</span>
                <div className="flex-1 h-px" style={{ background: `linear-gradient(90deg, ${color}30, transparent)` }} />
              </div>

              {/* Tech cards grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {techs.map((tech, i) => (
                  <TechCard key={tech.name} {...tech} index={i} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── FULL STACK VISUAL ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #050507 0%, #080810 100%)' }}>
        <div className="absolute inset-0 circuit-bg opacity-45" />
        <div className="absolute top-0 left-0 right-0 h-px copper-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px copper-line" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.07) 0%, transparent 70%)' }} />

        <div className="relative max-w-5xl mx-auto">
          <SectionTitle eyebrow="Full Stack" title="End-to-End Capabilities"
            subtitle="From pixel-perfect frontends to resilient backends and scalable cloud infrastructure — we own the full stack." />

          {/* Stack layers diagram */}
          <div className="space-y-3 max-w-2xl mx-auto">
            {[
              { layer: 'Presentation', items: ['React', 'TypeScript', 'Tailwind CSS'], color: '#61DAFB' },
              { layer: 'Application', items: ['Spring Boot', 'Node.js', 'REST / GraphQL'], color: '#6DB33F' },
              { layer: 'Data', items: ['MySQL', 'MongoDB', 'Redis'], color: '#A855F7' },
              { layer: 'Infrastructure', items: ['AWS', 'Docker', 'CI/CD'], color: '#FF9900' },
            ].map(({ layer, items, color }, i) => (
              <motion.div
                key={layer}
                initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl"
                style={{ background: '#0f0f16', border: `1px solid ${color}20` }}
              >
                <div className="text-xs font-bold uppercase tracking-widest w-28 flex-shrink-0"
                  style={{ color }}>
                  {layer}
                </div>
                <div className="w-px h-8 flex-shrink-0" style={{ background: `${color}40` }} />
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="px-3 py-1 rounded-lg text-xs font-medium text-gray-300"
                      style={{ background: `${color}10`, border: `1px solid ${color}25` }}>
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
            {/* Arrow down between layers */}
          </div>
        </div>
      </section>

      {/* ── PHILOSOPHY ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-12" />
        <div className="absolute bottom-0 right-0 w-96 h-96 pointer-events-none"
          style={{ background: 'radial-gradient(circle at bottom right, rgba(201,130,26,0.06), transparent 70%)' }} />
        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="Our Philosophy" title="Technology Choices That Last"
            subtitle="We don't chase hype. Every tool we adopt is evaluated for reliability, community support, and long-term maintainability." />
          <div className="grid md:grid-cols-3 gap-6">
            {philosophy.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="card-dark rounded-2xl p-8 group hover:glow-copper-sm transition-all"
              >
                <div className="text-4xl mb-5">{icon}</div>
                <h3 className="font-semibold text-white mb-3 group-hover:text-copper-200 transition-colors">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
