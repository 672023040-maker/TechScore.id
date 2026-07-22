<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // User::factory(10)->create();

        User::factory()->create([
            'name' => 'Admin',
            'email' => 'admin@example.com',
            'role' => 'admin',
        ]);

        User::factory()->create([
            'name' => 'Teknisi',
            'email' => 'teknisi@example.com',
            'role' => 'teknisi',
        ]);

        User::factory()->create([
            'name' => 'Pelanggan',
            'email' => 'pelanggan@example.com',
            'role' => 'pelanggan',
        ]);
    }
}
