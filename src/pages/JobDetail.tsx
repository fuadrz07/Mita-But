import React from 'react';
import { MapPin, Clock, CheckCircle2, Star } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { DUMMY_JOBS } from '../data';

export default function JobDetail() {
  const { id } = useParams();
  const job = DUMMY_JOBS.find(j => j.id === id) || DUMMY_JOBS[0]; // fallback for demo

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 pt-8 pb-32 md:pb-24 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
      <div className="md:col-span-8 flex flex-col gap-6">
        <div className="w-full aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden bg-surface-container-high shadow-sm relative">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXyZKAXgXAgDN5vRKkCZkwGAz_o8718hcp0AAeBWB2lfX6LAW44T0uNJREMTpOYIfjqYdSsYoReWALb2bDnyGVm8TyxwjkMzYhPfA51HihU-VOmBUlrGcslDMo1DaEzwD3aqxP2Wn1ui4tl3NBFrj7u08Qq2GteU-JbMcBRtk57znqn_z9teceX0h5ZBSmKG39jCiyhXCfZbIQ6wK77AOQ9e41ws0xa83qKwqwpYQRWVhXgLwzTw5nZdR9uMb6C-XLUcscriEvc9c" 
            alt="Pekerjaan" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="bg-surface p-6 rounded-xl shadow-sm flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 bg-surface-variant text-on-surface-variant rounded-full text-xs font-semibold">{job.category}</span>
            <span className="px-3 py-1 bg-[#ecf1ff] text-primary rounded-full text-xs font-semibold flex items-center gap-1">
              <CheckCircle2 size={14} /> Tersedia
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-on-surface">
            {job.title}
          </h1>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-t border-outline-variant pt-4 mt-2">
            <div className="text-[#bc4800] text-2xl font-bold shadow-sm-orange">
              {job.price} <span className="text-base text-on-surface-variant font-normal">/ {job.priceType}</span>
            </div>
            <div className="flex items-center gap-2 text-on-surface-variant">
              <Clock size={20} className="text-outline" />
              <span>Batas Waktu: 12 Nov 2024</span>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-on-surface mb-4">Deskripsi Pekerjaan</h2>
          <div className="text-on-surface-variant space-y-4">
            <p>Mencari tukang berpengalaman untuk memperbaiki fasilitas di daerah {job.location}.</p>
            <p><strong>Tugas Utama:</strong></p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Melakukan pengecekan menyeluruh pada area yang dilaporkan.</li>
              <li>Perbaikan komponen yang rusak sesuai standar aman.</li>
              <li>Pembersihan area setelah pekerjaan selesai.</li>
            </ul>
            <p>Pekerjaan diutamakan selesai dalam 1-2 hari kerja.</p>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-xl shadow-sm">
          <h2 className="text-xl font-bold text-on-surface mb-4 flex items-center gap-2">
           <MapPin className="text-primary" /> Lokasi Pengerjaan
          </h2>
          <p className="text-on-surface-variant mb-4">{job.location} (Detail alamat akan diberikan setelah disetujui)</p>
          <div className="w-full h-[200px] rounded-xl overflow-hidden bg-surface-variant relative border border-outline-variant">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTlmfOxEBVwSWVUNngVk4Ln3iI_pC_jcBgyb1xGXInWDa2qdxXNiCE7TnnV-jHFHaJ7cRaZv8Oc_iI0Sx8j2Ezdmy7tCax3U7m5iDXD1fo1XUT07L5id7rEOXNp4F46zfRFuAaF-w3cQyGMGd28DZU5d8gANrt2ChOwFCVwdD75PVeWc-cEZAs6yJpWytuY0XSK0nA1DyRe1VL5aeUjYH5vPa0Gr88AnrH76HOViVTweEayFYX1ra3VJZdJ7yygmrjryH6kJ8Mm_A" 
              alt="Map" 
              className="w-full h-full object-cover opacity-80"
            />
          </div>
        </div>
      </div>

      <div className="md:col-span-4 relative">
        <div className="md:sticky md:top-28 flex flex-col gap-4">
          <div className="bg-surface p-6 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col gap-6">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-wider">Pemberi Kerja</h3>
            <div className="flex items-start gap-4">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDOMnRZ4y4p4i-2xAqTRyjRQzhe7wNTmDt2-Ad6vkC9ozQ60kEW2zRoqSUt7rOEMB43CYM7H1UrnFDEUK4CQhOQejaPkqcXgBIAf2w2k7y9rebZSc4YPiNXMeENeNuVgnycM7fWry_j1PNSwBPiJzdBo1b1Dn6aBJZaTsxQZUaIzjW3wMI4h8sSjULYNQb7Kydr35AxpFSJfODGE83-NZzd6fFTseg1aZAr9Zm1cvkh7POyuaIcHxghDJbR7EBO3WzXBUAX-c_9IfM" 
                alt="Employer" 
                className="w-16 h-16 rounded-full object-cover shrink-0" 
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <span className="text-xl font-bold text-on-surface">Ibu Rina</span>
                  <CheckCircle2 size={20} className="text-primary fill-primary/20" />
                </div>
                <div className="flex items-center gap-1 mt-1">
                  <Star size={18} className="fill-[#F59E0B] text-[#F59E0B]" />
                  <span className="font-bold text-on-surface">4.9</span>
                  <span className="text-on-surface-variant">(24 Ulasan)</span>
                </div>
                <span className="text-xs font-semibold text-outline mt-1">Bergabung sejak 2021</span>
              </div>
            </div>
            <hr className="border-outline-variant" />
            <div className="hidden md:flex flex-col gap-3">
              <Link to={`/apply/${job.id}`} className="w-full h-12 flex items-center justify-center rounded-xl bg-primary text-on-primary font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-sm">
                Lamar Sekarang
              </Link>
              <Link to={`/offer/${job.id}`} className="w-full h-12 flex items-center justify-center rounded-xl bg-secondary-container text-white font-semibold hover:opacity-90 transition-opacity shadow-sm">
                Ajukan Nego Harga
              </Link>
            </div>
            <p className="hidden md:block text-center text-xs font-semibold text-on-surface-variant mt-2">
              Pembayaran aman terjamin oleh MITA BUT.
            </p>
          </div>
        </div>
      </div>

      <div className="md:hidden fixed bottom-0 left-0 w-full bg-surface border-t border-outline-variant p-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-40 flex gap-3">
        <Link to={`/offer/${job.id}`} className="flex-1 h-12 flex items-center justify-center rounded-xl bg-secondary-container text-white font-semibold hover:opacity-90 transition-opacity">
           Nego Harga
        </Link>
        <Link to={`/apply/${job.id}`} className="flex-[1.5] h-12 flex items-center justify-center rounded-xl bg-primary text-on-primary font-semibold hover:bg-on-primary-fixed-variant transition-colors shadow-sm">
           Lamar Sekarang
        </Link>
      </div>
    </main>
  );
}
