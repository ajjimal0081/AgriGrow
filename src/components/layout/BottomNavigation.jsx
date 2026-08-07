import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  CloudSun,
  ScanLine,
  ShoppingBasket,
  User,
} from 'lucide-react';
import { useState } from 'react';

/**
 * BottomNavigation — primary mobile navigation, fixed liquid-glass pill bar.
 * Hidden on md+ screens (Navbar takes over there).
 *
 * Props:
 * @param {Array<{label:string, to:string, icon:React.ComponentType}>} links
 */
export default function BottomNavigation({
  links = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Weather', to: '/weather', icon: CloudSun },
  { label: 'Scan', to: '/scan', icon: ScanLine },
  { label: 'Market', to: '/market', icon: ShoppingBasket },
  { label: 'Profile', to: '/profile', icon: User },
],
}) {
  const location = useLocation();
  const [ripples, setRipples] = useState({});

  const triggerRipple = (key) => {
    const id = Date.now();
    setRipples((prev) => ({ ...prev, [key]: id }));
    setTimeout(() => {
      setRipples((prev) => (prev[key] === id ? { ...prev, [key]: null } : prev));
    }, 550);
  };

  return (
    <nav className="fixed bottom-4 left-0 right-0 z-50 px-4 md:hidden">
      <div
        className={[
          'mx-auto flex max-w-md items-center justify-between',
          'rounded-full border border-white/70',
          'bg-white/60 backdrop-blur-xl',
          'shadow-[0_10px_36px_-8px_rgba(74,124,89,0.25)]',
          'px-3 py-2',
        ].join(' ')}
      >
        {links.map((link) => {
          const isActive = location.pathname === link.to;
          const Icon = link.icon;
          return (
            <Link
              key={link.to}
              to={link.to}
              onPointerDown={() => triggerRipple(link.to)}
              className="relative flex flex-1 flex-col items-center gap-0.5 overflow-hidden rounded-full py-2"
            >
              <AnimatePresence>
                {ripples[link.to] && (
                  <motion.span
                    key={ripples[link.to]}
                    initial={{ scale: 0, opacity: 0.4 }}
                    animate={{ scale: 3.2, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                    className="pointer-events-none absolute h-2 w-2 rounded-full bg-green-300"
                  />
                )}
              </AnimatePresence>

              {isActive && (
                <motion.span
                  layoutId="bottomnav-active-pill"
                  className="absolute inset-x-2 inset-y-0 -z-0 rounded-full bg-green-100"
                  transition={{ type: 'spring', stiffness: 350, damping: 28 }}
                />
              )}

              <motion.div
                animate={isActive ? { y: -1, scale: 1.05 } : { y: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className="relative z-10"
              >
                <Icon
                  className={['h-5 w-5', isActive ? 'text-green-700' : 'text-neutral-400'].join(
                    ' '
                  )}
                  strokeWidth={2}
                />
              </motion.div>
              <span
                className={[
                  'relative z-10 text-[10px] font-medium',
                  isActive ? 'text-green-700' : 'text-neutral-400',
                ].join(' ')}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}