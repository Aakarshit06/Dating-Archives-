export const baseTransition = { duration: 0.7, ease: [0.22, 1, 0.36, 1] };

export const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: baseTransition },
};

export const stagger = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.12,
    },
  },
};

export const modalTransition = {
  type: 'spring',
  stiffness: 150,
  damping: 20,
};