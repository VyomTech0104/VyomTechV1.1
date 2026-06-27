import { motion } from 'framer-motion';

export default function TechCard({ name, icon, color = '#C9821A', index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.055 }}
      whileHover={{ scale: 1.06, y: -3, transition: { duration: 0.15 } }}
      className="group flex flex-col items-center gap-3 p-5 rounded-2xl cursor-default transition-all duration-300"
      style={{
        background: 'rgba(15,15,20,0.9)',
        border: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: `inset 0 0 0 1px ${color}40` }} />

      <div
        className="w-13 h-13 w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-sm transition-all duration-300"
        style={{
          background: `${color}14`,
          border: `1px solid ${color}28`,
        }}
      >
        {icon}
      </div>
      <span className="text-xs font-semibold text-gray-400 group-hover:text-white transition-colors tracking-wide text-center uppercase">
        {name}
      </span>
    </motion.div>
  );
}
