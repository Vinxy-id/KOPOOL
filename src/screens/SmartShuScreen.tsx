import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { useKopool } from '../context/KopoolContext';
import { formatRupiah } from '../data/kopoolData';

export const SmartShuScreen: React.FC = () => {
  const { estimatedShu, shuPoints, simpananWajib, shuLogs } = useKopool();
  const [ratModalOpen, setRatModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen lg:min-h-0 bg-[#F4F8FB] pb-24 lg:pb-8 relative">
      {/* Header App Bar */}
      <header className="bg-gradient-to-r from-[#26465B] to-[#3C6E80] text-white px-4 pt-4 pb-4 shadow-sm lg:rounded-t-[12px]">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h1 className="text-[18px] leading-none font-extrabold">
              Smart-SHU
            </h1>
            <p className="text-[11px] leading-[1.3] font-medium text-[#B9E4E7] mt-1">
              Buku Transparansi Anggota
            </p>
          </div>
          <span
            role="status"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold shrink-0"
          >
            <ShieldCheck className="w-3 h-3" aria-hidden="true" />
            <span>Real-Time</span>
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-3">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 items-stretch">
          {/* Smart-SHU Hero Card */}
          <section aria-label="Estimasi SHU Tahun Berjalan">
            <div className="bg-gradient-to-br from-[#26465B] to-[#3C6E80] text-white rounded-[10px] p-4 shadow-md flex flex-col justify-between gap-3 h-full">
              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-bold tracking-wider uppercase text-[#B9E4E7]">
                  ESTIMASI SHU TAHUN BERJALAN
                </span>
                <p className="text-[26px] leading-[1.15] font-extrabold tabular-nums">
                  {formatRupiah(estimatedShu)}
                </p>
              </div>
              <div className="pt-3 border-t border-white/20 flex items-center justify-between gap-2">
                <div className="flex flex-col">
                  <span className="text-[11px] font-medium text-[#B9E4E7]">
                    Poin Jasa Usaha
                  </span>
                  <span className="text-[12px] font-bold tabular-nums">
                    {shuPoints.toLocaleString('id-ID')} pts
                  </span>
                </div>
                <div className="h-6 w-px bg-white/20" aria-hidden="true" />
                <div className="flex flex-col text-right">
                  <span className="text-[11px] font-medium text-[#B9E4E7]">
                    Simpanan Wajib
                  </span>
                  <span className="text-[12px] font-bold tabular-nums">
                    Rp {Math.round(simpananWajib / 1000)} rb
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Kartu Alokasi Surplus RAT */}
          <section aria-label="Alokasi Surplus RAT">
            <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col justify-between gap-3 h-full">
              <header className="flex items-center justify-between gap-2">
                <h2 className="text-[14px] font-bold text-[#1D3546]">
                  Alokasi Surplus RAT
                </h2>
                <span
                  role="status"
                  className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold shrink-0"
                >
                  RAT Sah
                </span>
              </header>

              {/* Surplus Stacked Bar */}
              <div
                className="w-full h-3 rounded-full overflow-hidden flex gap-0.5"
                role="img"
                aria-label="Alokasi surplus: 40% SHU Anggota, 30% KOPMA Micro-Hub, 30% Pengembangan Teknologi"
              >
                <div className="bg-[#2A495E] h-full" style={{ width: '40%' }} />
                <div className="bg-[#5B89A0] h-full" style={{ width: '30%' }} />
                <div className="bg-[#9FD4D9] h-full" style={{ width: '30%' }} />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2A495E] shrink-0" />
                  <span className="text-[11px] font-medium text-[#466175] tabular-nums">
                    40% SHU
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#5B89A0] shrink-0" />
                  <span className="text-[11px] font-medium text-[#466175] tabular-nums">
                    30% KOPMA
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#9FD4D9] shrink-0" />
                  <span className="text-[11px] font-medium text-[#466175] tabular-nums">
                    30% Tech
                  </span>
                </div>
              </div>
            </article>
          </section>
        </div>

        {/* Kartu Riwayat Partisipasi Otomatis */}
        <section aria-label="Riwayat Partisipasi Otomatis">
          <article className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col gap-3">
            <header className="flex items-center justify-between gap-2">
              <h2 className="text-[14px] font-bold text-[#1D3546]">
                Riwayat Partisipasi Otomatis
              </h2>
              <span className="text-[11px] font-medium text-[#466175]">
                Audit Log
              </span>
            </header>

            <ul className="flex flex-col divide-y divide-[#DCE7EE]">
              {shuLogs.map((log) => (
                <li
                  key={log.id}
                  className="py-2 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-[13px] font-bold text-[#1D3546] truncate">
                      {log.title}
                    </p>
                    <p className="text-[11px] font-medium text-[#466175] truncate">
                      {log.subtitle}
                    </p>
                  </div>
                  <span className="text-[12px] font-bold text-[#2A495E] tabular-nums shrink-0">
                    +{log.points} pts
                  </span>
                </li>
              ))}

              <li className="pt-2">
                <button
                  type="button"
                  onClick={() => setRatModalOpen(true)}
                  className="w-full min-h-[44px] flex items-center justify-between gap-2 text-left hover:bg-[#EDF6F8] rounded-[8px] px-2 py-1 transition-colors duration-150 cursor-pointer"
                >
                  <div>
                    <p className="text-[13px] font-bold text-[#1D3546]">
                      RAT Digital Q4 2026
                    </p>
                    <p className="text-[11px] font-medium text-[#466175]">
                      Ketuk untuk detail voting 1 Anggota = 1 Suara
                    </p>
                  </div>
                  <span
                    role="status"
                    className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold shrink-0"
                  >
                    Sah
                  </span>
                </button>
              </li>
            </ul>
          </article>
        </section>
      </main>

      {/* Modal Voting RAT Digital */}
      {ratModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="rat-modal-title"
          className="fixed inset-0 bg-[#1F3342]/60 z-50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[358px] bg-white rounded-[12px] p-4 shadow-xl flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3
                  id="rat-modal-title"
                  className="text-[14px] font-bold text-[#1D3546]"
                >
                  RAT Digital Q4 2026
                </h3>
                <p className="text-[11px] font-medium text-[#466175]">
                  Prinsip 1 Anggota = 1 Suara
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRatModalOpen(false)}
                aria-label="Tutup modal"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#466175] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <p className="text-[12px] font-medium text-[#466175] leading-relaxed">
              Usulan disahkan: Alokasi surplus bersih tahun buku 2026 ditetapkan 40% SHU Anggota, 30% KOPMA Micro-Hub, dan 30% Pengembangan Teknologi.
            </p>
            <div className="bg-[#E6F5F6] border border-[#9AD3D8] rounded-[8px] p-3 flex items-center justify-between">
              <span className="text-[11px] font-bold text-[#1D3546]">
                Status Suara #014
              </span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#B9E4E7] text-[#193344]">
                Tercatat Sah
              </span>
            </div>
            <button
              type="button"
              onClick={() => setRatModalOpen(false)}
              className="w-full min-h-[44px] bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold hover:bg-[#1F3342] cursor-pointer"
            >
              Tutup Ringkasan
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
