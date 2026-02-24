import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { 
    Package, 
    Banknote, 
    Users, 
    ArrowRight, 
    ShoppingBag, 
    Clock, 
    CheckCircle, 
    XCircle 
} from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
}

interface Order {
    id: number;
    number: string;
    total_price: number;
    status: string;
    user?: { name: string };
}

interface DashboardProps {
    stats: {
        total_products: number;
        total_revenue: number;
        total_orders: number;
        total_customers: number;
        latest_products: Product[];
        latest_orders: Order[];
    };
}

export default function Dashboard({ stats }: DashboardProps) {
    const formatRupiah = (val: number) => 
        new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

    const getOrderStatusIcon = (status: string) => {
        switch(status) {
            case 'success':
                return { icon: <CheckCircle size={18} />, color: 'bg-green-100 text-green-600' };
            case 'cancelled':
                return { icon: <XCircle size={18} />, color: 'bg-red-100 text-red-600' };
            case 'failed':
                return { icon: <XCircle size={18} />, color: 'bg-red-100 text-red-600' };
            default:
                return { icon: <Clock size={18} />, color: 'bg-amber-100 text-amber-600' };
        }
    };

    return (
        <AdminLayout>
            <Head title="Admin Dashboard" />

            <div className="space-y-8">
                {/* --- HEADER --- */}
                <div>
                    <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">
                        Ringkasan Toko
                    </h2>
                    <p className="text-gray-500 mt-1">
                        Laporan performa Lucy Bakery secara real-time.
                    </p>
                </div>

                {/* --- STATS CARDS --- */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Pendapatan */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 transition-hover hover:shadow-md">
                        <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center text-green-600 mb-4">
                            <Banknote size={24} />
                        </div>
                        <p className="text-sm font-medium text-gray-500">Total Pendapatan</p>
                        <h3 className="text-xl font-black text-gray-900 mt-1">{formatRupiah(stats.total_revenue)}</h3>
                    </div>

                    {/* Pesanan */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 transition-hover hover:shadow-md">
                        <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-600 mb-4">
                            <ShoppingBag size={24} />
                        </div>
                        <p className="text-sm font-medium text-gray-500">Total Pesanan</p>
                        <h3 className="text-xl font-black text-gray-900 mt-1">{stats.total_orders} Order</h3>
                    </div>

                    {/* Produk */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 transition-hover hover:shadow-md">
                        <div className="w-12 h-12 bg-pink-50 rounded-2xl flex items-center justify-center text-[#DE3163] mb-4">
                            <Package size={24} />
                        </div>
                        <p className="text-sm font-medium text-gray-500">Total Produk</p>
                        <h3 className="text-xl font-black text-gray-900 mt-1">{stats.total_products} Item</h3>
                    </div>

                    {/* Customers */}
                    <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 transition-hover hover:shadow-md">
                        <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
                            <Users size={24} />
                        </div>
                        <p className="text-sm font-medium text-gray-500">Total Pelanggan</p>
                        <h3 className="text-xl font-black text-gray-900 mt-1">{stats.total_customers} User</h3>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* --- PESANAN TERBARU --- */}
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-800">Pesanan Terbaru</h3>
                            <Link href={route('admin.orders.index')} className="text-gray-400 hover:text-[#DE3163] transition-colors">
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                        <div className="p-4">
                            {stats.latest_orders.length > 0 ? (
                                <div className="space-y-4">
                                    {stats.latest_orders.map((order) => (
                                        <div key={order.id} className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50 transition-colors">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getOrderStatusIcon(order.status).color}`}>
                                                    {getOrderStatusIcon(order.status).icon}
                                                </div>
                                                <div>
                                                    <p className="font-bold text-gray-800 text-sm">#{order.number}</p>
                                                    <p className="text-xs text-gray-500">{order.user?.name || 'Guest'}</p>
                                                </div>
                                            </div>
                                            <p className="font-black text-gray-900 text-sm">{formatRupiah(order.total_price)}</p>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-center py-10 text-gray-400 italic text-sm">Belum ada pesanan.</p>
                            )}
                        </div>
                    </div>

                    {/* --- PRODUK TERBARU --- */}
                    <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
                        <div className="p-8 border-b border-gray-50 flex justify-between items-center">
                            <h3 className="font-bold text-lg text-gray-800">Produk Baru</h3>
                            <Link href={route('products.index')} className="text-gray-400 hover:text-[#DE3163] transition-colors">
                                <ArrowRight size={20} />
                            </Link>
                        </div>
                        <div className="p-4">
                            {stats.latest_products.map((product) => (
                                <div key={product.id} className="flex items-center justify-between p-4 rounded-3xl hover:bg-gray-50 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center text-gray-400">
                                            <Package size={18} />
                                        </div>
                                        <p className="font-bold text-gray-800 text-sm">{product.name}</p>
                                    </div>
                                    <p className="font-bold text-[#DE3163] text-sm">{formatRupiah(product.price)}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}