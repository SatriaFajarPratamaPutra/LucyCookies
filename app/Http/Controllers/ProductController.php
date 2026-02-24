<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Product;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

class ProductController extends Controller
{
    /**
     * DASHBOARD: Menampilkan statistik toko
     */
    public function dashboard()
    {
        $stats = [
            'total_products'  => Product::count(),
            'total_revenue'   => (float) Order::where('status', 'success')->sum('total_price'),
            'total_orders'    => Order::count(),
            'total_customers' => User::count(), 
            'latest_products' => Product::latest()->take(5)->get(),
            'latest_orders'   => Order::with('user')->latest()->take(5)->get(),
        ];

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats
        ]);
    }

    /**
     * INDEX: Menampilkan daftar produk (Terpanggil saat klik menu Produk)
     */
    public function index()
    {
        return Inertia::render('Admin/products/Index', [
            'products' => Product::orderBy('name', 'asc')->get()
        ]);
    }

    /**
     * CREATE: Form tambah produk
     */
    public function create()
    {
        return Inertia::render('Admin/products/Create');
    }

    /**
     * STORE: Menyimpan produk baru
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric',
            'stock'       => 'required|integer|min:0',
            'category'    => 'required|in:basah,modern,kering',
            'image'       => 'required|image|mimes:jpg,jpeg,png,webp|max:5048',
        ]);

        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('products', 'public');
            $validated['image'] = $path;
        }

        Product::create($validated);

        return redirect()->route('products.index')->with('success', 'Produk berhasil ditambahkan.');
    }

    /**
     * SHOW: Menampilkan detail produk (Sisi User)
     */
    public function show($id)
    {
        $product = Product::findOrFail($id);

        return Inertia::render('Products/Show', [
            'product' => $product
        ]);
    }

    /**
     * EDIT: Form edit produk
     */
    public function edit(Product $product)
    {
        return Inertia::render('Admin/products/Edit', [
            'product' => $product
        ]);
    }

    /**
     * UPDATE: Memperbarui data produk
     */
    public function update(Request $request, Product $product)
    {
        $validated = $request->validate([
            'name'        => 'required|string|max:255',
            'description' => 'nullable|string',
            'price'       => 'required|numeric',
            'stock'       => 'required|integer|min:0',
            'category'    => 'required|string',
            'image'       => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5048',
        ]);

        $product->name        = $validated['name'];
        $product->description = $validated['description'];
        $product->price       = $validated['price'];
        $product->stock       = $validated['stock'];
        $product->category    = $validated['category'];

        if ($request->hasFile('image')) {
            // Hapus foto lama jika ada
            if ($product->image && !str_starts_with($product->image, 'http')) {
                Storage::disk('public')->delete($product->image);
            }
            
            $path = $request->file('image')->store('products', 'public');
            $product->image = $path;
        }

        $product->save();

        return redirect()->route('products.index')->with('success', 'Produk berhasil diupdate.');
    }

    /**
     * DESTROY: Menghapus produk
     */
    public function destroy(Product $product)
    {
        if ($product->image && !str_starts_with($product->image, 'http')) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return redirect()->route('products.index')->with('success', 'Produk berhasil dihapus.');
    }
}