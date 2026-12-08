import { useCallback, useRef, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { SETUP_PACKAGES } from '../data/kyntraContent';
import { SmoothReveal } from './SmoothReveal';

interface PackageCatalogSectionProps {
  onSelectPackage: (pkgNumber: string) => void;
}

export function PackageCatalogSection({
  onSelectPackage,
}: PackageCatalogSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let minDistance = Infinity;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - trackCenter);
      if (dist < minDistance) {
        minDistance = dist;
        closestIdx = idx;
      }
    });

    setActiveIndex(closestIdx);
  }, []);

  const scrollToIndex = (index: number) => {
    const clamped = Math.max(0, Math.min(SETUP_PACKAGES.length - 1, index));
    const track = trackRef.current;
    const targetCard = cardRefs.current[clamped];
    if (!track || !targetCard) return;

    const targetLeft =
      targetCard.offsetLeft - (track.clientWidth - targetCard.clientWidth) / 2;

    track.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
    setActiveIndex(clamped);
  };

  return (
    <section
      id="paket"
      aria-labelledby="paket-heading"
      className="py-10 border-b border-[#23232D]"
    >
      <SmoothReveal>
        <div className="px-5 mb-5">
          <p className="text-[12px] font-medium text-[#A1A1AA] mb-1">
            Katalog Layanan
          </p>
          <h2
            id="paket-heading"
            className="text-[22px] leading-[1.2] font-bold tracking-[-0.02em] text-white [text-wrap:balance]"
          >
            Pilih Paket Setup
          </h2>
        </div>

        {/* Dek kartu melayang horizontal yang bisa digeser dengan smooth scroll snap */}
        <div
          ref={trackRef}
          onScroll={handleScroll}
          className="flex items-stretch gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-5 px-5 py-1 no-scrollbar"
        >
          {SETUP_PACKAGES.map((pkg, index) => {
            const isActive = index === activeIndex;
            const isFeatured = pkg.number === '02';

            return (
              <div
                key={pkg.number}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                className={`w-[84%] shrink-0 snap-center transition-all duration-300 ease-out ${
                  isActive
                    ? 'scale-100 opacity-100'
                    : 'scale-[0.95] opacity-60'
                }`}
              >
                <div
                  className={
                    isFeatured
                      ? 'h-full p-[1px] rounded-[12px] bg-[linear-gradient(135deg,#9945FF_0%,#14F195_100%)]'
                      : 'h-full rounded-[12px] border border-[#23232D]'
                  }
                >
                  <article
                    className={`h-full bg-[#111116] p-5 flex flex-col justify-between ${
                      isFeatured ? 'rounded-[11px]' : 'rounded-[11px]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <div className="flex items-baseline gap-2 min-w-0">
                          <span className="font-mono text-[12px] font-semibold text-[#9945FF] tabular-nums shrink-0">
                            {pkg.number}
                          </span>
                          <h3 className="text-[16px] font-bold tracking-[-0.015em] text-white truncate">
                            {pkg.name}
                          </h3>
                        </div>
                        {pkg.badge ? (
                          <span className="font-mono text-[11px] font-semibold text-[#14F195] shrink-0">
                            {pkg.badge}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex items-baseline gap-2 mb-4 pb-3.5 border-b border-[#23232D]">
                        <span className="font-mono text-[19px] font-bold text-white tabular-nums">
                          {pkg.price}
                        </span>
                        {pkg.billingNote ? (
                          <span className="text-[12px] text-[#A1A1AA]">
                            • {pkg.billingNote}
                          </span>
                        ) : null}
                      </div>

                      <ul className="space-y-2 mb-5">
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-[13px] leading-[1.45] text-[#A1A1AA]"
                          >
                            <span
                              aria-hidden="true"
                              className="text-[#14F195] font-mono text-[12px] mt-0.5 shrink-0"
                            >
                              •
                            </span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectPackage(pkg.number)}
                      className="w-full min-h-[42px] px-4 py-2 rounded-[10px] bg-[#0A0A0F] border border-[#23232D] text-[13px] font-semibold text-white inline-flex items-center justify-center gap-2 hover:border-[#14F195]/65 active:scale-[0.985] transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
                    >
                      <span>Pilih Paket</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 text-[#14F195]"
                        strokeWidth={1.75}
                      />
                    </button>
                  </article>
                </div>
              </div>
            );
          })}
        </div>

        {/* Indikator posisi kartu (01 / 03 + 3 garis indikator + tombol panah < >) */}
        <div className="px-5 mt-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[12px] font-medium text-[#A1A1AA] tabular-nums">
              0{activeIndex + 1} / 0{SETUP_PACKAGES.length}
            </span>
            <div className="flex items-center gap-1.5">
              {SETUP_PACKAGES.map((pkg, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={pkg.number}
                    type="button"
                    aria-label={`Lihat paket ${pkg.number} ${pkg.name}`}
                    onClick={() => scrollToIndex(idx)}
                    className={`h-[3px] rounded-[2px] transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-6 bg-[#14F195]' : 'w-2.5 bg-[#23232D]'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Paket sebelumnya"
              disabled={activeIndex === 0}
              onClick={() => scrollToIndex(activeIndex - 1)}
              className="w-9 h-9 rounded-[10px] bg-[#111116] border border-[#23232D] text-white flex items-center justify-center hover:border-[#14F195]/55 disabled:opacity-35 disabled:pointer-events-none active:scale-[0.96] transition-all duration-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.75} />
            </button>
            <button
              type="button"
              aria-label="Paket berikutnya"
              disabled={activeIndex === SETUP_PACKAGES.length - 1}
              onClick={() => scrollToIndex(activeIndex + 1)}
              className="w-9 h-9 rounded-[10px] bg-[#111116] border border-[#23232D] text-white flex items-center justify-center hover:border-[#14F195]/55 disabled:opacity-35 disabled:pointer-events-none active:scale-[0.96] transition-all duration-200 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </SmoothReveal>
    </section>
  );
}
