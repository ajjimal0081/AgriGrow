import { motion } from 'framer-motion';

/**
 * GlassCard — frosted-glass container, the base surface used across AgriGrow.
 *
 * Props:
 * @param {React.ReactNode} children
 * @param {string} className        - extra classes merged onto the root
 * @param {boolean} hoverLift       - enable lift-on-hover (default true)
 * @param {'sm'|'md'|'lg'} padding  - internal padding scale (default 'md')
 * @param {() => void} onClick      - optional click handler (makes card interactive)
 */
export default function GlassCard({
  children,
  className = '',
  hoverLift = true,
  padding = 'md',
  onClick,
  ...rest
}) {
  const paddingMap = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  };

  return (
    <motion.div
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      whileHover={
        hoverLift
          ? { y: -4, boxShadow: '0 20px 40px -12px rgba(74, 124, 89, 0.25)' }
          : undefined
      }
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className={[
        'relative overflow-hidden',
        'rounded-[28px]',
        'bg-white/60 backdrop-blur-xl',
        'border border-white/70',
        'shadow-[0_8px_32px_-8px_rgba(74,124,89,0.15)]',
        paddingMap[padding],
        onClick ? 'cursor-pointer' : '',
        className,
      ].join(' ')}
      {...rest}
    >
      {/* water-drop highlight — soft light-green sheen in the top corner */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-green-200/40 blur-2xl"
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}