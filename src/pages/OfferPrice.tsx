import React, { useState } from 'react';
import { X, Banknote, Info } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function OfferPrice() {
  const navigate = useNavigate();
  const [price, setPrice] = useState('');

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value.replace(/[^0-9]/g, '');
    const formatted = raw.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    setPrice(formatted);
  };

  return (
    <div className="bg-[#f9f9ff] text-[#111c2d] font-sans min-h-screen flex items-center justify-center p-4 md:p-6 pt-20">
      <main className="w-full max-w-[520px] bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)] overflow-hidden relative">
        
        <div className="px-6 py-6 border-b border-gray-200 flex justify-between items-center bg-white">
          <h1 className="text-2xl font-bold text-gray-900">Ajukan Penawaran Harga</h1>
          <button onClick={() => navigate(-1)} className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-blue-50 rounded-lg p-4 flex items-center justify-between border border-blue-100">
            <div className="flex items-center gap-3 text-gray-600">
              <Banknote size={24} className="text-gray-400" />
              <span className="text-base">Harga Awal Ditawarkan</span>
            </div>
            <div className="text-xl font-bold text-gray-900">
              Rp 850.000
            </div>
          </div>

          <form className="space-y-6 mt-4">
            <div className="space-y-2">
              <label htmlFor="proposed-price" className="block font-semibold text-sm text-gray-900">Harga Usulan Anda</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-2xl font-bold text-gray-400">Rp</span>
                </div>
                <input 
                  type="text" 
                  id="proposed-price" 
                  value={price}
                  onChange={handlePriceChange}
                  className="block w-full pl-14 pr-4 py-4 bg-white border-2 border-gray-300 rounded-lg text-2xl font-bold text-gray-900 placeholder:text-gray-300 focus:ring-0 focus:border-blue-600 transition-colors h-[64px]" 
                  placeholder="0" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label htmlFor="reason" className="block font-semibold text-sm text-gray-900">Alasan / Pesan <span className="text-gray-500 font-normal">(Opsional)</span></label>
              <textarea 
                id="reason" 
                rows={3}
                className="block w-full p-4 bg-white border border-gray-300 rounded-lg text-base text-gray-900 placeholder:text-gray-400 focus:ring-1 focus:ring-blue-600 focus:border-blue-600 transition-colors resize-none" 
                placeholder="Sampaikan alasan penawaran Anda..."
              ></textarea>
            </div>
          </form>
        </div>

        <div className="px-6 py-6 border-t border-gray-200 space-y-4 bg-white">
          <button 
            onClick={() => navigate('/chat/1')}
            className="w-full h-14 bg-orange-500 text-white hover:bg-orange-600 active:scale-95 transition-all rounded-lg font-semibold text-sm flex justify-center items-center shadow-sm"
          >
            Kirim Penawaran
          </button>
          <p className="text-center font-semibold text-xs text-gray-500 flex items-center justify-center gap-2">
            <Info size={16} />
            Pemberi kerja dapat menerima, menolak, atau menawar balik.
          </p>
        </div>

      </main>
    </div>
  );
}
