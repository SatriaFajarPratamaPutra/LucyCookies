import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { SharedData } from '@/types';
import { 
  User, 
  LogOut, 
  LayoutDashboard, 
  ChevronDown, 
  ShoppingCart, 
  Package 
} from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // Ambil data dari HandleInertiaRequests.php
  const { auth, cart_count, pending_orders_count } = usePage<SharedData & { 
    cart_count: number, 
    pending_orders_count: number 
  }>().props;

  const isAdmin = auth.user && (auth.user as any).roles?.some((role: any) => role.name === 'admin');

  return (
    <nav className="bg-[#E7CCCC] shadow-sm sticky top-0 z-50 font-sans">
      <div className="flex items-center justify-between px-8 py-6">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold tracking-tighter text-[#DE3163]">
          LucyCookies
        </Link>

        {/* --- MENU DESKTOP (Tampil di Layar Besar) --- */}
        <ul className="hidden md:flex gap-8 font-medium items-center">
          <li>
            <Link href="/" className="text-[#DE3163] hover:font-bold transition-all">Beranda</Link>
          </li>
          <li>
            <Link href={route('menu.index')} className="text-[#DE3163] hover:font-bold transition-all">Menu</Link>
          </li>

          {/* Pesanan Saya Desktop: Muncul jika sudah login */}
          {auth.user && (
            <li className="relative">
              <Link 
                href={route('orders.index')} 
                className="text-[#DE3163] hover:font-bold transition-all flex items-center gap-1"
              >
                Pesanan Saya
                {pending_orders_count > 0 && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                  </span>
                )}
              </Link>
            </li>
          )}
        </ul>

        {/* AREA KANAN (Keranjang & User Profil) */}
        <div className="flex gap-4 items-center">
          
          {/* IKON KERANJANG (Selalu Muncul) */}
          <Link 
            href={route('cart.index')} 
            className="relative p-2 hover:bg-[#DE3163]/10 rounded-full transition text-[#DE3163]"
          >
            <ShoppingCart size={24} />
            {cart_count > 0 && (
              <span className="absolute top-0 right-0 bg-[#DE3163] text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-[#E7CCCC] animate-bounce">
                {cart_count}
              </span>
            )}
          </Link>

          {/* AUTH DESKTOP */}
          {auth.user ? (
            <div className="relative hidden md:block">
              <button 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 bg-[#DE3163] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#c22b56] transition shadow-sm"
              >
                <User size={18} />
                <span>{auth.user.name.split(' ')[0]}</span>
                <ChevronDown size={16} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-[-1]" onClick={() => setIsDropdownOpen(false)}></div>
                  <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl py-2 border border-[#DE3163]/10 overflow-hidden animate-in fade-in zoom-in duration-200">
                    <Link 
                      href={isAdmin ? route('admin.dashboard') : route('dashboard')}
                      className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-[#E7CCCC]/30 transition"
                    >
                      <LayoutDashboard size={14} />
                      Dashboard
                    </Link>

                    <Link 
                      href={route('orders.index')}
                      className="flex items-center justify-between px-4 py-2 text-sm text-gray-700 hover:bg-[#E7CCCC]/30 transition"
                    >
                      <div className="flex items-center gap-2">
                        <Package size={14} />
                        Pesanan Saya
                      </div>
                      {pending_orders_count > 0 && (
                        <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">
                          {pending_orders_count}
                        </span>
                      )}
                    </Link>

                    <hr className="my-1 border-gray-100" />
                    
                    <Link 
                      href={route('logout')} 
                      method="post" 
                      as="button" 
                      className="w-full flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition text-left"
                    >
                      <LogOut size={14} />
                      Keluar
                    </Link>
                  </div>
                </>
              )}
            </div>
          ) : (
            <Link 
              href={route('login')} 
              className="hidden md:block bg-[#DE3163] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#c22b56] transition"
            >
              Login
            </Link>
          )}

          {/* TOMBOL HAMBURGER (Hanya muncul di HP) */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-[#DE3163] p-1 focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* --- MENU MOBILE (Tampil Saat Klik Hamburger di HP) --- */}
      <div className={`${isOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'} md:hidden bg-[#E7CCCC] border-t border-[#DE3163]/10 overflow-hidden transition-all duration-300 ease-in-out`}>
        <ul className="flex flex-col gap-4 font-medium p-6 text-[#DE3163]">
          <li>
            <Link href="/" onClick={() => setIsOpen(false)} className="block text-lg">Beranda</Link>
          </li>
          <li>
            <Link href={route('menu.index')} onClick={() => setIsOpen(false)} className="block text-lg">Menu</Link>
          </li>
          
          {/* Pesanan Saya Mobile: PAKSA MUNCUL JIKA LOGIN */}
          {auth.user && (
            <li>
              <Link 
                href={route('orders.index')} 
                onClick={() => setIsOpen(false)}
                className="text-lg flex justify-between items-center py-2 border-y border-[#DE3163]/5"
              >
                <div className="flex items-center gap-2">
                  <Package size={20} />
                  <span>Pesanan Saya</span>
                </div>
                {pending_orders_count > 0 && (
                  <span className="bg-red-600 text-white text-[10px] px-2 py-1 rounded-full font-black animate-pulse">
                    {pending_orders_count} PENDING
                  </span>
                )}
              </Link>
            </li>
          )}

          {/* Keranjang Mobile */}
          <li>
            <Link 
              href={route('cart.index')} 
              onClick={() => setIsOpen(false)}
              className="bg-white/40 flex items-center justify-between p-4 rounded-2xl shadow-sm border border-white/20"
            >
              <div className="flex items-center gap-3">
                <ShoppingCart size={22} />
                <span className="font-bold">Keranjang Belanja</span>
              </div>
              <span className="bg-[#DE3163] text-white text-xs px-2.5 py-1 rounded-full font-bold">
                {cart_count}
              </span>
            </Link>
          </li>

          {/* Bagian Akun / Auth Mobile */}
          {auth.user ? (
            <div className="mt-4 pt-4 border-t border-[#DE3163]/20 space-y-4">
              <div className="font-black flex items-center gap-2 px-1">
                <User size={20} />
                Halo, {auth.user.name.split(' ')[0]}
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <Link 
                  href={isAdmin ? route('admin.dashboard') : route('dashboard')} 
                  onClick={() => setIsOpen(false)}
                  className="bg-white/20 text-center py-3 rounded-xl text-sm font-bold border border-[#DE3163]/10"
                >
                  Dashboard
                </Link>
                <Link 
                  href={route('logout')} 
                  method="post" 
                  as="button" 
                  className="bg-red-50 text-red-600 text-center py-3 rounded-xl text-sm font-bold border border-red-100 flex items-center justify-center gap-2"
                >
                  <LogOut size={16} /> Keluar
                </Link>
              </div>
            </div>
          ) : (
            <Link 
              href={route('login')} 
              onClick={() => setIsOpen(false)}
              className="mt-4 bg-[#DE3163] text-white px-5 py-4 rounded-2xl text-center font-black shadow-lg"
            >
              LOGIN KE AKUN
            </Link>
          )}
        </ul>
      </div>
    </nav>
  );
}