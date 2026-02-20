<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class CartController extends Controller
{
    public function index()
    {
        $cartItems = Cart::with('product')
            ->where('users_id', Auth::id())
            ->latest()
            ->get();

        return Inertia::render('Cart/Cart', [
            'cart' => $cartItems
        ]);
    }

    // Tambahkan Request di parameter fungsi add
public function add(Request $request, Product $product)
{
    $usersId = Auth::id();
    
    // Ambil quantity dari frontend, defaultnya 1 jika tidak terkirim
    $quantity = $request->input('quantity', 1);

    $cartEntry = Cart::where('users_id', $usersId)
        ->where('products_id', $product->id)
        ->first();

    if ($cartEntry) {
        // Jika sudah ada, tambahkan dengan jumlah yang dipilih user (bukan cuma +1)
        $cartEntry->increment('quantity', $quantity);
    } else {
        // Jika baru, simpan sesuai jumlah yang dipilih user
        Cart::create([
            'users_id'    => $usersId,
            'products_id' => $product->id,
            'quantity'    => $quantity // Gunakan variabel $quantity
        ]);
    }

    return back()->with('message', 'Berhasil ditambahkan!');
}

    public function update(Request $request, $id)
    {
        // Validasi input
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        // Cari item dan update
        $cart = Cart::where('users_id', Auth::id())
            ->where('id', $id)
            ->firstOrFail();
        
        $cart->update([
            'quantity' => $request->quantity
        ]);

        // Penting: Inertia butuh return redirect/back agar data terbaru terkirim
        return back();
    }

    public function remove($id)
    {
        Cart::where('users_id', Auth::id())
            ->where('id', $id)
            ->delete();

        return back();
    }
}