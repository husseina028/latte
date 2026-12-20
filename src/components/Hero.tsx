import React from 'react';
import { ArrowDownRight } from 'lucide-react';

interface HeroProps {
  lang: 'en' | 'ar';
}

export const Hero: React.FC<HeroProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="top"
      className="relative z-10 border-b border-[#190E08]/14 bg-transparent pt-[64px]"
    >
      <div className="mx-auto grid min-h-[calc(100vh-64px)] max-w-[1320px] lg:grid-cols-12">
        {/* Start Column: Transparent over the warm cream canvas so the real cinnamon roll spins cleanly BEHIND the text */}
        <div className="relative z-10 flex flex-col justify-between bg-transparent px-6 py-10 lg:col-span-6 lg:border-e lg:border-[#190E08]/14 lg:px-12 lg:py-14">
          {/* Top Metadata Index */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#190E08]/12 pb-4 text-[11px] text-[#5A4537]">
            <span className="font-mono-meta">
              {isAr ? 'كربلاء · العراق' : 'KARBALA, IRAQ · 32.616° N'}
            </span>
            <span className="font-mono-meta">
              {isAr ? 'فندق فطرس · 8:00 ص – 12:00 ص' : 'HOTEL FOTROS · DAILY 08:00–00:00'}
            </span>
          </div>

          {/* Centerpiece Authentic LATTE™ Wordmark & Editorial Statement */}
          <div className="my-10 lg:my-0">
            <img
              src="/assets/logo-dark.png"
              alt="LATTE™"
              className="mb-7 h-12 w-auto object-contain sm:h-16"
            />

            <h1
              className={`text-[#190E08] ${
                isAr
                  ? 'font-arabic text-4xl font-semibold leading-[1.28] sm:text-5xl lg:text-[54px]'
                  : 'font-serif-editorial text-5xl font-medium leading-[1.02] tracking-[-0.02em] sm:text-6xl lg:text-[72px]'
              }`}
            >
              {isAr ? (
                <>
                  القهوة مو بس مشروب.
                  <br />
                  اركب الموجة.
                </>
              ) : (
                <>
                  Coffee isn’t just a drink.
                  <br />
                  Ride the wave.
                </>
              )}
            </h1>

            <p
              className={`mt-5 max-w-md text-[#3B281D] ${
                isAr ? 'text-base leading-[1.85]' : 'text-[15px] leading-[1.7]'
              }`}
            >
              {isAr
                ? 'في فندق فطرس بقلب كربلاء، نعيد تقديم القهوة المختصة بهدوء ودقة — من موجات اللاتيه الباردة ومشروبات الفواكه إلى السينامون رول المخبوزة طازجة يومياً.'
                : 'Inside Hotel Fotros in Karbala, we pour dialed specialty espresso, cold signature waves, botanical refreshers, and bake cream-cheese cinnamon rolls warm each morning.'}
            </p>

            {/* Menu & Location Anchors Only */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#menu"
                className="inline-flex items-center gap-3 bg-[#190E08] px-6 py-3.5 text-xs font-medium text-[#F7F3EC] transition-colors hover:bg-[#5C2F0E]"
              >
                <span>{isAr ? 'تصفّح القائمة الكاملة' : 'View the menu'}</span>
                <ArrowDownRight className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>

              <a
                href="#visit"
                className="border-b border-[#190E08]/45 pb-1 text-xs font-medium text-[#190E08] transition-colors hover:border-[#190E08]"
              >
                {isAr ? 'موقعنا في فندق فطرس' : 'Hotel Fotros directions'}
              </a>
            </div>
          </div>

          {/* Bottom Index Ledger */}
          <div className="grid grid-cols-3 gap-4 border-t border-[#190E08]/12 pt-5 text-xs">
            <div>
              <span className="font-mono-meta block text-[11px] text-[#5A4537]">
                {isAr ? 'القائمة' : 'MENU INDEX'}
              </span>
              <span className="mt-1 block font-medium text-[#190E08]">
                {isAr ? '49 صنفاً' : '49 Creations'}
              </span>
            </div>
            <div>
              <span className="font-mono-meta block text-[11px] text-[#5A4537]">
                {isAr ? 'كلاسيك ويف' : 'CLASSIC WAVE'}
              </span>
              <span className="tabular-price mt-1 block font-medium text-[#190E08]">
                {isAr ? '5,000 د.ع' : '5,000 IQD'}
              </span>
            </div>
            <div>
              <span className="font-mono-meta block text-[11px] text-[#5A4537]">
                {isAr ? 'سينامون رول' : 'CINNAMON ROLL'}
              </span>
              <span className="tabular-price mt-1 block font-medium text-[#190E08]">
                {isAr ? '5,000 د.ع' : '5,000 IQD'}
              </span>
            </div>
          </div>
        </div>

        {/* End Column: Opaque Full-Bleed Real Editorial Iced Coffee Photograph (sits at z-20) */}
        <div className="relative z-20 flex flex-col justify-between bg-[#190E08] lg:col-span-6">
          <div className="relative h-[440px] w-full flex-1 overflow-hidden lg:h-auto">
            <img
              src="/assets/photos/hero-iced-pour.jpg"
              alt={
                isAr
                  ? 'موجة قهوة مثلجة وحليب مخملي في LATTE'
                  : 'Real specialty iced latte swirl photograph'
              }
              className="h-full w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#190E08]/75 to-transparent" />

            <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-[#F7F3EC]">
              <div>
                <span className="font-mono-meta block text-[10px] text-[#DFAA6B]">
                  {isAr ? 'لوحة 01 · كربلاء' : 'FIG. 01 — RIDE THE WAVE'}
                </span>
                <p className="mt-1 text-xs text-[#F7F3EC]/85">
                  {isAr
                    ? 'إسبريسو غني ينساب داخل حليب بارد وثلج لموجة ناعمة'
                    : 'Rich espresso cascading over cold milk & crystal ice'}
                </p>
              </div>
              <span className="font-mono-meta hidden shrink-0 border border-[#F7F3EC]/30 px-2.5 py-1 text-[10px] text-[#F7F3EC] sm:inline-block">
                {isAr ? 'مرّر للأسفل ↓' : 'SCROLL ↓'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
