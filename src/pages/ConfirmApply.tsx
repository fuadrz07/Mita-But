import React from 'react';
import { MapPin, Star, Lock } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function ConfirmApply() {
  const navigate = useNavigate();

  return (
    <div className="bg-[#f0f3ff] min-h-screen flex flex-col pt-20 font-sans text-[#111c2d]">
      <main className="flex-grow flex items-center justify-center p-4 md:p-6 w-full max-w-7xl mx-auto">
        <div className="bg-white rounded-xl shadow-lg w-full max-w-[520px] p-6 md:p-8 flex flex-col gap-8">
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900">Lamar Pekerjaan Ini?</h1>
            <p className="text-base text-gray-600 mt-2">Pastikan detail pekerjaan dan harga sesuai dengan keahlian Anda sebelum mengirim lamaran.</p>
          </div>

          <div className="bg-[#f9f9ff] rounded-lg p-5 border border-gray-200 flex flex-col gap-4">
            <div className="flex justify-between items-start gap-4">
              <div className="flex flex-col gap-2">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-semibold text-xs w-fit">
                  Konstruksi
                </span>
                <h2 className="text-xl font-bold text-gray-900">Perbaikan Atap Bocor</h2>
              </div>
              <div className="text-right">
                <span className="text-xs font-semibold text-gray-600 block mb-1">Estimasi Harga</span>
                <p className="text-xl font-bold text-orange-500">Rp 850.000</p>
              </div>
            </div>
            <div className="flex items-center text-gray-600 gap-2 text-base">
              <MapPin size={20} />
              <span>Jakarta Selatan</span>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-[#f9f9ff] rounded-lg p-4 border border-gray-200">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQ3OfasVZpkibmOHqR3DwRsgkzqKw95FGXkWX3MpDaXKPNIRrKkHxEmnVSFTr0emJS03XCR9l9TokbJfl5l4y_CN7Bf3DXOwk51-aUcApsVfgwDTVHm-gcJypWVyDaD6Rhi05mTAw6bzetSvMQRUFlyRm21VgasmtgVqHMtu-MK8gPusS1GoV49KiBittXbNSHmSkMWRUQKqs7JGUH7FZvauZ-z_147fJEVYmOCOtVoGQGXP7Ke0X5mvk7ozOBir7EK9KDoncIDiA" 
              alt="Ibu Rina" 
              className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
            />
            <div className="flex flex-col justify-center">
              <p className="font-semibold text-sm text-gray-900">Ibu Rina</p>
              <div className="flex items-center gap-1 mt-1 bg-blue-50 w-fit px-2 py-0.5 rounded text-orange-500">
                <Star size={14} fill="currentColor" />
                <span className="font-semibold text-xs">4.9</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <label htmlFor="cover-message" className="font-semibold text-sm text-gray-900">Pesan singkat / perkenalan</label>
            <textarea 
              id="cover-message" 
              className="w-full rounded-lg border-gray-300 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 p-4 text-base text-gray-900 bg-white resize-none shadow-sm placeholder:text-gray-400" 
              rows={4}
              placeholder="Halo, saya berpengalaman dalam perbaikan atap selama 5 tahun. Saya siap membantu masalah kebocoran ini secepatnya..."
            ></textarea>
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <button 
              onClick={() => navigate('/payment/1')}
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm rounded-lg flex items-center justify-center transition-all active:scale-95 shadow-sm"
            >
              Lamar dengan Harga Ini
            </button>
            <button 
              onClick={() => navigate('/offer/1')}
              className="w-full h-12 bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm rounded-lg flex items-center justify-center transition-all active:scale-95 shadow-sm"
            >
              Ajukan Nego Harga
            </button>
          </div>

          <div className="flex items-center justify-center gap-2 text-gray-500 mt-2 bg-gray-100 py-2 px-4 rounded-full w-fit mx-auto">
            <Lock size={18} />
            <span className="font-semibold text-xs">Pembayaran aman melalui MITA BUT</span>
          </div>

        </div>
      </main>
    </div>
  );
}
