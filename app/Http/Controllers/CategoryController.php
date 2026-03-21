<?php

namespace App\Http\Controllers;

use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;

class CategoryController extends Controller
{
    // List categories
    public function index()
    {
        $categories = Category::with('children')->paginate(10);

        $categories->getCollection()->transform(function ($category) {
            $category->image_url = $category->getFirstMediaUrl('categories');

            if ($category->children) {
                $category->children->transform(fn($child) => [
                    ...$child->toArray(),
                    'image_url' => $child->getFirstMediaUrl('categories')
                ]);
            }

            return $category;
        });

        $parents = Category::whereNull('parent_id')->get();

        return Inertia::render('categories/index', [
            'categories' => $categories,
            'parents' => $parents
        ]);
    }

    // Show create form
    public function create()
    {
        $parents = Category::whereNull('parent_id')->get();

        return Inertia::render('categories/create', [
            'parents' => $parents
        ]);
    }

    // Store new category
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
            'is_parent' => 'boolean',
            'image' => 'nullable|image|max:2048',
        ]);

        $parentId = $request->is_parent ? null : $request->parent_id;

        $category = Category::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'parent_id' => $parentId,
            'is_parent' => $request->is_parent ?? false,
        ]);

        if ($request->hasFile('image')) {
            $category->addMediaFromRequest('image')->toMediaCollection('categories');
        }

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category created successfully');
    }

    // Show single category (API style, keep JSON if needed)
    public function show(Category $category)
    {
        $category->load('children');
        $category->image_url = $category->getFirstMediaUrl('categories');

        return response()->json($category);
    }

    // Edit category
    public function edit(Category $category)
    {
        $category->image_url = $category->getFirstMediaUrl('categories');

        $parents = Category::whereNull('parent_id')
            ->where('id', '!=', $category->id)
            ->get();

        return Inertia::render('categories/edit', [
            'category' => $category,
            'parents' => $parents
        ]);
    }

    // Update category
    public function update(Request $request, Category $category)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'parent_id' => 'nullable|exists:categories,id',
            'is_parent' => 'boolean',
            'image' => 'nullable|image|max:2048',
        ]);

        $parentId = $request->is_parent ? null : $request->parent_id;

        $category->update([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'parent_id' => $parentId,
            'is_parent' => $request->is_parent ?? false,
        ]);

        if ($request->hasFile('image')) {
            $category->clearMediaCollection('categories');
            $category->addMediaFromRequest('image')->toMediaCollection('categories');
        }

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category updated successfully');
    }

    // Delete single category
    public function destroy(Category $category)
    {
        $category->delete();

        return redirect()
            ->route('categories.index')
            ->with('success', 'Category deleted successfully');
    }

    // Delete multiple categories
    public function deleteMultiple(Request $request)
    {
        Category::whereIn('id', $request->ids)->delete();

        return redirect()
            ->route('categories.index')
            ->with('success', 'Catégories supprimées avec succès');
    }
}
