<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Teknisi extends Model
{
    use HasFactory;

    protected $fillable = [
        'nama',
        'spesialisasi',
        'no_telepon',
        'alamat',
        'foto',
        'user_id',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function ulasans(): HasMany
    {
        return $this->hasMany(Ulasan::class);
    }

    public function pesanans(): HasMany
    {
        return $this->hasMany(Pesanan::class);
    }

    protected function rataRating(): Attribute
    {
        return Attribute::make(
            get: fn () => round($this->ulasans()->avg('rating') ?? 0, 1),
        );
    }
}
