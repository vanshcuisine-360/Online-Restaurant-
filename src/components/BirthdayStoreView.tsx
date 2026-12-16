import { useMemo, useState } from 'react';
import { Cake, PhoneCall, Search } from 'lucide-react';
import type { MenuItem } from '../data/menuCatalog.ts';
import type { LanguageCode } from '../types/vc360.ts';
import {
  isSafeExternalUrl,
  RESTAURANT_DISPLAY_PHONE,
  RESTAURANT_PHONE,
} from '../utils/enterpriseLogic.ts';
import {
  BIRTHDAY_FILTER_TABS,
  type BirthdayFilterGroup,
  filterBirthdayStoreItems,
} from '../utils/catalogAudit.ts';
import { DishCard } from './DishCard.tsx';

interface BirthdayStoreViewProps {
  products: MenuItem[];
  lang: LanguageCode;
  onPreviewDish: (item: MenuItem) => void;
  onReportBrokenImage: (id: number) => void;
  onBackToMenu: () => void;
}

export function BirthdayStoreView({
  products,
  lang,
  onPreviewDish,
  onReportBrokenImage,
  onBackToMenu,
}: BirthdayStoreViewProps) {
  const [group, setGroup] = useState<BirthdayFilterGroup>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const storeItems = useMemo(
    () => filterBirthdayStoreItems(products, group, searchQuery),
    [products, group, searchQuery]
  );

  const partyEnquiryUrl = useMemo(() => {
    const msg =
      'Namaste Vansh Cuisine 360! I would like to book an Eggless Birthday Cake / Celebration Package.';
    const candidate = `https://wa.me/${RESTAURANT_PHONE}?text=${encodeURIComponent(msg)}`;
    return isSafeExternalUrl(candidate) ? candidate : '';
  }, []);

  return (
    <div className="space-y-6">
      {/* Bakery & Celebration Header */}
      <section className="rounded-xl border border-slate-200 bg-gradient-to-br from-white via-amber-50/50 to-white p-5 sm:p-6 dark:border-amber-500/25 dark:from-[#0d1428] dark:via-[#151c38] dark:to-[#24192b]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
              <Cake className="h-4 w-4" aria-hidden="true" />
              <span>100% Eggless Bakery & Party Boutique · Malpura, Agra</span>
            </p>
            <h1 className="font-display text-balance text-2xl font-bold text-slate-900 sm:text-3xl dark:text-white">
              Birthday Cakes, Pastries, Dairy Milk & Party Store
            </h1>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              Freshly baked eggless truffle, Black Forest, pineapple, butterscotch & red velvet cakes, Oreo biscuit cakes, Cadbury Dairy Milk hampers, and 60-piece decoration kits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {partyEnquiryUrl && (
              <a
                href={partyEnquiryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Book Cake / Party ({RESTAURANT_DISPLAY_PHONE})</span>
              </a>
            )}
            <button
              type="button"
              onClick={onBackToMenu}
              className="inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-200 dark:hover:bg-slate-800"
            >
              Back to Restaurant Menu
            </button>
          </div>
        </div>

        {/* Search + Sub-category Filter Tabs */}
        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-sm">
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              aria-label="Search Birthday Store products"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search chocolate cake, Oreo, Dairy Milk, candle..."
              className="min-h-[40px] w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-xs text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:outline-none dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-100"
            />
          </div>

          <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
            Showing <span className="font-mono tabular-nums font-bold text-slate-900 dark:text-amber-400">{storeItems.length}</span> celebration items
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Birthday Store categories"
          className="no-scrollbar mt-4 flex flex-nowrap gap-2 overflow-x-auto pb-1 sm:flex-wrap"
        >
          {BIRTHDAY_FILTER_TABS.map((tab) => {
            const isSelected = group === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setGroup(tab.id)}
                className={`min-h-[36px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  isSelected
                    ? 'border-amber-600 bg-amber-600 text-white'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0b1021] dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Full-Width Celebration Catalog Showcase */}
      {storeItems.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-[#121a35]">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No matching celebration items
          </h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Try clearing your search or selecting All Celebration Items.
          </p>
          <button
            type="button"
            onClick={() => {
              setGroup('all');
              setSearchQuery('');
            }}
            className="mt-4 min-h-[38px] rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700"
          >
            Show All Celebration Items
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {storeItems.map((item) => (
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
    </div>
  );
}
