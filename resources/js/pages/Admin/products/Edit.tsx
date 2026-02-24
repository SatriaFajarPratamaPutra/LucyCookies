import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { useState, useEffect } from 'react';
import { ImageIcon, ArrowLeft, Save, Package } from 'lucide-react'; 
import { Button } from '@/components/ui/button';
import { toast } from "sonner"

interface Product {
    id: number;
    name: string;
    description: string;
    category: string;
    price: number;
    stock: number; // 1. Tambahkan stock ke interface
    image: string;
}

export default function Edit({ product }: { product: Product }) {
    const [preview, setPreview] = useState<string | null>(null);

    const { data, setData, post, processing, errors } = useForm({
        _method: 'PUT',
        name: product.name,
        description: product.description || '',
        price: Math.floor(product.price).toString(), 
        stock: product.stock.toString(), // 2. Inisialisasi stok dari data produk
        category: product.category || 'Basah',
        image: null as File | null,
    });

    useEffect(() => {
        if (!data.image) {
            setPreview(null);
            return;
        }
        const objectUrl = URL.createObjectURL(data.image);
        setPreview(objectUrl);
        return () => URL.revokeObjectURL(objectUrl);
    }, [data.image]);

    const formatDisplay = (value: string) => {
        if (!value) return '';
        const numberValue = Number(value.replace(/\D/g, ''));
        return new Intl.NumberFormat('id-ID').format(numberValue);
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, '');
        setData('price', rawValue);
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('products.update', product.id), {
            onSuccess: () => {
                toast.success("Berhasil",{
                    description: `Produk ${product.name} telah diperbarui.`
                });
            },
            onError: () => {
                toast.error("Gagal",{
                    description: `Terjadi kesalahan saat memperbarui produk.`
                });
            }
        });
    };

    return (
        <AdminLayout>
            <Head title={`Edit - ${product.name}`} />
            
            <div className="max-w-3xl mx-auto p-4">
                <div className="mb-8">
                    <Link 
                        href={route('products.index')} 
                        className="flex items-center gap-2 text-[#DE3163] font-bold hover:text-[#c22b56] transition group"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> 
                        Kembali ke Katalog
                    </Link>
                    <h2 className="text-3xl font-extrabold mt-4 text-gray-900 tracking-tight">Ubah Data Produk</h2>
                    <p className="text-gray-500">Perbarui informasi detail dan inventaris untuk {product.name}.</p>
                </div>

                <form onSubmit={submit} className="space-y-8 bg-white p-8 rounded-[2rem] shadow-xl shadow-gray-100 border border-gray-100">
                    
                    {/* NAMA PRODUK */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Nama Produk</label>
                        <input 
                            type="text"
                            value={data.name} 
                            onChange={e => setData('name', e.target.value)} 
                            className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#DE3163]/10 focus:border-[#DE3163] outline-none transition-all"
                            placeholder="Masukkan nama produk..."
                        />
                        {errors.name && <p className="text-red-500 text-xs font-semibold mt-1">{errors.name}</p>}
                    </div>

                    {/* KATEGORI, HARGA, & STOK (GRID) */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-700">Kategori</label>
                            <select 
                                value={data.category}
                                onChange={e => setData('category', e.target.value)}
                                className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#DE3163]/10 focus:border-[#DE3163] outline-none bg-white transition-all appearance-none"
                            >
                                <option value="Basah">Kue Basah</option>
                                <option value="Kering">Kue Kering</option>
                                <option value="Modern">Kue Modern</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-700">Harga (Rp)</label>
                            <div className="relative">
                                <span className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 font-bold">Rp</span>
                                <input 
                                    type="text"
                                    value={formatDisplay(data.price)}
                                    onChange={handlePriceChange}
                                    className="w-full pl-12 pr-5 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#DE3163]/10 focus:border-[#DE3163] outline-none transition-all font-semibold"
                                />
                            </div>
                            {errors.price && <p className="text-red-500 text-xs font-semibold mt-1">{errors.price}</p>}
                        </div>

                        {/* 3. Kolom Update Stok */}
                        <div className="space-y-2">
                            <label className="block text-sm font-bold text-gray-700">Stok Inventaris</label>
                            <div className="relative">
                                <Package size={18} className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" />
                                <input 
                                    type="number"
                                    min="0"
                                    value={data.stock}
                                    onChange={e => setData('stock', e.target.value)}
                                    className="w-full pl-12 pr-5 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#DE3163]/10 focus:border-[#DE3163] outline-none transition-all font-semibold"
                                    placeholder="0"
                                />
                            </div>
                            {errors.stock && <p className="text-red-500 text-xs font-semibold mt-1">{errors.stock}</p>}
                        </div>
                    </div>

                    {/* DESKRIPSI */}
                    <div className="space-y-2">
                        <label className="block text-sm font-bold text-gray-700">Deskripsi Produk</label>
                        <textarea 
                            rows={4}
                            value={data.description} 
                            onChange={e => setData('description', e.target.value)} 
                            className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:ring-4 focus:ring-[#DE3163]/10 focus:border-[#DE3163] outline-none transition-all"
                        ></textarea>
                    </div>

                    {/* GAMBAR */}
                    <div className="space-y-3">
                        <label className="block text-sm font-bold text-gray-700">Foto Produk</label>
                        <div className="flex items-start gap-6">
                            <div className="w-32 h-32 rounded-3xl overflow-hidden bg-gray-50 border-2 border-dashed border-gray-200 flex items-center justify-center flex-shrink-0">
                                {preview ? (
                                    <img src={preview} className="w-full h-full object-cover" alt="Preview" />
                                ) : product.image ? (
                                    <img 
                                        src={product.image.startsWith('http') ? product.image : `/storage/${product.image}`} 
                                        className="w-full h-full object-cover" 
                                        alt="Current" 
                                    />
                                ) : (
                                    <ImageIcon className="text-gray-300" size={32} />
                                )}
                            </div>

                            <div className="flex-1 space-y-2">
                                <input 
                                    type="file" 
                                    onChange={e => setData('image', e.target.files?.[0] || null)} 
                                    className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-6 file:rounded-full file:border-0 file:text-sm file:font-bold file:bg-[#DE3163]/10 file:text-[#DE3163] hover:file:bg-[#DE3163]/20 transition cursor-pointer"
                                />
                                <p className="text-[11px] text-gray-400 leading-relaxed">
                                    Biarkan kosong jika tidak ingin mengganti gambar.
                                </p>
                            </div>
                        </div>
                        {errors.image && <p className="text-red-500 text-xs font-semibold mt-1">{errors.image}</p>}
                    </div>

                    <div className="pt-4">
                        <button 
                            type="submit"
                            disabled={processing}
                            className="w-full bg-[#DE3163] text-white py-4 rounded-2xl font-extrabold text-lg hover:bg-[#c22b56] transition-all shadow-xl shadow-[#DE3163]/20 disabled:opacity-50 flex items-center justify-center gap-2"
                        >
                            {processing ? 'Menyimpan...' : <><Save size={20} /> Simpan Perubahan</>}
                        </button>
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
}