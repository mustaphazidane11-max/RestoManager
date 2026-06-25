<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Dish;
use Illuminate\Support\Facades\Storage;

class DishController extends Controller
{
    public function index()
    {
        return response()->json(Dish::with('category')->get(), 200);
    }

    // CREATE (Store)
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'category_id' => 'required|exists:categories,id',
            'image' => 'nullable', // I9der ikoun string URL awla File object
            'status' => 'required|in:Available,Out of Stock'
        ]);

        $data = $request->all();

        // Check 1: Ila l-client uploada file local bsa7
        if ($request->hasFile('image')) {
            $path = $request->file('image')->store('dishes', 'public');
            $data['image'] = asset('storage/' . $path);
        } 
        // Check 2: Ila ja ghir link text normal (ma3ndna mandiru b file upload)
        else if ($request->filled('image')) {
            $data['image'] = $request->input('image');
        }

        $dish = Dish::create($data);

        return response()->json([
            'message' => 'Plat jdid t-zada dynamic perfectly! 🚀',
            'dish' => $dish->load('category')
        ], 201);
    }

    // UPDATE
    public function update(Request $request, $id)
    {
        $dish = Dish::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required|string|max:255',
            'price' => 'sometimes|required|numeric',
            'category_id' => 'sometimes|required|exists:categories,id',
            'image' => 'nullable',
            'status' => 'sometimes|required|in:Available,Out of Stock'
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            // Supprimer l-image l-9dima f storage ghir ila kant local path asset
            if ($dish->image && str_contains($dish->image, asset('storage/'))) {
                $oldPath = str_replace(asset('storage/'), '', $dish->image);
                Storage::disk('public')->delete($oldPath);
            }

            $path = $request->file('image')->store('dishes', 'public');
            $data['image'] = asset('storage/' . $path);
        } else if ($request->filled('image')) {
            $data['image'] = $request->input('image');
        }

        $dish->update($data);

        return response()->json([
            'message' => 'Plat t-update m9ad! 📝',
            'dish' => $dish->load('category')
        ], 200);
    }

    public function destroy($id)
    {
        $dish = Dish::findOrFail($id);
        
        if ($dish->image && str_contains($dish->image, asset('storage/'))) {
            $oldPath = str_replace(asset('storage/'), '', $dish->image);
            Storage::disk('public')->delete($oldPath);
        }

        $dish->delete();
        return response()->json(['message' => 'Plat completely deleted! 🗑️'], 200);
    }
}