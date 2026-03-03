<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;

use Illuminate\Support\Str;
class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
       $products = Product::with('category')
        ->where('is_active', true)
        ->paginate(12);

        // Add image URLs to each product
        $products->getCollection()->transform(function ($product) {
            $product->image_url = $product->getFirstMediaUrl('products'); // main image
            $product->thumbnail_url = $product->getFirstMediaUrl('products', 'thumb'); // if you added conversion
            return $product;
        });

        return response()->json($products);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'sku' => 'required|unique:products,sku',
            'category_id' => 'required|exists:categories,id',
        ]);

        $product = Product::create([
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'price' => $request->price,
            'sale_price' => $request->sale_price,
            'sku' => $request->sku,
            'metal_type' => $request->metal_type,
            'stone_type' => $request->stone_type,
            'weight' => $request->weight,
            'stock' => $request->stock ?? 0,
            'is_featured' => $request->is_featured ?? false,
            'is_active' => true,
            'image' => $request->image,
            'category_id' => $request->category_id,
        ]);
         // Upload image
        if ($request->hasFile('image')) {
            $product->addMediaFromRequest('image')
                    ->toMediaCollection('products');
        }

        return response()->json($product, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Product $product)
    {
        $product->load('category');

        return response()->json([
            'product' => $product,
            'image_url' => $product->getFirstMediaUrl('products')
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Product $product)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, Product $product)
    {
         $product->update($request->all());

        return response()->json($product);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Product $product)
    {
         $product->delete();

        return response()->json([
            'message' => 'Product deleted successfully'
        ]);
    }
}
