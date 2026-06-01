import React from 'react';
import { MapPin, HardHat, PaintRoller, Droplets, Hammer, Truck, Sparkles, Star, ArrowRight, ShieldCheck, BadgeDollarSign, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const CATEGORIES = [
  { icon: HardHat, label: 'Bangunan', color: 'text-blue-600', bg: 'bg-blue-100', hoverBg: 'group-hover:bg-blue-600' },
  { icon: PaintRoller, label: 'Pengecatan', color: 'text-orange-600', bg: 'bg-orange-100', hoverBg: 'group-hover:bg-orange-600' },
  { icon: Droplets, label: 'Pipa & Air', color: 'text-cyan-600', bg: 'bg-cyan-100', hoverBg: 'group-hover:bg-cyan-600' },
  { icon: Hammer, label: 'Pertukangan', color: 'text-amber-600', bg: 'bg-amber-100', hoverBg: 'group-hover:bg-amber-600' },
  { icon: Truck, label: 'Logistik', color: 'text-purple-600', bg: 'bg-purple-100', hoverBg: 'group-hover:bg-purple-600' },
  { icon: Sparkles, label: 'Kebersihan', color: 'text-emerald-600', bg: 'bg-emerald-100', hoverBg: 'group-hover:bg-emerald-600' },
];

export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center">
      {/* 1. Hero Section */}
      <section className="w-full bg-gradient-to-r from-blue-600 to-primary py-16 px-4 md:px-6 relative overflow-hidden text-on-primary">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8 relative z-10">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl lg:text-[40px] font-bold leading-tight tracking-tight">
              Temukan Pekerjaan Lapangan Terbaik
            </h1>
            <p className="text-lg opacity-90 max-w-[600px] mx-auto md:mx-0">
              Platform andalan untuk mencari dan menawarkan kerja kasar profesional.
            </p>

            {/* Search Bar */}
            <div className="mt-8 flex flex-col md:flex-row gap-2 bg-surface p-2 rounded-xl shadow-lg text-on-surface">
              <div className="flex-1 flex items-center bg-surface-container-lowest rounded-lg px-4 border border-outline-variant focus-within:border-primary transition-colors h-14">
                <HardHat className="text-outline mr-3" size={20} />
                <select className="w-full bg-transparent border-none focus:ring-0 text-on-surface cursor-pointer outline-none">
                  <option>Kategori Pekerjaan</option>
                  <option>Bangunan</option>
                  <option>Pengecatan</option>
                  <option>Pipa & Air</option>
                </select>
              </div>
              <div className="flex-1 flex items-center bg-surface-container-lowest rounded-lg px-4 border border-outline-variant focus-within:border-primary transition-colors h-14">
                <MapPin className="text-outline mr-3" size={20} />
                <input 
                  type="text" 
                  placeholder="Lokasi..." 
                  className="w-full bg-transparent border-none focus:outline-none text-on-surface placeholder:text-outline"
                />
              </div>
              <button className="h-14 px-8 bg-blue-600 text-on-primary rounded-lg font-semibold hover:bg-blue-700 transition-colors whitespace-nowrap">
                Cari
              </button>
            </div>

            {/* Proof Points */}
            <div className="flex flex-wrap justify-center md:justify-start gap-6 mt-8 pt-6 border-t border-white/20">
              <div>
                <div className="text-2xl font-bold">1.200+</div>
                <div className="text-xs font-semibold opacity-80">Pekerja Terverifikasi</div>
              </div>
              <div>
                <div className="text-2xl font-bold">5.000+</div>
                <div className="text-xs font-semibold opacity-80">Pekerjaan Selesai</div>
              </div>
              <div>
                <div className="text-2xl font-bold">4.8★</div>
                <div className="text-xs font-semibold opacity-80">Rating rata-rata</div>
              </div>
            </div>
          </div>
          <div className="hidden md:block flex-1 relative">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVOL38chr5PXSvkLxPd4jA2jK3SQ7CZ89xEffXFC7WP3usCu-4CPYRNOveUukkLnBTTEvnVzM_Pue5erpCW2Ymq0PcRJO3tfMTFyNcVeHlL7wM-tnHKtEW6y8ANa09oUDbHXXwom4Xe1Q3aq1qGbob2UXaiEmx3TZSHpnuifakHKySkmG4it8uux6zCulQHn9f6JqL2ZJMBK7AjfTJV9Vxkvtbm2tSb64Rs7IacGnfQFsbwrCVfAaEPK3WQ1Y9IDGuzBfp0Ht3kGY" 
              alt="Handyman" 
              className="w-full h-auto object-cover max-h-[500px] rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </section>

      {/* 2. Premium Ad Slot (Banner Utama) */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-12">
        <div className="relative w-full h-48 md:h-64 rounded-xl overflow-hidden bg-surface-variant shadow-sm group cursor-pointer block">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDnMfxslwEKBtIzADkHdvRcy9JGeES6GKezyqM81HOIFfAfFfG1Kf-3TFxbbBH57Ab9ZWhDJeHaKS3XB7bEYXMjpBpIoH3XU_gxAzHtSzZaZv-GLsh1pw42HFUkj3HeXt8dNa9KzOBVUiBIgoGrUkkKBkHEohGp3nJlWufTexRrrd4bL7LuDznZO0e95nhU71K04zMLX0q84PBbInX_ZJG1TLA-pv_nwBsFZ8h0cSJNNQjAZ9sywQEmOnT4AgaxbJPREUVLrQnlU40" 
            alt="Ad Banner" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">Iklan</div>
        </div>
      </section>

      {/* 3. Popular Categories */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-12">
        <div className="flex gap-4 md:gap-8 overflow-x-auto pb-4 hide-scrollbar snap-x justify-start md:justify-center">
          {CATEGORIES.map((cat, i) => (
            <Link to={`/search?category=${cat.label}`} key={i} className="flex flex-col items-center justify-center min-w-[100px] gap-3 group snap-center cursor-pointer">
              <div className={`w-16 h-16 rounded-full ${cat.bg} flex items-center justify-center ${cat.color} ${cat.hoverBg} group-hover:text-white transition-colors shadow-sm`}>
                <cat.icon size={32} />
              </div>
              <span className="text-xs font-semibold text-on-surface">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. ⭐ Pekerjaan Pilihan Row */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-16">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2">
            <span className="text-yellow-500">⭐</span> Pekerjaan Pilihan
          </h2>
          <Link to="/search" className="text-blue-600 font-semibold text-sm hover:underline">Lihat semua</Link>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar snap-x">
          
          {/* Sponsored Card */}
          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border-2 border-blue-600/30 flex flex-col justify-between hover:shadow-lg transition-all group snap-start relative">
            <div className="absolute top-0 right-0 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg rounded-tr-lg">Bersponsor</div>
            <div>
              <div className="flex justify-between items-start mb-3 mt-2">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Konstruksi</span>
                <div className="flex items-center gap-1 text-secondary-container">
                  <Star size={16} className="fill-secondary-container" />
                  <span className="text-xs font-semibold">5.0</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Tukang Bangunan Premium</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Jakarta Pusat</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Rp 250.000<span className="text-xs text-on-surface-variant font-normal">/hari</span></span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>

          {/* Normal Card 1 */}
          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/20 flex flex-col justify-between hover:shadow-lg transition-all group snap-start">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Kelistrikan</span>
                <div className="flex items-center gap-1 text-secondary-container">
                  <Star size={16} className="fill-secondary-container" />
                  <span className="text-xs font-semibold">4.8</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Instalasi Listrik Rumah</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Bandung Raya</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Rp 1.500.000<span className="text-xs text-on-surface-variant font-normal"> total</span></span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>

          {/* Normal Card 2 */}
          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/20 flex flex-col justify-between hover:shadow-lg transition-all group snap-start">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Pipa & Air</span>
                <div className="flex items-center gap-1 text-secondary-container">
                  <Star size={16} className="fill-secondary-container" />
                  <span className="text-xs font-semibold">4.9</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Perbaikan Saluran Bocor</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Surabaya Timur</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Rp 300.000<span className="text-xs text-on-surface-variant font-normal"> total</span></span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 5. 🔥 Paling Diminati Row */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-12">
        <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2 mb-6">
          <span className="text-orange-500">🔥</span> Paling Diminati
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar snap-x">
          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/20 flex flex-col justify-between hover:shadow-lg transition-all group snap-start">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Kebersihan</span>
                <div className="flex items-center gap-1 text-secondary-container">
                  <Star size={16} className="fill-secondary-container" />
                  <span className="text-xs font-semibold">4.7</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Jasa Bersih Rumah Pasca Renovasi</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Tangerang</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Rp 500.000<span className="text-xs text-on-surface-variant font-normal"> total</span></span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>

          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/20 flex flex-col justify-between hover:shadow-lg transition-all group snap-start">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Logistik</span>
                <div className="flex items-center gap-1 text-secondary-container">
                  <Star size={16} className="fill-secondary-container" />
                  <span className="text-xs font-semibold">4.6</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Sopir Truk Pindahan (Dalam Kota)</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Depok</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Rp 350.000<span className="text-xs text-on-surface-variant font-normal">/hari</span></span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Ad Slot (Banner Tengah) */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-8">
        <div className="relative w-full h-40 md:h-56 rounded-xl overflow-hidden bg-surface-variant shadow-sm group cursor-pointer block">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtVg7y6zQ4j3UJHAowK2lXh5FJGttSFk0c3Y9E_GM4O9cEVTgLbR9NEtfHSSQIOu3Ejt_nKuYKNvKJRgVl8aJH8gBu6WdaqbZzhGGQOI0H2vhq2K56yk8dva3Zll1203WzHJer-RZ0_Fx_fSX0UbVHyNml8jrYw8zNnFC9PN4PGtPbdKZzIOHLTBYxjsjiR-7smQIH7-bQIt-AYEA7BmmXNPx8kexPaHsmLMem1Gq7_4Vn6lrsZLSl4pjc7q7Q5r8AfkaYeSTTAks" 
            alt="Ad Banner" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">Iklan</div>
        </div>
      </section>

      {/* 7. 📍 Terdekat dari Anda Row */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mt-12">
        <h2 className="text-2xl font-bold text-on-surface flex items-center gap-2 mb-6">
          <MapPin className="text-red-500" size={24} /> Terdekat dari Anda
        </h2>
        <div className="flex gap-6 overflow-x-auto pb-6 hide-scrollbar snap-x">
          <article className="min-w-[300px] md:min-w-[350px] bg-surface rounded-xl p-5 shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-outline-variant/20 flex flex-col justify-between hover:shadow-lg transition-all group snap-start">
            <div>
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-surface-container-low text-primary rounded text-xs font-semibold">Pertanian</span>
                <div className="flex items-center gap-1 text-on-surface-variant opacity-50">
                  <span className="text-xs font-semibold">Baru</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-on-surface mb-2 leading-tight group-hover:text-primary transition-colors">Buruh Tani Potong Rumput</h3>
              <div className="flex items-center gap-2 text-on-surface-variant text-sm mb-4">
                <MapPin size={18} />
                <span>Bogo Raya (2km)</span>
              </div>
            </div>
            <div className="pt-4 border-t border-outline-variant/30 flex justify-between items-end mt-4">
              <div>
                <span className="block text-xs font-semibold text-on-surface-variant mb-1">Estimasi Harga</span>
                <span className="text-xl font-bold text-secondary-container">Nego</span>
              </div>
              <button className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-on-primary transition-colors">
                <ArrowRight size={20} />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 8. CTA Section */}
      <section className="w-full bg-blue-600 text-on-primary py-16 px-4 md:px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Punya pekerjaan? Posting sekarang gratis</h2>
            <p className="text-lg opacity-90">Jangkau ribuan pekerja profesional di sekitar Anda dengan cepat.</p>
          </div>
          <Link to="/post" className="h-14 px-8 bg-white text-blue-600 rounded-lg font-semibold flex items-center justify-center hover:bg-surface-container-low transition-colors whitespace-nowrap shadow-lg">
            Posting Pekerjaan
          </Link>
        </div>
      </section>

      {/* 9. Kenapa MITA BUT? Section */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <ShieldCheck size={40} />
            </div>
            <h3 className="text-2xl font-bold">Pekerja Terverifikasi</h3>
            <p className="text-on-surface-variant">Semua profil pekerja diperiksa untuk memastikan keamanan dan kualitas.</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <BadgeDollarSign size={40} />
            </div>
            <h3 className="text-2xl font-bold">Nego Harga Transparan</h3>
            <p className="text-on-surface-variant">Diskusikan harga langsung tanpa biaya tersembunyi.</p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <div className="w-20 h-20 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
              <Shield size={40} />
            </div>
            <h3 className="text-2xl font-bold">Aman & Terpercaya</h3>
            <p className="text-on-surface-variant">Platform yang melindungi privasi dan transaksi Anda.</p>
          </div>
        </div>
      </section>

      {/* 10. Ad Slot (Banner Footer) */}
      <section className="w-full max-w-7xl mx-auto px-4 md:px-6 mb-12">
        <div className="relative w-full h-40 md:h-56 rounded-xl overflow-hidden bg-surface-variant shadow-sm group cursor-pointer block">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDeftWzhz_1hwkLcjL__on6XLCzu_zDmU5-30zSQ_idW8_Z-t4YObu8zSwk7JWmjOViGM58cG2-cxmTmvgd9z2EiAZQaismD_NvkcAhPEvacyJS6xiti9oE6_YZqUVt0mnjmaquVUKtegISwnkM6SpqG-ZAlPKdngMn8kEmtEYe0wUj01lAfW0ij_rpH6UAKWId3DXp1uaR2E-ZxT6rGLD2gcUNXVJ8qLoD0aVazIAh6k6dLKO-awN026oX9vgJUJbFK-e5mCSuLns" 
            alt="Ad Banner" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2 bg-black/50 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded">Iklan</div>
        </div>
      </section>
    </main>
  );
}

