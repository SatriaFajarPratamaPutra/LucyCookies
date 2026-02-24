import { Head, Link, router } from '@inertiajs/react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { ShoppingCart, AlertCircle, ArrowRight, Heart, Sparkles, Truck } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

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
    happyCustomers: number;
    totalProducts: number;
    formattedProductCount: string;
}

export default function Welcome({ products: initialProducts, happyCustomers, totalProducts, formattedProductCount }: WelcomeProps) {
    const [isLoaded, setIsLoaded] = useState(false);
    const [products, setProducts] = useState<Product[]>(initialProducts);

    useEffect(() => {
        setIsLoaded(true);
    }, []);

    // Real-time polling untuk best sellers (update setiap 30 detik)
    useEffect(() => {
        const interval = setInterval(() => {
            fetch(route('api.best-sellers'))
                .then(res => res.json())
                .then(data => setProducts(data))
                .catch(err => console.error('Error fetching best sellers:', err));
        }, 30000); // 30 detik

        return () => clearInterval(interval);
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
            toast.error(`Maaf, ${product.name} sedang tidak tersedia.`);
            return;
        }

        router.post(route('cart.add', product.id), {}, {
            preserveScroll: true,
            onSuccess: () => {
                toast.success('Berhasil ditambah ke keranjang!');
            },
            onError: () => {
                toast.error('Silahkan login terlebih dahulu untuk belanja.');
            }
        });
    };

    return (
        <>
            <Head title="Beranda" />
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
                <header className="relative min-h-screen flex items-center justify-center text-center px-4 overflow-hidden py-20">
                    <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-gray-800">
                        <img 
                            src="https://plus.unsplash.com/premium_photo-1733317219908-fb18297bdc4d?q=80&w=1170&auto=format&fit=crop" 
                            alt="Hero Background" 
                            className="w-full h-full object-cover opacity-50"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/70 to-transparent"></div>
                    </div>
                    <div className={`relative z-10 max-w-4xl mx-auto ${isLoaded ? 'animate-fade-in-down' : 'opacity-0'}`}>
                        <div className="mb-6 inline-block bg-[#DE3163]/10 backdrop-blur-md px-6 py-2 rounded-full border border-[#DE3163]/30">
                            <span className="text-[#DE3163] font-black text-sm tracking-widest uppercase flex items-center gap-2">
                                <Sparkles size={16} /> Kue Artisan Premium
                            </span>
                        </div>
                        
                        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black mb-6 text-white drop-shadow-lg tracking-tighter leading-tight">
                            Setiap Gigitan,<br />
                            <span className="bg-gradient-to-r from-[#DE3163] to-pink-500 bg-clip-text text-transparent">Cinta Terpancar</span>
                        </h1>
                        
                        <p className="text-lg md:text-2xl mb-12 text-white/90 font-medium leading-relaxed max-w-2xl mx-auto">
                            Kue lucu dan lezat yang dibuat dengan cinta menggunakan bahan premium terbaik untuk setiap momen spesial Anda.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <Link 
                                href={route('menu.index')}
                                className="bg-[#DE3163] text-white px-10 sm:px-12 py-4 sm:py-5 rounded-full font-black text-lg sm:text-xl hover:bg-[#c22b56] hover:scale-105 transition-all shadow-2xl inline-flex items-center gap-2 hover:shadow-[0_20px_40px_rgba(222,49,99,0.5)] active:scale-95"
                            >
                                <ShoppingCart size={24} />
                                BELANJA SEKARANG
                            </Link>
                            
                            <a 
                                href="#products"
                                className="border-2 border-white/30 text-white px-10 sm:px-12 py-4 sm:py-5 rounded-full font-black text-lg sm:text-xl hover:bg-white/10 hover:border-white/60 transition-all backdrop-blur-md inline-flex items-center gap-2 active:scale-95"
                            >
                                <ArrowRight size={24} />
                                <span className="hidden sm:inline">LIHAT PRODUK UNGGULAN</span>
                                <span className="sm:hidden">LIHAT PRODUK</span>
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="mt-16 pt-12 border-t border-white/20 grid grid-cols-3 gap-4 sm:gap-8">
                            <div className={`${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.2s' } : {}}>
                                <p className="text-3xl sm:text-4xl font-black text-[#DE3163]">{happyCustomers}</p>
                                <p className="text-white/70 font-bold text-sm mt-1">Pelanggan Puas</p>
                            </div>
                            <div className={`${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.3s' } : {}}>
                                <p className="text-3xl sm:text-4xl font-black text-[#DE3163]">{formattedProductCount}</p>
                                <p className="text-white/70 font-bold text-sm mt-1">Varian Kue</p>
                            </div>
                            <div className={`${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.4s' } : {}}>
                                <p className="text-3xl sm:text-4xl font-black text-[#DE3163]">100%</p>
                                <p className="text-white/70 font-bold text-sm mt-1">Fresh Setiap Hari</p>
                            </div>
                        </div>
                    </div>
                </header>

                {/* --- FEATURED PRODUCTS SECTION --- */}
                <section id="products" className="bg-gradient-to-r from-[#EE6983] to-[#FCF5EE] py-24 md:py-32">
                    <div className="max-w-7xl mx-auto px-6 md:px-8">
                        <div className={`flex flex-col md:flex-row justify-between items-start md:items-center mb-16 gap-6 ${isLoaded ? 'animate-slide-in-left' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.2s' } : {}}>
                            <div>
                                <span className="text-[#FF0066] font-black tracking-widest uppercase text-sm block mb-3 flex items-center gap-2">
                                    <Heart size={16} fill="#FF0066" /> Best Seller
                                </span>
                                <h2 className="text-5xl md:text-6xl font-black text-[#f8fafc] tracking-tight">Produk Unggulan</h2>
                                <p className="text-[#f8fafc] mt-4 text-lg md:text-xl">Pilihan terbaik dari dapur kami hari ini.</p>
                            </div>
                        </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                        {products.length > 0 ? (
                            products.map((product, index) => {
                                const isOutOfStock = product.stock <= 0;
                                return (
                                    <div 
                                        key={product.id} 
                                        className={`group flex flex-col bg-[#FCF5EE] rounded-[3rem] p-4 shadow-sm hover:shadow-2xl transition-all duration-500 border border-transparent hover:border-pink-100 ${isLoaded ? 'animate-scale-in' : 'opacity-0'}`}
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
                                                <h4 className="font-black text-2xl text-gray-900 line-clamp-1 group-hover:text-[#EE6983] transition-colors duration-300 mb-2">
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
                    </div>
                </section>

                {/* --- WHY CHOOSE US SECTION --- */}
                <section className="py-24 md:py-32 bg-gradient-to-br from-[#FCF5EE] to-[#EE6983]">
                    <div className="max-w-7xl mx-auto px-6 md:px-8">
                        <div className={`text-center mb-16 ${isLoaded ? 'animate-fade-in-down' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.3s' } : {}}>
                            <span className="text-[#DE3163] font-black tracking-widest uppercase text-sm block mb-3">Mengapa Pilih Kami</span>
                            <h2 className="text-5xl md:text-6xl font-black text-[#DE3163] tracking-tight">Kualitas yang Terjamin</h2>
                            <p className="text-black mt-4 text-lg max-w-2xl mx-auto">Kami berkomitmen memberikan yang terbaik untuk setiap pelanggan setia kami.</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {[
                                {
                                    icon: <Heart size={40} className="text-[#DE3163]" />,
                                    title: "Bahan Premium",
                                    description: "Menggunakan bahan pilihan berkualitas tinggi tanpa pengawet berbahaya"
                                },
                                {
                                    icon: <Sparkles size={40} className="text-[#DE3163]" />,
                                    title: "Dibuat Segar Hari Ini",
                                    description: "Setiap kue diproduksi segar setiap hari untuk menjamin kelezatan maksimal"
                                },
                                {
                                    icon: <Truck size={40} className="text-[#DE3163]" />,
                                    title: "Pengiriman Cepat",
                                    description: "Kami siap mengirimkan pesanan Anda dengan cepat dan aman ke tangan Anda"
                                }
                            ].map((item, index) => (
                                <div 
                                    key={index}
                                    className={`bg-[#FCF5EE] p-8 rounded-[2rem] shadow-sm border border-white/80 hover:shadow-xl hover:border-[#DE3163]/20 transition-all duration-300 ${isLoaded ? 'animate-scale-in' : 'opacity-0'}`}
                                    style={isLoaded ? { animationDelay: `${0.4 + index * 0.1}s` } : {}}
                                >
                                    <div className="mb-6 p-4 bg-[#FDF7F7] rounded-2xl w-fit">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-2xl font-black text-gray-900 mb-3">{item.title}</h3>
                                    <p className="text-gray-600 text-lg">{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* --- CTA SECTION --- */}
                <section className="py-24 md:py-32 bg-gradient-to-br from-[#EE6983] to-[#FCF5EE] relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10">
                        <div className="absolute top-0 -left-4 w-72 h-72 bg-white rounded-full blur-3xl"></div>
                        <div className="absolute bottom-0 -right-4 w-72 h-72 bg-white rounded-full blur-3xl"></div>
                    </div>
                    
                    <div className={`relative z-10 max-w-4xl mx-auto px-6 md:px-8 text-center ${isLoaded ? 'animate-fade-in-up' : 'opacity-0'}`} style={isLoaded ? { animationDelay: '0.5s' } : {}}>
                        <h2 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
                            Siap Memanjakan Lidah Anda?
                        </h2>
                        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-medium">
                            Jangan lewatkan kesempatan untuk mencoba kelezatan kue artisan kami yang dibuat dengan penuh cinta.
                        </p>
                        <Link 
                            href={route('menu.index')}
                            className="bg-white text-[#DE3163] px-12 py-5 rounded-full font-black text-xl hover:bg-[#FDF7F7] hover:shadow-2xl transition-all inline-flex items-center gap-3 active:scale-95"
                        >
                            <ShoppingCart size={24} />
                            JELAJAHI MENU LENGKAP
                        </Link>
                    </div>
                </section>

                <Footer />
            </div>
        </>
    );
}