import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function CTASection({
  title = 'Ready to Build Your Next Digital Product?',
  subtitle = 'Partner with Vyom Tech and transform your ideas into powerful digital solutions.',
  buttonText = 'Start a Conversation',
}) {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Outer glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[700px] h-64 bg-copper-500/6 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
        className="max-w-4xl mx-auto relative"
      >
        <div className="relative rounded-3xl overflow-hidden" style={{ border: '1px solid rgba(201,130,26,0.25)' }}>
          {/* BG layers */}
          <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, #0a0a0f 0%, #0f0d14 50%, #0a0c12 100%)' }} />
          <div className="absolute inset-0 circuit-bg opacity-50" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(201,130,26,0.6), transparent)' }} />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-48 opacity-60" style={{ background: 'radial-gradient(ellipse, rgba(201,130,26,0.10) 0%, transparent 70%)' }} />
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-16 h-16" style={{ background: 'linear-gradient(135deg, rgba(201,130,26,0.15), transparent)' }} />
          <div className="absolute bottom-0 right-0 w-16 h-16" style={{ background: 'linear-gradient(315deg, rgba(201,130,26,0.15), transparent)' }} />

          {/* Content */}
          <div className="relative px-8 py-16 sm:px-16 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-7 text-copper-400 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ background: 'rgba(201,130,26,0.1)', border: '1px solid rgba(201,130,26,0.25)' }}
            >
              <Sparkles size={12} />
              Let's Build Together
            </motion.div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-5">{title}</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-xl mx-auto">{subtitle}</p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="group inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl btn-primary text-white font-semibold">
                {buttonText}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl btn-outline text-gray-200 font-semibold">
                View Services
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
