import React from 'react';
import { KopoolLogo } from '../components/KopoolBrand';
import { ResilientImage } from '../components/ResilientImage';
import { useKopool } from '../context/KopoolContext';
import { STITCH_IMAGES } from '../data/kopoolData';

export const SplashScreen: React.FC = () => {
  const { navigate } = useKopool();

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#C3D6E2] via-[#8FAABA] to-[#5A7D91] relative overflow-hidden flex flex-col">
      <ResilientImage
        src={STITCH_IMAGES.splashBg}
        alt=""
        ariaHidden
        className="absolute inset-0 w-full h-full object-cover opacity-20 mix-blend-multiply pointer-events-none"
      />

      <div className="relative z-10 flex-1 w-full max-w-5xl mx-auto px-6 py-6 flex flex-col lg:grid lg:grid-cols-12 lg:items-center lg:gap-12 justify-between">
        {/* Desktop Editorial Context (hidden on mobile so mobile stays 100% faithful to Stitch) */}
        <div className="hidden lg:flex lg:col-span-6 flex-col gap-6 text-[#1F3342]">
          <span className="inline-flex w-fit items-center px-3 py-1 rounded-full bg-white/90 text-[#1F3342] text-[11px] font-bold tracking-wide shadow-sm">
            KOPMA EXPO 2026 • UNIVERSITAS BHINNEKA PGRI
          </span>
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight text-balance">
            Konsolidasi Belanja UMKM &amp; Pasokan Petani Lokal dalam Satu Pool.
          </h2>
          <p className="text-base font-medium text-[#1D3546]/90 max-w-lg leading-relaxed">
            Platform koperasi multipihak dengan AI Smart Restock, pembayaran QRIS Escrow yang aman, sirkularitas Reusable Crate QR, dan transparansi Smart-SHU real-time.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-2">
            <div className="bg-white/85 backdrop-blur-sm rounded-xl p-4 border border-white/60 shadow-sm">
              <p className="text-xl font-extrabold text-[#1F3342] tabular-nums">50 UMKM</p>
              <p className="text-xs font-medium text-[#466175] mt-1">Batch Pagi Ring-1</p>
            </div>
            <div className="bg-white/85 backdrop-blur-sm rounded-xl p-4 border border-white/60 shadow-sm">
              <p className="text-xl font-extrabold text-[#1F3342] tabular-nums">-13% HPP</p>
              <p className="text-xs font-medium text-[#466175] mt-1">Hemat Belanja Bahan</p>
            </div>
            <div className="bg-white/85 backdrop-blur-sm rounded-xl p-4 border border-white/60 shadow-sm">
              <p className="text-xl font-extrabold text-[#1F3342] tabular-nums">96% Retur</p>
              <p className="text-xs font-medium text-[#466175] mt-1">Reusable Crate QR</p>
            </div>
          </div>
        </div>

        {/* Faithful Mobile / Stage Column */}
        <div className="flex-1 w-full max-w-[390px] mx-auto lg:col-span-6 flex flex-col justify-between min-h-[calc(100vh-48px)] lg:min-h-0 lg:gap-6">
          {/* Top Competition Tag (visible on mobile/tablet) */}
          <header className="flex justify-center pt-3 lg:hidden">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-white text-[#1F3342] text-[10px] font-bold tracking-wide shadow-sm">
              KOPMA EXPO 2026 • UNIVERSITAS BHINNEKA PGRI
            </span>
          </header>

          {/* Center Brand Mark & Wordmark */}
          <main className="flex flex-col items-center text-center gap-4 my-auto">
            <div className="bg-white/95 p-5 rounded-[20px] shadow-xl flex flex-col items-center gap-3 w-full">
              <KopoolLogo size={96} />

              <div className="flex flex-col gap-1">
                <h1 className="text-[26px] leading-[1.15] font-extrabold tracking-wider text-[#1F3342]">
                  KOPOOL
                </h1>
                <p className="text-[11px] leading-[1.2] font-bold tracking-wide uppercase text-[#2A495E]">
                  Cooperative Demand-Pooling
                </p>
                <p className="text-[12px] leading-[1.4] font-medium text-[#466175] text-pretty mt-1">
                  Koperasi Multipihak Digital untuk UMKM Kuliner, KOPMA Kampus &amp; Petani Lokal.
                </p>
              </div>
            </div>
          </main>

          {/* Bottom Actions */}
          <footer className="flex flex-col gap-2 pb-3 lg:pb-0">
            <button
              type="button"
              onClick={() => navigate('login')}
              className="w-full min-h-[44px] bg-[#1F3342] text-white rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center shadow-md hover:bg-[#2A495E] transition-colors duration-150 cursor-pointer"
            >
              Masuk Anggota
            </button>
            <button
              type="button"
              onClick={() => navigate('pool')}
              className="w-full min-h-[44px] bg-white text-[#1F3342] rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center hover:bg-[#E6F5F6] transition-colors duration-150 cursor-pointer shadow-sm"
            >
              Jelajahi Demo Pool
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};
