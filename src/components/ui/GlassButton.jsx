import { motion } from 'framer-motion';

/**
 * GlassButton — primary interactive element, glass or filled variant.
 *
 * Props:
 * @param {React.ReactNode} children
 * @param {'primary'|'glass'|'ghost'} variant - visual style (default 'primary')
 * @param {'sm'|'md'|'lg'} size               - size scale (default 'md')
 * @param {React.ComponentType} icon          - optional Lucide icon component
 * @param {boolean} disabled
 * @param {() => void} onClick
 * @param {string} className
 * @param {'button'|'submit'} type
 */
export default function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  disabled = false,
  onClick,
  className = '',
  type = 'button',
  ...rest
}) {
  const sizeMap = {
    sm: 'px-4 py-2 text-sm gap-1.5',
    md: 'px-6 py-3 text-[15px] gap-2',
    lg: 'px-8 py-4 text-base gap-2.5',
  };

  const variantMap = {
    primary:
      'bg-gradient-to-b from-green-500 to-green-600 text-white border border-green-400/50 shadow-[0_8px_24px_-6px_rgba(34,139,74,0.45)]',
    glass:
      'bg-white/50 backdrop-blur-xl text-green-800 border border-white/70 shadow-[0_8px_24px_-8px_rgba(74,124,89,0.2)]',
    ghost:
      'bg-transparent text-green-700 border border-green-600/20 hover:border-green-600/40',
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      onClick={onClick}
      whileHover={disabled ? undefined : { y: -2, scale: 1.015 }}
      whileTap={disabled ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={[
        'inline-flex items-center justify-center',
        'rounded-full font-medium',
        'transition-colors duration-200',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        sizeMap[size],
        variantMap[variant],
        className,
      ].join(' ')}
      {...rest}
    >
      {Icon && <Icon className="h-[1.1em] w-[1.1em]" strokeWidth={2} />}
      {children}
    </motion.button>
  );
}