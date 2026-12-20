import React from 'react';

interface ManifestoSectionProps {
  lang: 'en' | 'ar';
}

/**
 * Opaque Dark-Roast Manifesto Spread (z-20)
 * Completely masks the background rolling cinnamon roll while in the brown section.
 */
export const ManifestoSection: React.FC<ManifestoSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';

  return (
    <section
      id="manifesto"
      className="relative z-20 scroll-mt-[64px] border-b border-[#F7F3EC]/12 bg-[#160B05] text-[#F7F3EC]"
    >
      <div className="mx-auto max-w-[1320px] px-6 py-16 lg:px-12 lg:py-22">
        {/* Top Architectural Rule */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#F7F3EC]/14 pb-4 text-[11px] text-[#C8B29C]">
          <span className="font-mono-meta">
            {isAr ? '01 — رسالتنا في العراق' : '01 — MANIFESTO'}
          </span>
          <span className="font-mono-meta">
            {isAr ? 'اركب الموجة وكون جزء من التغيير' : 'CATCH THE WAVE · BE PART OF THE CHANGE'}
          </span>
        </div>

        {/* Main Spread */}
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2
              className={`text-[#F7F3EC] ${
                isAr
                  ? 'font-arabic text-3xl font-semibold leading-[1.35] sm:text-5xl'
                  : 'font-serif-editorial text-4xl font-normal leading-[1.08] tracking-[-0.015em] sm:text-5xl lg:text-[54px]'
              }`}
            >
              {isAr ? (
                <>
                  احنا مو بس كوفي عادي.
                  <br />
                  إحنا جايين نغيّر نظرتك للقهوة.
                </>
              ) : (
                <>
                  We’re not just any coffee shop. We’re here to change how you see coffee.
                </>
              )}
            </h2>

            <div className="mt-8 grid gap-7 border-t border-[#F7F3EC]/14 pt-7 sm:grid-cols-2">
              <div className="space-y-2.5">
                <p className="text-sm font-medium text-[#DFAA6B]">
                  {isAr
                    ? 'مو دايماً كلشي تعودنا عليه يكون صحيح'
                    : 'Not everything we’ve been used to is actually right'}
                </p>
                <p className="text-sm leading-[1.75] text-[#D8C7B4]/82">
                  {isAr
                    ? 'نصحّح الأخطاء، نرتقي بالتفاصيل، ونخلي تجربة القهوة بالعراق بمستوى ثاني... خطوة خطوة وهنا تبدأ الحكاية.'
                    : 'We fix the mistakes, level up the details, and take the coffee experience in Iraq to the next level — step by step. This is where the story begins.'}
                </p>
              </div>

              <div className="space-y-2.5">
                <p className="text-sm font-medium text-[#DFAA6B]">
                  {isAr
                    ? 'من أول رشفة... تاخذك لمكان ثاني'
                    : 'From the very first sip, it takes you somewhere else'}
                </p>
                <p className="text-sm leading-[1.75] text-[#D8C7B4]/82">
                  {isAr
                    ? 'في LATTE القهوة مو بس مشروب، القهوة تجربة متكاملة من قوام الحليب المخملي وتوازن الإسبريسو حتى رائحة الدارسين الطازج.'
                    : 'At LATTE, coffee is an experience shaped by honest roasting, velvety milk texture, and recipes tuned to Karbala’s late evenings and bright mornings.'}
                </p>
              </div>
            </div>

            {/* Real Editorial Photography Diptych */}
            <div className="mt-9 grid grid-cols-2 gap-4">
              <figure>
                <div className="aspect-[16/10] overflow-hidden bg-[#241309]">
                  <img
                    src="/assets/photos/editorial-portafilters.jpg"
                    alt={isAr ? 'تحضير القهوة المختصة' : 'Specialty beans, fresh grind, and latte art'}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="font-mono-meta mt-2 text-[10px] text-[#C8B29C]/75">
                  {isAr ? '01 / الحبة والطحنة والرغوة' : 'FIG. 02 — BEAN, GRIND, MICRO-FOAM'}
                </figcaption>
              </figure>

              <figure>
                <div className="aspect-[16/10] overflow-hidden bg-[#241309]">
                  <img
                    src="/assets/photos/editorial-cheers.jpg"
                    alt={isAr ? 'تجربة القهوة المشتركة' : 'Shared specialty coffee ritual'}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="font-mono-meta mt-2 text-[10px] text-[#C8B29C]/75">
                  {isAr ? '02 / القهوة تجربة' : 'FIG. 03 — SHARED AT THE TABLE'}
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Right: Real Cropped Espresso Centerpiece */}
          <div className="flex flex-col items-center justify-center lg:col-span-5 lg:pt-4">
            <div className="relative flex h-[290px] w-[290px] items-center justify-center sm:h-[350px] sm:w-[350px]">
              <div className="pointer-events-none absolute inset-3 rounded-full border border-[#F7F3EC]/12" />

              <svg
                viewBox="0 0 360 360"
                className="animate-slow-orbit pointer-events-none absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="latteOrbitText"
                    d="M 180, 180 m -148, 0 a 148,148 0 1,1 296,0 a 148,148 0 1,1 -296,0"
                  />
                </defs>
                <text
                  fill="#D8C7B4"
                  fillOpacity="0.72"
                  fontSize="11.5"
                  fontWeight="500"
                  letterSpacing="2.8"
                >
                  <textPath href="#latteOrbitText" startOffset="0%">
                    AT LATTE, COFFEE ISN’T JUST A DRINK · IT’S AN EXPERIENCE · RIDE THE WAVE · KARBALA ·{' '}
                  </textPath>
                </text>
              </svg>

              <div className="h-48 w-48 overflow-hidden rounded-full border border-[#DFAA6B]/30 sm:h-60 sm:w-60">
                <img
                  src="/assets/topdown-espresso.png"
                  alt="LATTE specialty espresso crema"
                  className="h-full w-full scale-105 object-cover"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col items-center gap-2.5 text-center">
              <img
                src="/assets/logo-light.png"
                alt="LATTE™"
                className="h-6 w-auto opacity-90"
              />
              <p className="font-arabic text-sm text-[#DFAA6B]">
                اركب الموجة... وكون جزء من التغيير
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
