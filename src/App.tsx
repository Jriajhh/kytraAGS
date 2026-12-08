import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { RobotBackground } from './components/RobotBackground';
import { ChatPreviewSection } from './components/ChatPreviewSection';
import { PackageCatalogSection } from './components/PackageCatalogSection';
import { FaqSection } from './components/FaqSection';
import { OrderSheet } from './components/OrderSheet';
import { SETUP_PACKAGES, buildWhatsAppUrl } from './data/kyntraContent';

export default function App() {
  const scrollProgressRef = useRef(0);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [lastPackageNumber, setLastPackageNumber] = useState<string>('01');
  const [hasSelectedPackage, setHasSelectedPackage] = useState(false);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(1, window.innerHeight * 0.9);
      scrollProgressRef.current = Math.min(1.3, Math.max(0, window.scrollY / maxScroll));
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  const handleScrollToPackages = () => {
    const target = document.getElementById('paket');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectPackage = (pkgNumber: string) => {
    setLastPackageNumber(pkgNumber);
    setHasSelectedPackage(true);
    setIsSheetOpen(true);
  };

  const handleSwitchPackageInSheet = (pkgNumber: string) => {
    setLastPackageNumber(pkgNumber);
    setHasSelectedPackage(true);
  };

  const lastPackage =
    SETUP_PACKAGES.find((pkg) => pkg.number === lastPackageNumber) ??
    SETUP_PACKAGES[0];

  const generalWaUrl = buildWhatsAppUrl(
    'Halo Kyntra! Aku mau tanya-tanya soal setup AI Agent buat bisnisku.'
  );

  return (
    <div className="min-h-screen w-full bg-[#000000]">
      {/* Bingkai ukuran layar ponsel rata kiri yang tenang di atas #0A0A0F */}
      <div className="mx-auto w-full max-w-[430px] min-h-screen bg-[#0A0A0F] text-white sm:border-x sm:border-[#23232D] flex flex-col">
        {/* Header Minimalis Tanpa Ikon Dekoratif */}
        <header className="px-5 py-4 border-b border-[#23232D] flex items-center justify-between gap-4 bg-[#0A0A0F]">
          <span className="text-[19px] font-extrabold tracking-[-0.025em] text-white whitespace-nowrap shrink-0">
            Kyntra
          </span>

          <a
            href={generalWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[38px] px-3.5 py-1.5 rounded-[10px] bg-[#111116] border border-[#23232D] text-white text-[12.5px] font-medium inline-flex items-center gap-1.5 hover:border-[#14F195]/55 active:scale-[0.985] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
          >
            <span>Tanya WA</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#14F195]" strokeWidth={1.75} />
          </a>
        </header>

        <main className="flex-1">
          {/* Hero: Tata letak vertikal rata kiri + 3D robot di lapisan belakang tanpa blob cahaya berlebihan */}
          <section className="relative overflow-hidden px-5 pt-12 pb-12 border-b border-[#23232D]">
            <RobotBackground scrollProgressRef={scrollProgressRef} />

            <div className="relative z-10 max-w-[332px]">
              <p className="text-[12px] font-medium text-[#A1A1AA] mb-3">
                Setup Custom AI Agent
              </p>

              <h1 className="text-[30px] leading-[1.15] font-extrabold tracking-[-0.025em] text-white [text-wrap:balance] mb-3.5">
                Asisten AI <span className="solana-gradient-text">24/7</span>{' '}
                yang dirakit khusus buat bisnismu.
              </h1>

              <p className="text-[14px] leading-[1.55] text-[#A1A1AA] mb-7">
                Nggak perlu pusing teknis. Kyntra siapkan AI yang langsung nyambung ke WhatsApp.
              </p>

              <button
                type="button"
                onClick={handleScrollToPackages}
                className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-3 rounded-[10px] solana-gradient-bg text-[#000000] text-[14px] font-bold tracking-[-0.01em] hover:brightness-105 active:scale-[0.985] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                <span>Lihat Paket Setup</span>
                <ArrowRight className="w-4 h-4" strokeWidth={2.25} />
              </button>
            </div>
          </section>

          {/* Simulasi Kegunaan */}
          <ChatPreviewSection />

          {/* Katalog Paket Setup */}
          <PackageCatalogSection onSelectPackage={handleSelectPackage} />

          {/* Tanya Jawab Singkat */}
          <FaqSection />
        </main>

        {/* Bar Konfirmasi Tipis di Bawah Layar */}
        <div className="sticky bottom-0 z-30 bg-[#0A0A0F]/95 border-t border-[#23232D] px-5 py-2.5 flex items-center justify-between gap-3">
          <div className="min-w-0">
            {hasSelectedPackage ? (
              <div className="flex flex-col">
                <span className="text-[11px] font-medium text-[#A1A1AA] truncate">
                  {lastPackage.number} · {lastPackage.name}
                </span>
                <span className="font-mono text-[14px] font-bold text-[#14F195] tabular-nums whitespace-nowrap">
                  {lastPackage.shortPrice}
                </span>
              </div>
            ) : (
              <div className="flex flex-col">
                <span className="text-[11px] text-[#A1A1AA]">
                  Setup sekali bayar
                </span>
                <span className="font-mono text-[14px] font-bold text-white tabular-nums whitespace-nowrap">
                  Mulai Rp 1,5 jt
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => setIsSheetOpen(true)}
            className="min-h-[42px] px-4 py-2 rounded-[10px] solana-gradient-bg text-[#000000] text-[13px] font-bold tracking-[-0.01em] inline-flex items-center gap-1.5 hover:brightness-105 active:scale-[0.985] transition-all duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
          >
            <span>Order via WA</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.25} />
          </button>
        </div>
      </div>

      {/* Panel Pemesanan Geser dari Bawah */}
      <OrderSheet
        selectedPackageNumber={isSheetOpen ? lastPackageNumber : null}
        onSelectPackage={handleSwitchPackageInSheet}
        onClose={() => setIsSheetOpen(false)}
      />
    </div>
  );
}
