<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\DB;

class AnalyticsController extends Controller
{
    public function getStats()
    {
        // 1. Calculer Total Revenues d bsa7 (Ch7al d l-flouss dkhlat)
        $totalRevenue = Order::sum('total');

        // 2. Ch7al mn Order t-bi3at f l-total
        $totalOrders = Order::count();

        // 3. Top Selling Products (Loop 3la order_items o group-i b dynamic dish_id)
        $topDishes = OrderItem::select('dish_id', DB::raw('SUM(quantity) as total_qty'))
            ->with('dish') // Charger structural data dial l-plat (name, price, image)
            ->groupBy('dish_id')
            ->orderBy('total_qty', 'desc')
            ->take(4) // n-jbdow top 4 plats dynamic bsa7
            ->get();

        return response()->json([
            'totalRevenue' => number_format($totalRevenue, 2, '.', ''),
            'totalOrders'  => $totalOrders,
            'topDishes'    => $topDishes
        ], 200);
    }
}