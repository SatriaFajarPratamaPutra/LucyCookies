<?php

use App\Http\Controllers\MenuController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CallbackController;
use App\Models\Product;
use App\Models\Order;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- GUEST / PUBLIC ROUTES ---
Route::get('/', function () {
    // Count happy customers (total successful orders)
    $happyCustomers = Order::where('status', 'success')->count();
    
    // Count total products and format with suffix
    $totalProducts = Product::count();
    $formatProductCount = function($count) {
        $rounded = (int) floor($count / 10) * 10;
        return $rounded > 0 ? $rounded . '+' : '10+';
    };

    return Inertia::render('welcome', [
        'products' => Product::withCount('orderItems')
            ->orderBy('order_items_count', 'desc')
            ->take(4)
            ->get(),
        'happyCustomers' => $happyCustomers,
        'totalProducts' => $totalProducts,
        'formattedProductCount' => $formatProductCount($totalProducts)
    ]);
})->name('home');

Route::get('/menu', [MenuController::class, 'index'])->name('menu.index');
Route::get('/products/{id}', [ProductController::class, 'show'])->name('products.show');
Route::get('/api/best-sellers', function () {
    return Product::withCount('orderItems')
        ->orderBy('order_items_count', 'desc')
        ->take(4)
        ->get();
})->name('api.best-sellers');

// --- AUTH ROUTES (USER & ADMIN HARUS LOGIN) ---
Route::middleware(['auth', 'verified'])->group(function () {
    
    // Redirect Dashboard berdasarkan Role
    Route::get('/dashboard', function () {
        if (request()->user()->hasRole('admin')) {
            return redirect()->route('admin.dashboard');
        }
        return redirect()->route('home');
    })->name('dashboard');

    // Keranjang Belanja
    Route::prefix('cart')->name('cart.')->group(function () {
        Route::get('/', [CartController::class, 'index'])->name('index');
        Route::post('/add/{product}', [CartController::class, 'add'])->name('add');
        Route::patch('/update/{id}', [CartController::class, 'update'])->name('update');
        Route::delete('/remove/{id}', [CartController::class, 'remove'])->name('remove');
    });

    // Checkout & Pesanan User
    Route::get('/checkout', [OrderController::class, 'checkout'])->name('checkout.index');
    Route::get('/checkout/success/{order_number}', [OrderController::class, 'success'])->name('checkout.success');
    Route::get('/orders', [OrderController::class, 'index'])->name('orders.index');
    Route::get('/orders/repay/{order_number}', [OrderController::class, 'repay'])->name('orders.repay');
    Route::post('/orders/cancel/{order_number}', [OrderController::class, 'cancel'])->name('orders.cancel');
    Route::get('/orders/invoice/{order_number}', [OrderController::class, 'downloadInvoice'])->name('orders.invoice');

    // Midtrans Callback
    Route::post('/midtrans-callback', [CallbackController::class, 'handle']);
});

// --- ADMIN ROUTES (HANYA UNTUK ROLE ADMIN) ---
Route::middleware(['auth', 'role:admin'])->prefix('admin')->group(function () {
    
    // 1. Route Dashboard Admin (Memanggil method dashboard)
    Route::get('/dashboard', [ProductController::class, 'dashboard'])->name('admin.dashboard');
    Route::get('/orders', [OrderController::class, 'indexAdmin'])->name('admin.orders.index');
    Route::get('/orders/{order_number}', [OrderController::class, 'showAdmin'])->name('admin.orders.detail');
    Route::get('/orders/invoice/{order_number}', [OrderController::class, 'showInvoiceAdmin'])->name('admin.orders.invoice');
    Route::resource('products', ProductController::class)->except(['show']);
});

// --- LOAD ROUTES TAMBAHAN ---
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';