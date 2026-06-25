<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Order;
use App\Models\OrderItem;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth; // 🚀 Zidna Auth facade

class OrderController extends Controller
{
    public function store(Request $request)
    {
        // 1. Validation dial l-panier data jaya mn React
        $request->validate([
            'subtotal' => 'required|numeric',
            'tax' => 'required|numeric',
            'total' => 'required|numeric',
            'server_name' => 'required|string',
            'items' => 'required|array',
            'items.*.id' => 'required|exists:dishes,id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'required|numeric',
        ]);

        // 2. Database Transaction (Bach ila t-blocat chi 7aja f details, may-creerich order na9ss)
        DB::beginTransaction();

        try {
            // 🚀 3. Créer dynamic Order Row f table orders b server_id mn auth
            $order = Order::create([
                'subtotal' => $request->subtotal,
                'tax' => $request->tax,
                'total' => $request->total,
                'status' => 'Pending',
                'server_name' => $request->server_name,
                'server_id' => Auth::id(), // 🚀 Hadi katakhod l'ID dyal server authentifié
            ]);

            // 4. Loop 3la les articles dial l-panier o n-add-iwhom f table order_items
            foreach ($request->items as $item) {
                OrderItem::create([
                    'order_id' => $order->id,
                    'dish_id' => $item['id'],
                    'quantity' => $item['quantity'],
                    'price' => $item['price'],
                ]);
            }

            DB::commit();

            return response()->json([
                'message' => 'Order saved perfectly f la base de données! 🚀',
                'order_id' => $order->id
            ], 201);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'message' => 'Error saving order!',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}