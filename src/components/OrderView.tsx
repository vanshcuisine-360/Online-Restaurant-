import { useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Globe,
  MapPin,
  Moon,
  PhoneCall,
  Search,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import { CATEGORIES, type MenuItem } from '../data/menuCatalog.ts';
import type {
  CustomerOrderRecord,
  FirebaseUserSummary,
  LanguageCode,
} from '../types/vc360.ts';
import {
  isSafeExternalUrl,
  RESTAURANT_ADDRESS,
  RESTAURANT_DISPLAY_PHONE,
  RESTAURANT_PHONE,
} from '../utils/enterpriseLogic.ts';
import { DishCard } from './DishCard.tsx';

interface OrderViewProps {
  products: MenuItem[];
  lang: LanguageCode;
  onToggleLang: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onPreviewDish: (item: MenuItem) => void;
  onReportBrokenImage: (id: number) => void;
  onOpenBirthdayStore: () => void;
  qrVerificationNote: string | null;
  firebaseUser: FirebaseUserSummary | null;
  customerOrders: CustomerOrderRecord[];
}

export function OrderView({
  products,
  lang,
  onToggleLang,
  isDark,
  onToggleTheme,
  onPreviewDish,
  onReportBrokenImage,
  onOpenBirthdayStore,
  qrVerificationNote,
  firebaseUser,
  customerOrders,
}: OrderViewProps) {
  const [activeCat, setActiveCat] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [bestsellersOnly, setBestsellersOnly] = useState<boolean>(false);
  const categoryListRef = useRef<HTMLDivElement | null>(null);

  const scrollCategories = (direction: 'left' | 'right') => {
    const el = categoryListRef.current;
    if (!el) return;
    const offset = direction === 'left' ? -320 : 320;
    el.scrollBy({ left: offset, behavior: 'smooth' });
  };

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const item of products) {
      counts.set(item.cat, (counts.get(item.cat) || 0) + 1);
    }
    return counts;
  }, [products]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((item) => {
      if (activeCat !== 'all' && item.cat !== activeCat) return false;
      if (bestsellersOnly && !item.star) return false;
      if (q) {
        const matchEn = item.en.toLowerCase().includes(q);
        const matchHi = item.hi.toLowerCase().includes(q);
        const matchDesc = item.desc.toLowerCase().includes(q);
        if (!matchEn && !matchHi && !matchDesc) return false;
      }
      return true;
    });
  }, [products, activeCat, bestsellersOnly, searchQuery]);

  const inquiryWhatsAppUrl = useMemo(() => {
    const text =
      'Namaste Vansh Cuisine 360! I would like to enquire about dining / table booking / menu items.';
    const candidate = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(text)}`;
    return isSafeExternalUrl(candidate) ? candidate : '';
  }, []);

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Restaurant Profile Hero */}
      <section className="rounded-xl border border-slate-200 bg-gradient-to-br from-white via-amber-50/40 to-white p-4 sm:p-6 dark:border-amber-500/20 dark:from-[#0d1428] dark:via-[#121a35] dark:to-[#1b1929]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2.5">
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              100% Pure Vegetarian Family Restaurant & Celebration Store
            </p>
            <h1 className="font-display text-balance text-2xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-amber-50">
              Vansh Cuisine 360 — Royal Taste. Timeless Experience.
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {RESTAURANT_ADDRESS} · Dining, Takeaway, 3–5 km Delivery & 100% Eggless Bakery. Explore all {CATEGORIES.length} categories and {products.length} signature dishes below.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {inquiryWhatsAppUrl && (
                <a
                  href={inquiryWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-amber-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
                >
                  <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Book Table / Enquire on WhatsApp ({RESTAURANT_DISPLAY_PHONE})</span>
                </a>
              )}
              <button
                type="button"
                onClick={onOpenBirthdayStore}
                className="inline-flex min-h-[42px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-100 dark:hover:bg-slate-800"
              >
                Explore Eggless Birthday Store
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <span>{lang === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-[#121a35]" aria-hidden="true" />
              )}
              <span>{isDark ? 'Light Theme' : 'Royal Dark'}</span>
            </button>
          </div>
        </div>

        {/* Restaurant Profile Quick Info Row */}
        <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-200 pt-4 sm:mt-5 sm:grid-cols-3 sm:gap-3 sm:pt-5 dark:border-amber-500/15">
          <div className="rounded-lg border border-slate-200/80 bg-white/80 p-2.5 sm:p-3.5 dark:border-slate-800 dark:bg-[#0b1021]/80">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Location & Dining Hours</span>
            </p>
            <p className="mt-0.5 text-xs text-slate-700 sm:mt-1 dark:text-slate-300">
              {RESTAURANT_ADDRESS} · Open Daily 11:00 AM – 10:30 PM
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-white/80 p-2.5 sm:p-3.5 dark:border-slate-800 dark:bg-[#0b1021]/80">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Culinary & Bakery Catalogue
            </p>
            <p className="mt-0.5 text-xs text-slate-700 sm:mt-1 dark:text-slate-300">
              {CATEGORIES.length} Categories · {products.length} Pure-Veg Dishes & 100% Eggless Celebration Cakes
            </p>
          </div>
          <div className="rounded-lg border border-slate-200/80 bg-white/80 p-2.5 sm:p-3.5 dark:border-slate-800 dark:bg-[#0b1021]/80">
            <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
              Direct Contact & Party Desk
            </p>
            <p className="mt-0.5 text-xs text-slate-700 sm:mt-1 dark:text-slate-300">
              Call / WhatsApp {RESTAURANT_DISPLAY_PHONE} for Dine-In, Kitty Parties & Ring Ceremonies
            </p>
          </div>
        </div>

        {qrVerificationNote && (
          <div className="mt-4 flex items-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{qrVerificationNote}</span>
          </div>
        )}
      </section>

      {/* Menu Search Bar */}
      <section
        aria-label="Menu search and filters"
        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-[#121a35]"
      >
        <div className="relative w-full sm:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="dish-search-input"
            type="search"
            aria-label={`Search ${products.length} Dishes (English / हिंदी)`}
            maxLength={80}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Paneer, Pizza, Thali, Dairy Milk, Cake..."
            className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-slate-50 py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-100"
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Showing{' '}
            <span className="font-mono tabular-nums font-semibold text-slate-900 dark:text-white">
              {filteredItems.length}
            </span>{' '}
            of <span className="font-mono tabular-nums">{products.length}</span> pure-veg dishes
          </p>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={bestsellersOnly}
              onChange={(e) => setBestsellersOnly(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300 text-amber-600 focus:ring-amber-500"
            />
            <span>Top bestsellers only</span>
          </label>
        </div>
      </section>

      {/* Category segmented filter bar */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => scrollCategories('left')}
          aria-label="Scroll categories left"
          className="hidden min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 sm:inline-flex dark:border-slate-800 dark:bg-[#121a35] dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
        </button>

        <div
          ref={categoryListRef}
          role="tablist"
          aria-label="Menu categories"
          className="no-scrollbar flex flex-1 gap-2 overflow-x-auto scroll-smooth pr-6 [mask-image:linear-gradient(to_right,black_92%,transparent)] sm:[mask-image:none] sm:pr-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCat === 'all'}
            onClick={() => setActiveCat('all')}
            className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              activeCat === 'all'
                ? 'border-amber-600 bg-amber-600 text-white'
                : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#121a35] dark:text-slate-200 dark:hover:bg-slate-800'
            }`}
          >
            {lang === 'en' ? `All Categories (${products.length})` : `सभी श्रेणियाँ (${products.length})`}
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = activeCat === cat.id;
            const count = categoryCounts.get(cat.id) || 0;
            if (count === 0) return null;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveCat(cat.id)}
                className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#121a35] dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {lang === 'en' ? cat.en : cat.hi} ({count})
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollCategories('right')}
          aria-label="Scroll categories right"
          className="hidden min-h-[38px] min-w-[38px] shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 sm:inline-flex dark:border-slate-800 dark:bg-[#121a35] dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Full-Width Dish Showcase Grid (No Shopping Basket) */}
      {filteredItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#121a35]">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No matching dishes found
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveCat('all');
              setSearchQuery('');
              setBestsellersOnly(false);
            }}
            className="mt-4 min-h-[40px] rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredItems.map((item) => (
            <DishCard
              key={item.id}
              item={item}
              lang={lang}
              onPreview={onPreviewDish}
              onReportBrokenImage={onReportBrokenImage}
            />
          ))}
        </div>
      )}

      {firebaseUser && customerOrders.length > 0 && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-[#121a35]">
          <h2 className="font-bold text-slate-900 dark:text-white">
            Saved Customer History ({customerOrders.length})
          </h2>
          <ul className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {customerOrders.slice(0, 6).map((ord) => (
              <li
                key={ord.orderId}
                className="flex items-center justify-between rounded-md bg-slate-50 px-3 py-2 dark:bg-[#0b1021]"
              >
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                  #{ord.orderId} · {ord.table}
                </span>
                <span className="font-mono tabular-nums font-bold text-amber-700 dark:text-amber-400">
                  ₹{ord.grand}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
