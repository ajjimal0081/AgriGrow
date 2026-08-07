import { motion } from 'framer-motion';

/**
 * LiquidIcon — icon housed in a soft water-drop shaped glass blob.
 * Designed to carry a Lucide icon as its `icon` prop.
 *
 * Props:
 * @param {React.ComponentType} icon      - Lucide icon component (required)
 * @param {'sm'|'md'|'lg'} size           - blob size (default 'md')
 * @param {'green'|'white'} tone          - color tone (default 'green')
 * @param {string} className
 */
export default function LiquidIcon({
  icon: Icon,
  size = 'md',
  tone = 'green',
  className = '',
  ...rest
}) {
  const sizeMap = {
    sm: { wrap: 'h-10 w-10', icon: 'h-4 w-4' },
    md: { wrap: 'h-14 w-14', icon: 'h-6 w-6' },
    lg: { wrap: 'h-20 w-20', icon: 'h-8 w-8' },
  };

  const toneMap = {
    green: {
      bg: 'bg-gradient-to-br from-green-100/80 to-green-200/60',
      border: 'border-green-200/70',
      icon: 'text-green-700',
    },
    white: {
      bg: 'bg-white/60',
      border: 'border-white/80',
      icon: 'text-green-600',
    },
  };

  return (
    <motion.div
      whileHover={{ scale: 1.08, rotate: -3 }}
      transition={{ type: 'spring', stiffness: 300, damping: 15 }}
      className={[
        'relative flex items-center justify-center flex-shrink-0',
        sizeMap[size].wrap,
        toneMap[tone].bg,
        'backdrop-blur-md border',
        toneMap[tone].border,
        // water-drop silhouette: rounded everywhere except one corner
        'rounded-[40%_60%_60%_40%/50%_45%_55%_50%]',
        'shadow-[0_6px_18px_-6px_rgba(74,124,89,0.35)]',
        className,
      ].join(' ')}
      {...rest}
    >
      {Icon && (
        <Icon className={[sizeMap[size].icon, toneMap[tone].icon].join(' ')} strokeWidth={2} />
      )}
    </motion.div>
  );
}