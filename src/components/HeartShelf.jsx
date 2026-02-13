import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { stories } from '../data/stories';
import { Book } from './Book';
import { StoryModal } from './StoryModal';

const desktopSlots = [
  [0, 2], [0, 3], [0, 4], [0, 5],
  [1, 1], [1, 2], [1, 3], [1, 4], [1, 5], [1, 6],
  [2, 0], [2, 1], [2, 2], [2, 3], [2, 4], [2, 5], [2, 6], [2, 7],
  [3, 0], [3, 1], [3, 2], [3, 3], [3, 4], [3, 5], [3, 6], [3, 7],
  [4, 1], [4, 2], [4, 3], [4, 4], [4, 5], [4, 6],
  [5, 2], [5, 3], [5, 4], [5, 5],
  [6, 3], [6, 4],
];

const mobileSlots = [
  [0, 1], [0, 2],
  [1, 0], [1, 1], [1, 2], [1, 3],
  [2, 0], [2, 1], [2, 2], [2, 3],
  [3, 1], [3, 2],
  [4, 1], [4, 2],
  [5, 1], [5, 2],
];

export function HeartShelf({ onStoryModalChange }) {
  const [selectedStory, setSelectedStory] = useState(null);

  useEffect(() => {
    if (onStoryModalChange) {
      onStoryModalChange(Boolean(selectedStory));
    }
  }, [selectedStory, onStoryModalChange]);

  const desktopCells = useMemo(
    () =>
      desktopSlots.map(([row, column], index) => ({
        row,
        column,
        story: stories[index % stories.length],
      })),
    []
  );

  const mobileCells = useMemo(
    () =>
      mobileSlots.map(([row, column], index) => ({
        row,
        column,
        story: stories[(index + 1) % stories.length],
      })),
    []
  );

  return (
    <>
      <div className="relative hidden h-[900px] w-[1020px] md:block" style={{ perspective: '1300px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="heart-shell relative h-full w-full overflow-hidden rounded-[34px] border border-[#ebc1bc]/35 bg-wood-grain p-6 shadow-shelf"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(7deg)' }}
        >
          <div className="absolute inset-3 rounded-[inherit] border border-[#f6d3cc]/20" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_52%_20%,rgba(255,216,210,0.13),rgba(36,20,13,0)_60%)]" />
          <div className="absolute inset-5 grid grid-cols-8 grid-rows-7 gap-2 rounded-[30px] border border-[#3b1525]/65 bg-[linear-gradient(180deg,rgba(66,22,37,0.95),rgba(41,13,25,0.98))] p-3">
            {desktopCells.map((cell, index) => (
              <div
                key={`desk-${cell.row}-${cell.column}-${index}`}
                style={{ gridRowStart: cell.row + 1, gridColumnStart: cell.column + 1 }}
                className="relative"
              >
                <Book item={cell.story} onOpen={setSelectedStory} tilted />
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute inset-5 rounded-[30px] [background:repeating-linear-gradient(180deg,rgba(255,214,199,0.07)_0,rgba(255,214,199,0.07)_2px,transparent_2px,transparent_88px),repeating-linear-gradient(90deg,rgba(255,201,193,0.06)_0,rgba(255,201,193,0.06)_2px,transparent_2px,transparent_89px)]" />
        </motion.div>
      </div>

      <div className="relative mx-auto mt-6 block w-full max-w-[470px] md:hidden" style={{ perspective: '1000px' }}>
        <div className="relative overflow-hidden rounded-[36%_36%_48%_48%/28%_28%_72%_72%] border border-[#e9c0bb]/35 bg-wood-grain p-4 shadow-shelf">
          <div className="grid grid-cols-4 grid-rows-6 gap-2 rounded-[32%_32%_44%_44%/24%_24%_76%_76%] border border-[#3e1221]/65 bg-[#2c0f1a]/95 p-2">
            {mobileCells.map((cell, index) => (
              <div
                key={`mobile-${cell.row}-${cell.column}-${index}`}
                style={{ gridRowStart: cell.row + 1, gridColumnStart: cell.column + 1 }}
                className="h-16"
              >
                <Book item={cell.story} onOpen={setSelectedStory} />
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedStory ? <StoryModal story={selectedStory} onClose={() => setSelectedStory(null)} /> : null}
      </AnimatePresence>
    </>
  );
}
