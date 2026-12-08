import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  PACKAGE_ADDONS,
  SETUP_PACKAGES,
  buildWhatsAppUrl,
  formatRupiah,
} from '../data/kyntraContent';

interface OrderSheetProps {
  selectedPackageNumber: string | null;
  onSelectPackage: (pkgNumber: string) => void;
  onClose: () => void;
}

export function OrderSheet({
  selectedPackageNumber,
  onSelectPackage,
  onClose,
}: OrderSheetProps) {
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [mainNeeds, setMainNeeds] = useState('');
  const prefersReducedMotion = useReducedMotion();

  const isOpen = selectedPackageNumber !== null;
  const activePackage =
    SETUP_PACKAGES.find((pkg) => pkg.number === selectedPackageNumber) ??
    SETUP_PACKAGES[0];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeAddons = PACKAGE_ADDONS.filter((addon) =>
    selectedAddonIds.includes(addon.id)
  );
  const addonsTotal = activeAddons.reduce((sum, item) => sum + item.price, 0);
  const totalAmount = activePackage.basePrice + addonsTotal;
  const formattedTotal = activePackage.isStartingPrice
    ? `Mulai ${formatRupiah(totalAmount)}`
    : formatRupiah(totalAmount);

  const addonsSummary =
    activeAddons.length > 0
      ? activeAddons.map((item) => `${item.label} (${item.priceLabel})`).join(', ')
      : 'Tidak ada';

  const whatsappMessage = [
    'Halo Kyntra, saya mau konsultasi & order setup AI Agent:',
    `• Paket: ${activePackage.name} (${activePackage.price})`,
    `• Tambahan: ${addonsSummary}`,
    `• Estimasi Total: ${formattedTotal}`,
    `• Nama / Bisnis: ${customerName.trim() || '-'}`,
    `• Kebutuhan: ${mainNeeds.trim() || '-'}`,
    'Boleh info langkah selanjutnya? Terima kasih!',
  ].join('\n');

  const whatsappHref = buildWhatsAppUrl(whatsappMessage);

  return (
    <AnimatePresence>
      {isOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-sheet-title"
          className="fixed inset-0 z-50 flex items-end justify-center"
        >
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75"
          />

          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
            animate={prefersReducedMotion ? { opacity: 1 } : { y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { y: '100%' }}
            transition={{
              duration: prefersReducedMotion ? 0.1 : 0.3,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative z-10 w-full max-w-[430px] max-h-[88vh] overflow-y-auto rounded-t-[12px] bg-[#111116] text-white border-t border-[#23232D] sm:border-x sm:border-[#23232D] px-5 pt-3.5 pb-5"
          >
            {/* 1. Header Ringkas */}
            <div className="flex items-center justify-between gap-3 pb-2.5 border-b border-[#23232D]">
              <h2
                id="order-sheet-title"
                className="text-[16px] font-bold tracking-[-0.015em] text-white"
              >
                Konfigurasi Setup
              </h2>
              <button
                type="button"
                aria-label="Tutup panel"
                onClick={onClose}
                className="w-8 h-8 rounded-[8px] bg-[#0A0A0F] border border-[#23232D] text-[#A1A1AA] hover:text-white flex items-center justify-center cursor-pointer active:scale-[0.96] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                <X className="w-4 h-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* 2. Pilih Paket: 3 tombol pil sejajar ringkas */}
            <div className="py-3 border-b border-[#23232D]">
              <div className="grid grid-cols-3 gap-1.5">
                {SETUP_PACKAGES.map((pkg) => {
                  const isSelected = pkg.number === activePackage.number;
                  return (
                    <button
                      key={pkg.number}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => onSelectPackage(pkg.number)}
                      className={`h-[36px] px-2 rounded-[10px] text-[12px] font-semibold flex items-center justify-center gap-1 border whitespace-nowrap active:scale-[0.98] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195] ${
                        isSelected
                          ? 'bg-[#18181F] text-white border-[#14F195]/70'
                          : 'bg-[#0A0A0F] text-[#A1A1AA] border-[#23232D] hover:text-white'
                      }`}
                    >
                      <span
                        className={`font-mono text-[10.5px] ${
                          isSelected ? 'text-[#14F195]' : 'text-[#A1A1AA]'
                        }`}
                      >
                        {pkg.number}
                      </span>
                      <span>{pkg.shortName}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Tambahan Opsional: 3 baris tipis kompak */}
            <div className="py-2.5 border-b border-[#23232D]">
              <p className="text-[11px] font-medium text-[#A1A1AA] mb-1.5">
                Tambahan Opsional
              </p>
              <div className="divide-y divide-[#23232D]">
                {PACKAGE_ADDONS.map((addon) => {
                  const checked = selectedAddonIds.includes(addon.id);
                  return (
                    <label
                      key={addon.id}
                      className="min-h-[38px] py-1.5 flex items-center justify-between gap-2.5 cursor-pointer select-none"
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleAddon(addon.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`w-[16px] h-[16px] rounded-[4px] shrink-0 border flex items-center justify-center transition-colors duration-150 ${
                            checked
                              ? 'bg-[#14F195] border-[#14F195] text-[#000000]'
                              : 'bg-[#0A0A0F] border-[#2E2E3A] text-transparent'
                          }`}
                        >
                          <Check className="w-3 h-3" strokeWidth={2.5} />
                        </span>
                        <span className="text-[12.5px] text-white">
                          {addon.label}
                        </span>
                      </span>
                      <span className="font-mono text-[11px] font-medium text-[#A1A1AA] tabular-nums whitespace-nowrap shrink-0">
                        {addon.priceLabel}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* 4. Data Singkat: Input ramping height 40px */}
            <div className="py-3 border-b border-[#23232D] space-y-2">
              <input
                aria-label="Nama atau Nama Bisnis"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Nama / Nama Bisnis"
                className="w-full h-[40px] rounded-[10px] bg-[#0A0A0F] border border-[#23232D] focus:border-[#14F195] px-3 text-[13px] text-white placeholder:text-[#A1A1AA]/65 outline-none transition-colors duration-150"
              />
              <input
                aria-label="Catatan singkat (opsional)"
                type="text"
                value={mainNeeds}
                onChange={(e) => setMainNeeds(e.target.value)}
                placeholder="Catatan singkat (opsional)"
                className="w-full h-[40px] rounded-[10px] bg-[#0A0A0F] border border-[#23232D] focus:border-[#14F195] px-3 text-[13px] text-white placeholder:text-[#A1A1AA]/65 outline-none transition-colors duration-150"
              />
            </div>

            {/* 5. Estimasi Total (18-20px proporsional) + Tombol Kirim WhatsApp (46px) */}
            <div className="pt-3">
              <div className="flex items-baseline justify-between gap-4 mb-3">
                <span className="text-[13px] font-medium text-[#A1A1AA]">
                  Estimasi Total
                </span>
                <span className="font-mono text-[19px] leading-none font-bold text-[#14F195] tabular-nums">
                  {formattedTotal}
                </span>
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full h-[46px] px-5 rounded-[10px] solana-gradient-bg text-[#000000] text-[13.5px] font-bold tracking-[-0.01em] flex items-center justify-center gap-1.5 hover:brightness-105 active:scale-[0.985] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14F195]"
              >
                <span>Kirim Order via WhatsApp</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={2.25} />
              </a>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
