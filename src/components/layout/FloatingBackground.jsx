import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Leaf } from 'lucide-react';

/**
 * FloatingBackground — ambient, decorative backdrop for AgriGrow pages.
 * Renders soft light-green/sand blobs plus slowly drifting leaf particles.
 * Purely decorative: pointer-events disabled, sits behind page content.
 *
 * Props:
 * @param {number} leafCount   - how many floating leaves to render (default 8)
 * @param {string} className   - extra classes on the root wrapper
 */
export default function FloatingBackground({ leafCount = 8, className = '' }) {
  // Generate stable random positions/timings once per mount
  const leaves = useMemo(() => {
    return Array.from({ length: leafCount }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: 16 + Math.random() * 18,
      duration: 14 + Math.random() * 10,
      delay: Math.random() * 6,
      rotateDir: Math.random() > 0.5 ? 1 : -1,
      opacity: 0.12 + Math.random() * 0.18,
    }));
  }, [leafCount]);

  return (
    <div
      aria-hidden="true"
      className={[
        'pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-white',
        className,
      ].join(' ')}
    >
      {/* soft light-green blob, top-left */}
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-green-100/60 blur-3xl" />
      {/* soft sand/beige blob, bottom-right */}
      <div className="absolute -bottom-40 -right-20 h-[28rem] w-[28rem] rounded-full bg-[#F1E7D3]/70 blur-3xl" />
      {/* faint secondary green blob, mid-right */}
      <div className="absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-green-50 blur-3xl" />

      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          className="absolute"
          style={{ left: `${leaf.left}%`, top: '-5%', opacity: leaf.opacity }}
          initial={{ y: '-10vh', rotate: 0 }}
          animate={{
            y: '110vh',
            rotate: 360 * leaf.rotateDir,
            x: [0, 20, -20, 0],
          }}
          transition={{
            duration: leaf.duration,
            delay: leaf.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          <Leaf size={leaf.size} className="text-green-400" strokeWidth={1.5} />
        </motion.div>
      ))}
    </div>
  );
}