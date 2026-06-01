import React from 'react';
import { Upload, MapPin, CalendarDays, ChevronDown } from 'lucide-react';

export default function PostJob() {
  return (
    <main className="flex-1 pt-8 pb-12 px-4 md:px-6 flex justify-center w-full">
      <div className="w-full max-w-3xl bg-surface-container-lowest rounded-xl shadow-sm p-6 md:p-10 border border-outline-variant/30">
        <div className="mb-8 border-b border-outline-variant pb-6">
          <h1 className="text-2xl font-bold text-on-surface mb-2">Buat Pekerjaan Baru</h1>
          <p className="text-on-surface-variant">Lengkapi detail pekerjaan agar penyedia jasa dapat memahami kebutuhan Anda dengan jelas.</p>
        </div>
        
        <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-on-surface">
              Nama Pekerjaan <span className="text-error">*</span>
            </label>
            <input 
              type="text" 
              placeholder="Misal: Perbaikan Pipa Bocor" 
              className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface">
                Kategori <span className="text-error">*</span>
              </label>
              <div className="relative">
                <select className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none appearance-none cursor-pointer">
                  <option value="" disabled selected>Pilih kategori...</option>
                  <option value="plumbing">Pipa & Air</option>
                  <option value="electrical">Listrik</option>
                  <option value="cleaning">Kebersihan</option>
                  <option value="carpentry">Tukang Kayu</option>
                </select>
                <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none" size={20} />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface">
                Anggaran Harga <span className="text-error">*</span>
              </label>
              <div className="relative flex items-center rounded-lg border border-outline-variant bg-surface overflow-hidden focus-within:border-primary focus-within:ring-1 focus-within:ring-primary">
                <span className="px-4 py-3 bg-surface-container-low text-on-surface-variant font-semibold border-r border-outline-variant">Rp</span>
                <input 
                  type="number" 
                  placeholder="0" 
                  className="w-full px-4 py-3 bg-transparent border-none focus:ring-0 outline-none placeholder:text-outline" 
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-on-surface">
              Deskripsi Pekerjaan <span className="text-error">*</span>
            </label>
            <textarea 
              rows={4} 
              placeholder="Jelaskan detail pekerjaan, kondisi saat ini, dan hasil yang diharapkan..." 
              className="w-full px-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-outline resize-y" 
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface">
                Lokasi Utama <span className="text-error">*</span>
              </label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-4 text-primary" size={20} />
                <input 
                  type="text" 
                  placeholder="Cari alamat..." 
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface">
                Lokasi Tambahan <span className="text-outline-variant font-normal">(Opsional)</span>
              </label>
              <div className="relative flex items-center">
                <MapPin className="absolute left-4 text-outline" size={20} />
                <input 
                  type="text" 
                  placeholder="Tujuan / Lokasi kedua..." 
                  className="w-full pl-12 pr-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-on-surface">
              Tanggal Pengerjaan <span className="text-error">*</span>
            </label>
            <div className="relative flex items-center">
              <CalendarDays className="absolute left-4 text-on-surface-variant" size={20} />
              <input 
                type="date" 
                className="w-full pl-12 pr-4 py-3 rounded-lg border border-outline-variant bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all" 
              />
            </div>
          </div>

          <div className="flex flex-col gap-2 mt-2">
            <label className="text-sm font-semibold text-on-surface">
              Unggah Foto Lokasi/Masalah <span className="text-outline-variant font-normal">(Opsional)</span>
            </label>
            <div className="w-full border-2 border-dashed border-outline-variant hover:border-primary rounded-xl bg-surface p-8 flex flex-col items-center justify-center gap-3 transition-colors cursor-pointer group">
              <div className="w-12 h-12 rounded-full bg-surface-container-low group-hover:bg-primary-container flex items-center justify-center transition-colors">
                <Upload className="text-on-surface-variant group-hover:text-on-primary-container" size={24} />
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-on-surface">Tarik & lepas foto ke sini</p>
                <p className="text-sm text-on-surface-variant mt-1">atau klik untuk memilih file dari perangkat (Max 5MB)</p>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-outline-variant flex justify-end">
             <button type="button" className="w-full md:w-auto h-12 px-8 bg-primary text-on-primary rounded-full font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-sm">
                Publikasikan Pekerjaan
             </button>
          </div>
        </form>
      </div>
    </main>
  );
}
