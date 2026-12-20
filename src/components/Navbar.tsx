import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  lang: 'en' | 'ar';
  onToggleLang: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang }) => {
  const isAr = lang === 'ar';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { href: '#manifesto', en: 'Story', ar: 'قصتنا' },
    { href: '#menu', en: 'Menu', ar: 'المنيو' },
    { href: '#bakery', en: 'Bakery', ar: 'المخبز' },
    { href: '#visit', en: 'Location', ar: 'الموقع' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b transition-colors duration-200 ${
        scrolled
          ? 'border-[#190E08]/14 bg-[#F7F3EC]/95 backdrop-blur-sm'
          : 'border-[#190E08]/10 bg-[#F7F3EC]/88 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1320px] items-center justify-between px-6 lg:px-12">
        {/* Authentic LATTE™ Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-4 focus:outline-none"
          aria-label="LATTE™ Karbala"
        >
          <img
            src="/assets/logo-dark.png"
            alt="LATTE™"
            className="h-6 w-auto object-contain sm:h-7"
          />
          <span className="font-mono-meta hidden border-s border-[#190E08]/18 ps-4 text-[11px] text-[#5A4537] lg:inline-block">
            {isAr ? 'فندق فطرس — كربلاء' : 'HOTEL FOTROS — KARBALA'}
          </span>
        </a>

        {/* Clean Navigation Links */}
        <nav className="hidden items-center gap-9 md:flex" aria-label="Primary">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13px] font-medium text-[#190E08]/75 transition-colors hover:text-[#190E08]"
            >
              {isAr ? item.ar : item.en}
            </a>
          ))}
        </nav>

        {/* Quiet Language Toggle Only — No Ordering UI */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onToggleLang}
            className="border border-[#190E08]/20 bg-white/70 px-3.5 py-1.5 text-xs font-medium text-[#190E08] transition-colors hover:border-[#190E08] hover:bg-[#190E08] hover:text-[#F7F3EC]"
          >
            {isAr ? 'English' : 'عربي'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-8 w-8 items-center justify-center text-[#190E08] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[#190E08]/12 bg-[#F7F3EC] px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3">
            {links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="py-1 text-sm font-medium text-[#190E08]"
              >
                {isAr ? item.ar : item.en}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};
