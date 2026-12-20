import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { formatIQD, MenuItem } from '../data/menu';

interface ItemDetailModalProps {
  lang: 'en' | 'ar';
  item: MenuItem | null;
  onClose: () => void;
}

/**
 * Pure Read-Only Tasting Card Modal (no cart/ordering UI).
 */
export const ItemDetailModal: React.FC<ItemDetailModalProps> = ({
  lang,
  item,
  onClose,
}) => {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#160B05]/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden border border-[#190E08]/18 bg-[#F7F3EC] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute end-4 top-4 z-10 inline-flex h-8 w-8 items-center justify-center border border-[#190E08]/16 bg-white text-[#190E08] hover:bg-[#EDE5D8]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid sm:grid-cols-12">
          <div className="flex items-center justify-center border-b border-[#190E08]/12 bg-white p-8 sm:col-span-5 sm:border-b-0 sm:border-e">
            <img
              src={item.image}
              alt={isAr ? item.nameAr : item.nameEn}
              className="max-h-60 w-auto object-contain"
            />
          </div>

          <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-8">
            <div>
              <span className="font-mono-meta text-[11px] text-[#A66B32]">
                {isAr ? item.nameEn : item.nameAr}
              </span>
              <h3 className="mt-1 text-2xl font-semibold text-[#190E08]">
                {isAr ? item.nameAr : item.nameEn}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#473326]">
                {isAr ? item.descAr : item.descEn}
              </p>

              <p
                dir={isAr ? 'ltr' : 'rtl'}
                className="mt-3 border-t border-[#190E08]/10 pt-3 text-xs leading-relaxed text-[#5A4537]"
              >
                {isAr ? item.descEn : item.descAr}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {(isAr ? item.notesAr : item.notesEn).map((note) => (
                  <span
                    key={note}
                    className="border border-[#190E08]/12 bg-white px-2.5 py-1 text-[11px] text-[#5A4537]"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Clean Real IQD Price Footer */}
            <div className="mt-6 border-t border-[#190E08]/14 pt-4">
              {item.priceLarge ? (
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="font-mono-meta block text-[10px] text-[#5A4537]">
                      {isAr ? 'الحجم العادي' : 'REGULAR'}
                    </span>
                    <span className="tabular-price mt-0.5 block text-lg font-semibold text-[#190E08]">
                      {formatIQD(item.price, lang)}
                    </span>
                  </div>
                  <div className="border-s border-[#190E08]/12 ps-4">
                    <span className="font-mono-meta block text-[10px] text-[#5A4537]">
                      {isAr ? 'الحجم الكبير' : 'LARGE'}
                    </span>
                    <span className="tabular-price mt-0.5 block text-lg font-semibold text-[#190E08]">
                      {formatIQD(item.priceLarge, lang)}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-baseline justify-between">
                  <span className="font-mono-meta text-[11px] text-[#5A4537]">
                    {isAr ? 'السعر' : 'PRICE'}
                  </span>
                  <span className="tabular-price text-xl font-semibold text-[#190E08]">
                    {formatIQD(item.price, lang)}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
