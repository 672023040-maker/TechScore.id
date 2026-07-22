<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\PelangganController;
use App\Http\Controllers\Api\TeknisiController;
use App\Http\Controllers\Api\TeknisiDashboardController;
use App\Http\Controllers\Api\UlasanController;
use Illuminate\Support\Facades\Route;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', [AuthController::class, 'user']);

    Route::middleware('role:pelanggan')->prefix('pelanggan')->group(function () {
        Route::get('/teknisi', [PelangganController::class, 'teknisiList']);
        Route::post('/pesanan', [PelangganController::class, 'createPesanan']);
        Route::get('/pesanan-saya', [PelangganController::class, 'myPesanans']);
        Route::post('/pesanan/{id}/batal', [PelangganController::class, 'cancelPesanan']);
        Route::post('/bayar', [PelangganController::class, 'bayarPesanan']);
        Route::get('/nota/{pesananId}', [PelangganController::class, 'myNota']);
        Route::post('/ulasan', [PelangganController::class, 'createUlasan']);
        Route::get('/ulasan-saya', [PelangganController::class, 'myUlasans']);
        Route::put('/ulasan/{id}', [PelangganController::class, 'updateUlasan']);
        Route::delete('/ulasan/{id}', [PelangganController::class, 'deleteUlasan']);
    });

    Route::middleware('role:teknisi')->prefix('teknisi-dashboard')->group(function () {
        Route::get('/pesanan', [TeknisiDashboardController::class, 'myPesanans']);
        Route::put('/pesanan/{id}/status', [TeknisiDashboardController::class, 'updateStatus']);
        Route::get('/ulasan', [TeknisiDashboardController::class, 'myUlasans']);
    });

    Route::middleware('role:admin')->prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        Route::get('/pesanan', [AdminController::class, 'allPesanans']);
        Route::put('/pesanan/{id}/status', [AdminController::class, 'updatePesananStatus']);
        Route::delete('/pesanan/{id}', [AdminController::class, 'deletePesanan']);
        Route::get('/pembayaran', [AdminController::class, 'allPembayarans']);
        Route::put('/pembayaran/{id}/status', [AdminController::class, 'updatePembayaranStatus']);
        Route::get('/ulasan', [AdminController::class, 'allUlasans']);
        Route::delete('/ulasan/{id}', [AdminController::class, 'deleteUlasan']);
        Route::get('/teknisi', [AdminController::class, 'allTeknisis']);
        Route::post('/teknisi', [AdminController::class, 'storeTeknisi']);
        Route::put('/teknisi/{id}', [AdminController::class, 'updateTeknisi']);
        Route::delete('/teknisi/{id}', [AdminController::class, 'destroyTeknisi']);
        Route::get('/gaji-teknisi', [AdminController::class, 'gajiTeknisi']);
        Route::get('/users', [AdminController::class, 'allUsers']);
        Route::put('/users/{id}', [AdminController::class, 'updateUser']);
        Route::delete('/users/{id}', [AdminController::class, 'deleteUser']);
    });

    Route::middleware('role:admin')->group(function () {
        Route::apiResource('teknisi', TeknisiController::class);
        Route::apiResource('ulasan', UlasanController::class);
    });
});
