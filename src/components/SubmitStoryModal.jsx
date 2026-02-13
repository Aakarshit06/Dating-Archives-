import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const initialForm = {
  names: '',
  email: '',
  title: '',
  story: '',
  dateMet: '',
  city: '',
};

export function SubmitStoryModal({ isOpen, onClose }) {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    setSubmitted(true);
    setForm(initialForm);
  };

  const closeModal = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen ? (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-[#10050b]/80 px-4 py-8 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
        >
          <motion.div
            className="relative w-full max-w-3xl overflow-hidden rounded-[26px] border border-[#e8b7bd]/45 bg-[#f6e7e2] shadow-[0_30px_90px_rgba(18,7,12,0.55)]"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 12 }}
            transition={{ type: 'spring', stiffness: 170, damping: 22 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="pointer-events-none absolute inset-0 opacity-30 [background:linear-gradient(130deg,rgba(146,54,80,0.14),rgba(146,54,80,0)_50%)]" />
            <div className="relative border-b border-[#d8a7ad]/45 bg-[linear-gradient(180deg,#fbe8e3,#f5dcd6)] px-6 pb-5 pt-6 md:px-8">
              <button
                type="button"
                onClick={closeModal}
                className="absolute right-4 top-4 rounded-full border border-[#7a2f45]/30 bg-[#642538] px-3 py-1 text-xs uppercase tracking-[0.14em] text-[#faebea] transition hover:bg-[#7b2d46]"
              >
                Close
              </button>
              <p className="font-body text-[11px] uppercase tracking-[0.28em] text-[#8a3a53]">EverAfter Archive Intake</p>
              <h3 className="mt-2 font-display text-4xl text-[#451625]">Submit Your Story</h3>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5e2838]">
                We curate each entry manually. Write like a memory, not like a caption.
              </p>
            </div>

            <div className="relative p-6 md:p-8">
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-[#d8a7ad] bg-[#f8efeb] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#7b3147]">Private Review</span>
                <span className="rounded-full border border-[#d8a7ad] bg-[#f8efeb] px-3 py-1 text-[11px] uppercase tracking-[0.14em] text-[#7b3147]">Curated Entry</span>
              </div>

              {submitted ? (
                <div className="mb-5 rounded-xl border border-[#d7a0a8] bg-[#f4d8d3] p-4 text-sm text-[#5f2134]">
                  Thank you. Your story is in review and will be added to the archive after moderation.
                </div>
              ) : null}

              <form className="space-y-5" onSubmit={onSubmit}>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">Couple Names</span>
                    <input
                      name="names"
                      value={form.names}
                      onChange={onChange}
                      required
                      className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-2.5 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                      placeholder="Aarav + Naina"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">Email</span>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={onChange}
                      required
                      className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-2.5 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">Where You Met</span>
                    <input
                      name="city"
                      value={form.city}
                      onChange={onChange}
                      required
                      className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-2.5 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                      placeholder="Chandigarh"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">First Met Date</span>
                    <input
                      type="date"
                      name="dateMet"
                      value={form.dateMet}
                      onChange={onChange}
                      required
                      className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-2.5 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                    />
                  </label>
                </div>

                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">Story Title</span>
                  <input
                    name="title"
                    value={form.title}
                    onChange={onChange}
                    required
                    className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-2.5 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                    placeholder="The Quiet Record Shop"
                  />
                </label>

                <label className="block">
                  <span className="mb-1.5 block text-xs uppercase tracking-[0.16em] text-[#6d2a3e]">Your Story</span>
                  <textarea
                    name="story"
                    value={form.story}
                    onChange={onChange}
                    required
                    rows={6}
                    className="w-full rounded-xl border border-[#d8a7ad] bg-[#fff7f4] px-4 py-3 text-[#4a1a2a] outline-none transition focus:border-[#a84561]"
                    placeholder="Write the moment that changed everything."
                  />
                </label>

                <div className="flex flex-col items-start justify-between gap-3 border-t border-[#dfb1b5]/50 pt-4 sm:flex-row sm:items-center">
                  <p className="text-xs uppercase tracking-[0.14em] text-[#7f3348]">By submitting, you allow editorial formatting.</p>
                  <button
                    type="submit"
                    className="rounded-full border border-[#e8bcc4]/50 bg-[linear-gradient(145deg,#cb778c,#a84763)] px-8 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#fff1ee] transition hover:brightness-110"
                  >
                    Send To Archive
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
