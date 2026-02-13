import { motion } from 'framer-motion';

export function Book({ item, onOpen, tilted = false }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item)}
      className="group relative h-full w-full overflow-hidden rounded-[10px] border border-[#c78897]/45 bg-[#4f1f30]/90 p-1 text-left shadow-book"
      whileHover={{ scale: 1.05, z: 22, rotateX: tilted ? -2 : 0, rotateY: tilted ? 2 : 0 }}
      whileTap={{ scale: 0.985 }}
      transition={{ type: 'spring', stiffness: 320, damping: 24 }}
      style={{ transformStyle: 'preserve-3d' }}
      aria-label={`Open story: ${item.title}`}
    >
      <span
        className="absolute inset-y-1 left-1 w-[28%] rounded-l-[8px]"
        style={{ background: `linear-gradient(165deg, ${item.spine}, #2c0f19)` }}
      />
      <span className="absolute inset-y-1 right-1 left-[30%] rounded-r-[8px] bg-[linear-gradient(165deg,#f9e4df,#ebc4bd)]" />
      <span className="absolute inset-0 rounded-[10px] ring-1 ring-[#f1cdc6]/30" />
      <div className="relative z-10 flex h-full flex-col justify-between p-2 text-[10px] leading-tight text-[#fce7e1]">
        <p className="max-w-[70%] font-medium uppercase tracking-[0.14em] text-[9px] text-[#fae4de]">{item.couple}</p>
        <p className="max-w-[62%] font-display text-[11px] font-semibold text-[#3f1523]">{item.title}</p>
      </div>
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [box-shadow:inset_0_0_0_1px_rgba(247,205,198,0.5),0_16px_24px_rgba(10,4,8,0.5)]" />
    </motion.button>
  );
}
