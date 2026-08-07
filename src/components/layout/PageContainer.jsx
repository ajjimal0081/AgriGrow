import FloatingBackground from './FloatingBackground.jsx';

/**
 * PageContainer — standard page shell for AgriGrow.
 * Handles safe max-width, responsive padding, and offsets for the
 * fixed Navbar (top) and BottomNavigation (mobile, bottom).
 *
 * Props:
 * @param {React.ReactNode} children
 * @param {boolean} showFloatingBg  - render ambient background (default true)
 * @param {boolean} withBottomNav   - reserve bottom padding for mobile nav (default true)
 * @param {'default'|'wide'|'narrow'} width - max-width preset (default 'default')
 * @param {string} className
 */
export default function PageContainer({
  children,
  showFloatingBg = true,
  withBottomNav = true,
  width = 'default',
  className = '',
}) {
  const widthMap = {
    narrow: 'max-w-3xl',
    default: 'max-w-6xl',
    wide: 'max-w-7xl',
  };

  return (
    <div className="relative min-h-screen bg-white">
      {showFloatingBg && <FloatingBackground />}

      <main
        className={[
          'relative mx-auto w-full px-4 sm:px-6 lg:px-8',
          widthMap[width],
          'pt-24', // clears the fixed Navbar
          withBottomNav ? 'pb-28 md:pb-12' : 'pb-12', // clears BottomNavigation on mobile
          className,
        ].join(' ')}
      >
        {children}
      </main>
    </div>
  );
}