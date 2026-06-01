import React, { useState } from 'react';
import { Search, MapPin, Bookmark, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DUMMY_JOBS } from '../data';

export default function SearchJobs() {
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  return (
    <main className="flex-1 pt-8 pb-12 px-4 md:px-6 max-w-7xl mx-auto w-full flex flex-col gap-12">
      <section className="w-full flex flex-col items-center text-center gap-6">
        <h1 className="text-3xl md:text-4xl font-bold text-on-surface">
          Temukan Pekerjaan Tepat Untuk Anda
        </h1>
        <p className="text-lg text-on-surface-variant max-w-2xl">
          Jelajahi ribuan peluang kerja dari penyedia jasa terpercaya.
        </p>
        
        <div className="w-full max-w-3xl relative mt-4">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-outline" size={24} />
          <input 
            type="text"
            className="w-full h-16 pl-14 pr-32 rounded-xl border border-outline-variant bg-surface-container-lowest focus:border-primary focus:ring-2 focus:ring-primary-fixed outline-none text-base shadow-sm transition-all"
            placeholder="Cari posisi, jenis pekerjaan, atau keahlian..."
          />
          <button className="absolute right-2 top-2 bottom-2 bg-primary text-on-primary px-6 rounded-lg font-semibold hover:bg-on-primary-fixed-variant transition-colors">
            Cari
          </button>
        </div>
      </section>

      <section className="flex flex-col md:flex-row gap-6 relative">
        <button 
          className="md:hidden flex items-center justify-center gap-2 bg-surface-container w-full py-3 rounded-xl font-semibold border border-outline-variant mb-4"
          onClick={() => setShowMobileFilter(!showMobileFilter)}
        >
          <SlidersHorizontal size={20} />
          Filter Pencarian
        </button>

        <aside className={`${showMobileFilter ? 'block' : 'hidden'} md:block w-full md:w-[280px] shrink-0 bg-surface-container-lowest rounded-xl p-6 border border-outline-variant shadow-sm h-fit sticky top-28`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-on-surface">Filter</h2>
            <button className="text-primary text-xs font-semibold hover:underline">Reset</button>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-on-surface-variant mb-3">Kategori Pekerjaan</h3>
            <div className="flex flex-col gap-3">
              {['Konstruksi (124)', 'Kelistrikan (56)', 'Plumbing (32)', 'Pertukangan (89)'].map((kat, i) => (
                <label key={i} className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" defaultChecked={i === 0} className="w-5 h-5 rounded text-primary border-outline-variant focus:ring-primary-fixed" />
                  <span className="group-hover:text-primary transition-colors">{kat}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-on-surface-variant mb-3">Rentang Harga (Rp)</h3>
            <div className="flex items-center gap-2">
              <input type="number" placeholder="Min" className="w-full rounded-lg border border-outline-variant bg-surface p-2 text-sm focus:border-primary focus:outline-none" />
              <span className="text-outline">-</span>
              <input type="number" placeholder="Max" className="w-full rounded-lg border border-outline-variant bg-surface p-2 text-sm focus:border-primary focus:outline-none" />
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-semibold text-on-surface-variant mb-3">Lokasi</h3>
            <div className="relative">
              <MapPin size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline" />
              <input type="text" placeholder="Semua Kota" className="w-full rounded-lg border border-outline-variant bg-surface pl-9 pr-3 py-2 text-sm focus:border-primary focus:outline-none" />
            </div>
          </div>

          <button className="w-full bg-primary-container text-on-primary-container font-semibold py-3 rounded-xl hover:bg-primary hover:text-on-primary transition-colors mt-4">
            Terapkan Filter
          </button>
        </aside>

        <div className="flex-grow flex flex-col gap-6">
          <div className="flex justify-between items-center bg-surface-container-low p-4 rounded-xl border border-outline-variant">
            <span className="text-on-surface-variant">Menampilkan <strong className="text-on-surface">301</strong> pekerjaan</span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-on-surface-variant hidden sm:inline">Urutkan:</span>
              <select className="bg-surface border border-outline-variant rounded-lg text-sm p-2 outline-none focus:border-primary cursor-pointer">
                <option>Terbaru</option>
                <option>Gaji Tertinggi</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DUMMY_JOBS.map((job) => (
              <article key={job.id} className="bg-surface-container-lowest rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow border border-outline-variant flex flex-col h-full group relative overflow-hidden">
                <div className={`absolute top-0 left-0 w-1 h-full opacity-0 group-hover:opacity-100 transition-opacity ${job.priceType === 'nego' ? 'bg-secondary-container' : 'bg-primary'}`}></div>
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.priceType === 'nego' ? 'bg-[#ffdbca] text-[#341100]' : 'bg-surface-container text-primary'}`}>
                    {job.priceType === 'nego' ? 'Butuh Cepat' : 'Tersedia'}
                  </span>
                  <button className="text-outline hover:text-secondary-container transition-colors">
                    <Bookmark size={20} />
                  </button>
                </div>
                <h3 className="text-xl font-bold text-on-surface mb-2 line-clamp-2">{job.title}</h3>
                
                <div className="flex flex-col gap-2 mb-4 mt-auto">
                  <div className="flex items-center gap-2 text-on-surface-variant text-sm">
                    <MapPin size={18} />
                    {job.location}
                  </div>
                </div>

                <div className="pt-4 border-t border-outline-variant mt-4 flex items-center justify-between">
                  {job.priceType === 'nego' ? (
                    <span className="text-on-surface-variant italic">Bisa Nego</span>
                  ) : (
                   <span className="text-xl font-bold text-primary">{job.price}</span>
                  )}
                  
                  <Link to={`/job/${job.id}`} className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1 ${
                    job.priceType === 'nego' 
                      ? 'bg-secondary text-on-secondary hover:bg-secondary-container' 
                      : 'bg-surface-variant text-on-surface hover:bg-primary hover:text-on-primary'
                  }`}>
                    {job.priceType === 'nego' ? 'Tawar Harga' : 'Lihat Detail'}
                  </Link>
                </div>
              </article>
            ))}
          </div>
          
          <div className="w-full flex justify-center mt-8">
            <button className="border border-outline bg-surface text-on-surface px-8 py-3 rounded-xl font-semibold hover:bg-surface-container-high transition-colors">
              Muat Lebih Banyak
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
