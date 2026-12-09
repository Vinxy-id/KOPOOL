import React, { useState } from 'react';
import { Building2, QrCode, Recycle } from 'lucide-react';
import { useKopool } from '../context/KopoolContext';

export const KopmaHubScreen: React.FC = () => {
  const { crates, plasticBagsSaved, packagingKgSaved, scanNextCrate } =
    useKopool();
  const [toastText, setToastText] = useState<string | null>(null);

  const okCount = crates.filter((c) => c.status === 'OK').length;
  const returnRate = Math.min(
    100,
    Math.round(92 + (okCount / Math.max(1, crates.length)) * 6)
  );

  const handleScanCrate = () => {
    const res = scanNextCrate();
    if (res.scannedCode) {
      setToastText(
        `Crate ${res.scannedCode} diterima • +${res.pointsAwarded} pts Sirkular`
      );
    }
  };

  return (
    <div className="flex flex-col min-h-screen lg:min-h-0 bg-[#F4F8FB] pb-24 lg:pb-8 relative">
      {/* Header App Bar */}
      <header className="bg-gradient-to-r from-[#2A495E] to-[#4E748B] text-white px-4 pt-4 pb-4 shadow-sm lg:rounded-t-[12px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-[8px] bg-[#1F3342] flex items-center justify-center shrink-0 text-[#B9E4E7]">
              <Building2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <div>
              <h1 className="text-[18px] leading-none font-extrabold">
                KOPMA Hub
              </h1>
              <p className="text-[11px] leading-[1.3] font-medium text-[#B9E4E7] mt-1">
                Distribusi &amp; Reusable Crate QR
              </p>
            </div>
          </div>
          <span
            role="status"
            className="inline-flex items-center px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold tabular-nums shrink-0"
          >
            06.30 WIB
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-3">
        {/* KPI Dua Kolom */}
        <section
          aria-label="Ringkasan Batch Pengantaran Pagi"
          className="grid grid-cols-2 gap-3 items-stretch"
        >
          <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col justify-between gap-1 h-full">
            <span className="text-[11px] font-medium text-[#466175]">
              Batch Ring-1
            </span>
            <p className="text-[26px] leading-[1.15] font-extrabold text-[#1F3342] tabular-nums">
              50 UMKM
            </p>
          </article>

          <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col justify-between gap-1 h-full">
            <span className="text-[11px] font-medium text-[#466175]">
              Terkirim On-Time
            </span>
            <p className="text-[26px] leading-[1.15] font-extrabold text-[#1F3342] tabular-nums">
              94%
            </p>
          </article>
        </section>

        {/* Kartu Loop Reusable Crate QR */}
        <section aria-label="Loop Reusable Crate QR">
          <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col gap-3">
            <header className="flex items-center justify-between gap-2">
              <div>
                <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546]">
                  Loop Reusable Crate QR
                </h2>
                <p className="text-[11px] font-medium text-[#466175]">
                  Serah-terima &amp; retur wadah pagi
                </p>
              </div>
              <span className="text-[11px] font-bold text-[#2A495E] tabular-nums">
                {returnRate}% Retur
              </span>
            </header>

            <div className="flex flex-col gap-2">
              {crates.map((crate) => (
                <div
                  key={crate.id}
                  className="bg-[#F4F8FB] border border-[#DCE7EE] rounded-[8px] p-2 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="w-7 h-7 rounded-[6px] bg-[#2A495E] text-[#B9E4E7] flex items-center justify-center shrink-0">
                      <QrCode className="w-4 h-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13px] font-bold text-[#1D3546] tabular-nums truncate">
                        {crate.code} • {crate.location}
                      </p>
                      <p className="text-[11px] font-medium text-[#466175] truncate">
                        {crate.note}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                      crate.status === 'OK'
                        ? 'bg-[#B9E4E7] text-[#193344]'
                        : 'bg-[#EDF6F8] text-[#1D3546]'
                    }`}
                  >
                    {crate.status}
                  </span>
                </div>
              ))}
            </div>

            <footer className="pt-1">
              <button
                type="button"
                onClick={handleScanCrate}
                className="w-full min-h-[44px] px-4 py-2 bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center gap-2 hover:bg-[#1F3342] transition-colors duration-150 cursor-pointer"
              >
                <QrCode className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Scan QR Crate</span>
              </button>
            </footer>
          </article>
        </section>

        {/* Bar Dampak Sirkular */}
        <section aria-label="Dampak Sirkular Tanpa Plastik">
          <div className="bg-[#2A495E] text-white rounded-[12px] p-4 flex items-center gap-3 shadow-sm">
            <div className="w-10 h-10 rounded-[8px] bg-[#1F3342] text-[#B9E4E7] flex items-center justify-center shrink-0">
              <Recycle className="w-[22px] h-[22px]" aria-hidden="true" />
            </div>
            <p className="text-[12px] leading-[1.4] font-medium text-white text-pretty tabular-nums">
              <strong className="font-bold text-[#B9E4E7]">
                {plasticBagsSaved.toLocaleString('id-ID')} kantong plastik
              </strong>{' '}
              &amp;{' '}
              <strong className="font-bold text-[#B9E4E7]">
                {packagingKgSaved} kg
              </strong>{' '}
              sampah kemasan dihindari bulan ini.
            </p>
          </div>
        </section>
      </main>

      {/* Toast Scan Feedback */}
      {toastText && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-32px)] max-w-[358px] bg-[#1F3342] text-white px-4 py-3 rounded-[8px] shadow-lg z-50 flex items-center justify-between gap-2"
        >
          <span className="text-[12px] font-medium tabular-nums">
            {toastText}
          </span>
          <button
            type="button"
            onClick={() => setToastText(null)}
            className="text-[11px] font-bold text-[#B9E4E7] shrink-0 cursor-pointer"
          >
            Tutup
          </button>
        </div>
      )}
    </div>
  );
};
