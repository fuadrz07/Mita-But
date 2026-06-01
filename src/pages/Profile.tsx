import React, { useState } from 'react';
import { MapPin, Star, Edit, Plus, StarHalf } from 'lucide-react';
import { CURRENT_USER, DUMMY_REVIEWS } from '../data';

export default function Profile() {
  const [activeTab, setActiveTab] = useState<'ulasan' | 'pekerjaan-saya' | 'riwayat-kerja'>('ulasan');

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-12 w-full">
      <section className="bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/20 mb-12 flex flex-col md:flex-row items-center md:items-start gap-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-container opacity-5 rounded-full -translate-y-1/2 translate-x-1/4 blur-2xl pointer-events-none"></div>
        
        <div className="relative shrink-0">
          <img 
            src={CURRENT_USER.avatar} 
            alt={CURRENT_USER.name} 
            className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-surface shadow-sm"
          />
        </div>

        <div className="flex-grow text-center md:text-left flex flex-col items-center md:items-start z-10">
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface mb-2">
            {CURRENT_USER.name}
          </h1>
          <div className="flex items-center gap-1 text-on-surface-variant mb-4">
            <MapPin size={18} />
            <span>{CURRENT_USER.location}</span>
          </div>

          <div className="flex flex-wrap justify-center md:justify-start gap-6 mb-6">
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-1 text-secondary-container">
                <Star size={20} className="fill-secondary-container" />
                <span className="text-xl font-bold text-on-surface">{CURRENT_USER.rating}</span>
              </div>
              <span className="text-xs font-semibold text-on-surface-variant">Rating</span>
            </div>
            <div className="w-px h-10 bg-outline-variant hidden md:block"></div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl font-bold text-on-surface">{CURRENT_USER.reviewsCount}</span>
              <span className="text-xs font-semibold text-on-surface-variant">Ulasan</span>
            </div>
            <div className="w-px h-10 bg-outline-variant hidden md:block"></div>
            <div className="flex flex-col items-center md:items-start">
              <span className="text-xl font-bold text-on-surface">{CURRENT_USER.jobsDone}</span>
              <span className="text-xs font-semibold text-on-surface-variant">Pekerjaan Selesai</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center md:justify-start w-full">
            <button className="bg-surface-container-high text-primary font-semibold px-6 py-3 rounded-full hover:bg-surface-variant transition-colors h-12 flex items-center gap-2">
              <Edit size={18} /> Edit Profile
            </button>
            <button className="bg-primary text-on-primary font-semibold px-6 py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors h-12 flex items-center gap-2">
              <Plus size={18} /> Posting Pekerjaan
            </button>
          </div>
        </div>
      </section>

      <div className="border-b border-outline-variant mb-8 flex overflow-x-auto hide-scrollbar">
        <button 
          onClick={() => setActiveTab('ulasan')}
          className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === 'ulasan' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary'}`}
        >
          Ulasan ({CURRENT_USER.reviewsCount})
        </button>
        <button 
          onClick={() => setActiveTab('pekerjaan-saya')}
          className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === 'pekerjaan-saya' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary'}`}
        >
          Pekerjaan Saya
        </button>
        <button 
          onClick={() => setActiveTab('riwayat-kerja')}
          className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors border-b-2 ${activeTab === 'riwayat-kerja' ? 'text-primary border-primary' : 'text-on-surface-variant border-transparent hover:text-primary'}`}
        >
          Riwayat Kerja
        </button>
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'ulasan' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DUMMY_REVIEWS.map(r => (
              <div key={r.id} className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-surface-container-high">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-surface-variant flex items-center justify-center text-primary text-xl font-bold">
                      {r.avatarInitial}
                    </div>
                    <div>
                      <h4 className="font-semibold text-on-surface">{r.author}</h4>
                      <span className="text-xs font-semibold text-on-surface-variant">{r.timeAgo}</span>
                    </div>
                  </div>
                  <div className="flex text-secondary-container">
                    {[1,2,3,4,5].map(star => (
                      star <= r.rating ? 
                        <Star key={star} size={16} className="fill-current" /> : 
                        (star - 0.5 === r.rating ? <StarHalf key={star} size={16} className="fill-current" /> : <Star key={star} size={16} />)
                    ))}
                  </div>
                </div>
                <p className="text-on-surface-variant">{r.text}</p>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'pekerjaan-saya' && (
           <div className="text-center text-on-surface-variant py-20">Belum ada pekerjaan aktif.</div>
        )}
        {activeTab === 'riwayat-kerja' && (
           <div className="text-center text-on-surface-variant py-20">Riwayat pekerjaan akan muncul di sini.</div>
        )}
      </div>
    </main>
  );
}
