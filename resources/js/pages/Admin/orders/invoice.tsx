import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Printer, ArrowLeft } from 'lucide-react';

interface Props {
    order: any;
}

const Invoice = ({ order }: Props) => {
    const formatIDR = (amount: number) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            maximumFractionDigits: 0,
        }).format(amount);
    };

    const formattedDate = new Date(order.created_at).toLocaleDateString('id-ID', {
        day: '2-digit',
        month: 'long',
        year: 'numeric'
    });

    return (
        <div className="bg-gray-100 min-h-screen p-4 md:p-8">
            <Head title={`Invoice - ${order.number}`} />
            
            <div className="max-w-3xl mx-auto">
                {/* Action Buttons (Hidden when printing) */}
                <div className="flex justify-between items-center mb-6 print:hidden">
                    <Link href={`/admin/orders`} className="flex items-center text-gray-600 hover:text-black transition-colors">
                        <ArrowLeft size={18} className="mr-2" /> Kembali ke Daftar Pesanan
                    </Link>
                    <button 
                        onClick={() => window.print()}
                        className="flex items-center bg-[#DE3163] text-white px-5 py-2 rounded-lg hover:opacity-90 transition shadow-md"
                    >
                        <Printer size={18} className="mr-2" /> Cetak Invoice
                    </button>
                </div>

                {/* Invoice Paper */}
                <div className="bg-white p-10 shadow-xl rounded-sm border border-gray-200 min-h-[297mm]">
                    {/* Header: Sesuai Blade */}
                    <div className="border-b-2 border-[#DE3163] pb-4 mb-8 flex justify-between items-end">
                        <div>
                            <h1 className="text-3xl font-bold text-[#DE3163] tracking-tight">LUCY BAKERY</h1>
                            <p className="text-sm text-gray-500 mt-1">Freshly baked every day</p>
                        </div>
                        <div className="text-right text-sm text-gray-700">
                            <div className="font-semibold text-lg uppercase">Invoice: #{order.number}</div>
                            <div>Tanggal: {formattedDate}</div>
                        </div>
                    </div>

                    {/* Info Penerima */}
                    <div className="mb-10">
                        <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-2">Penerima:</h3>
                        <div className="text-gray-800">
                            <p className="font-bold text-lg">{order.user.name}</p>
                            <p>{order.user.email}</p>
                        </div>
                    </div>

                    {/* Table: Sesuai Blade */}
                    <table className="w-full text-left mb-8 border-collapse">
                        <thead>
                            <tr className="bg-[#DE3163] text-white">
                                <th className="py-3 px-4 font-semibold uppercase text-xs tracking-wider">Produk</th>
                                <th className="py-3 px-4 font-semibold uppercase text-xs tracking-wider text-right">Harga</th>
                                <th className="py-3 px-4 font-semibold uppercase text-xs tracking-wider text-center">Jumlah</th>
                                <th className="py-3 px-4 font-semibold uppercase text-xs tracking-wider text-right">Subtotal</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {order.items.map((item: any) => (
                                <tr key={item.id} className="text-gray-700 hover:bg-gray-50 transition-colors">
                                    <td className="py-4 px-4 font-medium">{item.product.name}</td>
                                    <td className="py-4 px-4 text-right">{formatIDR(item.price)}</td>
                                    <td className="py-4 px-4 text-center">{item.quantity}</td>
                                    <td className="py-4 px-4 text-right font-semibold">
                                        {formatIDR(item.price * item.quantity)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {/* Total: Sesuai Blade */}
                    <div className="flex flex-col items-end pt-6 border-t border-gray-100">
                        <div className="text-right space-y-1">
                            <span className="text-gray-500 block text-sm">Total Bayar:</span>
                            <span className="text-2xl font-bold text-[#DE3163]">
                                {formatIDR(order.total_price)}
                            </span>
                        </div>
                        
                        {/* Status Label tambahan agar admin tahu kondisinya */}
                        <div className={`mt-4 px-3 py-1 rounded-full text-xs font-bold uppercase ${
                            order.status === 'success' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                        }`}>
                            Status: {order.status}
                        </div>
                    </div>

                    {/* Footer Signature (Opsional untuk kesan profesional) */}
                    <div className="mt-24 grid grid-cols-2 gap-4">
                        <div className="text-center pt-10 border-t border-gray-100 max-w-[200px]">
                            <p className="text-xs text-gray-400">Customer</p>
                        </div>
                        <div className="text-center pt-10 border-t border-gray-100 max-w-[200px] ml-auto">
                            <p className="text-xs text-gray-400 font-bold uppercase">Lucy Bakery Admin</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Invoice;