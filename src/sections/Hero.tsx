import React, { useState } from 'react';
import {
  FaInstagram,
  FaWhatsapp,
  FaTelegram,
  FaGithub,
  FaEnvelope,
  FaArrowRight,
  FaStar,
} from 'react-icons/fa';
import Reveal from '@/components/Reveal';
import CountUp from '@/components/CountUp';

const SOCIALS = [
  { Icon: FaInstagram, href: 'https://instagram.com/revdstore.app', label: 'Instagram' },
  { Icon: FaWhatsapp, href: 'https://wa.me/6288214672165', label: 'WhatsApp' },
  { Icon: FaTelegram, href: 'https://t.me/ValltzID', label: 'Telegram' },
  { Icon: FaGithub, href: 'https://github.com/Dropking1122', label: 'GitHub' },
  { Icon: FaEnvelope, href: 'mailto:me@revdstore.web.id', label: 'Email' },
];

const STACK = [
  'React',
  'Node.js',
  'Laravel',
  'MySQL',
  'QRIS',
  'Telegram Bot',
  'OpenWRT',
  'Docker',
  'Nginx',
  'Tailwind',
];

const TESTIMONI_URL =
  'https://www.instagram.com/s/aGlnaGxpZ2h0OjE4MDU1MzQxNzM3MTcwMzAy?story_media_id=3710789107510843237_68244878136&igsh=MTg4YndhZzAyZjF0bg==';

export default function Hero() {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="home" className="relative">
      <div className="mx-auto max-w-5xl px-4 pb-14 pt-10 sm:px-6 sm:pb-20 sm:pt-16">
        <div className="grid items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <Reveal>
              <div className="flex flex-wrap items-center gap-4">
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-none border-2 border-emerald-400/40 bg-[#0a0f0d] shadow-[3px_3px_0_0_rgba(16,185,129,0.35)]">
                  {!imgFailed ? (
                    <img
                      src="/avatar.jpg"
                      alt="Revaldi"
                      className="h-full w-full object-cover"
                      style={{ imageRendering: 'pixelated' }}
                      onError={() => setImgFailed(true)}
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-pixel text-[11px] text-emerald-400">
                      RV
                    </div>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="font-pixel text-[14px] leading-relaxed text-white sm:text-[16px]">
                      Revaldi
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-none border-2 border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-pixel text-[8px] leading-relaxed text-emerald-400">
                      <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      Available
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm text-zinc-400">
                    Web Developer · Automation · Digital Store
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <h1 className="mt-8 max-w-2xl font-pixel text-[0.68rem] font-normal leading-[1.9] tracking-tight text-white sm:text-[1.35rem] sm:leading-[1.7] lg:text-[1.55rem]">
                Membangun sistem web,{' '}
                <span className="text-flow">otomasi &amp; produk digital siap pakai.</span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
                Dari aplikasi bisnis, payment gateway, bot Telegram, sampai layanan digital harian
                - dirancang cepat, rapi, dan langsung jalan di produksi.
              </p>
            </Reveal>

            <Reveal delay={230}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <a
                  href="#projects"
                className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none border-2 border-white bg-white px-5 py-2.5 font-pixel text-[11px] font-normal leading-relaxed text-zinc-950 shadow-[4px_4px_0_0_#10b981] transition-all hover:-translate-y-0.5 hover:shadow-[6px_6px_0_0_#10b981] active:translate-y-0.5 active:shadow-[2px_2px_0_0_#10b981]"
                >
                  Lihat Project
                  <FaArrowRight
                    size={13}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </a>

                <a
                  href="https://wa.me/6288214672165"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none border-2 border-white/15 bg-[#0f1512] px-5 py-2.5 font-pixel text-[11px] leading-relaxed text-white shadow-[4px_4px_0_0_rgba(16,185,129,0.35)] transition-all hover:-translate-y-0.5 hover:border-emerald-400/60 hover:shadow-[6px_6px_0_0_rgba(16,185,129,0.55)] active:translate-y-0.5 active:shadow-[2px_2px_0_0_rgba(16,185,129,0.35)]"
                >
                  <FaWhatsapp size={16} className="text-emerald-400" />
                  Hubungi WhatsApp
                </a>

                <a
                  href={TESTIMONI_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-none border-2 border-white/10 px-4 py-2.5 font-pixel text-[10px] leading-relaxed text-zinc-300 shadow-[4px_4px_0_0_rgba(255,255,255,0.08)] transition-all hover:-translate-y-0.5 hover:border-white/25 hover:text-white active:translate-y-0.5"
                >
                  <FaStar size={13} className="text-amber-400" />
                  Testimoni
                </a>
              </div>
            </Reveal>

            <Reveal delay={320}>
              <div className="mt-10 flex flex-col gap-6 border-t border-white/[0.08] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <div className="grid grid-cols-3 gap-6 sm:flex sm:items-center sm:gap-10">
                  <div>
                    <div className="font-pixel text-[13px] leading-relaxed text-emerald-400 sm:text-base">
                      <CountUp to={10} suffix="+" duration={1.6} />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-zinc-400">Live Projects</div>
                  </div>
                  <div>
                    <div className="font-pixel text-[13px] leading-relaxed text-emerald-400 sm:text-base">
                      <CountUp to={3} suffix="+" duration={1.6} delay={0.15} />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-zinc-400">Tahun Pengalaman</div>
                  </div>
                  <div>
                    <div className="font-pixel text-[13px] leading-relaxed text-emerald-400 sm:text-base">
                      <CountUp to={200} suffix="+" duration={1.8} delay={0.3} />
                    </div>
                    <div className="mt-1 font-mono text-[11px] text-zinc-400">Klien Aktif</div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {SOCIALS.map(({ Icon, href, label }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={label}
                      title={label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-400 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
                    >
                      <Icon size={16} />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Status panel: gives the hero a second focal point on desktop */}
          <Reveal delay={280} className="hidden lg:block">
            <div className="group relative overflow-hidden rounded-none border-2 border-white/[0.14] bg-[#0a0f0d] shadow-[8px_8px_0_0_rgba(0,0,0,0.6)]">
              <div className="flex items-center gap-1.5 border-b-2 border-white/[0.1] bg-[#0d1210] px-4 py-3">
                <span className="h-2.5 w-2.5 bg-red-500/70" />
                <span className="h-2.5 w-2.5 bg-amber-400/70" />
                <span className="h-2.5 w-2.5 bg-emerald-500/70" />
                <span className="ml-2 font-pixel text-[8px] text-zinc-500">status.sh</span>
              </div>

              <div className="space-y-1.5 p-5 font-mono text-xs leading-relaxed">
                <p className="text-zinc-500">
                  <span className="text-emerald-400">$</span> whoami
                </p>
                <p className="text-zinc-300">revaldi - web dev &amp; automation</p>

                <p className="pt-3 text-zinc-500">
                  <span className="text-emerald-400">$</span> stack
                </p>
                <p className="text-zinc-300">react · node · laravel · mysql</p>

                <p className="pt-3 text-zinc-500">
                  <span className="text-emerald-400">$</span> status
                </p>
                <p className="flex items-center gap-2 text-zinc-300">
                  <span className="dot-pulse h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  open for new projects
                  <span className="inline-block h-3.5 w-[7px] animate-pulse bg-emerald-400/70" />
                </p>
              </div>

              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(280px_circle_at_80%_0%,rgba(16,185,129,0.09),transparent_70%)]" />
            </div>
          </Reveal>
        </div>
      </div>

      {/* Stack marquee - coin separator instead of a dot */}
      <div className="relative border-y-2 border-white/[0.08] bg-[#080b0a]/80 py-3.5">
        <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
          <div className="marquee-track flex w-max items-center gap-10 pr-10">
            {[...STACK, ...STACK].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400"
              >
                {item}
                <span className="h-1.5 w-1.5 bg-amber-400/70 shadow-[0_0_6px_rgba(251,191,36,0.6)]" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
