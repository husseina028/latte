import React, { useState } from 'react';
import { formatIQD, MENU_ITEMS } from '../data/menu';

interface BakeryPairingSectionProps {
  lang: 'en' | 'ar';
}

interface Pairing {
  id: string;
  drinkId: string;
  bakeryId: string;
  shortEn: string;
  shortAr: string;
  titleEn: string;
  titleAr: string;
  noteEn: string;
  noteAr: string;
}

const PAIRINGS: Pairing[] = [
  {
    id: 'roll-wave',
    drinkId: 'classic-wave',
    bakeryId: 'cinnamon-roll',
    shortEn: 'Cinnamon Roll',
    shortAr: 'سينامون رول',
    titleEn: 'Classic Wave + Warm Cinnamon Roll',
    titleAr: 'كلاسيك ويف + سينامون رول طازج',
    noteEn:
      'Chilled velvety milk and bright specialty espresso balance the warm Ceylon cinnamon spiral and vanilla cream-cheese glaze.',
    noteAr:
      'برودة الحليب المخملي وإسبريسو LATTE يوازنان دفء الدارسين وصوص الجبن الكريمي مع الفانيلا.',
  },
  {
    id: 'tiramisu-double',
    drinkId: 'double-shot',
    bakeryId: 'tiramisu',
    shortEn: 'Tiramisu',
    shortAr: 'تراميسو',
    titleEn: 'Double Shot + House Tiramisu',
    titleAr: 'دبل شوت إسبريسو + تراميسو',
    noteEn:
      'Two concentrated shots with sparkling water beside mascarpone cream and espresso-soaked ladyfingers.',
    noteAr:
      'جرعتان من الإسبريسو المركز بجانب طبقات الماسكربوني وبسكويت ليدي فينجر المغمس بالإسبريسو.',
  },
  {
    id: 'brownie-cortado',
    drinkId: 'cortado',
    bakeryId: 'brownie',
    shortEn: 'Brownie',
    shortAr: 'براونيز',
    titleEn: 'Cortado + Triple-Chocolate Brownie',
    titleAr: 'كورتادو + براونيز الشوكولاتة',
    noteEn:
      'Equal-part espresso and textured milk cut cleanly through three couverture chocolates and flaky sea salt.',
    noteAr:
      'توازن الكورتادو بين القوة والنعومة يبرز عمق ثلاث أنواع شوكولاتة ولمسة الملح في البراونيز.',
  },
  {
    id: 'cookie-latte',
    drinkId: 'classic-latte',
    bakeryId: 'cookies',
    shortEn: 'Cookies',
    shortAr: 'كوكيز',
    titleEn: 'Signature Latte + Belgian Chunk Cookie',
    titleAr: 'لاتيه كلاسيك + كوكيز بلجيكي',
    noteEn:
      'Our house ribbed-mug latte paired with a soft-centered cookie packed with melting Belgian chocolate.',
    noteAr:
      'كوب اللاتيه الدافئ مع كوكيز القطع البلجيكية الذائبة لكل لحظة مسائية هادئة.',
  },
];

/**
 * Pure Display Bakery & Recommended Bar Pairings (z-10, light transparent band
 * so the background rolling cinnamon roll remains softly visible behind margins).
 */
export const BakeryPairingSection: React.FC<BakeryPairingSectionProps> = ({ lang }) => {
  const isAr = lang === 'ar';
  const [activeIndex, setActiveIndex] = useState(0);

  const pairing = PAIRINGS[activeIndex];
  const drink = MENU_ITEMS.find((m) => m.id === pairing.drinkId)!;
  const bake = MENU_ITEMS.find((m) => m.id === pairing.bakeryId)!;
  const total = drink.price + bake.price;

  return (
    <section
      id="bakery"
      className="relative z-10 scroll-mt-[64px] border-b border-[#190E08]/14 bg-[#EDE5D8]/55 py-16 lg:py-22"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#190E08]/16 pb-5">
          <div>
            <span className="font-mono-meta block text-[11px] text-[#5A4537]">
              {isAr ? '03 — المخبز وثنائيات الباريستا' : '03 — DAILY BAKERY & BAR PAIRINGS'}
            </span>
            <h2
              className={`mt-2 text-[#190E08] ${
                isAr
                  ? 'font-arabic text-3xl font-semibold sm:text-5xl'
                  : 'font-serif-editorial text-4xl font-normal tracking-[-0.015em] sm:text-5xl'
              }`}
            >
              {isAr ? 'مخبوزة طازجة لترافق كوبك' : 'Warm from the oven, paired by the bar'}
            </h2>
          </div>

          <span className="font-mono-meta text-xs text-[#5A4537]">
            {isAr ? 'مختارات يُنصح بها في الكافيه' : 'BARISTA RECOMMENDATIONS'}
          </span>
        </div>

        <div className="grid border border-[#190E08]/14 bg-white/95 lg:grid-cols-12">
          {/* Left: Real Editorial Fresh Cinnamon Roll Tray Photograph */}
          <div className="relative flex flex-col justify-between border-b border-[#190E08]/14 lg:col-span-5 lg:border-b-0 lg:border-e">
            <div className="relative h-72 w-full overflow-hidden lg:h-full lg:min-h-[410px]">
              <img
                src="/assets/photos/editorial-buns-tray.jpg"
                alt={isAr ? 'صينية سينامون رول طازجة' : 'Freshly glazed cinnamon rolls tray'}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#190E08]/75 to-transparent" />
              <div className="absolute inset-x-5 bottom-5 text-[#F7F3EC]">
                <span className="font-mono-meta block text-[10px] text-[#DFAA6B]">
                  {isAr ? 'المخبز اليومي · كربلاء' : 'HOUSE BAKERY · SMALL BATCHES'}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[#F7F3EC]/85">
                  {isAr
                    ? 'عجينة طازجة بالدارسين والسكر البني، مغطاة بصوص الجبن الكريمي مع مركز الفانيلا.'
                    : 'Freshly rolled dough with Ceylon cinnamon, brown sugar, and vanilla cream-cheese glaze.'}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Pure Tasting Pairing Showcase */}
          <div className="flex flex-col justify-between bg-[#FCFBF8] p-6 sm:p-9 lg:col-span-7">
            <div className="grid grid-cols-2 gap-2 border-b border-[#190E08]/12 pb-5 sm:grid-cols-4">
              {PAIRINGS.map((p, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`border px-3 py-2.5 text-start text-xs transition-colors ${
                      active
                        ? 'border-[#190E08] bg-[#190E08] text-[#F7F3EC]'
                        : 'border-[#190E08]/14 bg-white text-[#190E08] hover:border-[#190E08]/45'
                    }`}
                  >
                    <span className="font-mono-meta block text-[10px] opacity-65">
                      0{idx + 1}
                    </span>
                    <span className="mt-0.5 block truncate font-medium">
                      {isAr ? p.shortAr : p.shortEn}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="my-6 grid grid-cols-2 gap-4">
              <div className="flex flex-col items-center border border-[#190E08]/10 bg-white p-5">
                <div className="flex h-36 items-center justify-center">
                  <img
                    src={drink.image}
                    alt={isAr ? drink.nameAr : drink.nameEn}
                    className="max-h-32 w-auto object-contain"
                  />
                </div>
                <div className="mt-3 flex w-full items-baseline justify-between border-t border-[#190E08]/10 pt-2.5 text-xs">
                  <span className="font-medium text-[#190E08]">
                    {isAr ? drink.nameAr : drink.nameEn}
                  </span>
                  <span className="tabular-price text-[#5C2F0E]">
                    {formatIQD(drink.price, lang)}
                  </span>
                </div>
              </div>

              <div className="flex flex-col items-center border border-[#190E08]/10 bg-white p-5">
                <div className="flex h-36 items-center justify-center">
                  <img
                    src={bake.image}
                    alt={isAr ? bake.nameAr : bake.nameEn}
                    className="max-h-32 w-auto object-contain"
                  />
                </div>
                <div className="mt-3 flex w-full items-baseline justify-between border-t border-[#190E08]/10 pt-2.5 text-xs">
                  <span className="font-medium text-[#190E08]">
                    {isAr ? bake.nameAr : bake.nameEn}
                  </span>
                  <span className="tabular-price text-[#5C2F0E]">
                    {formatIQD(bake.price, lang)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-4 border-t border-[#190E08]/12 pt-5 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-md">
                <h3 className="text-lg font-semibold text-[#190E08]">
                  {isAr ? pairing.titleAr : pairing.titleEn}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A4537]">
                  {isAr ? pairing.noteAr : pairing.noteEn}
                </p>
              </div>

              <div className="shrink-0 text-end">
                <span className="font-mono-meta block text-[10px] text-[#5A4537]">
                  {isAr ? 'مجموع الثنائي' : 'PAIRING TOTAL'}
                </span>
                <span className="tabular-price mt-0.5 block text-lg font-semibold text-[#190E08]">
                  {formatIQD(total, lang)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
