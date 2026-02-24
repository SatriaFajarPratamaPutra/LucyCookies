<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Midtrans\Config;
use Midtrans\Snap;
use Barryvdh\DomPDF\Facade\Pdf;

class OrderController extends Controller
{
    public function index()
{
    $orders = Order::with(['items.product']) 
        ->where('users_id', request()->user()->id)
        ->latest()
        ->get();

    return Inertia::render('orders/Index', [
        'orders' => $orders
    ]);
}

    public function repay($order_number)
    {
        $order = Order::with('items.product')
            ->where('number', $order_number)
            ->where('users_id', Auth::id())
            ->where('status', 'pending')
            ->firstOrFail();

        Config::$serverKey = config('services.midtrans.serverKey');
        Config::$isProduction = config('services.midtrans.isProduction');
        Config::$isSanitized = config('services.midtrans.isSanitized');
        Config::$is3ds = config('services.midtrans.is3ds');

        $params = [
            'transaction_details' => [
                'order_id' => $order->number,
                'gross_amount' => (int) $order->total_price,
            ],
            // PENTING: Redirect kembali ke web kamu setelah bayar di Snap
            'callbacks' => [
                'finish' => route('checkout.success', $order->number),
            ],
            'customer_details' => [
                'first_name' => Auth::user()->name,
                'email' => Auth::user()->email,
            ],
        ];

        $snapToken = Snap::getSnapToken($params);

        return Inertia::render('payment/Checkout', [
            'snapToken' => $snapToken,
            'order' => $order,
            'cart' => $order->items->map(fn($item) => [
                'quantity' => $item->quantity,
                'product' => [
                    'name' => $item->product->name,
                    'price' => $item->price,
                    'image' => $item->product->image,
                ]
            ])
        ]);
    }
    
    public function checkout(Request $request)
    {
        $user = Auth::user();
        
        $cartItems = Cart::with('product')
            ->where('users_id', $user->id)
            ->get();

        // 1. CEK APAKAH CART KOSONG
        if ($cartItems->isEmpty()) {
            return redirect()->route('cart.index')->with('error', 'Keranjang Anda kosong!');
        }

        foreach ($cartItems as $item) {
        if ($item->product->stock < $item->quantity) {
            return back()->withErrors([
                'message' => "Stok {$item->product->name} tidak cukup!"
            ]);
        }
    }

        $totalPrice = $cartItems->sum(fn($item) => $item->product->price * $item->quantity);
        $orderId = 'LUCY-' . time();

        return DB::transaction(function () use ($user, $cartItems, $totalPrice, $orderId) {
            try {
                $order = Order::create([
                    'number' => $orderId,
                    'users_id' => $user->id,
                    'total_price' => $totalPrice,
                    'status' => 'pending',
                ]);

                foreach ($cartItems as $cart) {
                    OrderItem::create([
                        'order_id'    => $order->id, 
                        'products_id' => $cart->products_id,
                        'quantity'    => $cart->quantity,
                        'price'       => $cart->product->price,
                    ]);
                }

                Cart::where('users_id', $user->id)->delete();

                Config::$serverKey = config('services.midtrans.serverKey');
                Config::$isProduction = config('services.midtrans.isProduction');
                Config::$isSanitized = config('services.midtrans.isSanitized');
                Config::$is3ds = config('services.midtrans.is3ds');

                $params = [
                    'transaction_details' => [
                        'order_id' => $orderId,
                        'gross_amount' => (int) $totalPrice,
                    ],
                    // PENTING: Agar tidak lari ke example.com
                    'callbacks' => [
                        'finish' => route('checkout.success', $orderId),
                    ],
                    'customer_details' => [
                        'first_name' => $user->name,
                        'email' => $user->email,
                    ],
                    'item_details' => $cartItems->map(fn($item) => [
                        'id' => $item->products_id,
                        'price' => (int) $item->product->price,
                        'quantity' => $item->quantity,
                        'name' => $item->product->name,
                    ])->toArray(),
                ];

                $snapToken = Snap::getSnapToken($params);

                return Inertia::render('payment/Checkout', [
                    'snapToken' => $snapToken,
                    'order' => [
                        'number' => $order->number,
                        'total_price' => (int) $totalPrice,
                    ],
                    'cart' => $cartItems->map(fn($item) => [
                        'id' => $item->id,
                        'quantity' => $item->quantity,
                        'product' => [
                            'name' => $item->product->name,
                            'price' => $item->product->price,
                            'image' => $item->product->image,
                            'category' => $item->product->category, 
                        ]
                    ]),
                ]);

            } catch (\Exception $e) {
                return redirect()->route('cart.index')->with('error', 'Gagal memproses pesanan: ' . $e->getMessage());
            }
        });
    }

    public function callback(Request $request)
    {
        $serverKey = config('services.midtrans.serverKey');
        $hashed = hash("sha512", $request->order_id . $request->status_code . $request->gross_amount . $serverKey);

        if ($hashed == $request->signature_key) {
            // Status yang dianggap pembayaran berhasil
            if ($request->transaction_status == 'capture' || $request->transaction_status == 'settlement') {
                
                $order = Order::with('items.product')->where('number', $request->order_id)->first();
                
                if ($order && $order->status === 'pending') {
                    DB::transaction(function () use ($order) {
                        // 1. Update status jadi success
                        $order->update(['status' => 'success']);

                        // 2. Kurangi stok setiap produk dalam pesanan
                        foreach ($order->items as $item) {
                            $item->product->decrement('stock', $item->quantity);
                        }
                    });
                }
            }
        }
    }
    public function success($order_number)
    {
        $order = Order::with('items.product')
            ->where('number', $order_number)
            ->where('users_id', Auth::id())
            ->firstOrFail();

        // Jika callback belum memproses (status masih pending), proses di sini
        if ($order->status === 'pending') {
            DB::transaction(function () use ($order) {
                // 1. Update status
                $order->update(['status' => 'success']);

                // 2. Kurangi stok
                foreach ($order->items as $item) {
                    $item->product->decrement('stock', $item->quantity);
                }
            });
        }

        return Inertia::render('payment/Success', [
            'order' => [
                'number' => $order->number,
                'total_price' => (int) $order->total_price,
                'status' => $order->status, 
            ],
            'items' => $order->items->map(fn($item) => [
                'id' => $item->id,
                'quantity' => $item->quantity,
                'price' => (int) $item->price,
                'product' => [
                    'name' => $item->product->name,
                    'category' => $item->product->category,
                ]
            ]),
        ]);
    }

    public function downloadInvoice($order_number)
{
    // Gunakan Auth::id() atau ambil ID dari user object secara langsung
    $userId = Auth::id(); 

    $order = Order::with(['items.product', 'user'])
        ->where('number', $order_number)
        ->where('users_id', $userId) // Menggunakan variabel $userId yang sudah jelas isinya
        ->firstOrFail();

    $data = [
        'order' => $order,
        'date' => now()->format('d F Y'),
    ];

    // Load view dan generate PDF
    $pdf = Pdf::loadView('pdf.invoice', $data);
    
    return $pdf->download('Invoice-' . $order->number . '.pdf');
}

    public function cancel(Request $request, $order_number)
    {
        $order = Order::with('items.product')
            ->where('number', $order_number)
            ->where('users_id', Auth::id())
            ->where('status', 'pending')
            ->firstOrFail();

        DB::transaction(function () use ($order) {
            // Update status menjadi cancelled
            // Catatan: Stok tidak perlu dikembalikan karena stok belum berkurang pada saat order dibuat (masih pending)
            $order->update(['status' => 'cancelled']);
        });

        return redirect()->route('orders.index')->with('success', 'Pesanan berhasil dibatalkan.');
    }

    public function indexAdmin()
{
    $orders = Order::with(['items.product', 'user'])
        ->latest()
        ->get();

    return Inertia::render('Admin/orders/index', [
        'orders' => $orders
    ]);
}    
    public function showAdmin($order_number){
        $order = order::with(['items.product', 'user'])
            ->where('number', $order_number)
            ->firstOrFail();

        return Inertia::render('Admin/orders/detail', [
            'order' => $order
        ]);
    }

    public function showInvoiceAdmin($order_number){
        $order = Order::with(['items.product', 'user'])
            ->where('number', $order_number)
            ->firstOrFail();

        return Inertia::render('Admin/orders/invoice', [
            'order' => $order
        ]);
    }
}
