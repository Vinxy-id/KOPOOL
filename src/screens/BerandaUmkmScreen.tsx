import React, { useMemo, useState } from 'react';
import { MessageSquare, Search, ShoppingCart, TrendingUp } from 'lucide-react';
import { KopoolLogo } from '../components/KopoolBrand';
import { ResilientImage } from '../components/ResilientImage';
import { useKopool } from '../context/KopoolContext';
import {
  CATEGORIES,
  CommodityCategory,
  STITCH_IMAGES,
  formatRupiah,
  formatRupiahShort,
} from '../data/kopoolData';

export const BerandaUmkmScreen: React.FC = () => {
  const {
    memberName,
    totalSavings,
    commodities,
    checkoutSelection,
    openCheckoutWithCommodity,
    navigate,
  } = useKopool();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] =
    useState<CommodityCategory | null>(null);

  const filteredCommodities = useMemo(() => {
    return commodities.filter((item) => {
      const matchesCategory =
        !selectedCategory || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.supplier.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [commodities, selectedCategory, searchQuery]);

  const handleToggleCategory = (cat: CommodityCategory) => {
    setSelectedCategory((prev) => (prev === cat ? null : cat));
  };

  return (
    <div className="flex flex-col min-h-screen lg:min-h-0 bg-[#F4F8FB] pb-24 lg:pb-8">
      {/* Top Header & Search */}
      <header className="bg-white border-b border-[#DCE7EE] px-4 pt-4 pb-3 flex flex-col gap-3 lg:rounded-t-[12px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <KopoolLogo size={34} className="shrink-0" />
            <div className="min-w-0">
              <p className="text-[11px] leading-[1.3] font-medium text-[#466175] truncate">
                Halo, {memberName}
              </p>
              <h1 className="text-[18px] leading-tight font-extrabold text-[#1F3342] truncate">
                KOPOOL Ring-1
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('wa-bot')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#EDF6F8] border border-[#DCE7EE] text-[#2A495E] text-[10px] font-bold hover:bg-[#B9E4E7] transition-colors cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WA Bot</span>
            </button>
            <span
              role="status"
              className="inline-flex items-center px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold tabular-nums shrink-0"
            >
              Hemat {formatRupiahShort(totalSavings)}
            </span>
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 bg-[#F4F8FB] border border-[#DCE7EE] rounded-[8px] px-3 min-h-[44px] focus-within:border-[#2A495E]">
            <Search
              className="w-4 h-4 text-[#466175] shrink-0"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari komoditas pool"
              placeholder="Cari telur, beras, minyak..."
              className="w-full bg-transparent border-0 p-0 text-[12px] font-medium text-[#1D3546] placeholder:text-[#466175] focus:outline-none focus:ring-0"
            />
          </div>
          <button
            type="button"
            onClick={() => navigate('wa-bot')}
            aria-label="Buka WhatsApp Bot 1-Klik Order"
            className="sm:hidden min-h-[44px] min-w-[44px] bg-[#EDF6F8] border border-[#DCE7EE] text-[#2A495E] rounded-[8px] flex items-center justify-center shrink-0 hover:bg-[#B9E4E7] transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() =>
              openCheckoutWithCommodity(
                checkoutSelection.commodityId,
                checkoutSelection.qty
              )
            }
            aria-label="Buka keranjang pool"
            className="min-h-[44px] min-w-[44px] bg-[#2A495E] text-white rounded-[8px] flex items-center justify-center relative shrink-0 hover:bg-[#1F3342] transition-colors cursor-pointer"
          >
            <ShoppingCart className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-4">
        {/* Featured AI Smart Restock Banner Card */}
        <section aria-label="Rekomendasi AI Smart Restock">
          <div className="bg-gradient-to-r from-[#2A495E] to-[#4E748B] text-white rounded-[12px] p-3 shadow-md flex items-center gap-3">
            <ResilientImage
              src={STITCH_IMAGES.eggs}
              alt="Telur Ayam Ras Segar Pool #204"
              fallbackLabel="Telur"
              className="w-20 h-20 rounded-[8px] object-cover shrink-0 border border-white/20"
            />
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-1 text-[#B9E4E7]">
                <TrendingUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="text-[10px] font-bold uppercase tracking-wide">
                  AI Smart Restock
                </span>
              </div>
              <p className="text-[11px] leading-[1.35] font-medium text-white text-pretty">
                Stok telur &amp; beras diprediksi habis besok sore. Tutup{' '}
                <span className="tabular-nums">16.00 WIB</span>.
              </p>
              <div className="pt-1 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openCheckoutWithCommodity('telur-204', 15)}
                  className="inline-flex items-center px-3 py-1 bg-[#B9E4E7] text-[#193344] rounded-full text-[11px] font-bold hover:bg-[#E6F5F6] transition-colors duration-150 cursor-pointer"
                >
                  Gabung Pool #204
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Horizontal Categories Strip */}
        <section aria-label="Kategori Komoditas">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546]">
              Kategori Komoditas
            </h2>
            {selectedCategory ? (
              <button
                type="button"
                onClick={() => setSelectedCategory(null)}
                className="text-[11px] font-bold text-[#2A495E] underline cursor-pointer"
              >
                Tampilkan Semua
              </button>
            ) : (
              <span className="text-[11px] leading-[1.3] font-medium text-[#2A495E]">
                4 Aktif
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {CATEGORIES.map((cat) => {
              const isActive =
                selectedCategory === cat.name ||
                (!selectedCategory && cat.name === 'Telur');
              return (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() => handleToggleCategory(cat.name)}
                  aria-pressed={selectedCategory === cat.name}
                  className={`flex flex-col items-center gap-1 bg-white rounded-[8px] p-1.5 transition-colors cursor-pointer ${
                    isActive
                      ? 'border border-[#2A495E] shadow-xs'
                      : 'border border-[#DCE7EE] hover:border-[#2A495E]'
                  }`}
                >
                  <ResilientImage
                    src={cat.imageUrl}
                    alt={cat.name}
                    fallbackLabel={cat.name}
                    className="w-12 h-12 rounded-[6px] object-cover"
                  />
                  <span className="text-[11px] leading-[1.2] font-bold text-[#1D3546]">
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Commodity Pool Cards */}
        <section aria-label="Katalog Pool Harian" className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546]">
              Katalog Pool Harian
            </h2>
            <span className="text-[11px] leading-[1.3] font-medium text-[#466175] tabular-nums">
              Tutup 16.00 WIB
            </span>
          </div>

          {filteredCommodities.length === 0 ? (
            <div className="bg-white border border-[#DCE7EE] rounded-[12px] p-6 text-center flex flex-col items-center gap-2">
              <p className="text-[13px] font-bold text-[#1D3546]">
                Komoditas tidak ditemukan
              </p>
              <p className="text-[11px] text-[#466175]">
                Coba kata kunci lain atau tampilkan semua kategori.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory(null);
                }}
                className="mt-1 min-h-[40px] px-4 bg-[#2A495E] text-white rounded-[6px] text-[11px] font-bold cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
              {filteredCommodities.map((item) => (
                <article
                  key={item.id}
                  className="bg-white border border-[#DCE7EE] rounded-[12px] p-3 shadow-sm flex gap-3 items-center"
                >
                  <ResilientImage
                    src={item.imageUrl}
                    alt={item.name}
                    fallbackLabel={item.category}
                    className="w-20 h-20 rounded-[8px] object-cover shrink-0"
                  />
                  <div className="flex-1 flex flex-col gap-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h3 className="text-[13px] leading-[1.3] font-bold text-[#1D3546] truncate">
                        {item.name}
                      </h3>
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold tabular-nums shrink-0">
                        -{item.discountPct}%
                      </span>
                    </div>
                    <p className="text-[11px] leading-[1.3] font-medium text-[#466175] truncate">
                      {item.lockedNote || item.supplier}
                    </p>
                    <div
                      className="w-full h-1.5 bg-[#E2ECF2] rounded-full overflow-hidden"
                      aria-label={`Kuota pool ${item.quotaPct}%`}
                    >
                      <div
                        className="h-full bg-gradient-to-r from-[#3C6B82] to-[#63ABB2] rounded-full transition-all duration-300"
                        style={{ width: `${item.quotaPct}%` }}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <div className="flex items-baseline gap-1 min-w-0">
                        <span className="text-[13px] font-bold text-[#1D3546] tabular-nums">
                          {formatRupiah(item.price)}
                        </span>
                        {!item.locked && (
                          <span className="text-[11px] font-medium text-[#466175] line-through tabular-nums">
                            {item.marketPrice.toLocaleString('id-ID')}
                          </span>
                        )}
                      </div>
                      {item.locked ? (
                        <button
                          type="button"
                          disabled
                          className="min-h-[44px] px-3 bg-[#E2ECF2] text-[#466175] rounded-[6px] text-[11px] font-bold inline-flex items-center justify-center cursor-not-allowed shrink-0"
                        >
                          Terkunci
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => openCheckoutWithCommodity(item.id)}
                          className="min-h-[44px] px-3 bg-[#2A495E] text-white rounded-[6px] text-[11px] font-bold inline-flex items-center justify-center hover:bg-[#1F3342] transition-colors duration-150 shrink-0 cursor-pointer"
                        >
                          + Pool
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};
