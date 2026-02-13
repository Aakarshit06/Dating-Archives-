import { motion } from 'framer-motion';

export function Navbar({ onSubmitClick }) {
  const links = [
    { label: 'Home', target: 'home' },
    { label: 'Stories', target: 'stories' },
  ];

  const scrollToSection = (targetId) => {
    const section = document.getElementById(targetId);
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-40"
    >
      <nav className="mx-auto flex w-[min(1120px,92%)] items-center justify-between rounded-full border border-[#e9b2b6]/35 bg-[#2c0f19]/40 px-4 py-2 backdrop-blur-md md:px-8 md:py-3">
        <p className="font-display text-lg tracking-wide text-[#ffe7e0] md:text-2xl">EverAfter Archive</p>
        <ul className="hidden items-center gap-8 font-body text-sm text-[#f6d8d2] md:flex">
          {links.map((link) => (
            <li key={link.target}>
              <button
                type="button"
                onClick={() => scrollToSection(link.target)}
                className="transition hover:text-[#fff0eb]"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={onSubmitClick}
          className="rounded-full border border-[#f0c8c0]/45 bg-[#d58da0] px-4 py-2 font-body text-xs font-semibold uppercase tracking-[0.16em] text-[#2f0f1a] transition hover:bg-[#e4a7b5] md:text-sm"
        >
          Submit Your Story
        </button>
      </nav>
    </motion.header>
  );
}
