import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Send } from 'lucide-react';
import { KopoolLogo } from '../components/KopoolBrand';
import { useKopool } from '../context/KopoolContext';
import { formatRupiah } from '../data/kopoolData';

const QUICK_COMMANDS = ['POOL BERAS 25KG', 'POOL SAYUR 5', 'YA'];

export const WaBotScreen: React.FC = () => {
  const { waMessages, sendWaCommand, openCheckoutWithCommodity, navigate } =
    useKopool();
  const [draft, setDraft] = useState('');
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [waMessages.length]);

  const handleSend = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!draft.trim()) return;
    sendWaCommand(draft);
    setDraft('');
  };

  return (
    <div className="flex flex-col min-h-screen lg:min-h-[calc(100vh-32px)] bg-[#F4F8FB] relative pb-28 lg:pb-24">
      {/* Header WA Bot */}
      <header className="bg-gradient-to-r from-[#2A495E] to-[#4E748B] text-white px-4 py-3 flex items-center justify-between gap-2 shadow-sm sticky top-0 z-30 lg:rounded-t-[12px]">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('pool')}
            aria-label="Kembali ke Beranda"
            className="min-h-[44px] min-w-[44px] rounded-[8px] flex items-center justify-center text-white hover:bg-[#1F3342]/40 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <KopoolLogo size={36} bgColor="#1F3342" className="shrink-0" />
          <div>
            <h1 className="text-[14px] leading-tight font-bold">
              KOPOOL WA Bot
            </h1>
            <p className="text-[11px] leading-[1.3] font-medium text-[#B9E4E7]">
              Pemesanan 1-Klik • Aktif
            </p>
          </div>
        </div>
        <span className="inline-flex items-center px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold shrink-0">
          Resmi
        </span>
      </header>

      {/* Chat Thread */}
      <main className="flex-1 px-4 pt-4 flex flex-col gap-3 max-w-2xl w-full mx-auto">
        <div className="flex justify-center">
          <span className="px-3 py-1 rounded-full bg-white border border-[#DCE7EE] text-[10px] font-bold text-[#466175]">
            Hari Ini • 14.12 WIB
          </span>
        </div>

        {waMessages.map((msg) => {
          if (msg.sender === 'user') {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="bg-[#2A495E] text-white rounded-[12px] rounded-br-[6px] px-3 py-2 max-w-[80%] shadow-sm">
                  <p className="text-[12px] font-bold">{msg.text}</p>
                  <p className="text-[10px] font-bold text-[#B9E4E7] text-right mt-1 tabular-nums">
                    {msg.time}
                  </p>
                </div>
              </div>
            );
          }

          if (msg.poolReply) {
            const pr = msg.poolReply;
            return (
              <div key={msg.id} className="flex justify-start">
                <div className="bg-white border border-[#DCE7EE] rounded-[12px] rounded-bl-[6px] p-3 max-w-[88%] shadow-sm flex flex-col gap-1">
                  <p className="text-[13px] font-bold text-[#1F3342]">
                    {pr.poolTitle}
                  </p>
                  <p className="text-[11px] font-medium text-[#466175]">
                    {pr.supplier}
                  </p>
                  <div className="bg-[#F4F8FB] rounded-[8px] p-2 border border-[#DCE7EE] flex flex-col gap-1 mt-1">
                    <p className="text-[12px] font-medium text-[#1D3546] tabular-nums">
                      Qty: {pr.qty} {pr.unit} × {formatRupiah(pr.unitPrice)} ={' '}
                      <strong className="font-bold">
                        {formatRupiah(pr.total)}
                      </strong>
                    </p>
                    <p className="text-[11px] font-medium text-[#2A495E] tabular-nums">
                      Hemat {formatRupiah(pr.savings)} vs harga pasar
                    </p>
                    <p className="text-[11px] font-medium text-[#466175] tabular-nums">
                      {pr.deliveryNote}
                    </p>
                  </div>
                  <p className="text-[11px] font-medium text-[#1D3546] mt-1">
                    Balas <strong className="font-bold">YA</strong> untuk terima kode QRIS pembayaran.
                  </p>
                </div>
              </div>
            );
          }

          if (msg.qrisReady) {
            const qr = msg.qrisReady;
            return (
              <div key={msg.id} className="flex justify-start">
                <div className="bg-[#E6F5F6] border border-[#9AD3D8] rounded-[12px] rounded-bl-[6px] p-3 max-w-[88%] shadow-sm flex flex-col gap-2">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-bold text-[#1F3342]">
                      Tagihan QRIS Siap
                    </p>
                    <span className="px-2 py-1 rounded-full bg-[#B9E4E7] text-[#193344] text-[10px] font-bold">
                      Escrow
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#1D3546] tabular-nums">
                    Total {formatRupiah(qr.total)} untuk Pool {qr.poolNumber}. Dana aman di escrow hingga barang lolos QC 05.00 WIB.
                  </p>
                  <button
                    type="button"
                    onClick={() => openCheckoutWithCommodity(qr.commodityId, qr.qty)}
                    className="min-h-[44px] px-3 bg-[#2A495E] text-white rounded-[6px] text-[11px] font-bold inline-flex items-center justify-center hover:bg-[#1F3342] transition-colors duration-150 cursor-pointer"
                  >
                    Buka Kode QRIS
                  </button>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="flex justify-start">
              <div className="bg-white border border-[#DCE7EE] rounded-[12px] rounded-bl-[6px] p-3 max-w-[88%] shadow-sm">
                <p className="text-[12px] font-medium text-[#1D3546]">
                  {msg.text}
                </p>
                <p className="text-[10px] font-bold text-[#829CAE] mt-1 tabular-nums">
                  {msg.time}
                </p>
              </div>
            </div>
          );
        })}

        <div ref={threadEndRef} />
      </main>

      {/* Bottom Quick Command Bar */}
      <footer className="fixed bottom-0 left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:sticky lg:bottom-0 w-full max-w-[430px] lg:max-w-full bg-white border-t border-[#DCE7EE] px-4 py-2 z-40 flex flex-col gap-2">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => sendWaCommand(cmd)}
              className="px-2.5 py-1 rounded-full bg-[#EDF6F8] border border-[#DCE7EE] text-[10px] font-bold text-[#2A495E] hover:bg-[#B9E4E7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {cmd}
            </button>
          ))}
        </div>
        <form onSubmit={handleSend} className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-label="Ketik perintah WA Bot"
            placeholder="Ketik POOL BERAS 25KG..."
            className="flex-1 min-h-[44px] rounded-full border border-[#DCE7EE] bg-[#F4F8FB] px-3 text-[12px] font-medium text-[#1D3546] focus:outline-none focus:border-[#2A495E] focus:ring-1 focus:ring-[#2A495E]"
          />
          <button
            type="submit"
            aria-label="Kirim pesan"
            className="min-h-[44px] min-w-[44px] rounded-full bg-[#2A495E] text-white flex items-center justify-center shrink-0 hover:bg-[#1F3342] transition-colors cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
          </button>
        </form>
      </footer>
    </div>
  );
};
