<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    protected $fillable = 
    ['number', 'users_id', 'total_price', 'status', 'payment_type'];
    public function items() { 
        return $this->hasMany(OrderItem::class, 'order_id');
        }

    public function user()
    {
        // Pastikan 'users_id' sesuai dengan nama kolom foreign key di tabel orders kamu
        return $this->belongsTo(User::class, 'users_id');
    }
}
