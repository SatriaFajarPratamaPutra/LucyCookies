import { useState, ReactNode, useEffect } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { toast, Toaster } from 'sonner';
import { 
  LayoutDashboard, 
  Package, 
  ChevronRight, 
  LogOut, 
  Menu, 
  X,
  Store
} from 'lucide-react';
import { SharedData } from '@/types';

interface AdminLayoutProps {
  children: ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { auth } = usePage<SharedData>().props;
  const { flash } = usePage<any>().props;
  useEffect( () =>{
    if (flash?.success) {
      toast.success('Berhasil!', {
        description: flash.success,
      });
    }
    if (flash?.error) {
      toast.error('Gagal!',{
        description: flash.error,
      });
    }
  }, [flash]);

  const menuItems = [
    { name: 'Dashboard', href: route('admin.dashboard'), icon: LayoutDashboard },
    { name: 'Produk', href: route('products.index'), icon: Package },
    { name: 'Lihat pesanan', href: route('admin.orders.index'), icon: Store },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* --- SIDEBAR --- */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-white border-r border-gray-200 transition-all duration-300 flex flex-col fixed inset-y-0 z-50 md:relative`}
      >
        <div className="p-6 flex items-center justify-between">
          {isSidebarOpen && (
            <span className="text-xl font-bold text-[#DE3163] tracking-tighter italic">
              LucyCookies <span className="text-xs text-gray-400 block not-italic">Admin Panel</span>
            </span>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
          >
            {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          {menuItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                route().current(item.name.toLowerCase() + '*') 
                ? 'bg-[#DE3163] text-white shadow-lg shadow-[#DE3163]/30' 
                : 'text-gray-600 hover:bg-[#E7CCCC]/20 hover:text-[#DE3163]'
              }`}
            >
              <item.icon size={22} />
              {isSidebarOpen && <span className="font-medium">{item.name}</span>}
            </Link>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <Link
            href={route('logout')}
            method="post"
            as="button"
            className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all font-medium"
          >
            <LogOut size={22} />
            {isSidebarOpen && <span>Keluar</span>}
          </Link>
        </div>
      </aside>

      {/* --- MAIN CONTENT --- */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-40">
          <h1 className="text-sm font-medium text-gray-500 uppercase tracking-widest">
            Administrator
          </h1>
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-gray-800">{auth.user?.name}</p>
              <p className="text-xs text-green-500">Online</p>
            </div>
            <div className="w-10 h-10 bg-[#DE3163] rounded-full flex items-center justify-center text-white font-bold">
              {auth.user?.name.charAt(0)}
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="p-8 overflow-y-auto">
          {children}
        </main>
      </div>
      <Toaster position="top-center" richColors expand={false} closeButton duration={4000} />
    </div>
  );
}