import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function SubmitOffer() {
  return (
    <main className="bg-background min-h-[calc(100vh-80px)] font-sans flex flex-col items-center py-12 px-4 md:px-6">
      <div className="bg-surface-container-lowest rounded-xl shadow-sm p-6 md:p-8 w-full max-w-lg border border-outline-variant/30 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-secondary-container"></div>
        
        <div className="mb-8 text-center">
          <h1 className="text-2xl font-bold text-on-surface mb-2">Ajukan Penawaran</h1>
          <p className="text-on-surface-variant">Berikan penawaran harga terbaik Anda untuk pekerjaan ini.</p>
        </div>

        <div className="bg-surface-container-low rounded-lg p-5 mb-8 flex flex-col gap-3 border border-outline-variant/20">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-sm font-semibold text-on-surface">Perbaikan Pipa Air Bocor</h2>
              <p className="text-xs text-on-surface-variant mt-1">Kebayoran Baru, Jakarta Selatan</p>
            </div>
            <span className="bg-surface-variant text-on-surface-variant text-xs font-semibold px-2 py-1 rounded-md">Reguler</span>
          </div>
          <div className="pt-3 border-t border-outline-variant/30 flex justify-between items-center">
            <span className="text-on-surface-variant">Harga Awal:</span>
            <span className="text-sm font-semibold text-primary">Rp 150.000</span>
          </div>
        </div>

        <form className="flex flex-col gap-6" onSubmit={e => e.preventDefault()}>
          <div>
            <label className="block text-sm font-semibold text-on-surface mb-2">Harga Usulan Anda</label>
            <div className="relative rounded-lg shadow-sm">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <span className="text-on-surface-variant">Rp</span>
              </div>
              <input 
                type="number" 
                placeholder="0" 
                className="block w-full rounded-lg border border-outline-variant py-3 pl-10 pr-3 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-surface-container-lowest"
              />
            </div>
            <p className="mt-2 text-xs font-semibold text-on-surface-variant">Pastikan harga mencakup biaya material (jika ada).</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-on-surface mb-2">Pesan untuk pemberi kerja</label>
            <textarea 
              rows={4} 
              placeholder="Jelaskan secara singkat mengapa Anda cocok untuk pekerjaan ini..."
              className="block w-full rounded-lg border border-outline-variant py-3 px-4 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-colors bg-surface-container-lowest resize-none"
            />
          </div>

          <div className="mt-4 flex flex-col sm:flex-row gap-3 pt-4 border-t border-outline-variant/20">
            <Link to="/search" className="w-full sm:w-1/3 flex justify-center items-center py-3 px-4 rounded-lg bg-surface-container-low text-on-surface font-semibold hover:bg-surface-container-highest transition-colors min-h-[48px]">
              Batal
            </Link>
            <Link to="/messages" className="w-full sm:w-2/3 flex justify-center items-center py-3 px-4 rounded-lg bg-secondary-container text-white font-semibold hover:opacity-90 transition-all min-h-[48px] shadow-sm">
              Kirim Penawaran
            </Link>
          </div>
        </form>
      </div>

      <div className="mt-6 flex items-center justify-center gap-2 text-on-surface-variant">
        <ShieldCheck size={20} />
        <p className="text-xs font-semibold">Transaksi aman & dilindungi oleh MITA BUT</p>
      </div>
    </main>
  );
}
