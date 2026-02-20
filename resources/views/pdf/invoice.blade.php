<!DOCTYPE html>
<html>
<head>
    <title>Invoice #{{ $order->number }}</title>
    <style>
        body { font-family: sans-serif; color: #333; }
        .header { text-align: right; border-bottom: 2px solid #DE3163; padding-bottom: 10px; }
        .brand { font-size: 24px; font-weight: bold; color: #DE3163; float: left; }
        .info { margin-top: 20px; width: 100%; }
        .info td { vertical-align: top; }
        .table { width: 100%; border-collapse: collapse; margin-top: 30px; }
        .table th { background: #DE3163; color: white; padding: 10px; text-align: left; }
        .table td { padding: 10px; border-bottom: 1px solid #eee; }
        .total { text-align: right; margin-top: 20px; font-size: 18px; font-weight: bold; }
    </style>
</head>
<body>
    <div class="header">
        <div class="brand">LUCY BAKERY</div>
        <div>Invoice: #{{ $order->number }}</div>
        <div>Tanggal: {{ $date }}</div>
    </div>

    <table class="info">
        <tr>
            <td>
                <strong>Penerima:</strong><br>
                {{ auth()->user()->name }}<br>
                {{ auth()->user()->email }}
            </td>
        </tr>
    </table>

    <table class="table">
        <thead>
            <tr>
                <th>Produk</th>
                <th>Harga</th>
                <th>Jumlah</th>
                <th>Subtotal</th>
            </tr>
        </thead>
        <tbody>
            @foreach($order->items as $item)
            <tr>
                <td>{{ $item->product->name }}</td>
                <td>Rp {{ number_format($item->price, 0, ',', '.') }}</td>
                <td>{{ $item->quantity }}</td>
                <td>Rp {{ number_format($item->price * $item->quantity, 0, ',', '.') }}</td>
            </tr>
            @endforeach
        </tbody>
    </table>

    <div class="total">
        Total Bayar: Rp {{ number_format($order->total_price, 0, ',', '.') }}
    </div>
</body>
</html>