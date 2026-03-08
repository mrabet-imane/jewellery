<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
class CategoryController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
         $categories = Category::with('children')->paginate(10);

        $categories->getCollection()->transform(function ($category) {

            $category->image_url = $category->getFirstMediaUrl('categories');

            if ($category->children) {
                $category->children->transform(function ($child) {
                    $child->image_url = $child->getFirstMediaUrl('categories');
                    return $child;
                });
            }

            return $category;
        });

        return Inertia::render('categories/index', [
            'categories' => $categories
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $parents = Category::whereNull('parent_id')->get();

        return Inertia::render('categories/create', [
            'parents' => $parents
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([ 'name' => 'required|string|max:255', ]);
        $category = Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'parent_id' => $request->parent_id,
            ]);
        // Upload category image
        if ($request->hasFile('image')) {
            $category->addMediaFromRequest('image')
                    ->toMediaCollection('categories');
        }
        return response()->json([
        'category' => $category,
        'image_url' => $category->getFirstMediaUrl('categories')
        ], 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Category $category)
    {
        $category->load('children');
        $category->image_url = $category->getFirstMediaUrl('categories');

        // Add image_url for children
        if ($category->children) {
            $category->children->transform(function ($child) {
                $child->image_url = $child->getFirstMediaUrl('categories');
                return $child;
            });
        }

        return response()->json($category);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Category $category)
    {
            // Add image URL
        $category->image_url = $category->getFirstMediaUrl('categories');

        // Categories parents (except itself)
        $parents = Category::whereNull('parent_id')
            ->where('id', '!=', $category->id)
            ->get();

        return Inertia::render('categories/edit', [
            'category' => $category,
            'parents' => $parents
        ]);
        }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Category $category)
    {
        $request->validate(
            [ 'name' => 'required|string|max:255',
        ]);
        $category->update(
            [ 'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'parent_id' => $request->parent_id,
            ]);
         // Replace image if uploaded
        if ($request->hasFile('image')) {
                $category->clearMediaCollection('categories');

                $category->addMediaFromRequest('image')
                        ->toMediaCollection('categories');
            }

        return response()->json([
            'category' => $category,
            'image_url' => $category->getFirstMediaUrl('categories')
        ]);
    }
    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Category $category)
    {
        $category->delete(); return response()->json(['message' => 'Category deleted successfully']);
    }

    public function deleteMultiple(Request $request)
    {
        Category::whereIn('id', $request->ids)->delete();

        return redirect()->route('categories.index')
            ->with('success','Catégories supprimées avec succès');
    }
}
