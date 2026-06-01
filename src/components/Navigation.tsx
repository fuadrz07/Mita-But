import { Bell } from 'lucide-react';
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export function TopNav() {
  const location = useLocation();
  const hideNavOn = ['/login', '/register', '/onboarding', '/rate'];
  
  if (hideNavOn.includes(location.pathname)) return null;

  return (
    <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-4 md:px-6 h-20 bg-surface shadow-sm">
      <div className="flex items-center gap-4">
        <Link to="/" className="text-2xl font-bold text-primary tracking-tight">
          MITA BUT
        </Link>
        <div className="hidden md:flex gap-6 ml-8 h-full items-center">
          <Link 
            to="/" 
            className={`font-medium pb-1 border-b-2 transition-colors ${
              location.pathname === '/' 
                ? 'text-primary border-primary' 
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            Beranda
          </Link>
          <Link 
            to="/search" 
            className={`font-medium pb-1 border-b-2 transition-colors ${
              location.pathname === '/search' 
                ? 'text-primary border-primary' 
                : 'text-on-surface-variant border-transparent hover:text-primary'
            }`}
          >
            Cari Kerja
          </Link>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <Link 
          to="/post" 
          className="hidden md:flex items-center justify-center h-11 px-6 bg-primary text-on-primary rounded-xl font-semibold hover:bg-on-primary-fixed-variant transition-colors"
        >
          Posting Pekerjaan
        </Link>
        <Link to="/notifications" className="w-10 h-10 rounded-full flex items-center justify-center text-on-surface-variant hover:bg-surface-variant transition-colors">
          <Bell size={24} className={location.pathname === '/notifications' ? 'fill-primary text-primary' : ''} />
        </Link>
        <Link to="/profile" className="w-10 h-10 rounded-full bg-surface-variant overflow-hidden border border-outline-variant hover:ring-2 ring-primary transition-all">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBzLP56EfmWFDSEMtgU3fSDB8fW5hNzlb2Kw-3LZxzgPuZQvKdQWononllJR9Iqf47ZzkTu4fZPn8wodlXrKYxKC-LosFpuxYyY_1AoGgu9P6AJbLPYXanfy_IyPD6_B8d3tKTvz7Dy0xB-2eOszEpS1LK5Y4tUBjy7fRzz1D4SqEO8NdOAK_LfzrJnLJNL39hvlw9zSVcWnvWI2znZqq-LwIzwzgSiBKtMHGkswwIBpTAJpCugbhlu0NBSrYM6oEERAuDyfqWBplI" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </Link>
      </div>
    </nav>
  );
}

export function Footer() {
  const location = useLocation();
  const hideFooterOn = ['/login', '/register', '/onboarding', '/messages', '/rate'];
  
  if (hideFooterOn.includes(location.pathname)) return null;

  return (
    <footer className="w-full py-12 px-4 md:px-6 flex flex-col md:flex-row justify-between items-center gap-4 bg-surface-container-low border-t border-outline-variant mt-auto">
      <div className="text-xl font-bold text-primary">MITA BUT</div>
      <div className="flex gap-6">
        <a href="#" className="text-on-surface-variant font-medium hover:underline transition-all">Tentang</a>
        <a href="#" className="text-on-surface-variant font-medium hover:underline transition-all">Bantuan</a>
        <a href="#" className="text-on-surface-variant font-medium hover:underline transition-all">Kebijakan</a>
      </div>
      <div className="text-on-surface-variant text-sm">© 2024 MITA BUT. Hak Cipta Dilindungi.</div>
    </footer>
  );
}
