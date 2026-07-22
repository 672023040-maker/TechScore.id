<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ulasans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('teknisi_id')->constrained('teknisis')->onDelete('cascade');
            $table->string('nama_pengulas');
            $table->unsignedTinyInteger('rating'); // 1-5
            $table->text('komentar');
            $table->date('tanggal_servis')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ulasans');
    }
};
