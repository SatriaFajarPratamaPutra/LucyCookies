<?php

use App\Http\Controllers\MenuController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\CallbackController;
use App\Models\Product;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// --- GUEST / PUBLIC ROUTES ---
Route::get('/', function () {
    return Inertia::render('welcome', [
        'products' => Product::latest()->take(4)->get() 
    ]);
})->name('home');

Route::get('/menu', [MenuController::class, 'index'])->name('menu.index');
Route::get('/products/{id}', [ProductController::class, 'show'])->name('products.show');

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
    Route::get('/orders/invoice/{order_number}', [OrderController::class, 'downloadInvoice'])->name('orders.invoice');

    // Midtrans Callback
    Route::post('/midtrans-callback', [CallbackController::class, 'handle']);
});

// --- ADMIN ROUTES (HANYA UNTUK ROLE ADMIN) ---
Route::middleware(['auth', 'role:admin'])->prefix('admin')->group(function () {
    
    // 1. Route Dashboard Admin (Memanggil method dashboard)
    Route::get('/dashboard', [ProductController::class, 'dashboard'])->name('admin.dashboard');
    
    // 2. Route CRUD Produk (Otomatis memanggil method index, create, store, edit, update, destroy)
    // URL: /admin/products
    Route::resource('products', ProductController::class)->except(['show']);
});

// --- LOAD ROUTES TAMBAHAN ---
require __DIR__.'/settings.php';
require __DIR__.'/auth.php';