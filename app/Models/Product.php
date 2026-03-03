<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

use Illuminate\Database\Eloquent\SoftDeletes;
class Product extends Model
{
    use SoftDeletes;

    protected $fillable = [
        'name',
        'slug',
        'description',
        'price',
        'sale_price',
        'sku',
        'metal_type',
        'stone_type',
        'weight',
        'stock',
        'is_featured',
        'is_active',
        'image',
        'category_id'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    // Register image collection
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('products')
             ->singleFile(); // Only one main image
    }
}
