import { useEffect, useRef } from 'react';

export default function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const bar = barRef.current;
      if (!bar) return;
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const pct = total > 0 ? (scrolled / total) * 100 : 0;
      bar.style.width = `${pct}%`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="pointer-events-none fixed left-0 right-0 top-0 z-[70] h-[2px] bg-transparent">
      <div
        ref={barRef}
        className="h-full w-0 rounded-r-full"
        style={{
          background: 'linear-gradient(90deg, rgba(16,185,129,0.35), #10b981, #34d399)',
          boxShadow: '0 0 10px rgba(16,185,129,0.5)',
          transition: 'width 0.08s linear',
        }}
      />
    </div>
  );
}
