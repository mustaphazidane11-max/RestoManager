<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Dish;
use Illuminate\Database\Seeder;

class MenuSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Crée les catégories
        $main = Category::create(['name' => 'Main']);
        $drinks = Category::create(['name' => 'Drinks']);
        $desserts = Category::create(['name' => 'Desserts']);

        // 2. Insert l-Dishes dyal l-Main
        Dish::create([
            'category_id' => $main->id,
            'name' => 'Pizza Margherita',
            'price' => 12.00,
            'image' => 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60',
            'status' => 'Available'
        ]);

        Dish::create([
            'category_id' => $main->id,
            'name' => 'Classic Burger',
            'price' => 9.50,
            'image' => 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60',
            'status' => 'Available'
        ]);

        Dish::create([
            'category_id' => $main->id,
            'name' => 'Crunchy Tacos',
            'price' => 8.00,
            'image' => 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&auto=format&fit=crop&q=60',
            'status' => 'Out of Stock'
        ]);

        // 3. Insert l-Dishes dyal l-Drinks
        Dish::create([
            'category_id' => $drinks->id,
            'name' => 'Coca Cola',
            'price' => 2.00,
            'image' => 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60',
            'status' => 'Available'
        ]);

        Dish::create([
            'category_id' => $drinks->id,
            'name' => 'Fresh Orange Juice',
            'price' => 3.50,
            'image' => 'https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500&auto=format&fit=crop&q=60',
            'status' => 'Available'
        ]);

        // 4. Insert l-Dishes dyal l-Desserts
        Dish::create([
            'category_id' => $desserts->id,
            'name' => 'Chocolate Lava Cake',
            'price' => 5.50,
            'image' => 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60',
            'status' => 'Available'
        ]);
    }
}