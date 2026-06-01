import React from 'react';
import { UserPlus, Handshake, ArrowRightLeft, ClipboardCheck, CheckCircle2, Star } from 'lucide-react';

export default function Notifications() {
  const notifications = [
    {
      id: 1,
      type: 'pelamar',
      title: 'Pelamar Baru: Tukang Kayu',
      desc: 'Budi Santoso telah melamar pekerjaan "Perbaikan Atap Rumah".',
      time: 'Baru saja',
      icon: UserPlus,
      color: 'bg-primary-container text-on-primary-container',
      unread: true,
    },
    {
      id: 2,
      type: 'nego',
      title: 'Tawaran Harga Baru',
      desc: 'Agus menawar Rp 150.000 untuk "Pembersihan Taman".',
      time: '10 menit yang lalu',
      icon: Handshake,
      color: 'bg-secondary-container text-white',
      unread: true,
    },
    {
      id: 3,
      type: 'tawaran-balik',
      title: 'Tawaran Balik Diterima',
      desc: 'Pemilik rumah merespon tawaran Anda untuk "Perbaikan Pipa".',
      time: '1 jam yang lalu',
      icon: ArrowRightLeft,
      color: 'bg-[#ffdbcd] text-[#7d2d00]', // Tertiary roughly
      unread: false,
    },
    {
      id: 4,
      type: 'deal',
      title: 'Pekerjaan Disepakati',
      desc: 'Kerja "Cat Dinding Luar" telah resmi disepakati. Silakan mulai pekerjaan sesuai jadwal.',
      time: 'Kemarin',
      icon: ClipboardCheck,
      color: 'bg-primary text-white',
      unread: false,
    },
    {
      id: 5,
      type: 'selesai',
      title: 'Pekerjaan Selesai',
      desc: 'Pekerjaan "Instalasi Listrik" telah ditandai selesai oleh penyedia.',
      time: '2 hari yang lalu',
      icon: CheckCircle2,
      color: 'bg-primary text-white',
      unread: false,
    },
    {
      id: 6,
      type: 'ulasan',
      title: 'Ulasan Baru',
      desc: 'Siti memberikan ulasan 5 bintang untuk kinerja Anda.',
      time: '3 hari yang lalu',
      icon: Star,
      color: 'bg-surface-variant text-on-surface-variant',
      unread: false,
    }
  ];

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-12 w-full">
      <h1 className="text-3xl font-bold text-on-surface mb-6">Notifikasi</h1>
      <div className="flex flex-col gap-3 max-w-4xl">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            className={`flex gap-4 p-4 rounded-xl relative cursor-pointer transition-colors shadow-sm ${
              notif.unread 
                ? 'bg-surface-container-high border border-[#b4c5ff] hover:bg-surface-variant' 
                : 'bg-surface border border-outline-variant hover:bg-surface-container'
            }`}
          >
            {notif.unread && <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-primary"></div>}
            
            <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${notif.color}`}>
              <notif.icon size={24} />
            </div>
            
            <div className="flex-grow pr-6">
              <p className="text-sm font-semibold text-on-surface mb-1">{notif.title}</p>
              <p className="text-base text-on-surface-variant mb-2">{notif.desc}</p>
              <p className="text-xs font-semibold text-outline">{notif.time}</p>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
