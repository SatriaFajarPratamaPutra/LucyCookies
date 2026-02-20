<?php

namespace App\Http\Controllers;

use App\Models\Order;
use App\Models\Cart;
use Illuminate\Http\Request;
use Midtrans\Notification;
use Midtrans\Config;

class PaymentNotificationController extends Controller
{
    public function hit(Request $request)
    {
        Config::$serverKey = config('services.midtrans.serverKey');
        Config::$isProduction = config('services.midtrans.isProduction');

        $notif = new Notification();
        $order = Order::where('number', $notif->order_id)->first();

        if (!$order) return response()->json(['message' => 'Not Found'], 404);

        $transaction = $notif->transaction_status;
        $type = $notif->payment_type;

        // Logika Status
        if ($transaction == 'settlement' || $transaction == 'capture') {
            $order->update(['status' => 'success', 'payment_type' => $type]);
            // Otomatis hapus keranjang saat pembayaran SAH
            Cart::where('users_id', $order->users_id)->delete();
        } elseif ($transaction == 'pending') {
            $order->update(['status' => 'pending']);
        } elseif (in_array($transaction, ['deny', 'expire', 'cancel'])) {
            $order->update(['status' => 'failed']);
        }

        return response()->json(['status' => 'OK']);
    }
}