import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Swal from 'sweetalert2';
import { CreditCard, Clock, CheckCircle, ChevronRight, Calendar, Package, Download, Trash2 } from 'lucide-react';

export default function OrderIndex({ orders }: { orders: any[] }) {
    const formatRupiah = (val: number) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
        });
    };

    const handleCancelOrder = (orderNumber: string) => {
        Swal.fire({
            title: 'Batalkan Pesanan?',
            text: 'Pesanan akan dibatalkan. Anda bisa melakukan checkout ulang nanti.',
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#dc2626',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Ya, Batalkan',
            cancelButtonText: 'Tidak, Lanjutkan'
        }).then((result) => {
            if (result.isConfirmed) {
                router.post(route('orders.cancel', orderNumber), {}, {
                    onSuccess: () => {
                        Swal.fire({
                            title: 'Dibatalkan!',
                            text: 'Pesanan berhasil dibatalkan.',
                            icon: 'success',
                            timer: 2000,
                            showConfirmButton: false
                        });
                    },
                    onError: () => {
                        Swal.fire({
                            title: 'Gagal!',
                            text: 'Terjadi kesalahan saat membatalkan pesanan.',
                            icon: 'error'
                        });
                    }
                });
            }
        });
    };

    return (
        <div className="min-h-screen bg-[#FDF7F7]">
            <Head title="Pesanan Saya" />
            <Navbar />
            <main className="max-w-4xl mx-auto px-6 py-12">
                <div className="flex items-center gap-3 mb-8">
                    <Package className="text-[#DE3163]" size={32} />
                    <h2 className="text-3xl font-black text-gray-800">Riwayat Pesanan</h2>
                </div>
                
                <div className="space-y-6">
                    {orders.length > 0 ? orders.map((order) => (
                        <div key={order.id} className="bg-white overflow-hidden rounded-[2.5rem] shadow-sm border border-white hover:shadow-md transition-shadow">
                            {/* Header Card */}
                            <div className="px-8 py-4 bg-gray-50/50 border-b border-gray-100 flex flex-wrap justify-between items-center gap-4">
                                <div className="flex items-center gap-4 text-sm font-bold text-gray-500">
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        {formatDate(order.created_at)}
                                    </div>
                                    <span className="text-gray-300">|</span>
                                    <span className="font-mono text-xs">#{order.number}</span>
                                </div>
                                <div className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-wider ${
                                    order.status === 'pending' ? 'bg-amber-100 text-amber-700' : 
                                    order.status === 'success' ? 'bg-green-100 text-green-700' : 
                                    'bg-gray-100 text-gray-600'
                                }`}>
                                    {order.status === 'pending' ? <Clock size={12} /> : <CheckCircle size={12} />}
                                    {order.status}
                                </div>
                            </div>

                            {/* Body Card */}
                            <div className="p-8 flex flex-col md:flex-row justify-between items-center gap-6">
                                <div className="flex-1">
                                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Produk yang dibeli:</p>
                                    <div className="space-y-1">
                                        {order.items.map((item: any, idx: number) => (
                                            <h4 key={idx} className="font-extrabold text-gray-800 text-lg">
                                                {item.product?.name} <span className="text-[#DE3163] text-sm ml-1">x{item.quantity}</span>
                                            </h4>
                                        ))}
                                    </div>
                                </div>

                                <div className="text-center md:text-right flex flex-col items-center md:items-end gap-3">
                                    <div>
                                        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total Pembayaran</p>
                                        <h3 className="text-2xl font-black text-[#DE3163]">
                                            {formatRupiah(order.total_price)}
                                        </h3>
                                    </div>
                                    
                                    {/* --- TOMBOL AKSI --- */}
                                    <div className="flex flex-wrap gap-2">
                                        {/* Muncul jika status Sukses */}
                                        {order.status === 'success' && (
                                            <a 
                                                href={route('orders.invoice', order.number)}
                                                className="inline-flex items-center gap-2 bg-gray-800 text-white px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-black transition-all shadow-lg shadow-gray-200"
                                            >
                                                <Download size={16} /> Invoice PDF
                                            </a>
                                        )}

                                        {/* Muncul jika status Pending */}
                                        {order.status === 'pending' && (
                                            <div className="flex gap-2">
                                                <Link 
                                                    href={route('orders.repay', order.number)}
                                                    className="inline-flex items-center gap-2 bg-[#DE3163] text-white px-6 py-3 rounded-2xl font-bold hover:bg-[#c22b56] hover:-translate-y-1 transition-all shadow-lg shadow-pink-100"
                                                >
                                                    Bayar Sekarang <ChevronRight size={18} />
                                                </Link>
                                                <button 
                                                    onClick={() => handleCancelOrder(order.number)}
                                                    className="inline-flex items-center gap-2 bg-red-50 text-red-600 px-5 py-3 rounded-2xl font-bold border-2 border-red-200 hover:bg-red-100 hover:border-red-300 transition-all"
                                                >
                                                    <Trash2 size={18} /> Batalkan
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )) : (
                        <div className="text-center py-20 bg-white rounded-[4rem] border-4 border-dashed border-gray-100">
                            <Package size={48} className="mx-auto text-gray-200 mb-4" />
                            <p className="text-gray-400 font-bold">Belum ada riwayat pesanan.</p>
                            <Link href={route('menu.index')} className="text-[#DE3163] font-black underline mt-2 inline-block">Mulai belanja kue yuk!</Link>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}