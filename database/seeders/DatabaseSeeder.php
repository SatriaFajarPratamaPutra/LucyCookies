<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role; // Penting: Import Spatie Role
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        // 1. Buat Role Admin (Jika belum ada)
        $role = Role::firstOrCreate(['name' => 'admin']);
        
        // 2. Buat User Admin
        $admin = User::updateOrCreate(
            ['email' => 'admin@lucy.com'], // Laravel akan cari user dengan email ini
            [
                'name' => 'Admin LucyCookies',
                'password' => Hash::make('admin123'), // Menggunakan Hash::make lebih disarankan
                'email_verified_at' => now(), // Langsung diverifikasi
            ]
        );

        // 3. Hubungkan User dengan Role Admin
        $admin->assignRole($role);
        
        $this->command->info('Admin berhasil dibuat: admin@lucy.com | password: admin123');
    }
}