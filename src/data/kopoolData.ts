export type ScreenId =
  | 'splash'
  | 'login'
  | 'pool'
  | 'shu'
  | 'crate'
  | 'profil'
  | 'checkout'
  | 'wa-bot';

export type MemberRole = 'UMKM Kuliner' | 'KOPMA Hub' | 'Pemasok';

export type CommodityCategory = 'Telur' | 'Beras' | 'Minyak' | 'Sayur';

export interface PoolCommodity {
  id: string;
  poolNumber: string;
  name: string;
  supplier: string;
  category: CommodityCategory;
  discountPct: number;
  quotaPct: number;
  price: number;
  marketPrice: number;
  unit: string;
  defaultQty: number;
  pointsPerOrderBase: number;
  locked: boolean;
  lockedNote?: string;
  imageUrl: string;
}

export interface CrateRecord {
  id: string;
  code: string;
  location: string;
  note: string;
  status: 'OK' | 'OTW';
}

export interface ShuLogEntry {
  id: string;
  title: string;
  subtitle: string;
  points: number;
  isRat?: boolean;
}

export interface WaMessage {
  id: string;
  sender: 'user' | 'bot';
  text?: string;
  time: string;
  poolReply?: {
    poolTitle: string;
    supplier: string;
    qty: number;
    unit: string;
    unitPrice: number;
    total: number;
    savings: number;
    points: number;
    deliveryNote: string;
    commodityId: string;
  };
  qrisReady?: {
    poolNumber: string;
    total: number;
    commodityId: string;
    qty: number;
  };
}

export const STITCH_IMAGES = {
  splashBg:
    'https://lh3.googleusercontent.com/aida/ALJJyrA-u8V6ChT1mlGa0mWSD9IoR9ixrc9lhzw9a2b8apkKltmv-yXjJc54wdMkfL50RdUQDMbZ08MMdbYr_gFKgF9gKFN5XK-FTSKJXjEoqOfjJyJFmb7YygECtwqE2DR7ZTdML8fp-Br1R1r5MU5Q5Z5dOjXQESZH559BDanpGDkknAJibdq8OvGmAUzxzg6O3H4PQXS3jnjOhGMh7pfZgbmXJoDHbaon9iOO7wPgyAw1o1M',
  eggs:
    'https://lh3.googleusercontent.com/aida/ALJJyrCs7aU5XjeKQnVF7-DZboBU6ebwY9bLMLR7dYkiRCLyVszOt263vr2W6247Q_WmS4WdSHwHLlvNpNzHPw9yKr64UgPtxD0jJlH-3sbuZL1Mv096UdvJRJ9zok5H42fN85_1EOenWduqDh8ihFd-X4FlaUa38pWZgRpqVMR53QSt56a-yK9nBH19Sh8akxA2zFOHk7u4X5fU6Y2w2nLHttEquOu6Vf3FGsFmjxRTc5rYKkdmdbYvCS8Z',
  rice:
    'https://lh3.googleusercontent.com/aida/ALJJyrBXaVFCrdEfq96UAU4X5_nMv5VwM6TbXUgkjxyEpSv1OgIZNtS6FQk6-hmZeDud2XqDw1kbshCUoIsxg165ErdZ5r4GCvVAVMn1DvsLEdcoK5Z0W-HhNBsOj7WSm3bMy-ehXYZ1hh2ITYaOPnH3Gm54MfkRjceE34--fF08Da62Prx7Pbf136VM7toEBdkDpa_tnpBAUcQ_jX2ls4_DMaDmtK32a1_PjUAF22xUKExWu1x5UquRThI',
  oil:
    'https://lh3.googleusercontent.com/aida/ALJJyrAd-cZ-8pc5dpEC2ePzQUjj_vhbLtpcUcaEWg817Iy1Kk8GayxBLowUnQCtExBnFJqjOZQIluP4VMdYpdn5DbsSpDg09NUpSvKkgmnF44fgNWHK7Z97WZKgfuy-dIb2EZ86G3LpXFIkHdXIbMI0zc-xTA1SPNxT-o3hlyguU6KvvmQSOuU1YsTk-VTgFgvkm_wNvNYph2Z56aALxu-uQO7GDzljWOmFsj15ExnogrL38EGdJBzL',
  veggies:
    'https://lh3.googleusercontent.com/aida/ALJJyrAXUKzjiZ8SEPn4EhQt5HXnCFbnOAIcEsDsKR3hFPSRfmizCDlRkUGWsR3jD_AM3FfqMPIESzfUmToBn5TRNSaHJIJcQjN03VMfsx7zuuatklwyHUSyYx4KfyLI6oXFnhITkrrZdYAUM7dkvJh5UrOiRgPkd9gM6lg78HICs4-x7d53zfyM9cT2gBCsHFGoT-ipZKbf--NpTz17eWwymKBP7nvq6j7RJHkAAxA6HU8u7m_h9qjIFx_4WMpF',
  avatarBuSari:
    'https://lh3.googleusercontent.com/aida/ALJJyrBGTaU12wG7Y1eGN-ZfQzWrYdRllxT1L6Yqs3DGYoopvyDLIOKcmesF1NF8WGaq3YJsr2K0x3vIce2r2tI-8MLeP3sGN-NOyegnt9xPEZfBFE7x8I4cT8fWYMBVl4kYzugTQ0wG4diD_Mo4ER84kUoG4BpnfNu9FwnJNC2RolkdrZaCRDOY5a66H_k5hJ9DNFEoOsFc-oKkEe8AkB4eYeRzsTFZm_V-BYfwarWc5jTHFKztoKTWLw',
} as const;

export const CATEGORIES: { name: CommodityCategory; imageUrl: string }[] = [
  { name: 'Telur', imageUrl: STITCH_IMAGES.eggs },
  { name: 'Beras', imageUrl: STITCH_IMAGES.rice },
  { name: 'Minyak', imageUrl: STITCH_IMAGES.oil },
  { name: 'Sayur', imageUrl: STITCH_IMAGES.veggies },
];

export const INITIAL_COMMODITIES: PoolCommodity[] = [
  {
    id: 'telur-204',
    poolNumber: '#204',
    name: 'Telur Ayam Ras',
    supplier: 'Koperasi Peternak Blitar',
    category: 'Telur',
    discountPct: 13,
    quotaPct: 84,
    price: 24800,
    marketPrice: 28500,
    unit: 'kg',
    defaultQty: 15,
    pointsPerOrderBase: 3,
    locked: false,
    imageUrl: STITCH_IMAGES.eggs,
  },
  {
    id: 'beras-205',
    poolNumber: '#205',
    name: 'Beras Medium',
    supplier: 'KUD Tani Makmur Kediri',
    category: 'Beras',
    discountPct: 15,
    quotaPct: 86,
    price: 11900,
    marketPrice: 14000,
    unit: 'kg',
    defaultQty: 25,
    pointsPerOrderBase: 2,
    locked: false,
    imageUrl: STITCH_IMAGES.rice,
  },
  {
    id: 'minyak-203',
    poolNumber: '#203',
    name: 'Minyak Goreng 18L',
    supplier: 'Tiba besok 06.30 WIB',
    category: 'Minyak',
    discountPct: 12,
    quotaPct: 100,
    price: 264000,
    marketPrice: 300000,
    unit: 'jerigen',
    defaultQty: 1,
    pointsPerOrderBase: 30,
    locked: true,
    lockedNote: 'Tiba besok 06.30 WIB',
    imageUrl: STITCH_IMAGES.oil,
  },
  {
    id: 'sayur-206',
    poolNumber: '#206',
    name: 'Paket Sayur Segar',
    supplier: 'Gapoktan Agro Lereng Kelud',
    category: 'Sayur',
    discountPct: 14,
    quotaPct: 72,
    price: 18500,
    marketPrice: 21500,
    unit: 'paket',
    defaultQty: 5,
    pointsPerOrderBase: 6,
    locked: false,
    imageUrl: STITCH_IMAGES.veggies,
  },
];

export const INITIAL_CRATES: CrateRecord[] = [
  {
    id: 'cr-042',
    code: '#CR-042',
    location: 'Kantin',
    note: '2 crate kosong retur',
    status: 'OK',
  },
  {
    id: 'cr-088',
    code: '#CR-088',
    location: 'Bu Sari',
    note: '1 crate kosong retur',
    status: 'OK',
  },
  {
    id: 'cr-104',
    code: '#CR-104',
    location: 'Kedai Kopi',
    note: 'Dalam pengantaran rute 2',
    status: 'OTW',
  },
];

export const INITIAL_SHU_LOGS: ShuLogEntry[] = [
  {
    id: 'log-201',
    title: 'Pool #201 • Telur 15kg',
    subtitle: 'Hemat Rp 55.500 vs pasar',
    points: 45,
  },
  {
    id: 'log-198',
    title: 'Pool #198 • Beras 50kg',
    subtitle: 'Hemat Rp 105.000 vs pasar',
    points: 72,
  },
  {
    id: 'log-cr-088',
    title: 'Retur Crate #CR-088',
    subtitle: 'Bonus sirkular tepat waktu',
    points: 10,
  },
];

export const INITIAL_WA_MESSAGES: WaMessage[] = [
  {
    id: 'wa-1',
    sender: 'user',
    text: 'POOL TELUR 15KG',
    time: '14.12',
  },
  {
    id: 'wa-2',
    sender: 'bot',
    time: '14.12',
    poolReply: {
      poolTitle: 'Pool #204 — Telur Ayam Ras',
      supplier: 'Koperasi Peternak Blitar',
      qty: 15,
      unit: 'kg',
      unitPrice: 24800,
      total: 372000,
      savings: 55500,
      points: 45,
      deliveryNote: 'Estimasi Poin SHU: +45 pts • Antar: Besok 06.30 WIB (1 Reusable Crate QR)',
      commodityId: 'telur-204',
    },
  },
  {
    id: 'wa-3',
    sender: 'user',
    text: 'YA',
    time: '14.13',
  },
  {
    id: 'wa-4',
    sender: 'bot',
    time: '14.13',
    qrisReady: {
      poolNumber: '#204',
      total: 372000,
      commodityId: 'telur-204',
      qty: 15,
    },
  },
];

export function formatRupiah(amount: number): string {
  return 'Rp ' + amount.toLocaleString('id-ID');
}

export function formatRupiahShort(amount: number): string {
  if (amount >= 1_000_000) {
    const jt = (amount / 1_000_000).toFixed(2).replace('.', ',');
    return `Rp ${jt} Jt`;
  }
  return formatRupiah(amount);
}
