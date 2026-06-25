<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;

class StatsController extends Controller
{
    public function getStats()
{
    // حيدنا الـ where('role') باش نجربو دابا
    $stats = \App\Models\User::withCount('orders')
                 ->withSum('orders', 'total_price')
                 ->get();

    return response()->json($stats);
}
}