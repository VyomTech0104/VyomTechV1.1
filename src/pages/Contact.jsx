import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';

const contactInfo = [
  { icon: Mail,  label: 'Email',          value: 'hello@vyomtech.in',      href: 'mailto:hello@vyomtech.in' },
  { icon: Phone, label: 'Phone',          value: '+91 99999 99999',        href: 'tel:+919999999999' },
  { icon: MapPin,label: 'Location',       value: 'Pune, Maharashtra, India', href: null },
  { icon: Clock, label: 'Business Hours', value: 'Mon – Sat, 9am – 7pm IST', href: null },
];

const faqs = [
  { q: 'How quickly can you start a project?', a: 'Typically within 1–2 weeks after requirements sign-off. We will discuss timelines in your discovery call.' },
  { q: 'Do you work with startups?', a: 'Absolutely. We work with startups, SMEs, and enterprises. Our approach adapts to your stage and budget.' },
  { q: 'What engagement models do you offer?', a: 'Fixed-price projects, time & material, and dedicated team retainers — we will recommend the best fit.' },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors]     = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const e = {};
    if (!formData.name.trim())    e.name    = 'Name is required';
    if (!formData.email.trim())   e.email   = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Enter a valid email';
    if (!formData.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (e) => {
    const errs = validate();
    if (Object.keys(errs).length) { e.preventDefault(); setErrors(errs); }
    // valid → FormSubmit handles POST naturally
  };

  return (
    <div className="pt-20 overflow-hidden">

      {/* ── HERO ── */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, #050508 0%, #08080f 100%)' }} />
        <div className="absolute inset-0 circuit-bg opacity-55" />
        {/* Animated pulse rings */}
        {[180, 280, 380].map((size, i) => (
          <motion.div
            key={size}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
            style={{ width: size, height: size, border: '1px solid rgba(201,130,26,0.12)' }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.6, 0.2, 0.6] }}
            transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.8, ease: 'easeInOut' }}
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
            Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl font-bold leading-tight mb-6"
          >
            <span className="text-white">Let's Build</span>
            <br />
            <span className="gradient-text text-glow">Something Great</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-xl mx-auto"
          >
            Tell us about your project and we will get back to you within 24 hours.
          </motion.p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="section-pad px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-15" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] pointer-events-none"
          style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.06), transparent 70%)' }} />

        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-10">

            {/* ── LEFT: Info panel ── */}
            <motion.div
              initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="lg:col-span-2 space-y-5"
            >
              {/* Info card */}
              <div className="relative rounded-2xl p-8 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #0d0d14, #111118)', border: '1px solid rgba(201,130,26,0.25)' }}>
                <div className="absolute top-0 left-0 w-full h-px"
                  style={{ background: 'linear-gradient(90deg, transparent, rgba(201,130,26,0.5), transparent)' }} />
                <div className="absolute top-0 left-0 w-48 h-48 pointer-events-none"
                  style={{ background: 'radial-gradient(circle at top left, rgba(201,130,26,0.10), transparent 70%)' }} />
                <div className="relative">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(201,130,26,0.15)', border: '1px solid rgba(201,130,26,0.3)' }}>
                      <MessageSquare size={15} className="text-copper-400" />
                    </div>
                    <h2 className="text-xl font-bold text-white">Contact Information</h2>
                  </div>
                  <p className="text-gray-500 text-sm mb-8">Reach out through any of the channels below.</p>

                  <div className="space-y-5">
                    {contactInfo.map(({ icon: Icon, label, value, href }) => (
                      <div key={label} className="flex items-start gap-4 group">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all"
                          style={{ background: 'rgba(201,130,26,0.10)', border: '1px solid rgba(201,130,26,0.2)' }}>
                          <Icon size={17} className="text-copper-400" strokeWidth={1.8} />
                        </div>
                        <div>
                          <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-0.5">{label}</div>
                          {href
                            ? <a href={href} className="text-gray-300 hover:text-copper-400 transition-colors text-sm font-medium">{value}</a>
                            : <div className="text-gray-300 text-sm font-medium">{value}</div>
                          }
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* What happens next */}
              <div className="rounded-2xl p-6"
                style={{ background: 'rgba(201,130,26,0.06)', border: '1px solid rgba(201,130,26,0.18)' }}>
                <h3 className="font-semibold text-white mb-4 text-sm tracking-wide">What happens next?</h3>
                <div className="space-y-3">
                  {[
                    'We review your message within 24 hours',
                    'Schedule a free discovery call at your convenience',
                    'Receive a tailored proposal for your project',
                  ].map((step, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full text-white text-xs flex items-center justify-center flex-shrink-0 font-bold mt-0.5"
                        style={{ background: 'linear-gradient(135deg, #C9821A, #9B6014)' }}>
                        {i + 1}
                      </div>
                      <span className="text-sm text-gray-400">{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ strip */}
              <div className="space-y-3">
                {faqs.map(({ q, a }, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                    className="rounded-xl p-4"
                    style={{ background: '#0f0f16', border: '1px solid rgba(255,255,255,0.06)' }}
                  >
                    <div className="text-sm font-semibold text-white mb-1.5">{q}</div>
                    <div className="text-xs text-gray-500 leading-relaxed">{a}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* ── RIGHT: Form ── */}
            <motion.div
              initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="lg:col-span-3"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                  className="h-full min-h-[480px] flex items-center justify-center rounded-2xl p-12 text-center"
                  style={{ background: '#0f0f16', border: '1px solid rgba(201,130,26,0.25)' }}
                >
                  <div>
                    <motion.div
                      animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 0.5 }}
                      className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 glow-copper"
                      style={{ background: 'rgba(201,130,26,0.12)', border: '2px solid rgba(201,130,26,0.4)' }}
                    >
                      <CheckCircle2 size={36} className="text-copper-400" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-white mb-3">Message Sent!</h3>
                    <p className="text-gray-400 max-w-sm mx-auto text-sm leading-relaxed">
                      Thanks for reaching out. We will review your message and get back to you within 24 hours.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <div className="relative rounded-2xl p-8 overflow-hidden"
                  style={{ background: '#0f0f16', border: '1px solid rgba(255,255,255,0.07)' }}>
                  <div className="absolute top-0 left-0 right-0 h-px"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(201,130,26,0.4), transparent)' }} />
                  <div className="absolute top-0 right-0 w-40 h-40 pointer-events-none"
                    style={{ background: 'radial-gradient(circle at top right, rgba(201,130,26,0.06), transparent 70%)' }} />

                  <div className="relative">
                    <h2 className="text-2xl font-bold text-white mb-1">Send us a message</h2>
                    <p className="text-gray-500 text-sm mb-8">We respond to every inquiry, usually within a business day.</p>

                    <form
                      action="https://formsubmit.co/adityachivate0104@gmail.com"
                      method="POST"
                      onSubmit={handleSubmit}
                      className="space-y-5"
                    >
                      {/* FormSubmit config */}
                      <input type="hidden" name="_subject" value="New inquiry from Vyom Tech website" />
                      <input type="hidden" name="_captcha" value="false" />
                      <input type="hidden" name="_template" value="table" />
                      <input type="text"   name="_honey"   className="hidden" />

                      <div className="grid sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                            Name <span className="text-copper-500">*</span>
                          </label>
                          <input
                            type="text" name="name" value={formData.name} onChange={handleChange}
                            placeholder="Your full name"
                            className={`w-full px-4 py-3 rounded-xl text-sm input-dark ${errors.name ? 'border-red-500/60 bg-red-500/5' : ''}`}
                          />
                          {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
                        </div>

                        {/* Email */}
                        <div>
                          <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                            Email <span className="text-copper-500">*</span>
                          </label>
                          <input
                            type="email" name="email" value={formData.email} onChange={handleChange}
                            placeholder="your@email.com"
                            className={`w-full px-4 py-3 rounded-xl text-sm input-dark ${errors.email ? 'border-red-500/60 bg-red-500/5' : ''}`}
                          />
                          {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
                        </div>
                      </div>

                      {/* Subject */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">Subject</label>
                        <input
                          type="text" name="subject" value={formData.subject} onChange={handleChange}
                          placeholder="What is this about?"
                          className="w-full px-4 py-3 rounded-xl text-sm input-dark"
                        />
                      </div>

                      {/* Message */}
                      <div>
                        <label className="block text-xs font-semibold text-gray-400 uppercase tracking-widest mb-2">
                          Message <span className="text-copper-500">*</span>
                        </label>
                        <textarea
                          name="message" rows={6} value={formData.message} onChange={handleChange}
                          placeholder="Tell us about your project, timeline, and what you need..."
                          className={`w-full px-4 py-3 rounded-xl text-sm input-dark resize-none ${errors.message ? 'border-red-500/60 bg-red-500/5' : ''}`}
                        />
                        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
                      </div>

                      <button
                        type="submit"
                        className="group w-full flex items-center justify-center gap-2 px-8 py-4 rounded-xl btn-primary text-white font-semibold text-sm tracking-wide"
                      >
                        Send Message
                        <Send size={17} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    </form>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── LOCATION STRIP ── */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
        style={{ borderTop: '1px solid rgba(201,130,26,0.12)', background: 'rgba(201,130,26,0.03)' }}>
        <div className="absolute inset-0 circuit-bg opacity-30" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 text-gray-500 text-sm">
            <MapPin size={15} className="text-copper-500" />
            <span>Headquartered in</span>
            <span className="text-copper-400 font-semibold">Pune, Maharashtra, India</span>
            <span>·</span>
            <span>Serving clients globally</span>
          </div>
        </div>
      </section>
    </div>
  );
}
