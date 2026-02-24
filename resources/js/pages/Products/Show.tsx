import { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { toast } from 'sonner';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
    ShoppingCart, 
    ChevronLeft, 
    ShieldCheck, 
    Truck, 
    Clock, 
    Cookie
} from 'lucide-react';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
    ingredients?: string; // Opsional: jika ada data bahan
}

interface ShowProps {
    product: Product;
}

export default function Show({ product }: ShowProps) {
    const [quantity, setQuantity] = useState<string>('1');
    const isOutOfStock = product.stock <= 0;

    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(val);
    };

    const addToCart = () => {
        if (isOutOfStock) return;
        
        const qty = parseInt(quantity);
        if (isNaN(qty) || qty < 1) {
            toast.error('Jumlah harus minimal 1');
            return;
        }

        router.post(route('cart.add', product.id), { quantity: qty }, {
            onSuccess: () => {
                toast.success(`${qty} ${product.name} telah masuk ke keranjang.`);
            },
            onError: () => {
                toast.error('Silahkan login terlebih dahulu.');
            }
        });
    };

    return (
        <>
            <Head title={`${product.name} - LucyCookies`} />
            <div className="min-h-screen bg-white font-sans text-gray-900">
                <Navbar />

                <main className="max-w-7xl mx-auto px-6 py-12 md:py-20">
                    {/* Breadcrumb / Back Link */}
                    <Link 
                        href={route('menu.index')} 
                        className="inline-flex items-center text-gray-500 hover:text-[#DE3163] font-bold mb-10 transition-colors group"
                    >
                        <ChevronLeft size={20} className="group-hover:-translate-x-1 transition-transform" /> Kembali ke Menu
                    </Link>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                        
                        {/* --- LEFT: PRODUCT IMAGE --- */}
                        <div className="relative group">
                            <div className="absolute -inset-4 bg-[#FDF7F7] rounded-[4rem] -z-10 transition-transform group-hover:scale-105" />
                            <div className="rounded-[3.5rem] overflow-hidden shadow-2xl border-8 border-white">
                                <img 
                                    src={product.image.startsWith('http') ? product.image : `/storage/${product.image}`} 
                                    alt={product.name} 
                                    className={`w-full aspect-square object-cover ${isOutOfStock ? 'grayscale opacity-75' : ''}`}
                                />
                                {isOutOfStock && (
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-[2px]">
                                        <span className="bg-white text-gray-900 px-8 py-3 rounded-2xl font-black text-xl shadow-2xl">
                                            STOK HABIS
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* --- RIGHT: PRODUCT INFO --- */}
                        <div className="flex flex-col">
                            <span className="text-[#DE3163] font-black tracking-[0.2em] text-sm uppercase mb-4 block">
                                {product.category}
                            </span>
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
                                {product.name}
                            </h1>
                            
                            <div className="flex items-center gap-4 mb-8">
                                <p className="text-3xl font-black text-[#DE3163]">
                                    {formatRupiah(product.price)}
                                </p>
                                <div className="h-6 w-[2px] bg-gray-200" />
                                <p className={`text-sm font-bold ${product.stock > 5 ? 'text-green-600' : 'text-orange-500'}`}>
                                    {isOutOfStock ? 'Tidak Tersedia' : `Stok: ${product.stock} pcs`}
                                </p>
                            </div>

                            <p className="text-gray-500 text-lg leading-relaxed mb-10 font-medium">
                                {product.description}
                            </p>

                            {/* Quantity & Add to Cart */}
                            {!isOutOfStock ? (
                                <div className="flex flex-wrap gap-6 items-center mb-10">
                                    <div className="flex items-center gap-3 bg-[#FDF7F7] p-4 rounded-2xl border border-gray-100">
                                        <label className="text-sm font-bold text-gray-600">Qty:</label>
                                        <input 
                                            type="number" 
                                            min="1"
                                            max={product.stock}
                                            value={quantity}
                                            onChange={(e) => {
                                                const value = e.target.value;
                                                if (value === '' || parseInt(value) >= 1) {
                                                    setQuantity(value);
                                                }
                                            }}
                                            onBlur={(e) => {
                                                const value = parseInt(e.target.value);
                                                if (isNaN(value) || value < 1) {
                                                    setQuantity('1');
                                                } else if (value > product.stock) {
                                                    setQuantity(product.stock.toString());
                                                }
                                            }}
                                            onKeyPress={(e) => {
                                                if (e.key === 'Enter') {
                                                    const value = parseInt(quantity);
                                                    if (!isNaN(value) && value >= 1 && value <= product.stock) {
                                                        addToCart();
                                                    }
                                                }
                                            }}
                                            className="w-16 h-12 font-black text-gray-800 text-center bg-white rounded-xl border-2 border-[#DE3163] focus:outline-none focus:ring-2 focus:ring-[#DE3163]/30 text-lg"
                                        />
                                    </div>

                                    <button 
                                        onClick={addToCart}
                                        className="flex-1 bg-[#DE3163] text-white py-5 px-10 rounded-[1.5rem] font-black text-lg shadow-xl shadow-pink-100 hover:bg-[#c22b56] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 active:scale-95"
                                    >
                                        <ShoppingCart size={22} /> TAMBAH KE KERANJANG
                                    </button>
                                </div>
                            ) : (
                                <div className="bg-gray-100 p-6 rounded-3xl border border-dashed border-gray-300 mb-10 text-center">
                                    <p className="text-gray-500 font-bold">Produk ini sedang tidak tersedia.</p>
                                </div>
                            )}

                            {/* Value Propositions */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="bg-pink-50 p-3 rounded-xl text-[#DE3163]"><ShieldCheck size={24} /></div>
                                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Tanpa Pengawet</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-pink-50 p-3 rounded-xl text-[#DE3163]"><Truck size={24} /></div>
                                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Instant Delivery</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="bg-pink-50 p-3 rounded-xl text-[#DE3163]"><Clock size={24} /></div>
                                    <span className="text-xs font-bold text-gray-600 uppercase tracking-wider">Freshly Baked</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* --- ADDITIONAL INFO SECTION --- */}
                    <section className="mt-24">
                        <div className="bg-[#FDF7F7] rounded-[3rem] p-8 md:p-16">
                            <h3 className="text-2xl font-black mb-6 flex items-center gap-2">
                                <Cookie className="text-[#DE3163]" /> Detail Pembuatan
                            </h3>
                            <div className="grid md:grid-cols-2 gap-12">
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2 underline decoration-[#DE3163] decoration-4 underline-offset-4">Bahan Utama</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        {product.ingredients || "Tepung terigu protein rendah, butter kualitas premium, telur ayam kampung, dan cokelat pilihan tanpa pemanis buatan."}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 mb-2 underline decoration-[#DE3163] decoration-4 underline-offset-4">Saran Penyimpanan</h4>
                                    <p className="text-gray-600 leading-relaxed">
                                        Simpan di dalam wadah kedap udara pada suhu ruang. Baik dikonsumsi dalam 7-10 hari setelah pembelian untuk rasa terbaik.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <Footer />
            </div>
        </>
    );
}