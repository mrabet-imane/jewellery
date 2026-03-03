<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Category extends Model
{
    protected $fillable = ['name', 'slug', 'description', 'parent_id'];
    public function parent() {
        return $this->belongsTo(Category::class, 'parent_id');
    }

    public function children() {
        return $this->hasMany(Category::class, 'parent_id');
    }
    public function products() {
        return $this->hasMany(Product::class);
    }
     // Register image collection
    public function registerMediaCollections(): void
    {
        $this->addMediaCollection('categories')->singleFile(); // Only one main image
    }
}
