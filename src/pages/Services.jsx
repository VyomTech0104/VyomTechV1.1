import { motion } from 'framer-motion';
import {
  Code2, Globe, Building2, Cloud, Zap, Lightbulb, Wrench, ArrowRight, CheckCircle2,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/SectionTitle';
import CTASection from '../components/CTASection';

const services = [
  {
    icon: Code2, title: 'Custom Software Development',
    description: 'Tailored software solutions designed around your business needs. We analyze your workflows, identify inefficiencies, and engineer systems that fit like a glove.',
    features: ['Requirements analysis & scoping', 'Iterative development with reviews', 'Full testing & QA', 'Documentation & handoff'],
    color: '#C9821A',
  },
  {
    icon: Globe, title: 'Web Application Development',
    description: 'Modern, responsive web applications built using the latest technologies. Fast, accessible, and beautiful across every device and screen size.',
    features: ['React & Next.js frontends', 'REST & GraphQL APIs', 'SEO optimization', 'Performance tuning'],
    color: '#D4941E',
  },
  {
    icon: Building2, title: 'Enterprise Solutions',
    description: 'Robust enterprise-grade systems for growing organizations. Built for reliability, security, and the performance demands of large-scale operations.',
    features: ['ERP & CRM integrations', 'Role-based access control', 'High availability architecture', 'Data security & compliance'],
    color: '#E8A84A',
  },
  {
    icon: Cloud, title: 'Cloud & DevOps',
    description: 'Cloud deployment, CI/CD pipelines, and automation strategies that give your engineering team superpowers and your product maximum uptime.',
    features: ['AWS deployment & management', 'Docker & Kubernetes', 'CI/CD pipeline setup', 'Infrastructure as Code'],
    color: '#C9821A',
  },
  {
    icon: Zap, title: 'API Development & Integration',
    description: 'Secure, high-performance API design and third-party integrations that connect your systems and power your product ecosystem.',
    features: ['RESTful & GraphQL APIs', 'Third-party integrations', 'API documentation', 'Rate limiting & security'],
    color: '#D4941E',
  },
  {
    icon: Lightbulb, title: 'IT Consulting',
    description: 'Strategic technology guidance and architecture planning to align your tech investments with business goals and long-term growth strategy.',
    features: ['Technology audits', 'Architecture planning', 'Team structuring advice', 'Migration strategies'],
    color: '#E8A84A',
  },
  {
    icon: Wrench, title: 'Maintenance & Support',
    description: 'Continuous updates, monitoring, and support to keep your digital products running smoothly, securely, and up-to-date.',
    features: ['24/7 monitoring setup', 'Security patches & updates', 'Performance optimization', 'Bug fixes & enhancements'],
    color: '#C9821A',
  },
];

const process = [
  { step: '01', title: 'Discovery', desc: 'We listen, ask the right questions, and deeply understand your goals before writing a line of code.' },
  { step: '02', title: 'Planning', desc: 'Architecture decisions, tech stack selection, milestone planning, and team alignment.' },
  { step: '03', title: 'Build & Review', desc: 'Iterative development with regular demos and feedback loops to keep you in the loop.' },
  { step: '04', title: 'Launch & Support', desc: 'Production deployment, monitoring setup, and ongoing support to ensure long-term success.' },
];

export default function Services() {
  return (
    <div className="pt-20 overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050508 0%, #080810 100%)' }} />
        <div className="absolute inset-0 circuit-bg opacity-55" />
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
            What We Offer
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-white">Services Designed</span>
            <br />
            <span className="gradient-text text-glow">to Deliver Results</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            From strategy to production, we offer a complete suite of IT services built
            around engineering excellence and client success.
          </motion.p>
        </div>
      </section>

      {/* ── SERVICES GRID ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.06), transparent 65%)' }} />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-5">
            {services.map(({ icon: Icon, title, description, features, color }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
                className={`group relative rounded-2xl p-8 overflow-hidden transition-all duration-300 hover:glow-copper-sm ${i === 0 ? 'md:col-span-2' : ''}`}
                style={{ background: '#0f0f16', border: '1px solid rgba(255,255,255,0.06)' }}
              >
                {/* Hover border glow */}
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ boxShadow: `inset 0 0 0 1px ${color}35` }} />
                {/* Top corner glow */}
                <div className="absolute top-0 left-0 w-48 h-48 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: `radial-gradient(circle at top left, ${color}10, transparent 70%)` }} />

                <div className="relative flex items-start gap-6">
                  <div className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                    style={{ background: `${color}14`, border: `1px solid ${color}28` }}>
                    <Icon size={26} style={{ color }} strokeWidth={1.8} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-white mb-2.5 group-hover:text-copper-200 transition-colors">{title}</h3>
                    <p className="text-gray-400 leading-relaxed mb-5 text-[15px]">{description}</p>
                    <div className={`grid ${i === 0 ? 'grid-cols-2 md:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2'} gap-2`}>
                      {features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-sm text-gray-500">
                          <CheckCircle2 size={13} className="text-copper-500 flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #050507 0%, #08080d 100%)' }}>
        <div className="absolute inset-0 circuit-bg opacity-40" />
        <div className="absolute top-0 left-0 right-0 h-px copper-line" />
        <div className="absolute bottom-0 left-0 right-0 h-px copper-line" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-48 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.07) 0%, transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto">
          <SectionTitle eyebrow="How We Work" title="Our Delivery Process"
            subtitle="A structured approach that keeps every project on track and every client informed." />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
            {/* Connector line */}
            <div className="hidden lg:block absolute top-10 left-[12.5%] right-[12.5%] h-px"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(201,130,26,0.4), rgba(201,130,26,0.4), rgba(201,130,26,0.4), transparent)' }} />

            {process.map(({ step, title, desc }, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative card-dark rounded-2xl p-7 hover:glow-copper-sm transition-all"
              >
                {/* Step number */}
                <div className="font-display text-6xl font-black mb-4 leading-none"
                  style={{ color: 'rgba(201,130,26,0.12)' }}>
                  {step}
                </div>
                {/* Dot */}
                <div className="w-3 h-3 rounded-full mb-4"
                  style={{ background: 'linear-gradient(135deg, #C9821A, #E8A84A)', boxShadow: '0 0 10px rgba(201,130,26,0.5)' }} />
                <h3 className="font-semibold text-white mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM STRIP ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative" style={{ borderTop: '1px solid rgba(201,130,26,0.12)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-500 mb-4 text-sm">Not sure which service fits your needs?</p>
          <Link to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-copper-400 font-semibold text-sm transition-all btn-outline"
          >
            Let's talk and find out <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
