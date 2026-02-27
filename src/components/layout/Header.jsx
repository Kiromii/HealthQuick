import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { useState } from 'react';
import Logo from '../ui/Logo';
import { useApp } from '../../context/AppContext';

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { calmMode, toggleCalmMode } = useApp();

  const navLinks = [
    { to: '/', label: 'Beranda' },
    { to: '/check', label: 'Cek Gejala' },
    { to: '/education', label: 'Edukasi' },
    { to: '/emergency', label: 'Darurat', emergency: true },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-surface-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <Logo size="md" />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`
                  relative px-4 py-2 rounded-xl text-sm font-medium transition-colors
                  ${link.emergency ? 'text-red-600 hover:bg-red-50' : location.pathname === link.to ? 'text-primary-600' : 'text-gray-600 hover:text-gray-900 hover:bg-surface-100'}
                `}
              >
                {location.pathname === link.to && !link.emergency && <motion.div layoutId="activeNav" className="absolute inset-0 bg-primary-50 rounded-xl" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {/* Calm Mode Toggle */}
            <button onClick={toggleCalmMode} className="p-2 rounded-xl text-gray-500 hover:bg-surface-100 transition-colors" title={calmMode ? 'Mode Normal' : 'Mode Tenang'}>
              {calmMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* CTA */}
            <Link to="/check" className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-gradient-button text-white text-sm font-semibold rounded-xl hover:shadow-glow-blue transition-shadow">
              <span>Cek Sekarang</span>
              <span>→</span>
            </Link>

            {/* Mobile menu button */}
            <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 rounded-xl text-gray-600 hover:bg-surface-100">
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="md:hidden pb-4">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`
                    px-4 py-3 rounded-xl text-sm font-medium transition-colors
                    ${link.emergency ? 'text-red-600 hover:bg-red-50' : location.pathname === link.to ? 'text-primary-600 bg-primary-50' : 'text-gray-600 hover:bg-surface-100'}
                  `}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </header>
  );
}
