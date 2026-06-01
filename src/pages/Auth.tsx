import React, { useState } from 'react';
import { Smartphone, Lock, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Auth() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen flex w-full h-[100vh]">
      {/* Left Image (Desktop) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-surface-variant flex-col justify-between p-12">
        <img 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC_9DfMeZgKLe8YBfVeleasY7SQb2E-AUENb1B0Hm83N9qGwF2HHche8xKa6QPJwci9tXAN1_Oc6qon2dqn63rGJ-xmNZWyQDqQv5KHf2e1KxznRW8BzVONw2zYLBp0FKLkW_09BGw6B3NKEx2XI5ECBDcKU-wiQIa4ZJ55OHek9zcXvMtRpxrdcq-jcky9QUwCvksaMdILbF1oA5XdXtUBeJHvz47woCXH3y4vHzjWAvO9IQo6mMPlacAzScEjL43FxybneeWcRwQ" 
          alt="Field work" 
          className="absolute inset-0 w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        <div className="relative z-10 max-w-lg mt-auto pb-12">
          <h2 className="text-4xl font-bold text-white mb-4 leading-tight drop-shadow-md">
            Temukan Pekerjaan Profesional Terpercaya
          </h2>
          <p className="text-lg text-white/90 drop-shadow-sm">
            Platform handal yang menghubungkan penyedia jasa lapangan dengan peluang kerja terbaik secara efisien dan aman.
          </p>
        </div>
      </div>

      {/* Right Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 md:p-8 bg-surface">
        <div className="w-full max-w-[440px] bg-surface-container-lowest rounded-xl shadow-lg p-8 md:p-10 flex flex-col gap-8 border border-outline-variant/30">
          
          <div className="text-center flex flex-col gap-2">
            <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">MITA BUT</h1>
            <p className="text-on-surface-variant">Silakan masuk untuk melanjutkan</p>
          </div>

          <form className="flex flex-col gap-6" onSubmit={e => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold text-on-surface">Nomor Handphone</label>
              <div className="relative group">
                <Smartphone className="absolute inset-y-0 left-4 my-auto text-outline-variant group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type="tel" 
                  placeholder="081234567890" 
                  className="w-full pl-12 pr-4 py-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                />
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex justify-between items-center">
                <label className="text-sm font-semibold text-on-surface">Kata Sandi</label>
                <a href="#" className="text-xs font-semibold text-primary hover:underline">Lupa Password?</a>
              </div>
              <div className="relative group">
                <Lock className="absolute inset-y-0 left-4 my-auto text-outline-variant group-focus-within:text-primary transition-colors" size={20} />
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="••••••••" 
                  className="w-full pl-12 pr-12 py-3 bg-surface border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all text-on-surface"
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-4 flex items-center text-outline-variant focus:outline-none"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <Link to="/" className="w-full min-h-[48px] mt-2 bg-primary text-on-primary rounded-lg font-semibold hover:bg-on-primary-fixed-variant transition-all flex items-center justify-center">
              Masuk
            </Link>
          </form>

          <div className="relative flex items-center py-2">
            <div className="flex-grow border-t border-outline-variant/60"></div>
            <span className="flex-shrink-0 mx-4 text-xs font-semibold text-outline">ATAU</span>
            <div className="flex-grow border-t border-outline-variant/60"></div>
          </div>

          <div className="text-center text-on-surface-variant">
            Belum punya akun? <Link to="/register" className="text-sm font-semibold text-primary hover:underline">Daftar</Link>
          </div>
        </div>
      </div>
    </main>
  );
}
