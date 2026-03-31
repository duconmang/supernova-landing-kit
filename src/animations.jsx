import { motion } from 'framer-motion';

/*
 * PERFORMANCE NOTES:
 * - Only animate 'transform' and 'opacity' for 60fps (GPU-composited)
 * - Avoid animating 'filter: blur()' — it triggers layout/paint and drops frames
 * - Use will-change: transform, opacity on animated elements via framer-motion
 */

const smooth = [0.22, 1, 0.36, 1]; // custom ease — very smooth out-expo

// Stagger container
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

// Direction animations — NO filter, only transform + opacity
export const fromLeft = {
  hidden: { x: -80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

export const fromRight = {
  hidden: { x: 80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

export const fromTop = {
  hidden: { y: -60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

export const fromBottom = {
  hidden: { y: 60, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

export const scaleUp = {
  hidden: { scale: 0.7, opacity: 0 },
  visible: {
    scale: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: smooth },
  },
};

export const scaleRotate = {
  hidden: { scale: 0.5, opacity: 0, rotate: -10 },
  visible: {
    scale: 1,
    opacity: 1,
    rotate: 0,
    transition: { duration: 0.9, ease: smooth },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

export const morphIn = {
  hidden: { 
    opacity: 0, 
    scale: 0.85, 
    borderRadius: '50%',
  },
  visible: {
    opacity: 1,
    scale: 1,
    borderRadius: '24px',
    transition: { duration: 1, ease: smooth },
  },
};

export const slideFromDiagonalTL = {
  hidden: { x: -50, y: -50, opacity: 0 },
  visible: {
    x: 0, y: 0, opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

export const slideFromDiagonalBR = {
  hidden: { x: 50, y: 50, opacity: 0 },
  visible: {
    x: 0, y: 0, opacity: 1,
    transition: { duration: 0.7, ease: smooth },
  },
};

// Page transition wrapper
export const pageTransition = {
  initial: { opacity: 0, scale: 0.97 },
  animate: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.45, ease: smooth },
  },
  exit: {
    opacity: 0,
    scale: 1.03,
    transition: { duration: 0.25, ease: 'easeIn' },
  },
};

// Animated wrapper component
export function AnimatedSection({ children, variants = fromBottom, delay = 0, className = '', style = {} }) {
  const modifiedVariants = {
    hidden: variants.hidden,
    visible: {
      ...variants.visible,
      transition: {
        ...variants.visible.transition,
        delay,
      },
    },
  };

  return (
    <motion.div
      variants={modifiedVariants}
      initial="hidden"
      animate="visible"
      className={className}
      style={{ willChange: 'transform, opacity', ...style }}
    >
      {children}
    </motion.div>
  );
}

// Floating animation for cards
export function FloatingCard({ children, className = '', style = {}, delay = 0, direction = 'up' }) {
  return (
    <motion.div
      className={className}
      style={{ willChange: 'transform, opacity', ...style }}
      initial={{ opacity: 0, y: direction === 'up' ? 30 : -30, x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      transition={{ duration: 0.6, delay, ease: smooth }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
    >
      {children}
    </motion.div>
  );
}

// Morph image component — smooth scale-up without blur
export function MorphImage({ src, alt, className = '', glowColor = '#7c3aed' }) {
  return (
    <motion.div
      className="hero-image-container"
      style={{ willChange: 'transform, opacity' }}
      initial={{ opacity: 0, scale: 0.75, borderRadius: '40%' }}
      animate={{ opacity: 1, scale: 1, borderRadius: '24px' }}
      transition={{ duration: 1, ease: smooth, delay: 0.2 }}
    >
      <div className="hero-image-glow" style={{ background: glowColor }} />
      <img src={src} alt={alt} className={`hero-image ${className}`} />
    </motion.div>
  );
}
