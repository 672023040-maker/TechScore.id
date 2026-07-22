<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pesanan;
use App\Models\Ulasan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TeknisiDashboardController extends Controller
{
    public function myPesanans(Request $request): JsonResponse
    {
        $teknisi = $request->user()->teknisi;

        if (!$teknisi) {
            return response()->json([
                'success' => true,
                'data' => [],
                'message' => 'Data teknisi belum diatur oleh admin. Silakan hubungi admin.',
            ]);
        }

        $pesanans = Pesanan::with('user')
            ->where('teknisi_id', $teknisi->id)
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $pesanans,
        ]);
    }

    public function updateStatus(Request $request, $id): JsonResponse
    {
        $teknisi = $request->user()->teknisi;

        if (!$teknisi) {
            return response()->json([
                'success' => false,
                'message' => 'Data teknisi belum diatur oleh admin.',
            ], 400);
        }

        $validated = $request->validate([
            'status' => 'required|string|in:diproses,selesai',
        ]);

        $pesanan = Pesanan::where('id', $id)
            ->where('teknisi_id', $teknisi->id)
            ->firstOrFail();

        $pesanan->update(['status' => $validated['status']]);

        return response()->json([
            'success' => true,
            'message' => 'Status pesanan diperbarui',
            'data' => $pesanan,
        ]);
    }

    public function myUlasans(Request $request): JsonResponse
    {
        $teknisi = $request->user()->teknisi;

        if (!$teknisi) {
            return response()->json([
                'success' => true,
                'data' => [],
                'message' => 'Data teknisi belum diatur oleh admin.',
            ]);
        }

        $ulasans = Ulasan::with('user', 'pesanan')
            ->where('teknisi_id', $teknisi->id)
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $ulasans,
        ]);
    }
}
