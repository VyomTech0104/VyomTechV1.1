import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function ServiceCard({ icon: Icon, title, description, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.07 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl p-7 overflow-hidden cursor-default"
      style={{
        background: 'linear-gradient(135deg, rgba(15,15,20,0.95) 0%, rgba(20,18,25,0.95) 100%)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      {/* Hover glow border */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(201,130,26,0.35), 0 0 40px rgba(201,130,26,0.08)' }} />

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.12), transparent 70%)' }} />

      {/* Icon */}
      <div className="relative mb-5">
        <div className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300"
          style={{ background: 'rgba(201,130,26,0.1)', border: '1px solid rgba(201,130,26,0.2)' }}>
          <Icon size={22} className="text-copper-400 group-hover:text-copper-300 transition-colors" strokeWidth={1.8} />
        </div>
      </div>

      {/* Content */}
      <div className="relative">
        <div className="flex items-start justify-between mb-2.5">
          <h3 className="font-semibold text-white text-lg leading-snug group-hover:text-copper-200 transition-colors">{title}</h3>
          <ArrowUpRight size={17} className="text-copper-500/0 group-hover:text-copper-500 flex-shrink-0 mt-0.5 ml-2 transition-all duration-200 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
        </div>
        <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">{description}</p>
      </div>
    </motion.div>
  );
}
