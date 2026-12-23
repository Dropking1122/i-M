import React from 'react';
import { FaGithub, FaInstagram, FaTelegram, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t-2 border-white/[0.1] bg-[#080b0a]">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <a href="#home" className="inline-flex min-h-11 items-center font-pixel text-[11px] leading-relaxed text-white">
            REVD<span className="text-emerald-400">STORE</span>
          </a>
          <p className="mt-2 font-mono text-[11px] text-zinc-500">
            © {new Date().getFullYear()} Revaldi. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/Dropking1122"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-400 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
          >
            <FaGithub size={16} />
          </a>
          <a
            href="https://instagram.com/revdstore.app"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-400 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
          >
            <FaInstagram size={16} />
          </a>
          <a
            href="https://t.me/ValltzID"
            target="_blank"
            rel="noreferrer"
            aria-label="Telegram"
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-400 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
          >
            <FaTelegram size={16} />
          </a>
          <a
            href="https://wa.me/6288214672165"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-400 transition hover:-translate-y-0.5 hover:border-emerald-400/60 hover:text-emerald-300"
          >
            <FaWhatsapp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
