import { Head, Link } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle, Package, Home, ChevronRight } from 'lucide-react';

interface Props {
    order: { number: string; total_price: number };
    items: any[];
}

export default function Success({ order, items }: Props) {
    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(val);
    };

    return (
        <>
            <Head title="Pembayaran Berhasil" />
            <div className="min-h-screen bg-[#FDF7F7]">
                <Navbar />
                <main className="max-w-2xl mx-auto px-6 py-12">
                    <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-sm border border-[#E7CCCC] text-center">
                        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle size={40} />
                        </div>
                        
                        <h2 className="text-3xl font-black text-gray-800">Pembayaran Berhasil!</h2>
                        <p className="text-gray-500 mt-2">Pesanan <span className="font-mono font-bold text-[#DE3163]">{order.number}</span> akan segera kami proses.</p>

                        <div className="mt-10 text-left bg-[#FDF7F7] rounded-[2rem] p-6 border border-white">
                            <h3 className="font-black text-gray-800 mb-4 flex items-center gap-2">
                                <Package size={20} className="text-[#DE3163]" /> Detail Item
                            </h3>
                            <div className="space-y-4">
                                {items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-center border-b border-white pb-3 last:border-0">
                                        <div>
                                            <p className="font-bold text-gray-800">{item.product.name}</p>
                                            <p className="text-[10px] text-[#DE3163] font-bold uppercase tracking-widest bg-white px-2 py-0.5 rounded-full inline-block mt-1">
                                                {item.product.category}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xs text-gray-400">{item.quantity} x {formatRupiah(item.price)}</p>
                                            <p className="font-black text-gray-800">{formatRupiah(item.price * item.quantity)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-4 pt-4 border-t-2 border-dashed border-[#E7CCCC] flex justify-between items-center">
                                <span className="font-bold text-gray-600">Total Bayar</span>
                                <span className="text-2xl font-black text-[#DE3163]">{formatRupiah(order.total_price)}</span>
                            </div>
                        </div>

                        <div className="mt-10 flex flex-col gap-3">
                            <Link href={route('home')} className="w-full py-4 bg-[#DE3163] text-white font-black rounded-2xl hover:bg-[#c22b56] transition shadow-lg shadow-[#DE3163]/20">
                                Kembali ke Beranda
                            </Link>
                        </div>
                    </div>
                </main>
                <Footer />
            </div>
        </>
    );
}