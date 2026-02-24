import { Head, Link } from '@inertiajs/react';
import AdminLayout from '@/layouts/admin-layout';
import { 
    Table, 
    TableBody, 
    TableCell, 
    TableHead, 
    TableHeader, 
    TableRow 
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Eye, FileText } from 'lucide-react';
import { useState } from 'react';

interface Product {
    id: number;
    name: string;
}

interface OrderItem {
    id: number;
    quantity: number;
    price: number;
    product: Product;
}

interface Order {
    id: number;
    number: string;
    total_price: string | number;
    status: 'pending' | 'success' | 'failed' | 'cancelled';
    created_at: string;
    user: {
        id: number;
        name: string;
        email: string;
    };
    items: OrderItem[];
}

interface OrdersIndexProps {
    orders: Order[];
}

export default function OrdersIndex({ orders }: OrdersIndexProps) {
    const [searchTerm, setSearchTerm] = useState('');

    const formatRupiah = (val: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0,
        }).format(val);
    };

    const convertToNumber = (value: string | number): number => {
        if (typeof value === 'number') return value;
        return parseInt(value) || 0;
    };

    const getStatusBadge = (status: string) => {
        const statusMap: { [key: string]: { color: string; text: string } } = {
            'pending': { color: 'bg-yellow-100 text-yellow-800', text: 'Menunggu Pembayaran' },
            'success': { color: 'bg-green-100 text-green-800', text: 'Berhasil' },
            'failed': { color: 'bg-red-100 text-red-800', text: 'Gagal' },
            'cancelled': { color: 'bg-gray-100 text-gray-800', text: 'Dibatalkan' },
        };
        const mapping = statusMap[status] || { color: 'bg-gray-100 text-gray-800', text: status };
        return (
            <Badge className={`${mapping.color} border-0 font-bold`}>
                {mapping.text}
            </Badge>
        );
    };

    const filteredOrders = orders.filter(order => 
        order.number.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        order.user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const getProductsDisplay = (items: OrderItem[]) => {
        if (items.length === 1) {
            return items[0].product.name;
        }
        return `${items[0].product.name} + ${items.length - 1} lainnya`;
    };

    return (
        <>
            <Head title="Kelola Pesanan - Admin LucyCookies" />
            <AdminLayout>
                <div className="min-h-screen bg-gray-50 p-8">
                    <div className="max-w-7xl mx-auto">
                        {/* Header */}
                        <div className="mb-10">
                            <h1 className="text-4xl font-black text-gray-900 mb-2">Kelola Pesanan</h1>
                            <p className="text-gray-600 font-medium">Lihat dan kelola semua pesanan pelanggan</p>
                        </div>

                        {/* Search Box */}
                        <div className="mb-8">
                            <input
                                type="text"
                                placeholder="Cari berdasarkan nomor pesanan, nama, atau email..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full px-6 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[#DE3163] focus:ring-2 focus:ring-[#DE3163]/20 font-medium"
                            />
                        </div>

                        {/* Table */}
                        <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden mb-10">
                            {filteredOrders.length > 0 ? (
                                <Table>
                                    <TableHeader>
                                        <TableRow className="bg-gray-50 border-b border-gray-200 hover:bg-gray-50">
                                            <TableHead className="py-5 px-6 font-black text-gray-900">No. Pesanan</TableHead>
                                            <TableHead className="py-5 px-6 font-black text-gray-900">Nama Pelanggan</TableHead>
                                            <TableHead className="py-5 px-6 font-black text-gray-900">Produk</TableHead>
                                            <TableHead className="py-5 px-6 font-black text-gray-900">Total Harga</TableHead>
                                            <TableHead className="py-5 px-6 font-black text-gray-900">Status</TableHead>
                                            <TableHead className="py-5 px-6 font-black text-gray-900 text-center">Aksi</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredOrders.map((order) => (
                                            <TableRow key={order.id} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                                                <TableCell className="py-4 px-6 font-bold text-gray-900">
                                                    <span className="bg-[#FDF7F7] text-[#DE3163] px-4 py-2 rounded-lg font-black text-sm">
                                                        {order.number}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="py-4 px-6">
                                                    <div>
                                                        <p className="font-bold text-gray-900">{order.user.name}</p>
                                                        <p className="text-sm text-gray-500">{order.user.email}</p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="py-4 px-6 text-gray-700">
                                                    <span className="font-medium text-sm">{getProductsDisplay(order.items)}</span>
                                                </TableCell>
                                                <TableCell className="py-4 px-6">
                                                    <span className="font-black text-lg text-[#DE3163]">
                                                        {formatRupiah(convertToNumber(order.total_price))}
                                                    </span>
                                                </TableCell>
                                                <TableCell className="py-4 px-6">
                                                    {getStatusBadge(order.status)}
                                                </TableCell>
                                                <TableCell className="py-4 px-6 text-center">
                                                    <div className="flex gap-2 justify-center">
                                                        <Link
                                                            href={`/admin/orders/${order.number}`}
                                                            className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                                                            title="Lihat Detail"
                                                        >
                                                            <Eye size={18} />
                                                        </Link>
                                                        <Link
                                                            href={`/admin/orders/invoice/${order.number}`}
                                                            className="p-2 bg-green-100 text-green-600 rounded-lg hover:bg-green-200 transition-colors"
                                                            title="Download Invoice"
                                                        >
                                                            <FileText size={18} />
                                                        </Link>
                                                    </div>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>
                            ) : (
                                <div className="p-12 text-center">
                                    <div className="text-6xl mb-4">📦</div>
                                    <p className="text-gray-500 font-bold text-lg">Belum ada pesanan</p>
                                    <p className="text-gray-400 text-sm mt-2">Tidak ada data yang sesuai dengan pencarian Anda</p>
                                </div>
                            )}
                        </div>

                        {/* Stats Summary */}
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100">
                                <p className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-2">Total Pesanan</p>
                                <p className="text-4xl font-black text-gray-900">{orders.length}</p>
                            </div>
                            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100">
                                <p className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-2">Belum Dibayar</p>
                                <p className="text-4xl font-black text-yellow-600">{orders.filter(o => o.status === 'pending').length}</p>
                            </div>
                            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100">
                                <p className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-2">Berhasil</p>
                                <p className="text-4xl font-black text-green-600">{orders.filter(o => o.status === 'success').length}</p>
                            </div>
                            <div className="bg-white p-8 rounded-[1.5rem] shadow-sm border border-gray-100">
                                <p className="text-gray-500 font-bold text-sm uppercase tracking-wider mb-2">Total Penjualan</p>
                                <p className="text-3xl font-black text-[#DE3163]">
                                    {formatRupiah(orders
                                        .filter(o => o.status === 'success')
                                        .reduce((sum, order) => sum + convertToNumber(order.total_price), 0)
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </AdminLayout>
        </>
    );
}
