import { motion } from 'framer-motion';

/**
 * SectionTitle — headline block used to introduce a page section.
 *
 * Props:
 * @param {string} eyebrow    - small label above the title (optional)
 * @param {string} title      - main heading (required)
 * @param {string} subtitle   - supporting copy below the title (optional)
 * @param {'left'|'center'} align - text alignment (default 'left')
 * @param {string} className
 */
export default function SectionTitle({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  className = '',
  ...rest
}) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={['flex flex-col gap-2', alignClass, className].join(' ')}
      {...rest}
    >
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-green-600">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl md:text-4xl font-semibold text-neutral-900 tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-[15px] leading-relaxed text-neutral-500">{subtitle}</p>
      )}
    </motion.div>
  );
}