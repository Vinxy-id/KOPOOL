import React from 'react';
import {
  MessageSquare,
  QrCode,
  ShoppingCart,
  Store,
  Users,
  Wallet,
} from 'lucide-react';
import { KopoolLogo } from './KopoolBrand';
import { useKopool } from '../context/KopoolContext';
import { ScreenId, formatRupiah, formatRupiahShort } from '../data/kopoolData';

interface AppShellProps {
  children: React.ReactNode;
}

interface NavTab {
  id: ScreenId;
  label: string;
  desktopLabel: string;
  icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
}

const PRIMARY_TABS: NavTab[] = [
  { id: 'pool', label: 'Pool', desktopLabel: 'Beranda Pool', icon: Store },
  { id: 'shu', label: 'SHU', desktopLabel: 'Smart-SHU', icon: Wallet },
  { id: 'crate', label: 'Crate', desktopLabel: 'KOPMA Hub', icon: QrCode },
  { id: 'profil', label: 'Profil', desktopLabel: 'Profil Anggota', icon: Users },
];

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const {
    currentScreen,
    navigate,
    memberName,
    memberCode,
    memberRole,
    totalSavings,
    estimatedShu,
    openCheckoutWithCommodity,
    checkoutSelection,
  } = useKopool();

  const showMobileBottomNav =
    currentScreen === 'pool' ||
    currentScreen === 'shu' ||
    currentScreen === 'crate' ||
    currentScreen === 'profil';

  return (
    <div className="min-h-screen w-full bg-[#F4F8FB]">
      <div className="w-full max-w-[430px] lg:max-w-6xl mx-auto lg:px-6 lg:py-6 lg:grid lg:grid-cols-[248px_1fr] lg:gap-6 lg:items-start">
        {/* Desktop Sidebar Navigation */}
        <aside
          aria-label="Navigasi Desktop KOPOOL"
          className="hidden lg:flex flex-col bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm sticky top-6 gap-4"
        >
          <button
            type="button"
            onClick={() => navigate('splash')}
            className="flex items-center gap-2.5 text-left hover:opacity-90 transition-opacity cursor-pointer"
          >
            <KopoolLogo size={36} className="shrink-0" />
            <div className="min-w-0">
              <p className="text-[15px] font-extrabold text-[#1F3342] leading-tight">
                KOPOOL
              </p>
              <p className="text-[11px] font-medium text-[#466175] truncate">
                {memberRole} • Ring-1
              </p>
            </div>
          </button>

          <div className="bg-[#EDF6F8] border border-[#DCE7EE] rounded-[8px] p-3 flex flex-col gap-1">
            <p className="text-[12px] font-bold text-[#1D3546] truncate">
              {memberName}
            </p>
            <p className="text-[11px] font-medium text-[#466175] truncate">
              {memberCode}
            </p>
            <div className="pt-2 mt-1 border-t border-[#DCE7EE] flex items-center justify-between text-[11px] tabular-nums">
              <span className="text-[#466175]">Total Hemat</span>
              <span className="font-bold text-[#193344]">
                {formatRupiahShort(totalSavings)}
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] tabular-nums">
              <span className="text-[#466175]">Estimasi SHU</span>
              <span className="font-bold text-[#2A495E]">
                {formatRupiah(estimatedShu)}
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-1">
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentScreen === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigate(tab.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[42px] px-3 rounded-[8px] flex items-center gap-2.5 text-[12px] font-bold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#2A495E] text-white'
                      : 'text-[#466175] hover:bg-[#EDF6F8] hover:text-[#1D3546]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" aria-hidden />
                  <span className="truncate">{tab.desktopLabel}</span>
                </button>
              );
            })}

            <div className="my-1 border-t border-[#DCE7EE]" />

            <button
              type="button"
              onClick={() =>
                openCheckoutWithCommodity(
                  checkoutSelection.commodityId,
                  checkoutSelection.qty
                )
              }
              aria-current={currentScreen === 'checkout' ? 'page' : undefined}
              className={`min-h-[42px] px-3 rounded-[8px] flex items-center gap-2.5 text-[12px] font-bold transition-colors cursor-pointer ${
                currentScreen === 'checkout'
                  ? 'bg-[#2A495E] text-white'
                  : 'text-[#466175] hover:bg-[#EDF6F8] hover:text-[#1D3546]'
              }`}
            >
              <ShoppingCart className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">Checkout QRIS</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('wa-bot')}
              aria-current={currentScreen === 'wa-bot' ? 'page' : undefined}
              className={`min-h-[42px] px-3 rounded-[8px] flex items-center gap-2.5 text-[12px] font-bold transition-colors cursor-pointer ${
                currentScreen === 'wa-bot'
                  ? 'bg-[#2A495E] text-white'
                  : 'text-[#466175] hover:bg-[#EDF6F8] hover:text-[#1D3546]'
              }`}
            >
              <MessageSquare className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">WhatsApp Bot</span>
            </button>
          </nav>
        </aside>

        {/* Active Screen Viewport */}
        <div className="w-full lg:bg-[#F4F8FB] lg:border lg:border-[#DCE7EE] lg:rounded-[12px] lg:shadow-sm lg:overflow-hidden">
          {children}
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (4 Tab) */}
      {showMobileBottomNav && (
        <nav
          aria-label="Navigasi Utama"
          className="lg:hidden fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] bg-white border-t border-[#DCE7EE] z-40"
        >
          <ul className="grid grid-cols-4 h-16 items-center">
            {PRIMARY_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = currentScreen === tab.id;
              return (
                <li key={tab.id}>
                  <button
                    type="button"
                    onClick={() => navigate(tab.id)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`w-full min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                      isActive
                        ? 'text-[#2A495E]'
                        : 'text-[#466175] hover:text-[#2A495E]'
                    }`}
                  >
                    <Icon className="w-5 h-5" aria-hidden />
                    <span className="text-[10px] leading-[1.1] font-bold">
                      {tab.label}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </div>
  );
};
