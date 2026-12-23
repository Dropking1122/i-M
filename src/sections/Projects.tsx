import React, { useState } from 'react';
import {
  FaCashRegister,
  FaQrcode,
  FaGraduationCap,
  FaTelegram,
  FaWifi,
  FaCreditCard,
  FaStore,
  FaBaby,
  FaRobot,
  FaEnvelope,
  FaExternalLinkAlt,
} from 'react-icons/fa';
import Reveal from '@/components/Reveal';

const WA = 'https://wa.me/6288214672165';

type Category = 'all' | 'web' | 'bot';

const PROJECTS = [
  {
    title: 'GrosirPopok',
    subtitle: 'Distributor Popok Online',
    description: 'Toko grosir popok dengan katalog ukuran lengkap, harga partai, dan pemesanan langsung dari web.',
    tag: 'Web App',
    category: 'web' as const,
    Icon: FaBaby,
    url: 'https://diaper.revd.dev',
    displayUrl: 'diaper.revd.dev',
  },
  {
    title: 'LPK Akademi Kolegia Indonesia',
    subtitle: 'Company Profile LPK',
    description: 'Website lembaga pelatihan kerja berorientasi kompetensi & praktik, dengan halaman pendaftaran.',
    tag: 'Web · Profile',
    category: 'web' as const,
    Icon: FaGraduationCap,
    url: 'https://lpk.revd.dev',
    displayUrl: 'lpk.revd.dev',
  },
  {
    title: 'Payment Gateway',
    subtitle: 'QRIS & Virtual Account API',
    description: 'Gateway pembayaran untuk merchant - QRIS, virtual account, dan callback otomatis lewat API.',
    tag: 'API · Fintech',
    category: 'web' as const,
    Icon: FaCreditCard,
    url: 'https://pay.revdstore.cv',
    displayUrl: 'pay.revdstore.cv',
  },
  {
    title: 'Revdstore',
    subtitle: 'Digital Store',
    description: 'Store produk digital dan jasa web solution dengan checkout otomatis dan pengiriman produk instan.',
    tag: 'Node.js · React',
    category: 'web' as const,
    Icon: FaStore,
    url: 'https://revdstore.app',
    displayUrl: 'revdstore.app',
  },
  {
    title: 'AbsensiQR REVD',
    subtitle: 'Absensi Sekolah Al-Jidad',
    description: 'Sistem absensi siswa dengan QR Code unik, scan kamera, dashboard guru, dan rekap otomatis.',
    tag: 'Laravel · MySQL',
    category: 'web' as const,
    Icon: FaQrcode,
    url: 'https://al-jidad.web.id',
    displayUrl: 'al-jidad.web.id',
  },
  {
    title: 'POS Supplier REVD',
    subtitle: 'Point of Sale System',
    description: 'Aplikasi kasir lengkap dengan manajemen stok, transaksi, hutang pelanggan, dan laporan keuangan.',
    tag: 'Laravel · MySQL',
    category: 'web' as const,
    Icon: FaCashRegister,
    url: WA,
    displayUrl: 'Order via WhatsApp',
  },
  {
    title: 'Temp Mail',
    subtitle: 'Disposable Email & Generator',
    description: 'Layanan email sementara sekali pakai dan generator Gmail instan untuk verifikasi cepat.',
    tag: 'Web App',
    category: 'web' as const,
    Icon: FaEnvelope,
    url: WA,
    displayUrl: 'Order via WhatsApp',
  },
  {
    title: 'Bot Auto Order Telegram',
    subtitle: 'Telegram Auto-Checkout',
    description: 'Bot Telegram jualan produk digital otomatis - katalog inline, bayar, produk langsung dikirim 24/7.',
    tag: 'Node.js · Bot',
    category: 'bot' as const,
    Icon: FaTelegram,
    url: WA,
    displayUrl: 'Order via WhatsApp',
  },
  {
    title: 'Automation Antigravity',
    subtitle: 'Automation Toolkit',
    description: 'Kumpulan skrip otomasi untuk mempercepat workflow harian dan integrasi antar layanan.',
    tag: 'Automation',
    category: 'bot' as const,
    Icon: FaRobot,
    url: 'https://github.com/Dropking1122/antigravityxgsuit',
    displayUrl: 'github.com/Dropking1122/antigravityxgsuit',
  },
  {
    title: 'OpenWRT Router Manager Bot',
    subtitle: 'Telebotaku',
    description: 'Bot Telegram modular untuk router OpenWRT - pantau CPU/RAM, kontrol WiFi, blokir perangkat via MAC.',
    tag: 'Python · Shell',
    category: 'bot' as const,
    Icon: FaWifi,
    url: 'https://github.com/Dropking1122/telebotaku',
    displayUrl: 'github.com/Dropking1122/telebotaku',
  },
];

const FILTERS: { id: Category; label: string }[] = [
  { id: 'all', label: 'Semua (10)' },
  { id: 'web', label: 'Web & App (7)' },
  { id: 'bot', label: 'Bot & Otomasi (3)' },
];

export default function Projects() {
  const [filter, setFilter] = useState<Category>('all');

  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  // Tracks the pointer for the card highlight (see .card-spot in index.css).
  const handleSpot = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="projects" className="scroll-mt-16 border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-pixel text-[9px] uppercase tracking-widest text-emerald-400">
              01 / Portfolio
            </p>
            <h2 className="mt-3 font-pixel text-[0.95rem] font-normal leading-relaxed text-white sm:text-[1.45rem]">
              Project Pilihan
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Sistem web, gateway pembayaran, dan bot otomasi yang sudah berjalan di produksi.
            </p>
          </div>

          <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0 [&::-webkit-scrollbar]:hidden">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`shrink-0 whitespace-nowrap min-h-[40px] rounded-none border-2 px-3.5 py-1.5 font-pixel text-[9px] leading-relaxed transition ${
                  filter === f.id
                    ? 'border-white bg-white text-zinc-950 shadow-[3px_3px_0_0_#10b981]'
                    : 'border-white/15 bg-[#0d1210] text-zinc-400 hover:border-emerald-400/60 hover:text-white'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3.5 md:grid-cols-2">
          {visibleProjects.map((project, idx) => (
            <Reveal
              key={`${filter}-${project.title}`}
              delay={idx * 55}
              className="h-full"
            >
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                onMouseMove={handleSpot}
                className="card-spot group flex h-full flex-col justify-between rounded-none border-2 border-white/[0.12] bg-[#0d1210] p-5 shadow-[6px_6px_0_0_rgba(0,0,0,0.55)] transition duration-200 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-[6px_6px_0_0_rgba(16,185,129,0.45)] sm:p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-none border-2 border-white/15 bg-[#0a0f0d] text-emerald-400 transition duration-200 group-hover:border-emerald-400/70 group-hover:text-emerald-300">
                        <project.Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 font-pixel text-[10px] leading-[1.85] text-white transition-colors group-hover:text-emerald-400 sm:text-[11px]">
                          {project.title}
                        </h3>
                        <p className="text-xs leading-snug text-zinc-400">{project.subtitle}</p>
                      </div>
                    </div>

                    <span className="shrink-0 rounded-none border-2 border-white/15 bg-[#0a0f0d] px-1.5 py-0.5 font-pixel text-[8px] leading-relaxed text-zinc-400">
                      {project.tag}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{project.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-3.5 font-mono text-xs text-zinc-400 transition-colors group-hover:text-zinc-200">
                  <span className="truncate">{project.displayUrl}</span>
                  <FaExternalLinkAlt
                    size={11}
                    className="ml-2 shrink-0 text-zinc-500 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-400"
                  />
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
