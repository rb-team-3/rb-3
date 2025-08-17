<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PaymentType extends Model
{
    use HasFactory;

    protected $fillable = ['name', 'slug'];

    public function amounts()
    {
        return $this->hasMany(Amount::class, 'type_id');
    }
}
