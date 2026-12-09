import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  MapPin,
  Minus,
  Plus,
  QrCode,
  Wallet,
} from 'lucide-react';
import { useKopool } from '../context/KopoolContext';
import { formatRupiah } from '../data/kopoolData';

export const CheckoutQrisScreen: React.FC = () => {
  const {
    memberName,
    memberCode,
    simpananSukarela,
    commodities,
    checkoutSelection,
    updateCheckoutQty,
    confirmPoolPayment,
    goBack,
    navigate,
  } = useKopool();

  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'simpanan'>('qris');
  const [modalOpen, setModalOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const item =
    commodities.find((c) => c.id === checkoutSelection.commodityId) ??
    commodities[0];
  const qty = checkoutSelection.qty;
  const total = item.price * qty;
  const savings = (item.marketPrice - item.price) * qty;
  const pointsEarned = Math.max(10, Math.round(qty * item.pointsPerOrderBase));

  const handleConfirmPay = () => {
    const res = confirmPoolPayment(paymentMethod);
    if (!res.success) {
      setErrorMsg(res.message);
      return;
    }
    setErrorMsg('');
    setModalOpen(true);
  };

  return (
    <div className="flex flex-col min-h-screen lg:min-h-0 bg-[#F4F8FB] pb-8 relative">
      {/* Contextual Header */}
      <header className="bg-white border-b border-[#DCE7EE] px-4 py-3 flex items-center justify-between lg:rounded-t-[12px]">
        <button
          type="button"
          onClick={goBack}
          aria-label="Kembali ke Beranda"
          className="min-h-[44px] min-w-[44px] rounded-[8px] bg-[#F4F8FB] border border-[#DCE7EE] flex items-center justify-center text-[#1D3546] hover:bg-[#E6F5F6] transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" aria-hidden="true" />
        </button>
        <h1 className="text-[18px] leading-[1.2] font-extrabold text-[#1F3342]">
          Checkout QRIS
        </h1>
        <span className="inline-flex items-center px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold">
          Escrow
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-3 max-w-2xl w-full mx-auto">
        {/* Alamat & Jadwal Pengantaran */}
        <section aria-label="Alamat dan Jadwal Antar">
          <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546] mb-2">
            Pengantaran Pagi Ring-1
          </h2>
          <div className="bg-gradient-to-r from-[#2A495E] to-[#4E748B] text-white rounded-[12px] p-3 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-[8px] bg-[#1F3342] text-[#B9E4E7] flex items-center justify-center shrink-0">
              <MapPin className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold truncate">
                {memberName} • {memberCode}
              </p>
              <p className="text-[11px] font-medium text-white tabular-nums">
                Besok 06.30 WIB • Reusable Crate QR
              </p>
            </div>
          </div>
        </section>

        {/* Metode Pembayaran */}
        <section aria-label="Metode Pembayaran">
          <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546] mb-2">
            Metode Pembayaran
          </h2>
          <div className="flex flex-col gap-2">
            <label
              className={`bg-white rounded-[8px] p-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                paymentMethod === 'qris'
                  ? 'border border-[#2A495E]'
                  : 'border border-[#DCE7EE]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-[6px] flex items-center justify-center shrink-0 ${
                    paymentMethod === 'qris'
                      ? 'bg-[#E6F5F6] text-[#2A495E]'
                      : 'bg-[#F4F8FB] text-[#466175]'
                  }`}
                >
                  <QrCode className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    QRIS Kolektif (Escrow)
                  </p>
                  <p className="text-[11px] font-medium text-[#466175]">
                    Cair ke pemasok setelah lolos QC
                  </p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'qris'}
                onChange={() => {
                  setPaymentMethod('qris');
                  setErrorMsg('');
                }}
                className="text-[#2A495E] focus:ring-[#2A495E]"
              />
            </label>

            <label
              className={`bg-white rounded-[8px] p-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                paymentMethod === 'simpanan'
                  ? 'border border-[#2A495E]'
                  : 'border border-[#DCE7EE]'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-9 h-9 rounded-[6px] flex items-center justify-center shrink-0 ${
                    paymentMethod === 'simpanan'
                      ? 'bg-[#E6F5F6] text-[#2A495E]'
                      : 'bg-[#F4F8FB] text-[#466175]'
                  }`}
                >
                  <Wallet className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    Saldo Simpanan Sukarela
                  </p>
                  <p className="text-[11px] font-medium text-[#466175] tabular-nums">
                    Tersedia {formatRupiah(simpananSukarela)}
                  </p>
                </div>
              </div>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'simpanan'}
                onChange={() => {
                  setPaymentMethod('simpanan');
                  setErrorMsg('');
                }}
                className="text-[#2A495E] focus:ring-[#2A495E]"
              />
            </label>
          </div>
        </section>

        {/* Ringkasan Pesanan */}
        <section aria-label="Ringkasan Pesanan">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546]">
              Ringkasan Pool {item.poolNumber}
            </h2>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Kurangi jumlah"
                onClick={() => updateCheckoutQty(qty - 1)}
                className="w-8 h-8 rounded-[6px] bg-white border border-[#DCE7EE] flex items-center justify-center text-[#1D3546] hover:bg-[#E6F5F6] cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <span className="text-[12px] font-bold text-[#1D3546] tabular-nums min-w-[46px] text-center">
                {qty} {item.unit}
              </span>
              <button
                type="button"
                aria-label="Tambah jumlah"
                onClick={() => updateCheckoutQty(qty + 1)}
                className="w-8 h-8 rounded-[6px] bg-white border border-[#DCE7EE] flex items-center justify-center text-[#1D3546] hover:bg-[#E6F5F6] cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[#466175]">
                {item.name} ({qty} {item.unit})
              </span>
              <span className="text-[12px] font-bold text-[#1D3546] tabular-nums">
                {formatRupiah(total)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[#466175]">
                Hemat HPP vs Pasar (-{item.discountPct}%)
              </span>
              <span className="text-[12px] font-bold text-[#2A495E] tabular-nums">
                {formatRupiah(savings)}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-[12px] font-medium text-[#466175]">
                Estimasi Poin Smart-SHU
              </span>
              <span className="text-[12px] font-bold text-[#2A495E] tabular-nums">
                +{pointsEarned} pts
              </span>
            </div>
            <div className="pt-3 mt-1 border-t border-[#DCE7EE] flex items-center justify-between">
              <span className="text-[14px] font-bold text-[#1D3546]">
                Total Bayar
              </span>
              <span className="text-[18px] font-extrabold text-[#1F3342] tabular-nums">
                {formatRupiah(total)}
              </span>
            </div>
          </article>
        </section>

        {errorMsg && (
          <p role="alert" className="text-[12px] font-semibold text-[#B3261E]">
            {errorMsg}
          </p>
        )}

        <div className="pt-1">
          <button
            type="button"
            onClick={handleConfirmPay}
            className="w-full min-h-[44px] bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold hover:bg-[#1F3342] transition-colors duration-150 cursor-pointer"
          >
            {paymentMethod === 'qris'
              ? 'Konfirmasi & Bayar QRIS'
              : 'Bayar dengan Simpanan Sukarela'}
          </button>
        </div>
      </main>

      {/* Order Done Confirmation Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-done-title"
          className="fixed inset-0 bg-[#1F3342]/60 z-50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[358px] bg-white rounded-[12px] p-5 shadow-xl flex flex-col items-center text-center gap-3">
            <div className="w-14 h-14 rounded-full bg-[#B9E4E7] text-[#193344] flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3
              id="order-done-title"
              className="text-[18px] font-extrabold text-[#1F3342]"
            >
              Pesanan Terkonfirmasi
            </h3>
            <p className="text-[12px] font-medium text-[#466175] text-pretty">
              Dana QRIS sebesar{' '}
              <strong className="text-[#1F3342] tabular-nums">
                {formatRupiah(total)}
              </strong>{' '}
              ditahan di escrow dan otomatis split-settlement setelah lolos QC pukul 05.00 WIB. Poin Smart-SHU +{pointsEarned} pts ditambahkan.
            </p>
            <div className="w-full flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  navigate('pool');
                }}
                className="w-full min-h-[44px] bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center hover:bg-[#1F3342] cursor-pointer"
              >
                Kembali ke Pool
              </button>
              <button
                type="button"
                onClick={() => {
                  setModalOpen(false);
                  navigate('shu');
                }}
                className="w-full min-h-[44px] bg-[#EDF6F8] text-[#1D3546] rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center hover:bg-[#E6F5F6] cursor-pointer"
              >
                Lihat Buku Smart-SHU
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
