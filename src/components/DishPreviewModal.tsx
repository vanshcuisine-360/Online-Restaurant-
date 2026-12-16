import { useEffect, useMemo, useState } from 'react';
import { PhoneCall, X } from 'lucide-react';
import { CATEGORIES, type MenuItem } from '../data/menuCatalog.ts';
import {
  generateOfflineDishSVG,
  isSafeExternalUrl,
  RESTAURANT_DISPLAY_PHONE,
  RESTAURANT_PHONE,
} from '../utils/enterpriseLogic.ts';

interface DishPreviewModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export function DishPreviewModal({ item, onClose }: DishPreviewModalProps) {
  const [imgSrc, setImgSrc] = useState('');

  useEffect(() => {
    if (item) {
      setImgSrc(item.img);
    }
  }, [item]);

  const whatsAppEnquiryUrl = useMemo(() => {
    if (!item) return '';
    const msg = `Namaste Vansh Cuisine 360! I would like to enquire about: ${item.en} (₹${item.price}).`;
    const candidate = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(msg)}`;
    return isSafeExternalUrl(candidate) ? candidate : '';
  }, [item]);

  if (!item) return null;

  const categoryLabel =
    CATEGORIES.find((c) => c.id === item.cat)?.en || item.cat;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dish-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-white p-5 text-slate-900 shadow-2xl dark:border-amber-500/25 dark:bg-[#121a35] dark:text-slate-100">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-700 dark:text-emerald-400">
            <span>{item.isCelebration ? '100% Eggless Bakery' : '100% Pure Vegetarian'}</span>
            <span aria-hidden="true">·</span>
            <span className="text-slate-500 dark:text-slate-400">{categoryLabel}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dish preview"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-lg bg-slate-100 dark:bg-[#0b1021]">
          <img
            src={imgSrc || item.img}
            alt={item.en}
            referrerPolicy="no-referrer"
            onError={() => setImgSrc(generateOfflineDishSVG(item, CATEGORIES))}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mb-2 flex items-baseline justify-between gap-4">
          <h2 id="dish-modal-title" className="font-display text-lg font-bold text-slate-900 dark:text-white">
            {item.en}
          </h2>
          <span className="font-mono tabular-nums shrink-0 text-xl font-bold text-amber-700 dark:text-amber-400">
            ₹{item.price}
          </span>
        </div>

        <p className="mb-2 text-sm font-medium text-amber-700 dark:text-amber-400/90">
          {item.hi}
        </p>
        <p className="mb-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {item.desc}
        </p>

        <div className="flex items-center gap-3">
          {whatsAppEnquiryUrl && (
            <a
              href={whatsAppEnquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-lg bg-amber-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
            >
              <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire on WhatsApp ({RESTAURANT_DISPLAY_PHONE})</span>
            </a>
          )}
          <button
            type="button"
            onClick={onClose}
            className="min-h-[42px] rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
