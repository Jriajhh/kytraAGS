import { useState } from 'react';
import { CheckCheck } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CHAT_PREVIEWS, type ChatCategoryId } from '../data/kyntraContent';
import { SmoothReveal } from './SmoothReveal';

const WA_PATTERN_BG = `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%23E9EDEF' stroke-opacity='0.04' stroke-width='1'%3E%3Ccircle cx='14' cy='16' r='4'/%3E%3Cpath d='M40 12l6 6m0-6l-6 6'/%3E%3Crect x='38' y='38' width='8' height='8' rx='2'/%3E%3Cpath d='M12 44c3-3 7-3 10 0'/%3E%3C/g%3E%3C/svg%3E")`;

export function ChatPreviewSection() {
  const [activeId, setActiveId] = useState<ChatCategoryId>('cs-sales');
  const prefersReducedMotion = useReducedMotion();
  const current = CHAT_PREVIEWS.find((item) => item.id === activeId) ?? CHAT_PREVIEWS[0];

  return (
    <section
      aria-labelledby="cara-kerja-heading"
      className="px-5 py-10 border-b border-[#23232D]"
    >
      <SmoothReveal>
        <p className="text-[12px] font-medium text-[#A1A1AA] mb-1">
          Simulasi Chat
        </p>
        <h2
          id="cara-kerja-heading"
          className="text-[22px] leading-[1.2] font-bold tracking-[-0.02em] text-white [text-wrap:balance] mb-4"
        >
          Bisa bantu apa aja?
        </h2>

        {/* 3 tab kategori di atas bingkai WhatsApp */}
        <div
          role="tablist"
          aria-label="Kategori simulasi kegunaan AI Agent"
          className="flex items-center gap-6 border-b border-[#23232D] mb-4 overflow-x-auto no-scrollbar"
        >
          {CHAT_PREVIEWS.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`relative min-h-[40px] pb-2.5 text-[13px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195] ${
                  isActive
                    ? 'font-semibold text-white'
                    : 'font-medium text-[#A1A1AA] hover:text-white'
                }`}
              >
                {category.label}
                {isActive ? (
                  <motion.span
                    layoutId="chatTabUnderline"
                    transition={{
                      duration: prefersReducedMotion ? 0 : 0.25,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#14F195]"
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        {/* Bingkai Ponsel Mini WhatsApp Default Dark Mode */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="rounded-[12px] border border-[#23232D] overflow-hidden bg-[#0B141A]"
        >
          {/* Header Chat WhatsApp (#202C33) */}
          <div className="bg-[#202C33] px-3.5 py-2.5 flex items-center gap-3 border-b border-[#23232D]/60">
            <div
              aria-hidden="true"
              className="w-9 h-9 rounded-full bg-[#00A884] text-[#0B141A] font-bold text-[15px] flex items-center justify-center shrink-0"
            >
              K
            </div>
            <div className="min-w-0">
              <p className="text-[14px] font-semibold text-[#E9EDEF] leading-tight truncate">
                Kyntra AI
              </p>
              <p className="text-[11.5px] font-medium text-[#00A884] leading-tight mt-0.5">
                online
              </p>
            </div>
          </div>

          {/* Latar Ruang Chat WhatsApp (#0B141A) dengan pola tekstur halus */}
          <div
            className="px-3.5 py-4 min-h-[200px] flex flex-col justify-center"
            style={{ backgroundImage: WA_PATTERN_BG }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{
                  duration: prefersReducedMotion ? 0.08 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-3"
              >
                {/* Gelembung Masuk / Pembeli (#202C33) */}
                <div className="self-start max-w-[84%] rounded-[10px] rounded-tl-[2px] bg-[#202C33] px-3 py-2 text-[#E9EDEF]">
                  <p className="text-[13px] leading-[1.45]">
                    {current.incomingText}
                  </p>
                  <div className="mt-1 flex justify-end">
                    <span className="font-mono text-[10px] text-[#8696A0] tabular-nums">
                      {current.incomingTime}
                    </span>
                  </div>
                </div>

                {/* Gelembung Balasan Kyntra AI (#005C4B) + centang dua biru (#53BDEB) */}
                <div className="self-end max-w-[88%] rounded-[10px] rounded-tr-[2px] bg-[#005C4B] px-3 py-2 text-[#E9EDEF]">
                  <p className="text-[13px] leading-[1.45]">
                    {current.aiReply}
                  </p>
                  <div className="mt-1 flex items-center justify-end gap-1">
                    <span className="font-mono text-[10px] text-[#E9EDEF]/75 tabular-nums">
                      {current.aiTime}
                    </span>
                    <CheckCheck
                      className="w-3.5 h-3.5 text-[#53BDEB] shrink-0"
                      strokeWidth={2}
                      aria-label="Dibaca"
                    />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </SmoothReveal>
    </section>
  );
}
