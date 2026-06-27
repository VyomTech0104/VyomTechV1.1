import { motion } from 'framer-motion';

export default function SectionTitle({ eyebrow, title, subtitle, center = true, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`mb-14 ${center ? 'text-center' : ''}`}
    >
      {eyebrow && (
        <div className={`inline-flex items-center gap-3 mb-5 ${center ? 'justify-center w-full' : ''}`}>
          <div className="h-px w-8 bg-gradient-to-r from-transparent to-copper-500" />
          <span className="text-copper-400 text-xs font-semibold uppercase tracking-[0.25em]">{eyebrow}</span>
          <div className="h-px w-8 bg-gradient-to-l from-transparent to-copper-500" />
        </div>
      )}
      <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-5 ${light ? 'text-white' : 'gradient-text-white'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base sm:text-lg leading-relaxed text-gray-400 ${center ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
