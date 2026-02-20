import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Swal from 'sweetalert2';
import { ShoppingCart, AlertCircle, ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';

interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    stock: number;
}

interface WelcomeProps {
    products: Product[];
}

export default function Welcome({ products }: WelcomeProps) {
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    // Fungsi format Rupiah
    const formatRupiah = (price: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    };

    // Fungsi Add to Cart
    const addToCart = (e: React.MouseEvent, product: Product) => {
        e.preventDefault();
        
        if (product.stock <= 0) {
            Swal.fire({
                icon: 'error',
                title: 'Stok Habis',
                text: `Maaf, ${product.name} sedang tidak tersedia.`,
                confirmButtonColor: '#DE3163',
            });
            return;
        }

        router.post(route('cart.add', product.id), {}, {
            preserveScroll: true,
            onSuccess: () => {
                Swal.fire({
                    toast: true,
                    position: 'top-end',
                    icon: 'success',
                    title: 'Berhasil ditambah ke keranjang!',
                    showConfirmButton: false,
                    timer: 1500,
                    timerProgressBar: true,
                });
            },
            onError: () => {
                Swal.fire({
                    icon: 'error',
                    title: 'Ops!',
                    text: 'Silahkan login terlebih dahulu untuk belanja.',
                    confirmButtonColor: '#DE3163',
                });
            }
        });
    };

    return (
        <>
            <Head title="Selamat Datang di LucyCookies" />
            <div className="min-h-screen bg-[#FDF7F7]/30 text-gray-900 font-sans">
                <style>{`
                    @keyframes fadeInDown {
                        from {
                            opacity: 0;
                            transform: translateY(-30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes fadeInUp {
                        from {
                            opacity: 0;
                            transform: translateY(30px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }

                    @keyframes slideInFromLeft {
                        from {
                            opacity: 0;
                            transform: translateX(-40px);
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

                    @keyframes shimmer {
                        0%, 100% {
                            opacity: 1;
                        }
                        50% {
                            opacity: 0.6;
                        }
                    }

                    .animate-fade-in-down {
                        animation: fadeInDown 0.8s ease-out forwards;
                    }

                    .animate-fade-in-up {
                        animation: fadeInUp 0.8s ease-out forwards;
                    }

                    .animate-slide-in-left {
                        animation: slideInFromLeft 0.8s ease-out forwards;
                    }

                    .animate-scale-in {
                        animation: scaleIn 0.6s ease-out forwards;
                    }

                    .group:hover .group-hover\:animate-shimmer {
                        animation: shimmer 0.6s ease-in-out;
                    }
                `}</style>

                <Navbar />

                {/* --- HERO SECTION --- */}
                <header className="relative h-[650px] flex items-center justify-center text-center px-4 overflow-hidden">
                    <div className="absolute inset-0 bg-gray-900">
                        <img 
                            src="https://plus.unsplash.com/premium_photo-1733317219908-fb18297bdc4d?q=80&w=1170&auto=format&fit=crop" 
                            alt="Hero Background" 
                            className="w-full h-full object-cover opacity-60"
                        />
                    </div>
                    <div className={`relative z-10 max-w-3xl bg-white/10 backdrop-blur-lg p-12 rounded-[4rem] border border-white/20 shadow-2xl mx-4 ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
                        <h2 className="text-6xl md:text-7xl font-black mb-6 text-white drop-shadow-2xl tracking-tight leading-tight">
                            Kue Lucu & <span className="text-[#DE3163] inline-block">Lezat</span>
                        </h2>
                        <p className="text-xl md:text-2xl mb-10 text-white/90 font-medium leading-relaxed">
                            Dibuat dengan cinta menggunakan bahan premium untuk setiap momen spesial Anda.
                        </p>
                        <Link 
                            href={route('menu.index')}
                            className="bg-[#DE3163] text-white px-12 py-5 rounded-full font-black text-xl hover:bg-[#c22b56] hover:scale-105 transition-all shadow-2xl inline-block hover:shadow-[0_20px_40px_rgba(222,49,99,0.4)]"
                        >
                            JELAJAHI MENU
                        </Link>
                    </div>
                </header>

                {/* --- PRODUCT GRID --- */}
                <main className="max-w-7xl mx-auto px-6 md:px-8 py-24">
                    <div className={`flex flex-col md:flex-row justify-between items-end mb-16 gap-6 ${isLoaded ? 'animate-slide-in-left' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.2s' } : {}}>
                        <div>
                            <span className="text-[#DE3163] font-black tracking-widest uppercase text-sm block mb-2">Best Seller</span>
                            <h3 className="text-5xl font-black text-gray-900 tracking-tight">Produk Terpopuler</h3>
                            <p className="text-gray-500 mt-4 text-xl">Pilihan terbaik dari dapur kami hari ini.</p>
                        </div>
                        <Link href={route('menu.index')} className="group flex items-center gap-3 bg-white px-8 py-4 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-[#DE3163]/20 transition-all duration-300">
                            <span className="font-bold text-gray-900">Lihat Semua Menu</span>
                            <ArrowRight size={20} className="text-[#DE3163] group-hover:translate-x-2 transition-transform duration-300" />
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {products.length > 0 ? (
                            products.map((product, index) => {
                                const isOutOfStock = product.stock <= 0;
                                return (
                                    <div 
                                        key={product.id} 
                                        className={`group flex flex-col bg-white rounded-[3rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-pink-100 ${isLoaded ? 'animate-scale-in' : 'opacity-0'}`}
                                        style={isLoaded ? { animationDelay: `${0.3 + index * 0.1}s` } : {}}
                                    >
                                        
                                        {/* Image Container with Link to Detail */}
                                        <Link href={route('products.show', product.id)} className="relative overflow-hidden rounded-[2.5rem] bg-gray-50 aspect-square block">
                                            <img 
                                                src={product.image.startsWith('http') ? product.image : `/storage/${product.image}`} 
                                                alt={product.name} 
                                                className={`w-full h-full object-cover transition duration-700 ${isOutOfStock ? 'grayscale opacity-60' : 'group-hover:scale-110'}`}
                                            />
                                            
                                            {/* Status Badge */}
                                            {isOutOfStock ? (
                                                <div className="absolute inset-0 bg-gray-900/40 backdrop-blur-[2px] flex items-center justify-center">
                                                    <span className="bg-white text-gray-900 px-6 py-2 rounded-2xl font-black text-sm shadow-xl tracking-tighter animate-bounce">
                                                        HABIS TERJUAL
                                                    </span>
                                                </div>
                                            ) : product.stock <= 5 && (
                                                <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-black px-4 py-1.5 rounded-full shadow-lg animate-pulse">
                                                    SISA {product.stock}
                                                </div>
                                            )}
                                        </Link>

                                        {/* Content Area */}
                                        <div className="mt-6 px-4 pb-4 flex flex-col flex-grow">
                                            <Link href={route('products.show', product.id)}>
                                                <h4 className="font-black text-2xl text-gray-900 line-clamp-1 group-hover:text-[#DE3163] transition-colors duration-300 mb-2">
                                                    {product.name}
                                                </h4>
                                            </Link>
                                            
                                            <div className="flex items-center justify-between mt-auto">
                                                <div>
                                                    <p className="text-[#DE3163] font-black text-xl">
                                                        {formatRupiah(product.price)}
                                                    </p>
                                                    {isOutOfStock && (
                                                        <span className="text-gray-400 text-[10px] font-bold flex items-center gap-1 mt-1 uppercase tracking-widest">
                                                            <AlertCircle size={10} /> Restock Segera
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Add to Cart Button */}
                                                {!isOutOfStock && (
                                                    <button 
                                                        onClick={(e) => addToCart(e, product)}
                                                        className="bg-[#FDF7F7] text-[#DE3163] p-4 rounded-2xl hover:bg-[#DE3163] hover:text-white transition-all duration-300 shadow-sm border border-[#DE3163]/5 active:scale-90 hover:shadow-lg group-hover:animate-shimmer"
                                                        title="Tambah ke Keranjang"
                                                    >
                                                        <ShoppingCart size={22} />
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })
                        ) : (
                            <div className={`col-span-full text-center py-32 bg-white rounded-[4rem] border-2 border-dashed border-gray-100 shadow-inner ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`}>
                                <div className="text-6xl mb-6">🍪</div>
                                <p className="text-gray-400 font-bold text-xl uppercase tracking-widest">Dapur sedang bersiap...</p>
                                <p className="text-gray-400 mt-2">Belum ada produk yang tersedia saat ini.</p>
                            </div>
                        )}
                    </div>
                </main>

                <Footer />
            </div>
        </>
    );
}