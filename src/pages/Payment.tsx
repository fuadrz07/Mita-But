import React, { useState, useEffect } from 'react';
import { Shield, Clock, Copy, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Payment() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(24 * 3600 - 1);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(t => t > 0 ? t - 1 : 0), 1000);
    return () => clearInterval(timer);
  }, []);

  const h = Math.floor(timeLeft / 3600).toString().padStart(2, '0');
  const m = Math.floor((timeLeft % 3600) / 60).toString().padStart(2, '0');
  const s = (timeLeft % 60).toString().padStart(2, '0');

  return (
    <div className="bg-[#f9f9ff] text-[#111c2d] font-sans min-h-screen flex flex-col pt-[64px]">
      <main className="flex-grow w-full max-w-[800px] mx-auto px-4 md:px-0 py-12">
        <header className="mb-8">
          <h1 className="text-3xl font-bold mb-6">Selesaikan Pembayaran</h1>
          
          <div className="flex items-center justify-between w-full mb-10 relative hidden md:flex">
            <div className="absolute top-1/2 left-0 w-full h-[2px] bg-gray-200 -z-10 -translate-y-1/2"></div>
            
            <div className="flex flex-col items-center gap-2 bg-[#f9f9ff] px-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-xs">
                ✓
              </div>
              <span className="font-semibold text-xs text-blue-600">Lamar</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-[#f9f9ff] px-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-xs">
                ✓
              </div>
              <span className="font-semibold text-xs text-blue-600">Sepakat</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-[#f9f9ff] px-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-xs ring-4 ring-blue-200">
                3
              </div>
              <span className="font-bold text-xs text-blue-600">BAYAR</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-[#f9f9ff] px-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold text-xs">
                4
              </div>
              <span className="font-semibold text-xs text-gray-500">Dikerjakan</span>
            </div>
            <div className="flex flex-col items-center gap-2 bg-[#f9f9ff] px-2">
              <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center font-semibold text-xs">
                5
              </div>
              <span className="font-semibold text-xs text-gray-500">Selesai</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-7 flex flex-col gap-4">
            
            <div className="bg-blue-50 border border-blue-100 p-4 rounded-xl flex gap-4 items-start shadow-sm">
              <Shield className="text-blue-600 shrink-0 mt-1" size={24} fill="currentColor" color="white" />
              <p className="text-base text-gray-900 text-sm leading-relaxed">
                Dana Anda ditahan aman oleh MITA BUT (escrow) dan hanya akan diteruskan ke pekerja setelah Anda menyetujui pekerjaan selesai.
              </p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col gap-6">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-xl font-bold mb-1">Transfer Virtual Account</h2>
                  <p className="text-base text-gray-600 text-sm">Selesaikan pembayaran sebelum waktu habis</p>
                </div>
                <div className="bg-red-100 text-red-800 font-semibold text-sm px-3 py-1 rounded-full flex items-center gap-1">
                  <Clock size={16} />
                  <span>{h}:{m}:{s}</span>
                </div>
              </div>

              <div className="p-4 bg-[#f9f9ff] rounded-lg border border-gray-200 flex flex-col gap-4">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-sm text-gray-600">Bank</span>
                  <span className="font-semibold text-sm font-bold">Mandiri</span>
                </div>
                <hr className="border-gray-200" />
                <div className="flex flex-col gap-2">
                  <span className="font-semibold text-sm text-gray-600">Nomor Virtual Account</span>
                  <div className="flex flex-col sm:flex-row justify-between items-center bg-blue-50 p-3 rounded-lg border border-blue-100 gap-2">
                    <span className="text-xl font-bold tracking-widest text-blue-600 font-mono">8876 0812 3456 7890</span>
                    <button onClick={() => alert('Nomor disalin!')} className="text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 font-semibold text-xs border border-blue-200 rounded-md px-3 py-2 bg-white sm:border-none sm:bg-transparent">
                      <Copy size={16} />
                      Salin
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-sm mb-3">Instruksi Transfer:</h3>
                <ol className="list-decimal list-inside text-base text-gray-600 text-sm space-y-2">
                  <li>Buka aplikasi Livin' by Mandiri atau ATM Mandiri.</li>
                  <li>Pilih menu <strong>Bayar</strong> lalu pilih <strong>Multipayment</strong>.</li>
                  <li>Masukkan nomor VA di atas sebagai kode tagihan.</li>
                  <li>Pastikan nama tagihan adalah <strong>MITA BUT - Budi S</strong>.</li>
                  <li>Masukkan nominal sesuai total tagihan dan selesaikan transaksi.</li>
                </ol>
              </div>
            </div>

            <button onClick={() => navigate('/status/1')} className="w-full h-12 bg-orange-500 text-white font-semibold text-sm rounded-full shadow-md hover:bg-orange-600 transition-colors mt-4">
              Saya Sudah Bayar / Cek Status
            </button>
          </div>

          <div className="md:col-span-5">
            <div className="bg-white rounded-xl p-6 shadow-[0_8px_30px_-4px_rgba(0,0,0,0.08)] border border-gray-200 sticky top-24">
              <h2 className="text-xl font-bold mb-4">Ringkasan Pekerjaan</h2>
              
              <div className="flex items-center gap-4 pb-4 border-b border-gray-200 mb-4">
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600 shrink-0">
                  <Plus size={28} /> {/* Using Plus as placeholder, assuming plumbing icon is droplets earlier */}
                </div>
                <div>
                  <p className="font-semibold text-sm text-gray-900">Perbaikan Pipa</p>
                  <p className="text-base text-gray-600 text-sm">Pekerja: Budi Santoso</p>
                </div>
              </div>

              <div className="flex flex-col gap-3 text-base text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Harga Jasa</span>
                  <span className="font-semibold text-sm text-orange-500">Rp 165.000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Biaya Layanan</span>
                  <span className="font-semibold text-sm">Rp 5.000</span>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
                <span className="font-semibold text-sm text-gray-600">Total Pembayaran</span>
                <span className="text-2xl font-bold text-blue-600">Rp 170.000</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
