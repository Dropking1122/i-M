import React, { useState, useEffect } from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const NAV_LINKS = [
  { name: 'Home', href: '#home', id: 'home' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Products', href: '#products', id: 'products' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let cur = 'home';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && window.scrollY >= el.offsetTop - 160) cur = link.id;
      }
      setActiveId(cur);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false);
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || menuOpen
          ? 'border-b border-white/[0.08] bg-[#09090B]/85 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          className="flex min-h-11 items-center gap-2.5 py-2 font-pixel text-[12px] leading-relaxed text-white sm:text-[13px]"
        >
          <span className="inline-block h-2.5 w-2.5 bg-emerald-400" />
          <span>
            REVD<span className="text-emerald-400">STORE</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map(({ name, href, id }) => (
            <a
              key={id}
              href={href}
              className={`relative rounded-none px-3 py-2 font-pixel text-[9px] leading-relaxed transition-colors ${
                activeId === id
                  ? 'text-emerald-400'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              {name}
              <span
                className={`absolute inset-x-2 bottom-0 h-[3px] origin-left bg-emerald-400 transition-transform duration-300 ${
                  activeId === id ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <a
            href="https://wa.me/6288214672165"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-none border-2 border-emerald-400/40 bg-emerald-500/10 px-3 py-1.5 font-pixel text-[8px] leading-relaxed text-emerald-300 shadow-[3px_3px_0_0_rgba(16,185,129,0.3)] transition hover:-translate-y-0.5 hover:border-emerald-400/70 active:translate-y-0.5"
          >
            <FaWhatsapp size={14} />
            Chat WA
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-none border-2 border-white/15 bg-[#0d1210] text-zinc-200 transition active:translate-y-0.5"
        >
          <span className="relative h-3.5 w-4 flex flex-col justify-between">
            <span
              className={`block h-[1.5px] w-full bg-current transition-transform duration-200 ${
                menuOpen ? 'translate-y-[6px] rotate-45' : ''
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-current transition-opacity duration-150 ${
                menuOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-[1.5px] w-full bg-current transition-transform duration-200 ${
                menuOpen ? '-translate-y-[6px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* Mobile menu drawer */}
      {menuOpen && (
        <div className="md:hidden border-t-2 border-white/[0.1] bg-[#09090B]/95 px-4 pb-5 pt-3">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map(({ name, href, id }, idx) => (
              <a
                key={id}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={`flex min-h-[44px] items-center justify-between rounded-none px-3 font-pixel text-[9px] leading-relaxed transition-colors ${
                  activeId === id
                    ? 'border-l-[3px] border-emerald-400 bg-emerald-500/10 text-emerald-300'
                    : 'text-zinc-400 active:text-white'
                }`}
              >
                <span>{name}</span>
                <span className="font-pixel text-[8px] text-zinc-600">0{idx + 1}</span>
              </a>
            ))}
          </nav>
          <a
            href="https://wa.me/6288214672165"
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-none border-2 border-white bg-white font-pixel text-[9px] leading-relaxed text-zinc-950 shadow-[4px_4px_0_0_#10b981] active:translate-y-0.5"
          >
            <FaWhatsapp size={16} />
            Hubungi via WhatsApp
          </a>
        </div>
      )}
    </header>
  );
}
