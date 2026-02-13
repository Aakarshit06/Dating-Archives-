import { useState } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, stagger } from '../motion/variants';
import { Navbar } from './Navbar';
import { PolaroidBackground } from './PolaroidBackground';
import { HeartShelf } from './HeartShelf';
import { SubmitStoryModal } from './SubmitStoryModal';

export function Hero() {
  const [isSubmitOpen, setIsSubmitOpen] = useState(false);
  const [isStoryOpen, setIsStoryOpen] = useState(false);

  const scrollToSection = (targetId) => {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main id="home" className="relative min-h-screen overflow-hidden bg-[#14070e] font-body text-[#f7e4dd]">
      <PolaroidBackground />
      {!isStoryOpen ? <Navbar onSubmitClick={() => setIsSubmitOpen(true)} /> : null}

      <section className="relative z-20 flex min-h-screen items-center justify-center px-4 pb-14 pt-32 md:px-10">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="mx-auto flex w-full max-w-[1280px] flex-col items-center gap-9 text-center"
        >
          <motion.p variants={fadeUp} className="font-body text-xs uppercase tracking-[0.35em] text-[#e8b4ba] md:text-sm">
            Valentine Edition • Real Love Stories
          </motion.p>
          <motion.h1
            variants={fadeUp}
            className="max-w-4xl font-display text-4xl leading-tight text-[#ffece5] drop-shadow-[0_8px_20px_rgba(13,4,8,0.62)] md:text-7xl"
          >
            Every Love Story Deserves a Shelf.
          </motion.h1>
          <motion.p variants={fadeUp} className="max-w-2xl text-sm text-[#f4d8d1] md:text-lg">
            Step into a library where real relationships become timeless memories.
          </motion.p>

          <motion.div variants={fadeUp}>
            <button
              type="button"
              onClick={() => scrollToSection('archive-shelf')}
              className="group relative overflow-hidden rounded-full border border-[#f0c8c0]/50 bg-[linear-gradient(145deg,#f7d9ce,#d98f9f)] px-8 py-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-[#36121d] shadow-[0_18px_30px_rgba(17,6,11,0.45)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_24px_34px_rgba(17,6,11,0.55)] md:px-12 md:py-4 md:text-base"
            >
              <span className="relative z-10">Open the Archive</span>
              <span className="absolute inset-0 -translate-x-full bg-[linear-gradient(120deg,transparent,rgba(255,246,243,0.68),transparent)] transition-transform duration-700 group-hover:translate-x-full" />
            </button>
          </motion.div>

          <motion.div id="archive-shelf" variants={fadeUp} className="mt-2 md:mt-3">
            <HeartShelf onStoryModalChange={setIsStoryOpen} />
          </motion.div>
        </motion.div>
      </section>
      <SubmitStoryModal isOpen={isSubmitOpen} onClose={() => setIsSubmitOpen(false)} />
    </main>
  );
}
