import { Head, Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, CreditCard, AlertCircle, X } from 'lucide-react';

interface Product {
    id: number;
    name: string;
    price: number;
    image: string;
    category: string;
}

interface CartItem {
    id: number;
    users_id: number;
    product_id: number;
    quantity: number;
    product: Product;
}

interface CartProps {
    cart: CartItem[];
}

export default function Cart({ cart }: CartProps) {
    const [confirmDelete, setConfirmDelete] = useState<{ id: number; name: string } | null>(null);
    const [editingQty, setEditingQty] = useState<{ [key: number]: string | undefined }>({});
    // Helper Format Rupiah
    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(val);
    };

    // FUNGSI UPDATE QUANTITY (REVISI)
    const updateQuantity = (id: number, newQty: number) => {
        if (newQty < 1) return;

        // Gunakan router.patch agar data terkirim langsung sebagai $request->quantity
        router.patch(route('cart.update', id), 
            { quantity: newQty }, 
            { 
                preserveScroll: true,
                onFinish: () => {}, // Bisa tambahkan loading state jika perlu
            }
        );
    };

    // FUNGSI HAPUS ITEM (REVISI)
    const removeItem = (id: number, name: string) => {
        setConfirmDelete({ id, name });
    };

    const confirmRemove = () => {
        if (!confirmDelete) return;
        
        router.delete(route('cart.remove', confirmDelete.id), { 
            preserveScroll: true,
            onSuccess: () => {
                toast.success(`${confirmDelete.name} telah dihapus dari keranjang.`);
                setConfirmDelete(null);
            },
            onError: () => {
                toast.error('Gagal menghapus item dari keranjang.');
                setConfirmDelete(null);
            }
        });
    };

    const totalPrice = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);

    return (
        <>
            <Head title="Keranjang Belanja - LucyCookies" />
            <div className="min-h-screen bg-[#FDF7F7] font-sans">
                <Navbar />

                <main className="max-w-6xl mx-auto px-6 py-12">
                    <div className="flex items-center gap-4 mb-10">
                        <Link 
                            href={route('menu.index')} 
                            className="p-3 bg-white rounded-2xl shadow-sm text-gray-400 hover:text-[#DE3163] hover:shadow-md transition-all"
                        >
                            <ArrowLeft size={20} />
                        </Link>
                        <div>
                            <h2 className="text-3xl font-black text-gray-800">Keranjang Belanja</h2>
                            <p className="text-gray-500 text-sm">Kamu punya {cart.length} macam kue di sini.</p>
                        </div>
                    </div>

                    {cart.length > 0 ? (
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
                            
                            <div className="lg:col-span-2 space-y-6">
                                {cart.map((item) => (
                                    <div key={item.id} className="bg-white p-5 rounded-[2.5rem] shadow-sm flex flex-col sm:flex-row items-center gap-6 border border-white hover:border-[#E7CCCC] transition-all group">
                                        <div className="w-32 h-32 flex-shrink-0 overflow-hidden rounded-[1.5rem]">
                                            <img 
                                                src={item.product.image.startsWith('http') ? item.product.image : `/storage/${item.product.image}`} 
                                                alt={item.product.name}
                                                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                                            />
                                        </div>

                                        <div className="flex-1 text-center sm:text-left">
                                            <span className="text-[10px] font-bold text-[#DE3163] uppercase tracking-widest bg-[#FDF7F7] px-3 py-1 rounded-full">
                                                {item.product.category}
                                            </span>
                                            <h4 className="font-extrabold text-xl text-gray-800 mt-2">{item.product.name}</h4>
                                            <p className="text-[#DE3163] font-black text-lg mt-1">{formatRupiah(item.product.price)}</p>
                                        </div>

                                        <div className="flex items-center gap-4 bg-[#FDF7F7] p-2 rounded-2xl border border-gray-100">
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                disabled={item.quantity <= 1}
                                                className={`w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm transition ${item.quantity <= 1 ? 'opacity-20 cursor-not-allowed' : 'text-gray-500 hover:bg-[#DE3163] hover:text-white'}`}
                                            >
                                                <Minus size={16} />
                                            </button>
                                            <input 
                                                type="number" 
                                                min="1"
                                                value={editingQty[item.id] !== undefined ? editingQty[item.id] : item.quantity}
                                                onChange={(e) => {
                                                    const value = e.target.value;
                                                    setEditingQty(prev => ({ ...prev, [item.id]: value }));
                                                }}
                                                onBlur={(e) => {
                                                    const value = parseInt(e.target.value);
                                                    if (!isNaN(value) && value >= 1) {
                                                        updateQuantity(item.id, value);
                                                    }
                                                    setEditingQty(prev => ({ ...prev, [item.id]: undefined }));
                                                }}
                                                onKeyPress={(e) => {
                                                    if (e.key === 'Enter') {
                                                        const value = parseInt((e.target as HTMLInputElement).value);
                                                        if (!isNaN(value) && value >= 1) {
                                                            updateQuantity(item.id, value);
                                                        }
                                                        setEditingQty(prev => ({ ...prev, [item.id]: undefined }));
                                                    }
                                                }}
                                                className="w-12 h-10 font-black text-gray-800 text-center bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-[#DE3163] focus:ring-2 focus:ring-[#DE3163]/20"
                                            />
                                            <button 
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="w-10 h-10 flex items-center justify-center rounded-xl bg-white shadow-sm text-gray-500 hover:bg-[#DE3163] hover:text-white transition"
                                            >
                                                <Plus size={16} />
                                            </button>
                                        </div>

                                        <button 
                                            onClick={() => removeItem(item.id, item.product.name)}
                                            className="p-4 text-gray-300 hover:text-red-500 transition-colors"
                                        >
                                            <Trash2 size={24} />
                                        </button>
                                    </div>
                                ))}
                            </div>

                            <div className="bg-white p-10 rounded-[3rem] shadow-xl border border-[#E7CCCC] sticky top-28">
                                <h3 className="text-2xl font-black text-gray-800 mb-8 flex items-center gap-3">
                                    <CreditCard className="text-[#DE3163]" /> Ringkasan
                                </h3>
                                
                                <div className="space-y-4 mb-8">
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Subtotal</span>
                                        <span>{formatRupiah(totalPrice)}</span>
                                    </div>
                                    <div className="flex justify-between text-gray-500 font-medium">
                                        <span>Estimasi Ongkir</span>
                                        <span className="italic text-xs text-green-600">Free Ongkir</span>
                                    </div>
                                    <div className="pt-6 border-t border-gray-100 flex justify-between items-end">
                                        <span className="text-gray-800 font-bold">Total</span>
                                        <span className="text-3xl font-black text-[#DE3163]">{formatRupiah(totalPrice)}</span>
                                    </div>
                                </div>

                                <Link href={route('checkout.index')} className="w-full py-5 bg-[#DE3163] text-white font-black rounded-[2rem] shadow-lg shadow-[#DE3163]/30 hover:bg-[#c22b56] hover:-translate-y-1 active:scale-95 transition-all">
                                    CHECKOUT SEKARANG
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-white rounded-[4rem] shadow-sm border-4 border-dashed border-[#FDF7F7]">
                            <ShoppingBag size={50} className="text-[#DE3163] opacity-30 mx-auto mb-6" />
                            <h3 className="text-2xl font-black text-gray-800 mb-2">Keranjangmu Kosong</h3>
                            <Link href={route('menu.index')} className="inline-block bg-[#DE3163] text-white px-10 py-4 rounded-full font-black mt-6">
                                LIHAT KATALOG MENU
                            </Link>
                        </div>
                    )}

                    {/* CONFIRMATION MODAL */}
                    {confirmDelete && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
                            <div className="bg-white rounded-[2.5rem] p-8 max-w-md w-full mx-4 shadow-2xl border border-gray-100 animate-in fade-in zoom-in-95 duration-200">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                                        <AlertCircle size={24} className="text-red-600" />
                                    </div>
                                    <h3 className="text-xl font-black text-gray-900">Hapus Item?</h3>
                                </div>
                                
                                <p className="text-gray-600 text-sm mb-8">
                                    Apakah kamu yakin ingin menghapus <span className="font-bold text-gray-900">{confirmDelete.name}</span> dari keranjang?
                                </p>

                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setConfirmDelete(null)}
                                        className="flex-1 px-4 py-3 border-2 border-gray-200 text-gray-700 font-bold rounded-xl hover:bg-gray-50 hover:border-gray-300 transition-all"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        onClick={confirmRemove}
                                        className="flex-1 px-4 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-all shadow-lg shadow-red-200"
                                    >
                                        Ya, Hapus
                                    </button>
                                </div>
                            </div>
                        </div>
                    )}
                </main>
                <Footer />
            </div>
        </>
    );
}