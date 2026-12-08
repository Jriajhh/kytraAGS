import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { FAQ_ITEMS } from '../data/kyntraContent';
import { SmoothReveal } from './SmoothReveal';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section aria-labelledby="faq-heading" className="px-5 py-11">
      <SmoothReveal>
        <p className="text-[12px] font-medium text-[#A1A1AA] mb-1.5">
          Tanya Jawab
        </p>
        <h2
          id="faq-heading"
          className="text-[22px] leading-[1.2] font-bold tracking-[-0.02em] text-white [text-wrap:balance] mb-6"
        >
          Yang Sering Ditanyakan
        </h2>

        <div className="border-t border-[#23232D]">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div key={item.id} className="border-b border-[#23232D]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => toggleItem(item.id)}
                  className="w-full min-h-[52px] py-3.5 flex items-center justify-between gap-4 text-left cursor-pointer hover:text-[#14F195] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#14F195]"
                >
                  <span className="text-[14.5px] leading-[1.45] font-semibold text-white">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#A1A1AA] shrink-0 transition-transform duration-200 ease-out ${
                      isOpen ? 'rotate-180 text-[#14F195]' : ''
                    }`}
                    strokeWidth={1.75}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 'auto', opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.26,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="overflow-hidden"
                    >
                      <p className="pb-4 pr-6 text-[13.5px] leading-[1.6] text-[#A1A1AA]">
                        {item.answer}
                      </p>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </SmoothReveal>
    </section>
  );
}
