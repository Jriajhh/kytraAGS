export const WHATSAPP_NUMBER = '6285143592467';

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export type ChatCategoryId = 'cs-sales' | 'jadwal' | 'riset';

export interface ChatCategoryPreview {
  id: ChatCategoryId;
  label: string;
  incomingTime: string;
  incomingText: string;
  aiTime: string;
  aiReply: string;
}

export const CHAT_PREVIEWS: ChatCategoryPreview[] = [
  {
    id: 'cs-sales',
    label: 'CS & Sales WA',
    incomingTime: '09:41',
    incomingText:
      'Kak, hampers isi 4 masih ready? Bisa kirim ke Bandung besok?',
    aiTime: '09:41',
    aiReply:
      'Ready 12 box kak! Kirim ke Bandung besok bisa via ekspedisi kilat (ongkir Rp 28.000). Mau sekalian saya catat pesanannya?',
  },
  {
    id: 'jadwal',
    label: 'Atur Jadwal',
    incomingTime: '10:15',
    incomingText: 'Bisa jadwalin demo besok jam 2 siang?',
    aiTime: '10:15',
    aiReply:
      'Bisa! Jadwal besok jam 14.00 WIB sudah dikunci di kalender dan undangannya terkirim ke email kamu ya.',
  },
  {
    id: 'riset',
    label: 'Riset & Internal',
    incomingTime: '16:20',
    incomingText: 'Rangkum chat komplain minggu ini dari spreadsheet.',
    aiTime: '16:20',
    aiReply:
      'Dari 48 chat minggu ini: 70% tanya resi & 30% tanya ukuran. Rekap lengkapnya sudah masuk di sheet Laporan Mingguan.',
  },
];

export interface SetupPackage {
  number: string;
  name: string;
  shortName: string;
  badge?: string;
  price: string;
  shortPrice: string;
  basePrice: number;
  isStartingPrice?: boolean;
  billingNote?: string;
  features: string[];
}

export const SETUP_PACKAGES: SetupPackage[] = [
  {
    number: '01',
    name: 'Starter Agent',
    shortName: 'Starter',
    price: 'Rp 1.500.000',
    shortPrice: 'Rp 1,5 jt',
    basePrice: 1500000,
    billingNote: 'Sekali bayar',
    features: [
      '1 AI Agent fokus CS & tanya jawab otomatis',
      'Training hingga 20 dokumen/PDF produk',
      'Siap pakai dalam 3 hari kerja',
    ],
  },
  {
    number: '02',
    name: 'Growth Multi-Agent',
    shortName: 'Growth',
    badge: 'Paling Pas',
    price: 'Rp 3.500.000',
    shortPrice: 'Rp 3,5 jt',
    basePrice: 3500000,
    billingNote: 'Sekali bayar',
    features: [
      'Hingga 3 AI Agent (CS + Filter Pembeli + Rekap Data)',
      'Terhubung otomatis ke Google Sheets / CRM',
      'Aturan ketat sesuai SOP + garansi revisi 14 hari',
    ],
  },
  {
    number: '03',
    name: 'Custom Enterprise',
    shortName: 'Enterprise',
    price: 'Mulai Rp 7.000.000',
    shortPrice: 'Mulai Rp 7 jt',
    basePrice: 7000000,
    isStartingPrice: true,
    features: [
      'Arsitektur multi-agent kompleks sesuai kebutuhan',
      'Integrasi sistem internal & payment gateway',
      'Dukungan teknis prioritas',
    ],
  },
];

export interface PackageAddon {
  id: string;
  label: string;
  price: number;
  priceLabel: string;
}

export const PACKAGE_ADDONS: PackageAddon[] = [
  {
    id: 'sheets-notion',
    label: 'Google Sheets / Notion',
    price: 500000,
    priceLabel: '+ Rp 500.000',
  },
  {
    id: 'sop-docs',
    label: 'Pelatihan SOP Lengkap',
    price: 750000,
    priceLabel: '+ Rp 750.000',
  },
  {
    id: 'care-30d',
    label: 'Pantau Rutin 30 Hari',
    price: 600000,
    priceLabel: '+ Rp 600.000',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'biaya-bulanan',
    question: 'Ada biaya bulanan ke Kyntra?',
    answer:
      'Tidak ada. Kamu cukup bayar setup sekali di awal; saldo AI harian dibayar langsung sesuai pemakaian.',
  },
  {
    id: 'keamanan-data',
    question: 'Data dan SOP bisnisku aman?',
    answer:
      'Aman. Semua data hanya dipakai untuk melatih AI milik bisnismu sendiri dan tidak dibagikan ke mana pun.',
  },
  {
    id: 'estimasi-waktu',
    question: 'Berapa lama sampai AI siap dipakai?',
    answer:
      'Rata-rata 3–5 hari kerja tergantung kelengkapan info produkmu.',
  },
  {
    id: 'garansi-revisi',
    question: 'Gimana kalau jawaban AI-nya kurang pas?',
    answer:
      'Ada masa garansi revisi untuk menyesuaikan gaya bahasa AI sampai benar-benar pas.',
  },
];
