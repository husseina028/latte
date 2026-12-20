import React, { useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  formatIQD,
  formatItemPrice,
  MENU_ITEMS,
  MenuItem,
} from '../data/menu';

interface MenuSectionProps {
  lang: 'en' | 'ar';
  onSelectItem: (item: MenuItem) => void;
}

type NonAllCategory = Exclude<CategoryId, 'all'>;

const LEDGER_CATEGORIES: Record<string, { heroId: string; index: string }> = {
  waves: { heroId: 'classic-wave', index: '01' },
  lattes: { heroId: 'classic-latte', index: '02' },
  frappuccino: { heroId: 'chocolate-frappuccino', index: '03' },
};

const PHOTO_GRID_ORDER: { id: NonAllCategory; index: string }[] = [
  { id: 'espresso', index: '04' },
  { id: 'layered', index: '05' },
  { id: 'cold-signatures', index: '06' },
  { id: 'mojitos', index: '07' },
  { id: 'teas', index: '08' },
  { id: 'bakery', index: '09' },
];

/**
 * Pure Display Editorial Menu (z-10, transparent paper canvas so the slow-spinning
 * cinnamon roll rolls subtly in the background behind headers, margins, and edges).
 * Zero ordering UI — real IQD pricing written clearly on every single item.
 */
export const MenuSection: React.FC<MenuSectionProps> = ({ lang, onSelectItem }) => {
  const isAr = lang === 'ar';
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryId>('all');
  const [query, setQuery] = useState('');

  const handleCategoryChange = (catId: CategoryId) => {
    setActiveCategory(catId);
    if (sectionRef.current) {
      const top = sectionRef.current.getBoundingClientRect().top + window.scrollY - 72;
      if (window.scrollY > top + 60) {
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  const normalizedQuery = query.trim().toLowerCase();

  const matchesSearch = (item: MenuItem) => {
    if (!normalizedQuery) return true;
    return (
      item.nameEn.toLowerCase().includes(normalizedQuery) ||
      item.nameAr.includes(normalizedQuery) ||
      item.descEn.toLowerCase().includes(normalizedQuery) ||
      item.descAr.includes(normalizedQuery)
    );
  };

  const orderedCategoriesToRender = useMemo(() => {
    const allOrder: NonAllCategory[] = [
      'waves',
      'lattes',
      'frappuccino',
      'espresso',
      'layered',
      'cold-signatures',
      'mojitos',
      'teas',
      'bakery',
    ];
    const base =
      activeCategory === 'all' ? allOrder : [activeCategory as NonAllCategory];

    return base
      .map((catId) => {
        const meta = CATEGORIES.find((c) => c.id === catId)!;
        const items = MENU_ITEMS.filter(
          (i) => i.category === catId && matchesSearch(i)
        );
        return { catId, meta, items };
      })
      .filter((group) => group.items.length > 0);
  }, [activeCategory, normalizedQuery]);

  const getIndexLabel = (catId: NonAllCategory) => {
    if (LEDGER_CATEGORIES[catId]) return LEDGER_CATEGORIES[catId].index;
    return PHOTO_GRID_ORDER.find((g) => g.id === catId)?.index ?? '00';
  };

  return (
    <section
      ref={sectionRef}
      id="menu"
      className="relative z-10 scroll-mt-[64px] border-b border-[#190E08]/14 bg-transparent py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1320px] px-6 lg:px-12">
        {/* Top Editorial Masthead */}
        <div className="flex flex-col gap-5 border-b border-[#190E08]/14 pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <span className="font-mono-meta block text-[11px] text-[#5A4537]">
              {isAr ? '02 — القائمة الكاملة · دينار عراقي' : '02 — THE MENU · IRAQI DINAR (IQD)'}
            </span>
            <h2
              className={`mt-2 text-[#190E08] ${
                isAr
                  ? 'font-arabic text-3xl font-semibold sm:text-5xl'
                  : 'font-serif-editorial text-4xl font-normal tracking-[-0.015em] sm:text-5xl lg:text-6xl'
              }`}
            >
              {isAr ? 'قائمة المقهى والمخبز' : 'Coffee, Cold Waves & Bakery'}
            </h2>
          </div>

          <div className="relative w-full max-w-xs border-b border-[#190E08]/25 focus-within:border-[#190E08]">
            <Search
              className="pointer-events-none absolute start-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A4537]"
              strokeWidth={1.5}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في القائمة' : 'Search drinks or bakery'}
              className="w-full bg-transparent py-2 pe-7 ps-7 text-sm text-[#190E08] placeholder:text-[#5A4537]/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute end-0 top-1/2 -translate-y-1/2 text-[#5A4537] hover:text-[#190E08]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Sticky Minimal Text Category Navigation */}
        <div className="sticky top-[64px] z-20 -mx-6 mb-10 border-b border-[#190E08]/12 bg-[#F7F3EC]/92 px-6 backdrop-blur-sm lg:-mx-12 lg:px-12">
          <div className="no-scrollbar flex items-center gap-x-6 gap-y-1 overflow-x-auto py-3 lg:flex-wrap lg:overflow-visible">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative shrink-0 py-1 text-xs font-medium transition-colors sm:text-[13px] ${
                    active
                      ? 'text-[#190E08]'
                      : 'text-[#5A4537]/75 hover:text-[#190E08]'
                  }`}
                >
                  <span>{isAr ? cat.ar : cat.en}</span>
                  {active && (
                    <span className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#190E08]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Render Categories */}
        {orderedCategoriesToRender.length === 0 ? (
          <div className="border border-[#190E08]/14 bg-white/90 p-12 text-center">
            <p className="text-sm text-[#5A4537]">
              {isAr
                ? 'لا توجد أصناف مطابقة للبحث.'
                : 'No items match your search. Clear the filter to view the full menu.'}
            </p>
          </div>
        ) : (
          <div className="space-y-14">
            {orderedCategoriesToRender.map(({ catId, meta, items }) => {
              const ledgerSpec = LEDGER_CATEGORIES[catId];
              const idxCode = getIndexLabel(catId);

              // ============================================================
              // FORMAT A: Editorial Spotlight Photo + Clean Price Ledger
              // ============================================================
              if (ledgerSpec) {
                const heroItem =
                  items.find((i) => i.id === ledgerSpec.heroId) || items[0];

                return (
                  <div key={catId} className="space-y-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#190E08]/18 pb-2.5">
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono-meta text-xs text-[#A66B32]">
                          {idxCode}
                        </span>
                        <h3
                          className={`text-[#190E08] ${
                            isAr
                              ? 'font-arabic text-2xl font-semibold sm:text-3xl'
                              : 'font-serif-editorial text-3xl font-medium sm:text-4xl'
                          }`}
                        >
                          {isAr ? meta.ar : meta.en}
                        </h3>
                      </div>
                      <p className="text-xs text-[#5A4537]">
                        {isAr ? meta.subtitleAr : meta.subtitleEn}
                      </p>
                    </div>

                    <div className="grid border border-[#190E08]/14 bg-white/92 backdrop-blur-[1px] lg:grid-cols-12">
                      {/* Pure-White Studio Hero Plate */}
                      <div
                        onClick={() => onSelectItem(heroItem)}
                        className="group flex cursor-pointer flex-col justify-between border-b border-[#190E08]/12 bg-white p-7 lg:col-span-5 lg:border-b-0 lg:border-e"
                      >
                        <div className="flex items-center justify-between text-[11px] text-[#5A4537]">
                          <span className="font-mono-meta">
                            {isAr ? 'الصنف الأساسي' : 'SIGNATURE PLATE'}
                          </span>
                          <span className="tabular-price font-medium text-[#190E08]">
                            {formatItemPrice(heroItem, lang)}
                          </span>
                        </div>

                        <div className="my-5 flex h-64 items-center justify-center">
                          <img
                            src={heroItem.image}
                            alt={isAr ? heroItem.nameAr : heroItem.nameEn}
                            loading="lazy"
                            className="max-h-60 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                        </div>

                        <div>
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="text-lg font-semibold text-[#190E08]">
                              {isAr ? heroItem.nameAr : heroItem.nameEn}
                            </h4>
                            <span className="text-xs text-[#5A4537]">
                              {isAr ? heroItem.nameEn : heroItem.nameAr}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-[#5A4537]">
                            {isAr ? heroItem.descAr : heroItem.descEn}
                          </p>
                        </div>
                      </div>

                      {/* Pure Price Ledger — No Ordering Buttons */}
                      <div className="divide-y divide-[#190E08]/10 bg-[#FCFBF8]/78 lg:col-span-7">
                        {items.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => onSelectItem(item)}
                            className="flex cursor-pointer flex-col gap-2 px-6 py-4 transition-colors hover:bg-[#F7F3EC]/85 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                                <h4 className="text-sm font-semibold text-[#190E08]">
                                  {isAr ? item.nameAr : item.nameEn}
                                </h4>
                                <span className="text-xs text-[#5A4537]/75">
                                  {isAr ? item.nameEn : item.nameAr}
                                </span>
                              </div>
                              <p className="mt-1 text-xs leading-relaxed text-[#5A4537]/85">
                                {isAr ? item.descAr : item.descEn}
                              </p>
                            </div>

                            {/* Clean Tabular Real IQD Price */}
                            <div className="shrink-0 text-end">
                              {item.priceLarge ? (
                                <div className="flex items-center gap-3 text-xs">
                                  <div>
                                    <span className="block text-[10px] text-[#5A4537]/70">
                                      {isAr ? 'عادي' : 'Regular'}
                                    </span>
                                    <span className="tabular-price font-semibold text-[#190E08]">
                                      {formatIQD(item.price, lang)}
                                    </span>
                                  </div>
                                  <span className="h-6 w-px bg-[#190E08]/14" />
                                  <div>
                                    <span className="block text-[10px] text-[#5A4537]/70">
                                      {isAr ? 'كبير' : 'Large'}
                                    </span>
                                    <span className="tabular-price font-semibold text-[#190E08]">
                                      {formatIQD(item.priceLarge, lang)}
                                    </span>
                                  </div>
                                </div>
                              ) : (
                                <span className="tabular-price text-sm font-semibold text-[#190E08]">
                                  {formatIQD(item.price, lang)}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              }

              // ============================================================
              // FORMAT B: Unique Real-Photo Architectural Specimen Grid
              // ============================================================
              return (
                <div key={catId} className="space-y-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#190E08]/18 pb-2.5">
                    <div className="flex items-baseline gap-3.5">
                      <span className="font-mono-meta text-xs text-[#A66B32]">
                        {idxCode}
                      </span>
                      <h3
                        className={`text-[#190E08] ${
                          isAr
                            ? 'font-arabic text-2xl font-semibold sm:text-3xl'
                            : 'font-serif-editorial text-3xl font-medium sm:text-4xl'
                        }`}
                      >
                        {isAr ? meta.ar : meta.en}
                      </h3>
                    </div>
                    <p className="text-xs text-[#5A4537]">
                      {isAr ? meta.subtitleAr : meta.subtitleEn}
                    </p>
                  </div>

                  <div className="grid border-s border-t border-[#190E08]/14 sm:grid-cols-2 lg:grid-cols-4">
                    {items.map((item) => (
                      <article
                        key={item.id}
                        onClick={() => onSelectItem(item)}
                        className="group flex cursor-pointer flex-col border-b border-e border-[#190E08]/14 bg-white/95 transition-colors hover:bg-white"
                      >
                        {/* Pure #FFFFFF Studio Photo Plate */}
                        <div className="flex h-44 items-center justify-center bg-white p-4">
                          <img
                            src={item.image}
                            alt={isAr ? item.nameAr : item.nameEn}
                            loading="lazy"
                            className="max-h-36 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.04]"
                          />
                        </div>

                        {/* Specimen Info & Real IQD Price */}
                        <div className="flex flex-1 flex-col border-t border-[#190E08]/10 bg-[#FCFBF8]/82 p-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <h4 className="text-[14px] font-semibold text-[#190E08]">
                              {isAr ? item.nameAr : item.nameEn}
                            </h4>
                            <span className="tabular-price shrink-0 text-xs font-semibold text-[#5C2F0E]">
                              {formatIQD(item.price, lang)}
                            </span>
                          </div>

                          <p className="mt-0.5 text-xs text-[#5A4537]/75">
                            {isAr ? item.nameEn : item.nameAr}
                          </p>

                          <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-[#5A4537]/90">
                            {isAr ? item.descAr : item.descEn}
                          </p>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
