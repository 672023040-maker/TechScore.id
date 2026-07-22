<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pesanans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('teknisi_id')->constrained('teknisis')->cascadeOnDelete();
            $table->string('status')->default('pending');
            $table->text('deskripsi')->nullable();
            $table->decimal('total_biaya', 12, 2)->default(0);
            $table->date('tanggal_pemesanan');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pesanans');
    }
};
