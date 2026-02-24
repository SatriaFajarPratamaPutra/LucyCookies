import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import AdminLayout from '@/layouts/admin-layout';
import { columns, Product } from './columns';
import { DataTable } from './data-table';

export default function Index({ products }: { products: Product[] }) {
    return (
        <AdminLayout>
            <Head title="Manajemen Produk" />
            <div className="p-2">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Daftar Produk</h2>
                        <p className="text-gray-500 mt-1">Kelola katalog kue dan roti LucyCookies Anda.</p>
                    </div>

                    <Link 
                        href={route('products.create')}
                        className="flex items-center gap-2 bg-[#DE3163] text-white px-5 py-2.5 rounded-xl font-bold hover:bg-[#c22b56] transition shadow-lg shadow-[#DE3163]/20"
                    >
                        <Plus size={18} /> Tambah Produk
                    </Link>
                </div>

                {/* Table Section */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
                    <DataTable columns={columns} data={products} />
                </div>      
            </div>
        </AdminLayout>
    );
}