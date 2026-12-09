import React, { useState } from 'react';
import {
  BarChart3,
  ChevronRight,
  LogOut,
  MessageSquare,
  RotateCcw,
  Shield,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { ResilientImage } from '../components/ResilientImage';
import { useKopool } from '../context/KopoolContext';
import { STITCH_IMAGES, formatRupiah } from '../data/kopoolData';

type DetailModalType = 'pro' | 'equity' | 'ambassador' | null;

export const ProfilScreen: React.FC = () => {
  const {
    memberName,
    memberCode,
    estimatedShu,
    kopoolProActive,
    simpananWajib,
    simpananSukarela,
    toggleKopoolPro,
    navigate,
    resetDemoState,
  } = useKopool();

  const [activeModal, setActiveModal] = useState<DetailModalType>(null);

  return (
    <div className="flex flex-col min-h-screen lg:min-h-0 bg-[#F4F8FB] pb-24 lg:pb-8 relative">
      {/* Header */}
      <header className="bg-white border-b border-[#DCE7EE] px-4 py-3 flex items-center justify-between lg:rounded-t-[12px]">
        <h1 className="text-[18px] leading-[1.2] font-extrabold text-[#1F3342]">
          Profil Anggota
        </h1>
        <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold">
          UMKM Aktif
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-3">
        {/* Member Identity Card */}
        <section aria-label="Identitas Anggota">
          <div className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex items-center gap-3">
            <ResilientImage
              src={STITCH_IMAGES.avatarBuSari}
              alt="Bu Sari"
              fallbackLabel="Bu Sari"
              className="w-14 h-14 rounded-full object-cover shrink-0 border border-[#DCE7EE]"
            />
            <div className="flex-1 min-w-0">
              <h2 className="text-[14px] font-bold text-[#1D3546] truncate">
                {memberName}
              </h2>
              <p className="text-[11px] font-medium text-[#466175] truncate">
                {memberCode} • Kantin Ring-1 Kampus
              </p>
            </div>
          </div>
        </section>

        {/* Wallet / SHU Balance Row */}
        <section aria-label="Ringkasan Saldo SHU">
          <button
            type="button"
            onClick={() => navigate('shu')}
            className="w-full bg-gradient-to-r from-[#26465B] to-[#3C6E80] text-white rounded-[12px] p-4 shadow-sm flex items-center justify-between gap-2 text-left hover:opacity-95 transition-opacity cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-[8px] bg-[#1F3342] text-[#B9E4E7] flex items-center justify-center shrink-0">
                <Wallet className="w-[18px] h-[18px]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-[11px] font-medium text-[#B9E4E7]">
                  Estimasi Smart-SHU
                </p>
                <p className="text-[14px] font-bold tabular-nums">
                  {formatRupiah(estimatedShu)}
                </p>
              </div>
            </div>
            <ChevronRight className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>
        </section>

        {/* Settings & Membership Menu */}
        <section aria-label="Menu Keanggotaan dan Layanan">
          <div className="bg-white border border-[#DCE7EE] rounded-[12px] divide-y divide-[#DCE7EE] shadow-sm overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveModal('pro')}
              className="w-full p-3 flex items-center justify-between gap-2 text-left hover:bg-[#F4F8FB] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6F5F6] text-[#2A495E] flex items-center justify-center shrink-0">
                  <BarChart3 className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    KOPOOL Pro (SaaS)
                  </p>
                  <p className="text-[11px] font-medium text-[#466175] tabular-nums">
                    Prediksi stok 7 hari • Rp 49.000/bln
                  </p>
                </div>
              </div>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                  kopoolProActive
                    ? 'bg-[#B9E4E7] text-[#193344]'
                    : 'bg-[#E2ECF2] text-[#466175]'
                }`}
              >
                {kopoolProActive ? 'Aktif' : 'Nonaktif'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => navigate('wa-bot')}
              className="w-full p-3 flex items-center justify-between gap-2 text-left hover:bg-[#F4F8FB] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6F5F6] text-[#2A495E] flex items-center justify-center shrink-0">
                  <MessageSquare
                    className="w-[18px] h-[18px]"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    WhatsApp Business Bot
                  </p>
                  <p className="text-[11px] font-medium text-[#466175]">
                    Pesan 1-klik via chat otomatis
                  </p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#EDF6F8] text-[#1D3546] text-[10px] font-bold shrink-0">
                Terhubung
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('equity')}
              className="w-full p-3 flex items-center justify-between gap-2 text-left hover:bg-[#F4F8FB] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6F5F6] text-[#2A495E] flex items-center justify-center shrink-0">
                  <Shield className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    Ekuitas Simpanan Koperasi
                  </p>
                  <p className="text-[11px] font-medium text-[#466175] tabular-nums">
                    Pokok Rp 50 rb • Wajib Rp 25 rb/bln
                  </p>
                </div>
              </div>
              <ChevronRight
                className="w-4 h-4 text-[#829CAE] shrink-0"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setActiveModal('ambassador')}
              className="w-full p-3 flex items-center justify-between gap-2 text-left hover:bg-[#F4F8FB] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#E6F5F6] text-[#2A495E] flex items-center justify-center shrink-0">
                  <Users className="w-[18px] h-[18px]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-[13px] font-bold text-[#1D3546]">
                    Duta Mahasiswa KOPMA
                  </p>
                  <p className="text-[11px] font-medium text-[#466175]">
                    Pendampingan UMKM Ring-1
                  </p>
                </div>
              </div>
              <ChevronRight
                className="w-4 h-4 text-[#829CAE] shrink-0"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>

        {/* Account Actions */}
        <section aria-label="Pengaturan Akun" className="grid grid-cols-2 gap-2 pt-1">
          <button
            type="button"
            onClick={() => navigate('login')}
            className="min-h-[44px] px-3 bg-white border border-[#DCE7EE] rounded-[8px] text-[11px] font-bold text-[#1D3546] inline-flex items-center justify-center gap-1.5 hover:bg-[#EDF6F8] transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Ganti Peran</span>
          </button>
          <button
            type="button"
            onClick={resetDemoState}
            className="min-h-[44px] px-3 bg-white border border-[#DCE7EE] rounded-[8px] text-[11px] font-bold text-[#466175] inline-flex items-center justify-center gap-1.5 hover:bg-[#EDF6F8] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>
        </section>
      </main>

      {/* Contextual Detail Modal */}
      {activeModal && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-[#1F3342]/60 z-50 flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[358px] bg-white rounded-[12px] p-4 shadow-xl flex flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-[14px] font-bold text-[#1D3546]">
                  {activeModal === 'pro' && 'KOPOOL Pro (SaaS)'}
                  {activeModal === 'equity' && 'Ekuitas Simpanan Koperasi'}
                  {activeModal === 'ambassador' && 'Duta Mahasiswa KOPMA'}
                </h3>
                <p className="text-[11px] font-medium text-[#466175]">
                  {activeModal === 'pro' && 'Prediksi AI Smart Restock 7 Hari'}
                  {activeModal === 'equity' && 'Buku Ekuitas Terpisah Anggota #014'}
                  {activeModal === 'ambassador' && 'Pendampingan Teknis KOPMA UBHI'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="Tutup"
                className="min-h-[44px] min-w-[44px] flex items-center justify-center text-[#466175] cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'pro' && (
              <>
                <div className="bg-[#EDF6F8] border border-[#DCE7EE] rounded-[8px] p-3 flex flex-col gap-1.5 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-[#466175]">Telur Ayam Ras</span>
                    <span className="font-bold text-[#1D3546] tabular-nums">
                      Habis ~18 jam
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#466175]">Beras Medium</span>
                    <span className="font-bold text-[#1D3546] tabular-nums">
                      Habis ~3 hari
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#466175]">Paket Sayur</span>
                    <span className="font-bold text-[#1D3546] tabular-nums">
                      Restock rutin 06.30
                    </span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={toggleKopoolPro}
                  className="w-full min-h-[44px] bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold cursor-pointer"
                >
                  {kopoolProActive
                    ? 'Nonaktifkan Langganan Demo'
                    : 'Aktifkan KOPOOL Pro'}
                </button>
              </>
            )}

            {activeModal === 'equity' && (
              <div className="bg-[#EDF6F8] border border-[#DCE7EE] rounded-[8px] p-3 flex flex-col gap-2 text-[12px] tabular-nums">
                <div className="flex justify-between">
                  <span className="text-[#466175]">Simpanan Pokok</span>
                  <span className="font-bold text-[#1D3546]">Rp 50.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#466175]">Simpanan Wajib (12 bln)</span>
                  <span className="font-bold text-[#1D3546]">
                    {formatRupiah(simpananWajib)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#DCE7EE] pt-2">
                  <span className="text-[#466175]">Simpanan Sukarela</span>
                  <span className="font-bold text-[#2A495E]">
                    {formatRupiah(simpananSukarela)}
                  </span>
                </div>
              </div>
            )}

            {activeModal === 'ambassador' && (
              <div className="bg-[#EDF6F8] border border-[#DCE7EE] rounded-[8px] p-3 flex flex-col gap-1 text-[12px]">
                <p className="font-bold text-[#1D3546]">
                  Nadia Putri • Koordinator Hub Ring-1
                </p>
                <p className="text-[#466175]">
                  Fakultas Ekonomi &amp; Bisnis • Universitas Bhinneka PGRI
                </p>
                <p className="text-[#2A495E] font-medium pt-1">
                  Jadwal QC &amp; Serah-Terima Crate: Setiap hari 05.00–07.00 WIB
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={() => setActiveModal(null)}
              className="w-full min-h-[44px] bg-[#F4F8FB] border border-[#DCE7EE] text-[#1D3546] rounded-[6px] text-[12px] font-bold cursor-pointer"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
