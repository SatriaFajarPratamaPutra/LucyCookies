import { Head, Link, router } from '@inertiajs/react';
import { Edit, Trash2, Plus, ImageIcon, Filter, Package } from 'lucide-react'; // Tambah icon Package
import AdminLayout from '@/layouts/admin-layout';
import { useState, useMemo } from 'react';

interface Product {
    id: number;
    name: string;
    price: number;
    stock: number; // 1. Tambahkan stock ke interface
    image: string;
    category: string;
}

export default function Index({ products }: { products: Product[] }) {
    const [selectedCategory, setSelectedCategory] = useState<string>('semua');

    const formatRupiah = (price: number) => {
        return new Intl.NumberFormat('id-ID', { 
            style: 'currency', 
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(price);
    }

    const deleteProduct = (id: number) => {
        if (confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
            router.delete(route('products.destroy', id));
        }
    };

    const filteredProducts = useMemo(() => {
        if (selectedCategory === 'semua') return products;
        // Gunakan .toLowerCase() agar filter lebih akurat jika ada perbedaan case
        return products.filter(product => product.category.toLowerCase() === selectedCategory.toLowerCase());
    }, [products, selectedCategory]);

    return (
        <AdminLayout>
            <Head title="Manajemen Produk" />
            <div className="p-2">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Daftar Produk</h2>
                        <p className="text-gray-500 mt-1">Kelola katalog kue dan roti LucyCookies Anda.</p>
                    </div>

                    <div className="flex items-center gap-3 w-full md:w-auto">
                        <div className="relative flex-1 md:flex-none">
                            <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                            <select 
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm font-medium focus:ring-2 focus:ring-[#DE3163] outline-none transition w-full"
                            >
                                <option value="semua">Semua Kategori</option>
                                <option value="basah">Kue Basah</option>
                                <option value="kering">Kue Kering</option>
                                <option value="modern">Kue Modern</option>
                            </select>
                        </div>

                        <Link 
                            href={route('products.create')}
                            className="flex items-center gap-2 bg-[#DE3163] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#c22b56] transition shadow-lg shadow-[#DE3163]/20 whitespace-nowrap"
                        >
                            <Plus size={18} /> Tambah
                        </Link>
                    </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50/50 border-b border-gray-100">
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Produk</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Kategori</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-center">Stok</th> {/* 2. Header Stok */}
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500">Harga</th>
                                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-gray-500 text-right">Aksi</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredProducts.length > 0 ? (
                                    filteredProducts.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50/50 transition-colors">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0">
                                                        {product.image ? (
                                                            <img 
                                                                src={product.image.startsWith('http') ? product.image : `/storage/${product.image}`} 
                                                                className="w-full h-full object-cover" 
                                                                alt={product.name}
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex items-center justify-center text-gray-400">
                                                                <ImageIcon size={20} />
                                                            </div>
                                                        )}
                                                    </div>
                                                    <span className="font-bold text-gray-800">{product.name}</span>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="px-3 py-1 bg-pink-50 text-[#DE3163] rounded-full text-xs font-bold capitalize">
                                                    {product.category}
                                                </span>
                                            </td>
                                            {/* 3. Kolom Isi Stok dengan Badge Warna */}
                                            <td className="px-6 py-4 text-center text-sm">
                                                <div className="flex items-center justify-center gap-1.5">
                                                    <Package size={14} className={product.stock <= 5 ? "text-orange-500" : "text-gray-400"} />
                                                    <span className={`font-bold ${
                                                        product.stock <= 5 ? "text-orange-600" : "text-gray-700"
                                                    }`}>
                                                        {product.stock}
                                                    </span>
                                                </div>
                                                {product.stock <= 10 && (
                                                    <span className="text-[10px] text-orange-500 font-bold block mt-0.5 uppercase tracking-tighter">Hampir Habis</span>
                                                )}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="font-medium text-gray-600 text-sm">
                                                     {formatRupiah(product.price)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                <div className="flex justify-end gap-2">
                                                    <Link 
                                                        href={route('products.edit', product.id)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                    >
                                                        <Edit size={18} />
                                                    </Link>
                                                    <button 
                                                        onClick={() => deleteProduct(product.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan={5} className="px-6 py-12 text-center text-gray-400 italic">
                                            Tidak ada produk dalam kategori ini.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}