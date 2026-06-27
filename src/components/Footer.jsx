import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.jpeg';

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/contact', label: 'Contact' },
];

const services = [
  'Custom Software Development',
  'Web Application Development',
  'Enterprise Solutions',
  'Cloud & DevOps',
  'API Development',
  'IT Consulting',
];

export default function Footer() {
  return (
    <footer className="relative bg-[#050507] text-gray-400 overflow-hidden">
      {/* Top copper line */}
      <div className="copper-line" />

      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-64 bg-copper-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Circuit bg */}
      <div className="absolute inset-0 circuit-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-12 h-12 rounded-xl overflow-hidden glow-copper-sm group-hover:glow-copper transition-all duration-300 flex-shrink-0">
                <img src={logo} alt="Vyom Tech" className="w-full h-full object-cover scale-110" />
              </div>
              <div className="leading-tight">
                <span className="font-display text-lg font-bold tracking-widest gradient-text">VYOM</span>
                <div className="text-[10px] text-copper-400/60 tracking-[0.3em] font-medium -mt-0.5">TECH</div>
              </div>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-6">
              Engineering digital possibilities. We build scalable software solutions for businesses ready to grow.
            </p>
            <div className="flex gap-3">
              {[Linkedin, Twitter, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/4 hover:bg-copper-500/15 border border-white/6 hover:border-copper-500/30 flex items-center justify-center transition-all duration-200 text-gray-500 hover:text-copper-400"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-white font-semibold mb-5 text-xs tracking-[0.2em] uppercase text-copper-400">Navigation</h4>
            <ul className="space-y-2.5">
              {quickLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-500 hover:text-copper-400 transition-colors flex items-center gap-1.5 group">
                    <ArrowRight size={11} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-copper-400 font-semibold mb-5 text-xs tracking-[0.2em] uppercase">Services</h4>
            <ul className="space-y-2.5">
              {services.map((s) => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-gray-500 hover:text-copper-400 transition-colors">{s}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-copper-400 font-semibold mb-5 text-xs tracking-[0.2em] uppercase">Contact</h4>
            <ul className="space-y-4">
              {[
                { icon: Mail, label: 'hello@vyomtech.in', href: 'mailto:hello@vyomtech.in' },
                { icon: Phone, label: '+91 99999 99999', href: 'tel:+919999999999' },
                { icon: MapPin, label: 'Pune, Maharashtra, India', href: null },
              ].map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <div className="flex items-start gap-3 group">
                    <div className="mt-0.5 w-7 h-7 rounded-lg bg-copper-500/10 border border-copper-500/20 flex items-center justify-center flex-shrink-0">
                      <Icon size={13} className="text-copper-500" />
                    </div>
                    {href ? (
                      <a href={href} className="text-sm text-gray-500 hover:text-copper-400 transition-colors">{label}</a>
                    ) : (
                      <span className="text-sm text-gray-500">{label}</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="copper-line mb-8" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© 2026 Vyom Tech. All Rights Reserved.</p>
          <p className="text-xs text-gray-700 tracking-widest">ENGINEERING DIGITAL POSSIBILITIES</p>
        </div>
      </div>
    </footer>
  );
}
