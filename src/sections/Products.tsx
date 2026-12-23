import React, { useState } from 'react';
import {
  FaVideo,
  FaPaintBrush,
  FaTv,
  FaFilm,
  FaShieldAlt,
  FaPlay,
  FaWhatsapp,
  FaArrowRight,
} from 'react-icons/fa';

import Reveal from '@/components/Reveal';

const PRODUCTS = [
  {
    name: 'CapCut Pro Private',
    desc: 'Editing video tanpa watermark',
    Icon: FaVideo,
    badge: 'HOT',
    img: '/products/capcut.png',
  },
  {
    name: 'Canva Pro',
    desc: 'Akses template & aset premium',
    Icon: FaPaintBrush,
    badge: 'BEST',
    img: '/products/canva.png',
  },
  {
    name: 'VIU Private',
    desc: 'Streaming drama bebas iklan',
    Icon: FaTv,
    img: '/products/viu.png',
  },
  {
    name: 'Alight Motion',
    desc: 'Motion graphics & efek pro',
    Icon: FaFilm,
    badge: 'NEW',
    img: '/products/alightmotion.png',
  },
  {
    name: 'VPN Tunneling',
    desc: 'Koneksi cepat & aman',
    Icon: FaShieldAlt,
    img: '/products/vpn.jpg',
  },
  {
    name: 'Vidio Private',
    desc: 'Akses tayangan olahraga & film',
    Icon: FaPlay,
    badge: 'HOT',
    img: '/products/vidio.png',
  },
];

function ProductThumb({ product }: { product: (typeof PRODUCTS)[number] }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-none border-2 border-white/15 bg-[#0a0f0d]">
      {product.img && !imgFailed ? (
        <img
          src={product.img}
          alt={product.name}
          className="h-full w-full object-contain p-1.5"
          style={{ imageRendering: 'pixelated' }}
          onError={() => setImgFailed(true)}
        />
      ) : (
        <product.Icon size={18} className="text-emerald-400" />
      )}
    </div>
  );
}

export default function Products() {
  const handleSpot = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section id="products" className="scroll-mt-16 border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-pixel text-[9px] uppercase tracking-widest text-emerald-400">
              02 / Produk Digital
            </p>
            <h2 className="mt-3 font-pixel text-[0.95rem] font-normal leading-relaxed text-white sm:text-[1.45rem]">
              Langganan Premium
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
              Akses aplikasi kreatif &amp; hiburan siap pakai, proses cepat via WhatsApp.
            </p>
          </div>

          <a
            href="https://wa.me/6288214672165"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex min-h-[42px] items-center justify-center gap-2 self-start rounded-none border-2 border-emerald-400/40 bg-emerald-500/10 px-4 py-2 font-pixel text-[9px] leading-relaxed text-emerald-300 shadow-[3px_3px_0_0_rgba(16,185,129,0.3)] transition hover:-translate-y-0.5 hover:border-emerald-400/70 hover:shadow-[4px_4px_0_0_rgba(16,185,129,0.5)] active:translate-y-0.5 sm:self-auto"
          >
            Tanya Stok
            <FaArrowRight
              size={11}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTS.map((product, idx) => (
            <Reveal key={product.name} delay={idx * 50} className="h-full">
              <a
                href={`https://wa.me/6288214672165?text=${encodeURIComponent(
                  `Halo kak, mau order ${product.name}`
                )}`}
                target="_blank"
                rel="noreferrer"
                onMouseMove={handleSpot}
                className="card-spot group flex min-h-[76px] h-full items-center gap-3.5 rounded-none border-2 border-white/[0.12] bg-[#0d1210] p-4 shadow-[5px_5px_0_0_rgba(0,0,0,0.5)] transition duration-200 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-[5px_5px_0_0_rgba(16,185,129,0.4)]"
              >
                <ProductThumb product={product} />

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="truncate font-pixel text-[9px] leading-relaxed text-white transition-colors group-hover:text-emerald-400">
                      {product.name}
                    </h3>
                    {product.badge && (
                      <span className="shrink-0 rounded-none border-2 border-emerald-400/30 bg-emerald-500/10 px-1 py-0.5 font-pixel text-[8px] leading-relaxed text-emerald-300">
                        {product.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 truncate text-xs text-zinc-400">{product.desc}</p>
                </div>

                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-none border-2 border-white/15 bg-[#0a0f0d] text-zinc-400 transition duration-200 group-hover:border-emerald-400/70 group-hover:text-emerald-300">
                  <FaWhatsapp size={15} />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
