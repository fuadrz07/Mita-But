import React, { useEffect } from 'react';
import { Search, ArrowLeft, BadgeCheck, MoreVertical, CheckCheck, Handshake, CheckCircle, ArrowRightLeft, X, Check, Paperclip, Send } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Chat() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f9f9ff] text-[#111c2d] flex flex-col h-screen pt-[64px]">
      <main className="flex-1 w-full max-w-7xl mx-auto px-0 md:px-6 py-4 flex gap-6 h-full overflow-hidden">
        
        {/* Left Panel */}
        <aside className="hidden md:flex w-1/3 bg-white rounded-xl shadow-sm border border-gray-200 flex-col overflow-hidden h-full">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Pesan</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input 
                type="text" 
                className="w-full bg-[#f9f9ff] text-gray-900 text-base pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 outline-none transition-all" 
                placeholder="Cari percakapan..." 
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto hide-scrollbar">
            <div className="p-4 border-b border-blue-50 bg-[#f9f9ff] cursor-pointer flex gap-3 hover:bg-blue-50 transition-colors">
              <div className="relative">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAlsl4OW8s_Be4WXNItkYtUB7MC9Eneu9r4q2LRUlCTH13604pdb-XMca6NQVAW4Z8tS1X6eOXXp7XHQn50L3P-Dm-QB1j1HAdK-yNICjBb3EMwODD6xXHpYnyRMYt2_JswR_IEfRy1KfxTPX4z0VIs1r1jFGgxyUSqgKGERJUkfk9nbk2OUYmeuZvcEmRRYkEkyVHaG0jM8kQsArtRq7pqfjIZoaJyctHtaFjFugJCjTsL8cPe0gfixTBRmUHgQGoRbGfLUSgY0Ck" alt="Budi Santoso" className="w-12 h-12 rounded-full object-cover border border-gray-300" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-sm text-gray-900 truncate">Budi Santoso</h3>
                  <span className="font-semibold text-xs text-blue-600">Baru saja</span>
                </div>
                <p className="text-sm text-gray-600 truncate">Penawaran baru: Rp165.000</p>
              </div>
            </div>

            <div className="p-4 border-b border-gray-100 cursor-pointer flex gap-3 hover:bg-gray-50 transition-colors opacity-70">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAkE2jobjbg9AiN4SNAXqsBrLnPgLPgJUeB3CoI2dg3_JgL52NGpR9tsYaqoKQ6VFAiENXWynPGV-bgj00SVNvkk9s8j_j8ygGmLQpeYFXBmCRHLRSG1216nQGcfpa6Fv_6MWV0VaeRVjdExz737f5REYd1ddsRUfjS-eJNxBYqwT7PsM1xSUEoeAjrl6a81AqP0O_36NWOKcO-kOBAjX49LKgeJ3h8rPgIgUJFDFlaYau1RHCOcqR_N7vBSLWo0wmTpXR_x8Ntf3Y" alt="Siti Rahma" className="w-12 h-12 rounded-full object-cover border border-gray-300" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="font-semibold text-sm text-gray-900 truncate">Siti Rahma</h3>
                  <span className="font-semibold text-xs text-gray-500">Kemarin</span>
                </div>
                <p className="text-sm text-gray-600 truncate">Terima kasih atas pekerjaannya, Pak.</p>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Panel */}
        <section className="w-full md:w-2/3 bg-white rounded-xl shadow-sm border border-gray-200 flex flex-col overflow-hidden h-full">
          <header className="p-4 md:px-6 border-b border-gray-200 flex items-center justify-between bg-white z-10 shadow-sm shrink-0">
            <div className="flex items-center gap-4">
              <button className="md:hidden text-gray-600 hover:text-gray-900" onClick={() => navigate(-1)}>
                <ArrowLeft size={24} />
              </button>
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuA4R-Q-UL9O5cIuesO6ReS9f2hU4_OClrFrNcaVQzliTlHBmu1RNrWlOd1BAVUaJ63UJoCsnVYyY870gPRDoHykurzfiPb7RjtUJckOgXGIH_Ayl9_B-n8riEUHLe5xFCmopMvcVts2c3WuhlW_-KFVEJLWqjsvvkfyp3-vCDLXtDXSobBUNEtCSYOLKy0BlFWT-kQQ2-RpE2ht86giJmkBMVmDtrgRPUsWlQF31JW11waiS6RQpbtrwQLI_rgHe45AGv8MzV1Yzus" alt="Budi" className="w-10 h-10 rounded-full object-cover border border-gray-300" />
              <div>
                <h1 className="font-semibold text-sm text-gray-900 flex items-center gap-1">
                  Budi Santoso
                  <BadgeCheck className="text-blue-600" size={16} fill="currentColor" color="white" />
                </h1>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-semibold text-xs text-gray-500">Pekerjaan: Perbaikan Pipa</span>
                  <span className="w-1 h-1 rounded-full bg-gray-400"></span>
                  <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-orange-100 text-orange-600 font-semibold text-xs border border-orange-200">
                    Status: Negosiasi
                  </span>
                </div>
              </div>
            </div>
            <button className="text-gray-600 hover:text-gray-900">
              <MoreVertical size={24} />
            </button>
          </header>

          <div className="flex-1 overflow-y-auto hide-scrollbar p-4 md:p-6 flex flex-col gap-6 bg-[#f9f9ff]/50">
            <div className="flex justify-center">
              <span className="bg-blue-50 text-gray-600 font-semibold text-xs px-3 py-1 rounded-full shadow-sm">Hari Ini</span>
            </div>

            <div className="flex items-end gap-3 max-w-[85%] md:max-w-[70%]">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOOaiirDy_9Lk_OuJrxrBbcMsMa13NcMlWUbwYHBi8D5EDCwT_Bvfz9beM9NspL-PVT3Y30z4u9UfMFCgCNHYGIAOBOIk48kpjDplAsC5LVm1MBn_8XwDa2cTtO7gZGe31S6spJ86w94_en8VOwZeRP6PrDvyJIcAtzLEQv9kYRTADwVu4pkfIldXV0s7KPz_IjigpxhW3mDPPKij5xa6D2ECCiR2fQmbvh8B0BeIIA7JKj6wadSKi7pscfmFIvV4s7X0Gpm35BxQ" alt="Avatar" className="w-8 h-8 rounded-full flex-shrink-0" />
              <div className="bg-[#e7eeff] text-gray-900 text-base p-3 md:p-4 rounded-2xl rounded-bl-sm shadow-sm border border-blue-100">
                <p>Halo Pak, saya sudah lihat foto pipanya. Untuk perbaikan pipa bocor di dapur biayanya Rp150.000 ya, sudah termasuk sealant.</p>
                <span className="block text-right text-[11px] text-gray-500 mt-1">10:45</span>
              </div>
            </div>

            <div className="flex items-end justify-end gap-3 max-w-[85%] md:max-w-[70%] self-end">
              <div className="bg-blue-600 text-white text-base p-3 md:p-4 rounded-2xl rounded-br-sm shadow-sm">
                <p>Waduh, agak mahal ya mas. Bagaimana kalau Rp175.000 tapi sekalian benerin keran depan yang netes?</p>
                <span className="block text-right text-[11px] text-white/80 mt-1 flex items-center justify-end gap-1">
                  10:50 <CheckCheck size={14} />
                </span>
              </div>
            </div>

            <div className="w-full max-w-md mx-auto my-4 bg-white border border-gray-200 shadow-md rounded-xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-transparent pointer-events-none"></div>
              <div className="p-4 border-b border-gray-100 flex items-center justify-between relative z-10">
                <div className="flex items-center gap-2">
                  <Handshake className="text-orange-500" size={24} fill="currentColor" color="white" />
                  <h3 className="text-xl font-bold text-gray-900">Riwayat Penawaran</h3>
                </div>
                <span className="animate-pulse w-2 h-2 rounded-full bg-orange-500"></span>
              </div>
              <div className="p-4 md:p-5 relative z-10 flex flex-col gap-4">
                <div className="relative pl-6 border-l-2 border-gray-200 space-y-6">
                  <div className="relative">
                    <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-gray-200 border-2 border-white shadow-sm"></span>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-xs text-gray-500">Pelamar</span>
                      <span className="text-base text-gray-500 line-through">Rp150.000</span>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-gray-200 border-2 border-white shadow-sm"></span>
                    <div className="flex justify-between items-baseline">
                      <span className="font-semibold text-xs text-gray-500">Pemberi (Anda)</span>
                      <span className="text-base text-gray-500 line-through">Rp175.000</span>
                    </div>
                  </div>
                  <div className="relative">
                    <span className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-orange-500 ring-4 ring-orange-100"></span>
                    <div className="flex justify-between items-baseline bg-orange-50 p-2 -ml-2 rounded-lg border border-orange-100">
                      <span className="font-semibold text-xs text-orange-600 flex items-center gap-1">
                        Pelamar
                        <span className="text-[10px] bg-orange-500 text-white px-1.5 rounded-sm">TERBARU</span>
                      </span>
                      <span className="text-xl font-bold text-gray-900">Rp165.000</span>
                    </div>
                  </div>
                </div>
                <div className="mt-4 flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
                  <button onClick={() => navigate('/payment/1')} className="flex-1 bg-blue-600 text-white font-semibold text-sm h-12 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={18} />
                    Terima
                  </button>
                  <button className="flex-1 bg-blue-50 text-orange-500 border border-orange-200 font-semibold text-sm h-12 rounded-lg hover:bg-orange-100 transition-colors flex items-center justify-center gap-2">
                    <ArrowRightLeft size={18} />
                    Tawar Balik
                  </button>
                  <button className="sm:w-12 w-full h-12 border border-red-300 text-red-600 rounded-lg flex items-center justify-center hover:bg-red-50 transition-colors">
                    <X size={20} />
                    <span className="sm:hidden ml-2 font-semibold text-sm">Tolak</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="w-full mt-4 bg-[#e8f5e9] border border-[#a5d6a7] rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[radial-gradient(circle_at_top_right,var(--tw-gradient-stops))] from-[#81c784]/20 to-transparent pointer-events-none rounded-bl-full"></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className="w-10 h-10 rounded-full bg-[#4caf50] flex items-center justify-center flex-shrink-0 shadow-sm">
                  <Check size={20} className="text-white" strokeWidth={3} />
                </div>
                <div>
                  <p className="font-semibold text-sm text-[#1b5e20]">Sepakat!</p>
                  <p className="text-base text-[#2e7d32]">Harga Disepakati <strong className="font-bold">Rp165.000</strong> - Lanjut ke Pembayaran</p>
                </div>
              </div>
              <button onClick={() => navigate('/payment/1')} className="w-full sm:w-auto whitespace-nowrap bg-[#2e7d32] text-white font-semibold text-sm h-12 px-6 rounded-lg shadow-sm hover:bg-[#1b5e20] transition-colors relative z-10">
                Lanjut Bayar
              </button>
            </div>
          </div>

          <div className="p-4 bg-white border-t border-gray-200 flex items-end gap-2 shrink-0">
            <button className="p-3 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors flex-shrink-0">
              <Paperclip size={24} />
            </button>
            <div className="flex-1 bg-[#f9f9ff] rounded-xl border border-gray-300 focus-within:border-blue-600 focus-within:ring-1 focus-within:ring-blue-600 transition-all flex items-center px-4 min-h-[48px]">
              <textarea 
                className="w-full bg-transparent border-none outline-none text-base resize-none py-3 max-h-[120px] hide-scrollbar" 
                placeholder="Ketik pesan..." 
                rows={1}
                onChange={(e) => {
                  e.target.style.height = 'auto';
                  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
                }}
              ></textarea>
            </div>
            <button className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors shadow-sm flex-shrink-0 active:scale-95">
              <Send size={20} className="ml-1" />
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
