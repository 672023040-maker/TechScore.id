<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('ulasans', function (Blueprint $table) {
            $table->foreignId('user_id')->nullable()->constrained()->nullOnDelete()->after('teknisi_id');
            $table->foreignId('pesanan_id')->nullable()->constrained('pesanans')->nullOnDelete()->after('user_id');
        });
    }

    public function down(): void
    {
        Schema::table('ulasans', function (Blueprint $table) {
            $table->dropForeign(['user_id']);
            $table->dropForeign(['pesanan_id']);
            $table->dropColumn(['user_id', 'pesanan_id']);
        });
    }
};
