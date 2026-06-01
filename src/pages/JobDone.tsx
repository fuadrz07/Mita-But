import React, { useState } from 'react';
import { Check, Flag, CheckCircle, Wallet, Star, Send, Home as HomeIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function JobDone() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  return (
    <div className="bg-[#f9f9ff] text-[#111c2d] min-h-screen flex flex-col pt-20">
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-6">
        <div className="w-full max-w-[600px] flex flex-col gap-4 animate-in zoom-in duration-500">
          
          <div className="flex items-center justify-center w-full mb-4 px-8">
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Check size={16} strokeWidth={3} />
              </div>
            </div>
            <div className="flex-1 h-[2px] bg-blue-600 mx-2"></div>
            <div className="flex flex-col items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center">
                <Check size={16} strokeWidth={3} />
              </div>
            </div>
            <div className="flex-1 h-[2px] bg-blue-600 mx-2"></div>
            <div className="flex flex-col items-center gap-2 relative">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center ring-4 ring-blue-200">
                <Flag size={20} fill="currentColor" />
              </div>
              <span className="absolute -bottom-6 font-semibold text-xs text-blue-600 whitespace-nowrap">Selesai</span>
            </div>
          </div>

          <div className="flex flex-col items-center text-center mt-8 mb-4">
            <div className="w-28 h-28 rounded-full bg-blue-50 flex items-center justify-center mb-6 shadow-lg shadow-blue-600/20">
              <CheckCircle size={64} className="text-blue-600" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-[#111c2d] mb-2">Pekerjaan Selesai!</h1>
            <p className="text-lg text-gray-600">Proses telah selesai dengan sukses.</p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 flex flex-col md:flex-row items-center md:items-start gap-4 text-center md:text-left transition-shadow hover:shadow-md">
            <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Wallet size={28} className="text-blue-600" />
            </div>
            <div className="flex flex-col justify-center h-full pt-1">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Status Pembayaran</h3>
              <p className="text-base text-gray-600">Dana <span className="font-bold text-gray-900">Rp 165.000</span> telah diteruskan ke akun pekerja.</p>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-md rounded-xl p-6 md:p-8 shadow-sm border border-gray-200 flex flex-col items-center text-center gap-6 mt-4">
            <div className="w-full max-w-[400px] flex flex-col items-center gap-4">
              <h3 className="text-2xl font-bold text-gray-900">Berikan Penilaian</h3>
              <p className="text-base text-gray-600 mb-2">Bagaimana kinerja pekerja untuk tugas ini?</p>
              
              <div className="flex gap-2 justify-center w-full mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button 
                    key={star}
                    className="focus:outline-none transition-transform hover:scale-110"
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    onClick={() => setRating(star)}
                  >
                    <Star 
                      size={48} 
                      className={`transition-colors duration-200 ${
                        (hoverRating || rating) >= star 
                          ? 'text-orange-500 fill-orange-500' 
                          : 'text-gray-300'
                      }`} 
                    />
                  </button>
                ))}
              </div>

              <div className="w-full relative">
                <textarea 
                  className="w-full bg-[#f9f9ff] border border-gray-300 rounded-lg p-4 text-base text-gray-900 focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 min-h-[120px] resize-none transition-all placeholder:text-gray-400" 
                  placeholder="Tulis ulasan tentang pengalaman Anda..."
                ></textarea>
              </div>

              <button className="w-full h-12 rounded-full bg-blue-600 text-white font-semibold flex items-center justify-center gap-2 mt-2 shadow-md hover:bg-blue-700 active:scale-95 transition-all">
                <Send size={20} />
                Kirim Penilaian
              </button>
            </div>
          </div>

          <div className="flex justify-center mt-4 mb-12">
            <Link to="/" className="px-8 h-12 rounded-full bg-transparent text-blue-600 font-semibold hover:bg-blue-50 active:bg-blue-100 transition-colors flex items-center justify-center gap-2">
              <HomeIcon size={20} />
              Kembali ke Beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
