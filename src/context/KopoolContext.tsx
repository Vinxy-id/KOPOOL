import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CrateRecord,
  INITIAL_COMMODITIES,
  INITIAL_CRATES,
  INITIAL_SHU_LOGS,
  INITIAL_WA_MESSAGES,
  MemberRole,
  PoolCommodity,
  ScreenId,
  ShuLogEntry,
  WaMessage,
} from '../data/kopoolData';

export interface CheckoutSelection {
  commodityId: string;
  qty: number;
}

interface KopoolState {
  currentScreen: ScreenId;
  previousScreen: ScreenId;
  memberName: string;
  memberCode: string;
  memberPhone: string;
  memberRole: MemberRole;
  totalSavings: number;
  estimatedShu: number;
  shuPoints: number;
  simpananWajib: number;
  simpananSukarela: number;
  kopoolProActive: boolean;
  ratVoteConfirmed: boolean;
  crates: CrateRecord[];
  plasticBagsSaved: number;
  packagingKgSaved: number;
  commodities: PoolCommodity[];
  shuLogs: ShuLogEntry[];
  waMessages: WaMessage[];
  checkoutSelection: CheckoutSelection;
}

const STORAGE_KEY = 'kopool_app_state_v1';

const DEFAULT_STATE: KopoolState = {
  currentScreen: 'splash',
  previousScreen: 'pool',
  memberName: 'Warung Bu Sari',
  memberCode: 'Anggota #014',
  memberPhone: '0812-3456-7890',
  memberRole: 'UMKM Kuliner',
  totalSavings: 1420000,
  estimatedShu: 1845000,
  shuPoints: 2480,
  simpananWajib: 300000,
  simpananSukarela: 650000,
  kopoolProActive: true,
  ratVoteConfirmed: true,
  crates: INITIAL_CRATES,
  plasticBagsSaved: 1420,
  packagingKgSaved: 185,
  commodities: INITIAL_COMMODITIES,
  shuLogs: INITIAL_SHU_LOGS,
  waMessages: INITIAL_WA_MESSAGES,
  checkoutSelection: {
    commodityId: 'telur-204',
    qty: 15,
  },
};

interface KopoolContextValue extends KopoolState {
  navigate: (screen: ScreenId) => void;
  goBack: () => void;
  setMemberRole: (role: MemberRole) => void;
  setMemberPhone: (phone: string) => void;
  openCheckoutWithCommodity: (commodityId: string, customQty?: number) => void;
  updateCheckoutQty: (qty: number) => void;
  confirmPoolPayment: (paymentMethod: 'qris' | 'simpanan') => {
    success: boolean;
    message: string;
  };
  scanNextCrate: () => { scannedCode: string | null; pointsAwarded: number };
  toggleKopoolPro: () => void;
  sendWaCommand: (rawText: string) => void;
  resetDemoState: () => void;
}

const KopoolContext = createContext<KopoolContextValue | null>(null);

function loadPersistedState(): KopoolState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<KopoolState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export const KopoolProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [state, setState] = useState<KopoolState>(() => loadPersistedState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate = (screen: ScreenId) => {
    setState((prev) => ({
      ...prev,
      previousScreen:
        prev.currentScreen !== 'checkout' && prev.currentScreen !== 'wa-bot'
          ? prev.currentScreen
          : prev.previousScreen,
      currentScreen: screen,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setState((prev) => ({
      ...prev,
      currentScreen: prev.previousScreen || 'pool',
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setMemberRole = (role: MemberRole) => {
    setState((prev) => ({ ...prev, memberRole: role }));
  };

  const setMemberPhone = (phone: string) => {
    setState((prev) => ({ ...prev, memberPhone: phone }));
  };

  const openCheckoutWithCommodity = (commodityId: string, customQty?: number) => {
    setState((prev) => {
      const target = prev.commodities.find((c) => c.id === commodityId);
      const qty = customQty ?? target?.defaultQty ?? 1;
      return {
        ...prev,
        previousScreen:
          prev.currentScreen !== 'checkout' ? prev.currentScreen : prev.previousScreen,
        checkoutSelection: { commodityId, qty },
        currentScreen: 'checkout',
      };
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const updateCheckoutQty = (qty: number) => {
    const safeQty = Math.max(1, Math.min(100, qty));
    setState((prev) => ({
      ...prev,
      checkoutSelection: { ...prev.checkoutSelection, qty: safeQty },
    }));
  };

  const confirmPoolPayment = (paymentMethod: 'qris' | 'simpanan') => {
    const item = state.commodities.find(
      (c) => c.id === state.checkoutSelection.commodityId
    );
    if (!item) {
      return { success: false, message: 'Komoditas tidak ditemukan.' };
    }
    const qty = state.checkoutSelection.qty;
    const total = item.price * qty;
    const savings = (item.marketPrice - item.price) * qty;
    const pointsEarned = Math.max(10, Math.round(qty * item.pointsPerOrderBase));

    if (paymentMethod === 'simpanan' && state.simpananSukarela < total) {
      return {
        success: false,
        message: 'Saldo Simpanan Sukarela tidak mencukupi. Gunakan QRIS Kolektif.',
      };
    }

    setState((prev) => {
      const newLog: ShuLogEntry = {
        id: `log-${Date.now()}`,
        title: `Pool ${item.poolNumber} • ${item.name} ${qty}${item.unit}`,
        subtitle: `Hemat Rp ${savings.toLocaleString('id-ID')} vs pasar`,
        points: pointsEarned,
      };
      const updatedCommodities = prev.commodities.map((c) =>
        c.id === item.id
          ? { ...c, quotaPct: Math.min(100, c.quotaPct + 4) }
          : c
      );
      return {
        ...prev,
        totalSavings: prev.totalSavings + savings,
        shuPoints: prev.shuPoints + pointsEarned,
        estimatedShu: prev.estimatedShu + pointsEarned * 750,
        simpananSukarela:
          paymentMethod === 'simpanan'
            ? prev.simpananSukarela - total
            : prev.simpananSukarela,
        commodities: updatedCommodities,
        shuLogs: [newLog, ...prev.shuLogs],
      };
    });

    return { success: true, message: 'Pesanan berhasil dikonfirmasi.' };
  };

  const scanNextCrate = () => {
    const pendingCrate = state.crates.find((c) => c.status === 'OTW');
    if (!pendingCrate) {
      // Create a fresh returned crate batch simulation if all are already OK
      const nextNum = 105 + state.crates.length;
      const newCode = `#CR-${nextNum}`;
      setState((prev) => ({
        ...prev,
        crates: [
          {
            id: `cr-${nextNum}`,
            code: newCode,
            location: 'Warung Bu Sari',
            note: '1 crate kosong retur QR',
            status: 'OK',
          },
          ...prev.crates,
        ],
        plasticBagsSaved: prev.plasticBagsSaved + 25,
        packagingKgSaved: prev.packagingKgSaved + 3,
        shuPoints: prev.shuPoints + 10,
        estimatedShu: prev.estimatedShu + 7500,
        shuLogs: [
          {
            id: `log-cr-${Date.now()}`,
            title: `Retur Crate ${newCode}`,
            subtitle: 'Bonus sirkular tepat waktu',
            points: 10,
          },
          ...prev.shuLogs,
        ],
      }));
      return { scannedCode: newCode, pointsAwarded: 10 };
    }

    setState((prev) => ({
      ...prev,
      crates: prev.crates.map((c) =>
        c.id === pendingCrate.id
          ? { ...c, status: 'OK', note: '1 crate kosong retur QR' }
          : c
      ),
      plasticBagsSaved: prev.plasticBagsSaved + 30,
      packagingKgSaved: prev.packagingKgSaved + 4,
      shuPoints: prev.shuPoints + 10,
      estimatedShu: prev.estimatedShu + 7500,
      shuLogs: [
        {
          id: `log-cr-${Date.now()}`,
          title: `Retur Crate ${pendingCrate.code}`,
          subtitle: 'Bonus sirkular tepat waktu',
          points: 10,
        },
        ...prev.shuLogs,
      ],
    }));

    return { scannedCode: pendingCrate.code, pointsAwarded: 10 };
  };

  const toggleKopoolPro = () => {
    setState((prev) => ({ ...prev, kopoolProActive: !prev.kopoolProActive }));
  };

  const sendWaCommand = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed) return;
    const upper = trimmed.toUpperCase();
    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}.${String(
      now.getMinutes()
    ).padStart(2, '0')}`;

    const userMsg: WaMessage = {
      id: `wa-u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
      time: timeStr,
    };

    // Match commands like "POOL BERAS 25KG" or "POOL TELUR 10" or "YA"
    let botReply: WaMessage;

    if (upper === 'YA' || upper.startsWith('OK') || upper.startsWith('KONFIRMASI')) {
      // Find latest poolReply in conversation
      const lastPoolMsg = [...state.waMessages]
        .reverse()
        .find((m) => m.poolReply)?.poolReply;

      const targetId = lastPoolMsg?.commodityId ?? 'telur-204';
      const targetQty = lastPoolMsg?.qty ?? 15;
      const targetTotal = lastPoolMsg?.total ?? 372000;
      const matchedCommodity = state.commodities.find((c) => c.id === targetId);

      botReply = {
        id: `wa-b-${Date.now() + 1}`,
        sender: 'bot',
        time: timeStr,
        qrisReady: {
          poolNumber: matchedCommodity?.poolNumber ?? '#204',
          total: targetTotal,
          commodityId: targetId,
          qty: targetQty,
        },
      };
    } else if (upper.includes('BERAS') || upper.includes('TELUR') || upper.includes('SAYUR')) {
      const matched = upper.includes('BERAS')
        ? state.commodities.find((c) => c.id === 'beras-205')!
        : upper.includes('SAYUR')
        ? state.commodities.find((c) => c.id === 'sayur-206')!
        : state.commodities.find((c) => c.id === 'telur-204')!;

      const numMatch = upper.match(/\d+/);
      const qty = numMatch ? Math.max(1, Math.min(100, parseInt(numMatch[0], 10))) : matched.defaultQty;
      const total = matched.price * qty;
      const savings = (matched.marketPrice - matched.price) * qty;
      const points = Math.max(10, Math.round(qty * matched.pointsPerOrderBase));

      botReply = {
        id: `wa-b-${Date.now() + 1}`,
        sender: 'bot',
        time: timeStr,
        poolReply: {
          poolTitle: `Pool ${matched.poolNumber} — ${matched.name}`,
          supplier: matched.supplier,
          qty,
          unit: matched.unit,
          unitPrice: matched.price,
          total,
          savings,
          points,
          deliveryNote: `Estimasi Poin SHU: +${points} pts • Antar: Besok 06.30 WIB (1 Reusable Crate QR)`,
          commodityId: matched.id,
        },
      };
    } else {
      botReply = {
        id: `wa-b-${Date.now() + 1}`,
        sender: 'bot',
        time: timeStr,
        text: 'Format cepat: ketik POOL TELUR 15KG, POOL BERAS 25KG, atau POOL SAYUR 5. Balas YA untuk menerbitkan tagihan QRIS Escrow.',
      };
    }

    setState((prev) => ({
      ...prev,
      waMessages: [...prev.waMessages, userMsg, botReply],
    }));
  };

  const resetDemoState = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState(DEFAULT_STATE);
  };

  return (
    <KopoolContext.Provider
      value={{
        ...state,
        navigate,
        goBack,
        setMemberRole,
        setMemberPhone,
        openCheckoutWithCommodity,
        updateCheckoutQty,
        confirmPoolPayment,
        scanNextCrate,
        toggleKopoolPro,
        sendWaCommand,
        resetDemoState,
      }}
    >
      {children}
    </KopoolContext.Provider>
  );
};

export function useKopool() {
  const ctx = useContext(KopoolContext);
  if (!ctx) {
    throw new Error('useKopool must be used within KopoolProvider');
  }
  return ctx;
}
