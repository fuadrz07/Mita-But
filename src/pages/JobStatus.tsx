import React from 'react';
import { ArrowLeft, Shield, MapPin, Star, MessageCircle, CheckCircle, AlertTriangle, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function JobStatus() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f9f9ff] text-[#111c2d] font-sans min-h-screen flex flex-col pt-[100px] pb-20 px-4 md:px-6">
      <main className="flex-grow max-w-7xl mx-auto w-full">
        <div onClick={() => navigate(-1)} className="mb-6 flex items-center gap-2 text-gray-600 hover:text-blue-600 cursor-pointer w-fit transition-colors">
          <ArrowLeft size={20} />
          <span className="font-semibold text-sm">Kembali ke Riwayat Pekerjaan</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 flex flex-col gap-4">
            
            <div className="bg-blue-600 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm border border-blue-200">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                <Shield size={24} fill="currentColor" color="white" className="text-blue-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Dana Aman di Escrow MITA BUT</h2>
                <p className="text-base text-white opacity-90 mt-1">Dana Anda sebesar Rp 165.000 telah diamankan dan hanya akan dilepas setelah Anda mengonfirmasi pekerjaan selesai.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:justify-between items-start gap-4">
                <div>
                  <span className="inline-block px-3 py-1 bg-gray-100 text-gray-600 font-semibold text-xs rounded-full mb-3">ID: #MT-8492-BX</span>
                  <h1 className="text-2xl font-bold text-gray-900 mb-2">Perbaikan Pipa Saluran Air Bocor</h1>
                  <div className="flex items-center gap-2 text-gray-600 text-base flex-wrap">
                    <MapPin size={18} className="shrink-0" />
                    <span>Kecamatan Kebayoran Baru, Jakarta Selatan</span>
                  </div>
                </div>
                <div className="md:text-right shrink-0">
                  <div className="font-semibold text-xs text-gray-500 mb-1">Harga Disepakati</div>
                  <div className="text-2xl font-bold text-blue-600">Rp 165.000</div>
                </div>
              </div>
              <hr className="border-gray-200 my-2" />
              <div>
                <h3 className="font-semibold text-sm text-gray-900 mb-2">Deskripsi Tugas</h3>
                <p className="text-base text-gray-600 leading-relaxed">Pipa di bawah wastafel dapur bocor merembes ke kabinet bawah. Perlu penggantian seal atau pipa P-trap jika retak. Mohon bawa peralatan lengkap dan material dasar.</p>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-sm text-gray-900 mb-4">Profil Pekerja</h3>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-gray-100 overflow-hidden shadow-sm shrink-0">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIcOKhSultFZ-HG_SclS6IDpF4Y06jfqimf3SAfliEYotAb1ZjUx8z9JxHrlFKFPWqE5f94yoB1i772ov-B-EXJbsPYJconMerNHJZqv84MZ7MTl5M3lmk47vUTw3Yb0d-9uzrgtPH4MLudKIJ3Gs9KQdMD0EnOL7Ctuf3_udfPWaApvzRIhMav3mM01MRmsIkBH_vkoNCe9aRq9zuMKKNMNjZU5nkp_CrKcA-nhXtUMw9eO-mF697XLvGyZq7-_RNzwRkGvz56uA" alt="Worker" className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow">
                  <div className="text-xl font-bold text-gray-900">Budi Santoso</div>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <div className="flex items-center text-orange-500">
                      <Star size={16} fill="currentColor" />
                      <span className="font-semibold text-sm ml-1">4.9</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <span className="font-semibold text-xs text-gray-500">120+ Pekerjaan Selesai</span>
                  </div>
                </div>
                <button onClick={() => navigate('/chat/1')} className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-blue-600 hover:bg-gray-50 transition-colors shrink-0">
                  <MessageCircle size={24} />
                </button>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            
            <div className="bg-white rounded-xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-blue-200 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
              <div className="flex items-start gap-3 mb-6">
                <div className="mt-1 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <CheckCircle size={18} fill="currentColor" className="text-blue-100" />
                  <Check className="absolute text-blue-600" size={14} strokeWidth={3} />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2">Pekerja menyatakan pekerjaan selesai</h2>
                  <p className="text-base text-gray-600">Budi Santoso telah menandai pekerjaan ini selesai. Silakan periksa hasil pekerjaan di lokasi sebelum melepas dana ke pekerja.</p>
                </div>
              </div>
              <div className="flex flex-col gap-3 mt-6">
                <button onClick={() => navigate('/done/1')} className="w-full h-12 bg-blue-600 text-white font-semibold text-sm rounded-lg shadow-sm hover:opacity-90 active:scale-95 transition-all flex items-center justify-center gap-2">
                  <CheckCircle size={20} />
                  Konfirmasi & Lepas Dana
                </button>
                <button className="w-full h-12 bg-white border border-gray-300 text-gray-900 font-semibold text-sm rounded-lg hover:bg-red-50 hover:text-red-600 hover:border-red-600 transition-colors flex items-center justify-center gap-2">
                  <AlertTriangle size={20} />
                  Ajukan Keluhan
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="font-semibold text-sm text-gray-900 mb-6">Status Pekerjaan</h3>
              <div className="relative pl-4 border-l-2 border-blue-200 space-y-8 pb-4">
                
                <div className="relative">
                  <div className="absolute -left-[25px] bg-blue-600 rounded-full w-6 h-6 flex items-center justify-center ring-4 ring-white">
                    <Check size={14} strokeWidth={3} className="text-white" />
                  </div>
                  <div className="font-semibold text-sm text-gray-900">Dibayar & Diamankan</div>
                  <div className="font-semibold text-xs text-gray-500 mt-1">Dana masuk ke Escrow</div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[25px] bg-white border-2 border-blue-600 rounded-full w-6 h-6 flex items-center justify-center ring-4 ring-white z-10">
                    <div className="w-2.5 h-2.5 bg-blue-600 rounded-full"></div>
                  </div>
                  <div className="text-xl font-bold text-blue-600">Dikerjakan</div>
                  <div className="text-base text-gray-600 mt-1">Pekerja sedang di lokasi atau memproses pesanan.</div>
                </div>

                <div className="relative">
                  <div className="absolute -left-[18px] top-4 w-1 h-full bg-white z-0 border-l-2 border-white"></div>
                  <div className="absolute -left-[25px] bg-white border-2 border-gray-300 rounded-full w-6 h-6 flex items-center justify-center ring-4 ring-white z-10"></div>
                  <div className="font-semibold text-sm text-gray-400 relative z-10">Menunggu Konfirmasi</div>
                  <div className="font-semibold text-xs text-gray-400 mt-1 relative z-10">Menunggu persetujuan Anda</div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
