<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CallbackController extends Controller
{
    public function handle(Request $request)
    {
        // Data dari Midtrans
        $status = $request->transaction_status;
        $order_id_from_midtrans = $request->order_id; // Ini mengambil 'number' dari tabel orders

        // Sesuaikan 'number' dengan nama kolom di model Order kamu
        $order = Order::with('items.product')->where('number', $order_id_from_midtrans)->first();

        if (!$order) {
            return response()->json(['message' => 'Order not found'], 404);
        }

        // Midtrans menganggap sukses jika statusnya settlement atau capture (untuk kartu kredit)
        if ($status === 'settlement' || $status === 'capture') {
            
            // Cek agar tidak mengurangi stok dua kali jika user sudah klik success page duluan
            if ($order->status !== 'success' && $order->status !== 'paid') {
                
                DB::transaction(function () use ($order) {
                    // 1. Update status order (Gunakan status yang konsisten, misal 'success')
                    $order->update(['status' => 'success']);

                    // 2. Kurangi stok produk
                    foreach ($order->items as $item) {
                        // Pastikan kolom adalah 'products_id' sesuai isi model OrderItem kamu
                        if ($item->product) {
                            $item->product->decrement('stock', $item->quantity);
                        }
                    }
                });
            }
        }

        return response()->json(['message' => 'Callback processed']);
    }
}