import { Head, useForm, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';

export default function Create() {
    const formatDisplay = (value: string) => {
        if (!value) return '';
        const numberValue = Number(value.replace(/\D/g, ''));
        return numberValue.toLocaleString('id-ID');
    };

    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const rawValue = e.target.value.replace(/\D/g, '');
        setData('price', rawValue);
    }

    const { data, setData, post, processing, errors } = useForm({
        name: '',
        description: '',
        price: '',
        stock: '', // <-- Tambahkan state stok
        category: 'basah',
        image: null as File | null,
    });

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('products.store'));
    };

    return (
        <AdminLayout>
            <Head title="Tambah Produk" />
            <div className="max-w-2xl mx-auto p-2">
                <div className="mb-6">
                    <Link href={route('products.index')} className="text-[#DE3163] font-semibold hover:underline flex items-center gap-1">
                        ← Kembali ke Daftar
                    </Link>
                    <h2 className="text-3xl font-bold mt-4 text-gray-900">Tambah Produk Baru</h2>
                </div>

                <form onSubmit={submit} className="space-y-6 bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
                    {/* NAMA PRODUK */}
                    <div className="space-y-2">
                        <label htmlFor="name" className="block text-sm font-bold text-gray-700">Nama Produk</label>
                        <input 
                            id="name" 
                            type="text"
                            value={data.name} 
                            onChange={e => setData('name', e.target.value)} 
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#DE3163] focus:border-transparent outline-none transition"
                            placeholder="Contoh: Red Velvet Cookies" 
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1 font-medium">{errors.name}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* HARGA */}
                        <div className="space-y-2">
                            <label htmlFor="price" className="block text-sm font-bold text-gray-700">Harga (Rp)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">Rp</span>
                                <input 
                                    id="price" 
                                    type="text"
                                    value={formatDisplay(data.price)} 
                                    onChange={handlePriceChange} 
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#DE3163] focus:border-transparent outline-none transition"
                                    placeholder="50.000" 
                                />
                            </div>
                            {errors.price && <p className="text-red-500 text-xs mt-1 font-medium">{errors.price}</p>}
                        </div>

                        {/* STOK (KOLOM BARU) */}
                        <div className="space-y-2">
                            <label htmlFor="stock" className="block text-sm font-bold text-gray-700">Jumlah Stok</label>
                            <input 
                                id="stock" 
                                type="number"
                                min="0"
                                value={data.stock} 
                                onChange={e => setData('stock', e.target.value)} 
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#DE3163] focus:border-transparent outline-none transition"
                                placeholder="0" 
                            />
                            {errors.stock && <p className="text-red-500 text-xs mt-1 font-medium">{errors.stock}</p>}
                        </div>
                    </div>

                    {/* JENIS KUE & GAMBAR */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-700">Jenis Kue</label>
                            <select 
                                value={data.category} 
                                onChange={e => setData('category', e.target.value)} 
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#DE3163] outline-none bg-white"
                            >
                                <option value="basah">Kue Basah</option>
                                <option value="modern">Kue Modern</option>
                                <option value="kering">Kue Kering</option>
                            </select>
                        </div>

                        <div className="space-y-2">
                            <label htmlFor="image" className="block text-sm font-bold text-gray-700">Gambar Produk</label>
                            <input 
                                id="image" 
                                type="file" 
                                onChange={e => setData('image', e.target.files?.[0] || null)} 
                                className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#E7CCCC]/30 file:text-[#DE3163] hover:file:bg-[#E7CCCC]/50"
                            />
                        </div>
                    </div>

                    {/* DESKRIPSI */}
                    <div className="space-y-2">
                        <label htmlFor="description" className="block text-sm font-bold text-gray-700">Deskripsi</label>
                        <textarea 
                            id="description" 
                            rows={3}
                            value={data.description} 
                            onChange={e => setData('description', e.target.value)} 
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#DE3163] focus:border-transparent outline-none transition"
                            placeholder="Jelaskan detail rasa dan bahan..."
                        ></textarea>
                        {errors.description && <p className="text-red-500 text-xs mt-1 font-medium">{errors.description}</p>}
                    </div>

                    <button 
                        type="submit"
                        disabled={processing}
                        className="w-full bg-[#DE3163] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#c22b56] transition shadow-lg shadow-[#DE3163]/20 disabled:opacity-50"
                    >
                        {processing ? 'Sedang Menyimpan...' : 'Simpan Produk'}
                    </button>
                </form>
            </div>
        </AdminLayout>
    );
}