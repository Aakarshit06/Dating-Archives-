import { motion } from 'framer-motion';

export function StoryModal({ story, onClose }) {
  return (
    <motion.div
      className="fixed inset-0 z-50 grid place-items-center bg-[#12060c]/75 px-4 py-8 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96, y: 16 }}
        transition={{ type: 'spring', stiffness: 160, damping: 22 }}
        onClick={(event) => event.stopPropagation()}
        className="relative w-full max-w-5xl"
        style={{ perspective: '1800px' }}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-30 rounded-full bg-[#4a1727] px-3 py-1 text-xs text-[#f9e7e2] transition hover:bg-[#652033]"
        >
          Close
        </button>

        <div className="relative grid min-h-[520px] overflow-hidden rounded-[26px] border border-[#e5beb7]/55 bg-[#f8e5de] shadow-[0_30px_90px_rgba(18,7,12,0.55)] md:grid-cols-2">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#a65068]/0 via-[#a65068]/90 to-[#a65068]/0 md:block" />

          <motion.div
            className="relative z-10 min-h-[320px] bg-[#eed3cc] p-6 md:p-8"
            style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
            initial={{ rotateY: 94, x: 18, opacity: 0.6 }}
            animate={{ rotateY: 0, x: 0, opacity: 1 }}
            exit={{ rotateY: 12, opacity: 0.5 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <div className="absolute inset-0 opacity-45 [background:radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.45),rgba(255,255,255,0))]" />
            <img
              src={story.image}
              alt={story.couple}
              className="relative z-10 h-full min-h-[260px] w-full rounded-[18px] object-cover shadow-deep"
            />
            <p className="relative z-10 mt-4 font-display text-xl text-[#4f1a2a]">{story.couple}</p>
          </motion.div>

          <motion.div
            className="relative z-10 bg-[#f5ddd6] p-6 md:p-9"
            style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
            initial={{ rotateY: -94, x: -18, opacity: 0.6 }}
            animate={{ rotateY: 0, x: 0, opacity: 1 }}
            exit={{ rotateY: -12, opacity: 0.5 }}
            transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1], delay: 0.12 }}
          >
            <div className="absolute inset-0 opacity-30 [background:linear-gradient(120deg,rgba(128,41,68,0.13),rgba(128,41,68,0))]" />
            <p className="relative z-10 mb-3 font-display text-3xl text-[#421525]">{story.title}</p>
            <p className="relative z-10 font-body text-[15px] leading-8 text-[#5b2435]">{story.story}</p>
            <p className="relative z-10 mt-6 font-body text-xs uppercase tracking-[0.2em] text-[#93435a]">
              archived memory • everafter archive
            </p>
          </motion.div>

          <motion.div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-1/2 origin-left border-l border-[#d7a5ac]/70 bg-[linear-gradient(180deg,#f8e7e2,#f0d2cc)] md:block"
            initial={{ rotateY: 0, opacity: 1 }}
            animate={{ rotateY: -168, opacity: 0.08 }}
            exit={{ rotateY: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.3),rgba(255,255,255,0))]" />
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
