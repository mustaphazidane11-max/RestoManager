<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Category;

class CategoryController extends Controller
{
    // 1. GET ALL CATEGORIES
    public function index()
    {
        return response()->json(Category::all(), 200);
        
    }

    // 2. CREATE CATEGORY
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name'
        ]);

        $category = Category::create($request->all());

        return response()->json([
            'message' => 'Category jdida t-zadt! 📂',
            'category' => $category
        ], 201);
    }

    // 3. UPDATE CATEGORY
    public function update(Request $request, $id)
    {
        $category = Category::findOrFail($id);

        $request->validate([
            'name' => 'required|string|max:255|unique:categories,name,' . $id
        ]);

        $category->update($request->all());

        return response()->json([
            'message' => 'Category t-bedlat dynamic! 📝',
            'category' => $category
        ], 200);
    }

    // 4. DELETE CATEGORY
    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        
        // Check ila kant m-connectia m3a chi makla (dishes)
        if ($category->dishes()->count() > 0) {
            return response()->json([
                'message' => 'M9drtich t-delete-iha! ⚠️ Hit fiha l-makla m-connectia.'
            ], 400);
        }

        $category->delete();
        return response()->json(['message' => 'Category completely deleted! 🗑️'], 200);
    }
}