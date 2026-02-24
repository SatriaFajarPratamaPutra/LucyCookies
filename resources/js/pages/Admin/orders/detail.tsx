import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, Package, User, Hash, CreditCard } from 'lucide-react';

interface Props {
    order: any;
}

const Detail = ({ order }: Props) => {
    // Helper format mata uang
    const formatIDR = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            <Head title={`Detail Pesanan - ${order.number}`} />

            <div className="max-w-4xl mx-auto">
                <Link 
                    href="/admin/orders" 
                    className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
                >
                    <ArrowLeft size={20} className="mr-2" />
                    Kembali ke Daftar Pesanan
                </Link>

                <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    {/* Header Detail */}
                    <div className="p-6 border-b border-gray-100 bg-white">
                        <div className="flex justify-between items-center">
                            <h1 className="text-2xl font-bold text-gray-800">Detail Pesanan</h1>
                            <span className={`px-4 py-1 rounded-full text-sm font-medium ${
                                order.status === 'success' ? 'bg-green-100 text-green-700' : 
                                order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' : 
                                'bg-red-100 text-red-700'
                            }`}>
                                {order.status.toUpperCase()}
                            </span>
                        </div>
                    </div>

                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                        {/* Informasi Pesanan */}
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <Hash className="text-gray-400 mr-3" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Nomor Pesanan</p>
                                    <p className="font-semibold text-gray-800">{order.number}</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <User className="text-gray-400 mr-3" size={20} />
                                <div>
                                    <p className="text-sm text-gray-500">Nama Pelanggan</p>
                                    <p className="font-semibold text-gray-800">{order.user.name}</p>
                                    <p className="text-xs text-gray-400">{order.user.email}</p>
                                </div>
                            </div>
                        </div>

                        {/* Ringkasan Pembayaran */}
                        <div className="bg-blue-50 p-4 rounded-lg">
                            <div className="flex items-center mb-2">
                                <CreditCard className="text-blue-600 mr-2" size={18} />
                                <p className="font-bold text-blue-900">Total Pembayaran</p>
                            </div>
                            <p className="text-2xl font-black text-blue-700">
                                {formatIDR(order.total_price)}
                            </p>
                        </div>
                    </div>

                    {/* Daftar Produk */}
                    <div className="p-6 border-t border-gray-100">
                        <div className="flex items-center mb-4 text-gray-700">
                            <Package className="mr-2" size={20} />
                            <h3 className="font-bold">Produk yang Dibeli</h3>
                        </div>
                        
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="text-gray-400 text-sm border-b">
                                        <th className="pb-3 font-medium">Produk</th>
                                        <th className="pb-3 font-medium text-center">Jumlah</th>
                                        <th className="pb-3 font-medium text-right">Harga Satuan</th>
                                        <th className="pb-3 font-medium text-right">Subtotal</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-50">
                                    {order.items.map((item: any) => (
                                        <tr key={item.id} className="text-sm">
                                            <td className="py-4">
                                                <p className="font-medium text-gray-800">{item.product.name}</p>
                                            </td>
                                            <td className="py-4 text-center text-gray-600">
                                                {item.quantity}x
                                            </td>
                                            <td className="py-4 text-right text-gray-600">
                                                {formatIDR(item.price)}
                                            </td>
                                            <td className="py-4 text-right font-semibold text-gray-800">
                                                {formatIDR(item.price * item.quantity)}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Detail;