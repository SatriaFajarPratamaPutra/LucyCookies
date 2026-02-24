import { useEffect, useState } from 'react';
import { Head, router } from '@inertiajs/react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CreditCard, ShieldCheck, ShoppingBag, ArrowLeft, AlertCircle } from 'lucide-react';
import Swal from 'sweetalert2';

interface OrderItem {
    id: number;
    product: {
        name: string;
        price: number;
    };
    quantity: number;
}

interface Props {
    snapToken: string;
    order: {
        number: string;
        total_price: number;
    };
    cart: OrderItem[];
}

export default function Checkout({ snapToken, order, cart }: Props) {
    const [confirmCancel, setConfirmCancel] = useState(false);
    useEffect(() => {
        // 1. Load Script Snap Midtrans secara dinamis
        // Gunakan URL Sandbox untuk testing, ganti ke app.midtrans.com untuk produksi
        const midtransUrl = "https://app.sandbox.midtrans.com/snap/snap.js";
        
        // Ambil Client Key dari Environment (.env)
        const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY;

        const script = document.createElement('script');
        script.src = midtransUrl;
        script.setAttribute('data-client-key', clientKey);
        script.async = true;

        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    const handlePayment = () => {
    if (!(window as any).snap) {
        Swal.fire('Error', 'Sistem pembayaran sedang dimuat, tunggu sebentar.', 'error');
        return;
    }

    (window as any).snap.pay(snapToken, {
        onSuccess: (result: any) => {
            // Gunakan SweetAlert sebentar lalu pindah ke halaman sukses
            Swal.fire({
                title: 'Berhasil!',
                text: 'Pembayaran diterima, mengalihkan ke detail pesanan...',
                icon: 'success',
                timer: 2000,
                showConfirmButton: false
            });
            // Redirect ke route sukses yang akan kita buat
            router.get(route('checkout.success', order.number));
        },
        onPending: (result: any) => {
            Swal.fire('Pending', 'Segera selesaikan pembayaran Anda.', 'info');
            router.get(route('checkout.success', order.number));
        },
            onError: (result: any) => {
                Swal.fire('Gagal', 'Terjadi kesalahan pada pembayaran.', 'error');
            },
            onClose: () => {
                Swal.fire({
                    title: 'Batal',
                    text: 'Anda menutup jendela pembayaran sebelum selesai.',
                    icon: 'warning',
                    confirmButtonColor: '#DE3163'
                });
            }
        });
    };

    const handleCancelOrder = () => {
        setConfirmCancel(true);
    };

    const confirmCancelOrder = () => {
        router.post(route('orders.cancel', order.number), {}, {
            onSuccess: () => {
                toast.success('Pesanan berhasil dibatalkan.');
                setConfirmCancel(false);
            },
            onError: () => {
                toast.error('Gagal membatalkan pesanan.');
                setConfirmCancel(false);
            }
        });
    };

    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(val);
    };

    return (
        <>
            <Head title="Konfirmasi Pembayaran - LucyCookies" />
            <div className="min-h-screen bg-[#FDF7F7] font-sans">
                <Navbar />

                <main className="max-w-4xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                        
                        {/* SISI KIRI: RINGKASAN PESANAN */}
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-[#E7CCCC]">
                            <h3 className="text-xl font-black text-gray-800 mb-6 flex items-center gap-2">
                                <ShoppingBag className="text-[#DE3163]" /> Detail Pesanan
                            </h3>
                            
                            <div className="space-y-4 mb-8">
                                {cart.map((item, index) => (
                                    <div key={index} className="flex justify-between items-center text-sm">
                                        <div className="flex flex-col">
                                            <span className="font-bold text-gray-800">{item.product.name}</span>
                                            <span className="text-gray-400">x{item.quantity}</span>
                                        </div>
                                        <span className="font-medium text-gray-700">
                                            {formatRupiah(item.product.price * item.quantity)}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="pt-6 border-t border-dashed border-gray-200">
                                <div className="flex justify-between items-center">
                                    <span className="text-gray-500 font-medium">Order ID</span>
                                    <span className="text-xs font-mono font-bold bg-gray-100 px-2 py-1 rounded">
                                        {order.number}
                                    </span>
                                </div>
                                <div className="flex justify-between items-end mt-4">
                                    <span className="text-gray-800 font-bold text-lg">Total Pembayaran</span>
                                    <span className="text-3xl font-black text-[#DE3163]">
                                        {formatRupiah(order.total_price)}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* SISI KANAN: INSTRUKSI & TOMBOL */}
                        <div className="flex flex-col items-center justify-center text-center space-y-6">
                            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center shadow-inner">
                                <ShieldCheck size={48} />
                            </div>
                            
                            <div>
                                <h2 className="text-3xl font-black text-gray-800">Satu Langkah Lagi!</h2>
                                <p className="text-gray-500 mt-2">
                                    Pesanan Anda sudah siap. Klik tombol di bawah untuk menyelesaikan pembayaran secara aman via Midtrans.
                                </p>
                            </div>

                            <div className="w-full space-y-3">
                                <button 
                                    onClick={handlePayment}
                                    className="w-full py-5 bg-[#DE3163] text-white font-black rounded-3xl shadow-xl shadow-[#DE3163]/20 hover:bg-[#c22b56] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 text-lg"
                                >
                                    <CreditCard /> BAYAR SEKARANG
                                </button>
                                
                                <button 
                                    onClick={() => router.visit(route('cart.index'))}
                                    className="flex items-center gap-2 text-gray-400 hover:text-gray-600 transition-colors mx-auto text-sm font-bold"
                                >
                                    <ArrowLeft size={16} /> Kembali ke Keranjang
                                </button>

                                <button 
                                    onClick={handleCancelOrder}
                                    className="w-full py-3 bg-red-50 text-red-600 font-bold rounded-2xl border-2 border-red-200 hover:bg-red-100 hover:border-red-300 transition-all text-sm"
                                >
                                    Batalkan Pesanan
                                </button>
                            </div>

                            <div className="pt-8 border-t border-gray-100 w-full">
                                <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">
                                    Secure Payment Powered by Midtrans
                                </p>
                            </div>
                        </div>

                    </div>
                </main>

                {/* CONFIRMATION MODAL */}
                {confirmCancel && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                        <div className="bg-white rounded-[2.5rem] p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                    <AlertCircle size={24} className="text-red-600" />
                                </div>
                                <h3 className="text-xl font-black text-gray-900">Batalkan Pesanan?</h3>
                            </div>
                            
                            <p className="text-gray-600 text-sm mb-8">
                                Pesanan akan dibatalkan. Anda bisa melakukan checkout ulang nanti.
                            </p>

                            <div className="flex gap-3">
                                <button
                                    onClick={() => setConfirmCancel(false)}
                                    className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all"
                                >
                                    Tidak, Lanjutkan
                                </button>
                                <button
                                    onClick={confirmCancelOrder}
                                    className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                                >
                                    Ya, Batalkan
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <Footer />
            </div>
        </>
    );
}