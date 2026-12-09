import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { KopoolLogo } from '../components/KopoolBrand';
import { useKopool } from '../context/KopoolContext';
import { MemberRole } from '../data/kopoolData';

const ROLES: MemberRole[] = ['UMKM Kuliner', 'KOPMA Hub', 'Pemasok'];

export const LoginScreen: React.FC = () => {
  const {
    memberPhone,
    setMemberPhone,
    memberRole,
    setMemberRole,
    navigate,
  } = useKopool();

  const [otpDigits, setOtpDigits] = useState<string[]>(['4', '8', '2', '9']);
  const [countdown, setCountdown] = useState<number>(45);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = window.setInterval(() => {
      setCountdown((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [countdown]);

  const handleOtpChange = (idx: number, val: string) => {
    const clean = val.replace(/\D/g, '').slice(-1);
    const next = [...otpDigits];
    next[idx] = clean;
    setOtpDigits(next);
    setErrorMsg('');
    if (clean && idx < 3) {
      inputRefs.current[idx + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    idx: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otpDigits[idx] && idx > 0) {
      inputRefs.current[idx - 1]?.focus();
    }
  };

  const handleResend = () => {
    setOtpDigits(['4', '8', '2', '9']);
    setCountdown(45);
    setErrorMsg('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberPhone.trim()) {
      setErrorMsg('Masukkan nomor WhatsApp terlebih dahulu.');
      return;
    }
    if (otpDigits.some((d) => !d)) {
      setErrorMsg('Lengkapi 4 digit kode OTP.');
      return;
    }
    if (memberRole === 'KOPMA Hub') {
      navigate('crate');
    } else {
      navigate('pool');
    }
  };

  const formattedTimer = `00:${String(countdown).padStart(2, '0')}`;

  return (
    <div className="min-h-screen w-full bg-[#F4F8FB] flex flex-col justify-center py-6 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-[390px] mx-auto bg-[#F4F8FB] lg:bg-white lg:border lg:border-[#DCE7EE] lg:rounded-[16px] lg:shadow-sm lg:p-6 flex flex-col justify-between min-h-[calc(100vh-48px)] lg:min-h-0 gap-6"
      >
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => navigate('splash')}
              aria-label="Kembali ke Splash"
              className="min-h-[44px] min-w-[44px] rounded-[8px] bg-white border border-[#DCE7EE] flex items-center justify-center text-[#1D3546] hover:bg-[#E6F5F6] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <span className="text-[11px] font-medium text-[#829CAE]">
              Ring-1 Kampus
            </span>
          </div>

          {/* Brand Header */}
          <header className="flex flex-col items-center text-center gap-2 pt-1">
            <KopoolLogo size={56} />
            <div>
              <h1 className="text-[18px] leading-[1.2] font-extrabold text-[#1F3342]">
                Masuk Anggota KOPOOL
              </h1>
              <p className="text-[12px] leading-[1.4] font-medium text-[#466175] mt-1">
                Verifikasi nomor WhatsApp untuk akses koperasi
              </p>
            </div>
          </header>

          {/* Phone & OTP Card */}
          <section
            aria-label="Formulir Nomor HP dan OTP"
            className="bg-white border border-[#DCE7EE] rounded-[12px] p-4 shadow-sm flex flex-col gap-3"
          >
            <div className="flex flex-col gap-1">
              <label
                htmlFor="phone"
                className="text-[11px] leading-[1.2] font-bold text-[#1D3546]"
              >
                Nomor WhatsApp
              </label>
              <input
                id="phone"
                type="tel"
                value={memberPhone}
                onChange={(e) => {
                  setMemberPhone(e.target.value);
                  setErrorMsg('');
                }}
                className="w-full min-h-[44px] rounded-[8px] border border-[#DCE7EE] bg-[#F4F8FB] px-3 text-[12px] font-medium text-[#1D3546] tabular-nums focus:outline-none focus:border-[#2A495E] focus:ring-1 focus:ring-[#2A495E]"
              />
            </div>

            <div className="flex flex-col gap-1">
              <div className="flex items-center justify-between">
                <span className="text-[11px] leading-[1.2] font-bold text-[#1D3546]">
                  Kode OTP (4 Digit)
                </span>
                {countdown > 0 ? (
                  <span className="text-[11px] leading-[1.3] font-medium text-[#2A495E] tabular-nums">
                    Kirim ulang {formattedTimer}
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handleResend}
                    className="text-[11px] leading-[1.3] font-bold text-[#2A495E] underline hover:text-[#1F3342] cursor-pointer"
                  >
                    Kirim ulang OTP
                  </button>
                )}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {otpDigits.map((digit, idx) => (
                  <input
                    key={idx}
                    ref={(el) => {
                      inputRefs.current[idx] = el;
                    }}
                    type="text"
                    inputMode="numeric"
                    aria-label={`Digit OTP ${idx + 1}`}
                    value={digit}
                    maxLength={1}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    onKeyDown={(e) => handleOtpKeyDown(idx, e)}
                    className="min-h-[44px] text-center rounded-[8px] border border-[#2A495E] bg-[#F4F8FB] text-[18px] font-extrabold text-[#1F3342] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#2A495E]"
                  />
                ))}
              </div>
            </div>

            {errorMsg && (
              <p role="alert" className="text-[11px] font-semibold text-[#B3261E]">
                {errorMsg}
              </p>
            )}
          </section>

          {/* Role Selection & Simpanan Info */}
          <section aria-label="Pilihan Peran Anggota" className="flex flex-col gap-2">
            <h2 className="text-[14px] leading-[1.3] font-bold text-[#1D3546]">
              Peran Anggota Koperasi
            </h2>
            <div className="grid grid-cols-3 gap-2">
              {ROLES.map((role) => {
                const isSelected = memberRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setMemberRole(role)}
                    className={`min-h-[44px] p-2 rounded-[8px] text-[11px] leading-[1.2] font-bold text-center transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#2A495E] text-white'
                        : 'bg-white border border-[#DCE7EE] text-[#1D3546] hover:border-[#2A495E]'
                    }`}
                  >
                    {role}
                  </button>
                );
              })}
            </div>

            <div className="bg-[#E6F5F6] border border-[#9AD3D8] rounded-[8px] p-3 mt-1">
              <p className="text-[11px] leading-[1.35] font-medium text-[#1D3546] tabular-nums">
                <strong className="font-bold">Ekuitas Anggota Baru:</strong> Simpanan Pokok Rp 50.000 (sekali) &amp; Simpanan Wajib Rp 25.000/bulan tercatat terpisah di buku ekuitas.
              </p>
            </div>
          </section>
        </div>

        {/* Submit CTA */}
        <footer className="pt-2 flex flex-col gap-2">
          <button
            type="submit"
            className="w-full min-h-[44px] bg-[#2A495E] text-white rounded-[6px] text-[12px] font-bold inline-flex items-center justify-center hover:bg-[#1F3342] transition-colors duration-150 cursor-pointer"
          >
            Verifikasi &amp; Masuk
          </button>
        </footer>
      </form>
    </div>
  );
};
