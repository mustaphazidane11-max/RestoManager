<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Dish extends Model
{
    // 1. Permettre l-insertion dynamic d had les columns
    protected $fillable = ['category_id', 'name', 'price', 'image', 'status'];

    // 2. Relation: Koull plat taba3 l-category wa7da
    public function category()
    {
        return $this->belongsTo(Category::class);
    }
}