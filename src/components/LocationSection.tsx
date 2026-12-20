import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

interface LocationSectionProps {
  lang: 'en' | 'ar';
}

/**
 * Opaque Dark-Roast Footer (z-20)
 * Completely hides the background rolling cinnamon roll while in the brown section.
 */
export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [copied, setCopied] = useState(false);

  const addressText = 'Hotel Fotros – Karbala, بين فلكة التربية والمركزية';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(addressText);
    } catch {
      // Clipboard fallback ignored
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer
      id="visit"
      className="relative z-20 scroll-mt-[64px] bg-[#160B05] text-[#F7F3EC]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-18 lg:px-12 lg:py-22">
        <div className="mb-12 flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F3EC]/14 pb-4 text-[11px] text-[#C8B29C]">
          <span className="font-mono-meta">
            {isAr ? '04 — موقعنا في كربلاء' : '04 — VISIT LATTE'}
          </span>
          <span className="font-mono-meta">32.6160° N, 44.0249° E</span>
        </div>

        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden border border-[#F7F3EC]/14 bg-[#221108]">
              <img
                src="/assets/photos/latte-wave-art.jpg"
                alt="LATTE iced coffee swirl wave artwork"
                loading="lazy"
                className="aspect-square w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <img
              src="/assets/logo-light.png"
              alt="LATTE™"
              className="mb-6 h-9 w-auto"
            />

            <h2
              className={`text-[#F7F3EC] ${
                isAr
                  ? 'font-arabic text-3xl font-semibold sm:text-5xl'
                  : 'font-serif-editorial text-4xl font-normal tracking-[-0.015em] sm:text-5xl lg:text-6xl'
              }`}
            >
              Hotel Fotros – Karbala
            </h2>

            <p className="font-arabic mt-3 text-2xl font-medium text-[#DFAA6B] sm:text-3xl">
              بين فلكة التربية والمركزية
            </p>

            <div className="mt-9 grid gap-6 border-y border-[#F7F3EC]/14 py-6 sm:grid-cols-3">
              <div>
                <span className="font-mono-meta block text-[10px] text-[#C8B29C]/75">
                  {isAr ? 'الموقع' : 'LANDMARK'}
                </span>
                <p className="mt-1.5 text-sm text-[#F7F3EC]">
                  {isAr
                    ? 'فندق فطرس، بين فلكة التربية والمركزية'
                    : 'Between Al-Tarbiya Roundabout & Al-Markaziya'}
                </p>
              </div>
              <div>
                <span className="font-mono-meta block text-[10px] text-[#C8B29C]/75">
                  {isAr ? 'أوقات العمل' : 'HOURS'}
                </span>
                <p className="mt-1.5 text-sm text-[#F7F3EC]">
                  {isAr ? 'يومياً · 8:00 ص – 12:00 ص' : 'Daily · 08:00 AM – 12:00 AM'}
                </p>
              </div>
              <div>
                <span className="font-mono-meta block text-[10px] text-[#C8B29C]/75">
                  {isAr ? 'العملة' : 'CURRENCY'}
                </span>
                <p className="mt-1.5 text-sm text-[#F7F3EC]">
                  {isAr ? 'دينار عراقي (د.ع)' : 'Iraqi Dinar (IQD)'}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Hotel+Fotros+Karbala+Iraq"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[#F7F3EC] px-5 py-3 text-xs font-medium text-[#160B05] transition-colors hover:bg-[#DFAA6B]"
              >
                <span>{isAr ? 'فتح الموقع في خرائط Google' : 'Open in Google Maps'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.7} />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 border border-[#F7F3EC]/24 px-4 py-3 text-xs font-medium text-[#F7F3EC] transition-colors hover:border-[#F7F3EC]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#DFAA6B]" />
                    <span>{isAr ? 'تم نسخ العنوان' : 'Copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                    <span>{isAr ? 'نسخ العنوان' : 'Copy address'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#F7F3EC]/12 pt-6 text-xs text-[#C8B29C]/70 sm:flex-row sm:items-center">
          <span className="font-mono-meta">LATTE™ — RIDE THE WAVE</span>
          <span>
            {isAr
              ? 'فندق فطرس · كربلاء، العراق'
              : 'Hotel Fotros · Karbala, Iraq'}
          </span>
        </div>
      </div>
    </footer>
  );
};
