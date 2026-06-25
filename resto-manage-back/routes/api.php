<?php

use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DishController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\AnalyticsController;
use App\Http\Controllers\ServerController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\StatsController;







// Public routes for fetching data f React
Route::get('/categories', [CategoryController::class, 'index']);
Route::get('/dishes', [DishController::class, 'index']);
Route::post('/dishes', [DishController::class, 'store']);
Route::post('/orders', [OrderController::class, 'store']);
Route::get('/analytics/stats', [AnalyticsController::class, 'getStats']);
Route::apiResource('dishes', DishController::class);
Route::apiResource('categories', CategoryController::class);
Route::post('/orders', [OrderController::class, 'store']);
Route::post('/servers', [ServerController::class, 'store']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/stats', [StatsController::class, 'getStats']);
Route::get('/server-stats', [StatsController::class, 'getStats']);




// Routes dial les serveurs
Route::get('/servers', function() {
    return \App\Models\Server::all();
});

Route::post('/servers', function(Illuminate\Http\Request $request) {
    $request->validate(['name' => 'required|string|unique:servers,name']);
    return \App\Models\Server::create($request->only('name'));
});

Route::delete('/servers/{id}', function($id) {
    \App\Models\Server::destroy($id);
    return response()->json(['message' => 'Server deleted successfully']);
});
