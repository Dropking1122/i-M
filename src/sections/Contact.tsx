import React from 'react';
import { FaInstagram, FaWhatsapp, FaTelegram, FaArrowRight } from 'react-icons/fa';
import Reveal from '@/components/Reveal';

const CONTACTS = [
  {
    name: 'WhatsApp',
    handle: 'REVDSTORE',
    desc: 'Fast response & order',
    Icon: FaWhatsapp,
    url: 'https://wa.me/6288214672165',
  },
  {
    name: 'Instagram',
    handle: '@revdstore.app',
    desc: 'Update & kolaborasi',
    Icon: FaInstagram,
    url: 'https://instagram.com/revdstore.app',
  },
  {
    name: 'Telegram',
    handle: '@ValltzID',
    desc: 'Diskusi teknis & project',
    Icon: FaTelegram,
    url: 'https://t.me/ValltzID',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-white/[0.08] py-16 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Reveal>
          <p className="font-pixel text-[9px] uppercase tracking-widest text-emerald-400">
            03 / Kontak
          </p>
          <h2 className="mt-3 font-pixel text-[0.95rem] font-normal leading-relaxed text-white sm:text-[1.45rem]">
            Mari Terhubung
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-400 sm:text-base">
            Butuh web custom, otomasi, atau order produk digital? Pilih kanal yang paling nyaman.
          </p>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CONTACTS.map((contact, idx) => (
            <Reveal key={contact.name} delay={idx * 70} className="h-full">
              <a
                href={contact.url}
                target="_blank"
                rel="noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-none border-2 border-white/[0.12] bg-[#0d1210] p-5 shadow-[5px_5px_0_0_rgba(0,0,0,0.5)] transition duration-200 hover:-translate-y-1 hover:border-emerald-400/60 hover:shadow-[5px_5px_0_0_rgba(16,185,129,0.4)]"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-none border-2 border-white/15 bg-[#0a0f0d] text-emerald-400 transition duration-200 group-hover:border-emerald-400/70">
                    <contact.Icon size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="font-pixel text-[8px] uppercase leading-relaxed text-zinc-500">
                      {contact.name}
                    </p>
                    <p className="truncate font-pixel text-[10px] leading-relaxed text-white transition-colors group-hover:text-emerald-400">
                      {contact.handle}
                    </p>
                    <p className="truncate text-xs text-zinc-400">{contact.desc}</p>
                  </div>
                </div>

                <FaArrowRight
                  size={13}
                  className="shrink-0 text-zinc-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-emerald-400"
                />
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
