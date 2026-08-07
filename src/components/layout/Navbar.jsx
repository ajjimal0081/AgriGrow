import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sprout, Menu, X } from 'lucide-react';

/**
 * Navbar — fixed top navigation, "liquid glass" style.
 * Desktop: full horizontal nav with ripple-on-hover links.
 * Mobile: condensed bar with a slide-down glass menu (primary mobile
 * navigation is handled by BottomNavigation; this covers secondary links).
 *
 * Props:
 * @param {Array<{label:string, to:string, icon?:React.ComponentType}>} links
 * @param {string} brand   - brand name (default 'AgriGrow')
 */
export default function Navbar({
links = [
  { label: 'Home', to: '/' },
  { label: 'Weather', to: '/weather' },
  { label: 'Scan', to: '/scan' },
  { label: 'Market', to: '/market' },
  { label: 'Profile', to: '/profile' },
],
  
  brand = 'AgriGrow',
}) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ripples, setRipples] = useState({});

  const triggerRipple = (key) => {
    const id = Date.now();
    setRipples((prev) => ({ ...prev, [key]: id }));
    setTimeout(() => {
      setRipples((prev) => (prev[key] === id ? { ...prev, [key]: null } : prev));
    }, 600);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <nav
        className={[
          'mx-auto flex max-w-6xl items-center justify-between',
          'rounded-full border border-white/70',
          'bg-white/55 backdrop-blur-xl',
          'shadow-[0_8px_32px_-8px_rgba(74,124,89,0.18)]',
          'px-4 py-2.5 md:px-6 md:py-3',
        ].join(' ')}
      >
        {/* Brand */}
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-green-400 to-green-600 shadow-[0_4px_14px_-4px_rgba(34,139,74,0.5)]">
            <Sprout className="h-5 w-5 text-white" strokeWidth={2} />
          </div>
          <span className="text-[17px] font-semibold tracking-tight text-neutral-900">
            {brand}
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const isActive = location.pathname === link.to;
            return (
              <li key={link.to} className="relative">
                <Link
                  to={link.to}
                  onMouseEnter={() => triggerRipple(link.to)}
                  className={[
                    'relative block overflow-hidden rounded-full px-4 py-2 text-[14px] font-medium transition-colors',
                    isActive ? 'text-green-700' : 'text-neutral-600 hover:text-green-700',
                  ].join(' ')}
                >
                  <AnimatePresence>
                    {ripples[link.to] && (
                      <motion.span
                        key={ripples[link.to]}
                        initial={{ scale: 0, opacity: 0.35 }}
                        animate={{ scale: 2.6, opacity: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="pointer-events-none absolute inset-0 m-auto h-2 w-2 rounded-full bg-green-300"
                      />
                    )}
                  </AnimatePresence>
                  <span className="relative z-10">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="navbar-active-pill"
                      className="absolute inset-0 -z-0 rounded-full bg-green-100/80"
                      transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA (desktop) */}
        <Link
          to="/login"
          className="hidden rounded-full bg-gradient-to-b from-green-500 to-green-600 px-5 py-2 text-[14px] font-medium text-white shadow-[0_6px_18px_-6px_rgba(34,139,74,0.5)] transition-transform hover:-translate-y-0.5 md:inline-block"
        >
          Get Started
        </Link>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMobileOpen((o) => !o)}
          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/70 text-neutral-700 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/70 bg-white/70 p-3 backdrop-blur-xl shadow-[0_8px_32px_-8px_rgba(74,124,89,0.2)] md:hidden"
          >
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="block rounded-2xl px-4 py-3 text-[15px] font-medium text-neutral-700 hover:bg-green-50 hover:text-green-700"
              >
                {link.label}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}