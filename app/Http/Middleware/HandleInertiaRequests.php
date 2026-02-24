<?php

namespace App\Http\Middleware;
use App\Models\Order; 
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;
use App\Models\Cart; 

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $myQuote = "Kue Enak - LucyCookies";
        [$message, $author] = explode('-', $myQuote);

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user(),
            ],
            // TAMBAHKAN LOGIKA INI:
            'cart_count' => $request->user() 
                ? Cart::where('users_id', $request->user()->id)->sum('quantity') 
                : 0,
            'pending_orders_count' => $request->user()
                ? Order::where('users_id', $request->user()->id)->where('status', 'pending')->count()
                : 0,
                
            'ziggy' => fn (): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'flash' =>[
                'success' => $request->session()->get('success'),
                'error' => $request->session()->get('error'),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
        ];
    }
}