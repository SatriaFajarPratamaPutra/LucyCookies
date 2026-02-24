import { useState, useMemo } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Swal from 'sweetalert2';
import { ShoppingCart, Cookie, Info, Search, X } from 'lucide-react';

// --- INTERFACES ---
interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
    stock: number;
}

interface MenuProps {
    products: Product[];
}

export default function Menu({ products }: MenuProps) {
    const [sortOrder, setSortOrder] = useState<'default' | 'murah' | 'mahal'>('default');
    const [selectedCategory, setSelectedCategory] = useState<string>('semua');
    const [searchQuery, setSearchQuery] = useState<string>('');

    const filteredProducts = useMemo(() => {
        let result = [...products];
        
        if (searchQuery.trim() !== '') {
            result = result.filter(item => 
                item.name.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (selectedCategory !== 'semua') {
            result = result.filter(item => item.category === selectedCategory);
        }

        if (sortOrder === 'murah') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortOrder === 'mahal') {
            result.sort((a, b) => b.price - a.price);
        }
        
        return result;
    }, [products, sortOrder, selectedCategory, searchQuery]);

    return (
        <>
            <Head title="Daftar Menu - LucyCookies" />
            <style>{`
                @keyframes fadeInDown {
                    from {
                        opacity: 0;
                        transform: translateY(-20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slideInLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes scaleIn {
                    from {
                        opacity: 0;
                        transform: scale(0.95);
                    }
                    to {
                        opacity: 1;
                        transform: scale(1);
                    }
                }

                @keyframes float {
                    0%, 100% {
                        transform: translateY(0px);
                    }
                    50% {
                        transform: translateY(-8px);
                    }
                }

                @keyframes shimmer {
                    0% {
                        background-position: -1000px 0;
                    }
                    100% {
                        background-position: 1000px 0;
                    }
                }

                .animate-fadeInDown {
                    animation: fadeInDown 0.6s ease-out;
                }

                .animate-fadeInUp {
                    animation: fadeInUp 0.6s ease-out;
                }

                .animate-slideInLeft {
                    animation: slideInLeft 0.5s ease-out;
                }

                .animate-scaleIn {
                    animation: scaleIn 0.4s ease-out;
                }

                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }

                .animate-shimmer {
                    background: linear-gradient(90deg, #FDF7F7, #fff, #FDF7F7);
                    background-size: 1000px 100%;
                    animation: shimmer 2s infinite;
                }

                .group-hover-lift {
                    transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
                }

                .group-hover-lift:hover {
                    transform: translateY(-12px);
                }
            `}</style>

            <div className="min-h-screen bg-gradient-to-br from-[#EE6983] to-[#FCF5EE] font-sans text-gray-900">
                <Navbar />

                {/* --- HEADER --- */}
                <header className="bg-gradient-to-br from-[#DE3163] to-[#c22b56] py-24 text-center px-4 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-5 pointer-events-none">
                        <div className="absolute inset-0" style={{backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px)', backgroundSize: '20px 20px'}}></div>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                        <div className="absolute top-10 left-10 animate-bounce" style={{animation: 'float 4s ease-in-out infinite'}}><Cookie size={40} color="white" /></div>
                        <div className="absolute bottom-10 right-20 animate-pulse" style={{animation: 'float 5s ease-in-out infinite 0.5s'}}><Cookie size={60} color="white" /></div>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-black mb-4 text-white tracking-tight drop-shadow-lg animate-fadeInDown">Katalog Menu</h2>
                    <p className="text-[#FDF7F7] text-xl opacity-90 max-w-2xl mx-auto font-medium italic animate-fadeInUp" style={{animationDelay: '0.2s'}}>
                        "Cari kue favoritmu dan temukan kebahagiaan di setiap gigitannya."
                    </p>
                </header>

                {/* --- FILTER & SEARCH SECTION --- */}
                <section className="max-w-7xl mx-auto px-6 -mt-12 relative z-20">
                    <div className="bg-white p-6 md:p-8 rounded-[2.5rem] shadow-2xl border border-[#E7CCCC] flex flex-col gap-6 animate-scaleIn">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                            <div className="w-full md:w-1/3 animate-slideInLeft">
                                <h3 className="text-gray-900 font-black text-2xl">
                                    {selectedCategory === 'semua' ? 'Semua Menu' : `Kue ${selectedCategory}`}
                                </h3>
                                <p className="text-gray-400 font-medium text-sm">Menampilkan {filteredProducts.length} produk</p>
                            </div>

                            {/* SEARCH BAR */}
                            <div className="relative w-full md:w-2/3 lg:w-1/2 group">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <Search size={18} className="text-gray-400 group-focus-within:text-[#DE3163] transition-colors" />
                                </div>
                                <input 
                                    type="text"
                                    placeholder="Cari nama kue..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-12 py-4 bg-[#FDF7F7] border-2 border-transparent focus:border-[#DE3163]/30 focus:bg-white rounded-2xl text-gray-700 font-bold placeholder:text-gray-400 transition-all shadow-inner focus:ring-2 focus:ring-[#DE3163]/10"
                                />
                                {searchQuery && (
                                    <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-[#DE3163] transition-colors">
                                        <X size={18} />
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-3 bg-[#FDF7F7] px-4 py-2 rounded-xl border border-gray-100 transition-all hover:border-[#DE3163]/30 hover:shadow-md">
                                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Kategori</label>
                                <select 
                                    value={selectedCategory}
                                    onChange={(e) => setSelectedCategory(e.target.value)}
                                    className="bg-transparent border-none text-[#DE3163] font-black text-sm focus:ring-0 cursor-pointer"
                                >
                                    <option value="semua">Semua Jenis</option>
                                    <option value="Basah">Kue Basah</option>
                                    <option value="Kering">Kue Kering</option>
                                    <option value="Modern">Kue Modern</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-3 bg-[#FDF7F7] px-4 py-2 rounded-xl border border-gray-100 transition-all hover:border-[#DE3163]/30 hover:shadow-md">
                                <label className="text-gray-500 text-[10px] font-black uppercase tracking-widest">Urutan</label>
                                <select 
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value as any)}
                                    className="bg-transparent border-none text-[#DE3163] font-black text-sm focus:ring-0 cursor-pointer"
                                >
                                    <option value="default">Terbaru</option>
                                    <option value="murah">Harga Terendah</option>
                                    <option value="mahal">Harga Tertinggi</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </section>

                {/* --- MAIN CONTENT --- */}
                <main className="max-w-7xl mx-auto px-6 py-20">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
                            {filteredProducts.map((item, index) => (
                                <div key={item.id} style={{animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`}}>
                                    <MenuItem item={item} />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-white rounded-[3rem] shadow-sm border border-dashed border-gray-200 animate-fadeInUp">
                            <div className="text-7xl mb-6 animate-float">🔍</div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">Tidak ada hasil untuk "{searchQuery}"</h3>
                            <button 
                                onClick={() => { setSearchQuery(''); setSelectedCategory('semua'); }}
                                className="bg-[#DE3163] text-white px-8 py-3 rounded-full font-black hover:bg-[#c22b56] transition-all mt-4 transform hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
                            >
                                Reset Pencarian
                            </button>
                        </div>
                    )}
                </main>

               
            </div>
             <Footer/>
        </>
    );
}

function MenuItem({ item }: { item: Product }) {
    const isOutOfStock = item.stock <= 0;

    const addToCart = (e: React.MouseEvent, productId: number) => {
        e.preventDefault();
        if (isOutOfStock) return;

        router.post(route('cart.add', productId), {}, {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: 'success',
                    title: 'Masuk keranjang! 🍪',
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true
                });
            },
            onError: () => {
                Swal.fire({ 
                    icon: 'error', 
                    title: 'Gagal', 
                    text: 'Silahkan login terlebih dahulu.', 
                    confirmButtonColor: '#DE3163' 
                });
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
        <div className={`group bg-white rounded-[3rem] overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-[#E7CCCC] flex flex-col h-full group-hover-lift ${isOutOfStock ? 'opacity-80' : ''}`}>
            
            {/* AREA IMAGE */}
            <Link href={route('products.show', item.id)} className="h-72 overflow-hidden relative block">
                {/* Badge Kategori (Kiri Atas) */}
                <div className="absolute top-5 left-5 z-10 bg-[#DE3163] text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg uppercase tracking-[0.2em] transform transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                    {item.category}
                </div>

                {/* --- BADGE STOK PRODUK (Kiri Bawah) --- */}
                {!isOutOfStock && (
                    <div className="absolute bottom-5 left-5 z-10 bg-white/90 backdrop-blur-sm text-gray-800 text-[10px] font-black px-3 py-1.5 rounded-xl shadow-md border border-gray-100 flex items-center gap-1.5 transform transition-all duration-300 group-hover:translate-y-1">
                        <div className={`w-2 h-2 rounded-full ${item.stock <= 5 ? 'bg-orange-500 animate-pulse' : 'bg-green-500'}`}></div>
                        STOK: {item.stock}
                    </div>
                )}

                {/* Badge Habis Terjual */}
                {isOutOfStock ? (
                    <div className="absolute inset-0 z-20 bg-gray-900/60 backdrop-blur-sm flex items-center justify-center">
                        <div className="bg-white text-gray-900 px-6 py-2 rounded-2xl font-black text-sm shadow-2xl rotate-[-5deg]">HABIS TERJUAL</div>
                    </div>
                ) : item.stock <= 5 && (
                    <div className="absolute top-5 right-5 z-10 bg-orange-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg animate-pulse">
                        SISA SEDIKIT!
                    </div>
                )}

                <img 
                    src={item.image.startsWith('http') ? item.image : `/storage/${item.image}`} 
                    alt={item.name} 
                    className={`w-full h-full object-cover transition-transform duration-700 ${!isOutOfStock ? 'group-hover:scale-110' : 'grayscale'}`} 
                />
                
                {/* Harga (Kanan Bawah) */}
                <div className="absolute bottom-5 right-5 bg-white/95 backdrop-blur-md px-5 py-2 rounded-2xl text-[#DE3163] font-black shadow-xl border border-pink-50 text-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl">
                    {formatRupiah(item.price)}
                </div>
            </Link>

            <div className="p-8 flex flex-col flex-grow">
                <div className="mb-4">
                    <Link href={route('products.show', item.id)}>
                        <h4 className="text-2xl font-black text-gray-800 mb-3 group-hover:text-[#DE3163] transition-colors duration-300 line-clamp-1">
                            {item.name}
                        </h4>
                    </Link>
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 font-medium transition-colors duration-300 group-hover:text-gray-600">{item.description}</p>
                </div>

                <div className="mt-auto">
                    <button 
                        onClick={(e) => addToCart(e, item.id)}
                        disabled={isOutOfStock}
                        className={`w-full py-4 font-black rounded-[1.5rem] border-2 flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 ${
                            isOutOfStock 
                            ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' 
                            : 'bg-[#FDF7F7] text-[#DE3163] border-[#DE3163]/10 hover:bg-[#DE3163] hover:text-white hover:shadow-xl transform hover:scale-105'
                        }`}
                    >
                        {isOutOfStock ? 'HABIS' : <><ShoppingCart size={18} /> TAMBAH KE KERANJANG</>}
                    </button>
                </div>
            </div>
        </div>
    );
}