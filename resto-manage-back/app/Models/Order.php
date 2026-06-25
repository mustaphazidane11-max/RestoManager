<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    // 🚀 Allow mass assignment for database fields
    protected $fillable = [
        'subtotal',
        'tax',
        'total',
        'status',
        'server_name',
        'server_id', // 🚀 Zidna server_id f $fillable
    ];

    // Relationship m3a order items
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    // 🚀 Relationship m3a Server (User) - hadi katrabat l'order b server
    public function server()
    {
        return $this->belongsTo(User::class, 'server_id');
    }
}