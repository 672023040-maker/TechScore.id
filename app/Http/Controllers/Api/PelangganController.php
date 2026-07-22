<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Nota;
use App\Models\Pembayaran;
use App\Models\Pesanan;
use App\Models\Teknisi;
use App\Models\Ulasan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PelangganController extends Controller
{
    public function teknisiList(Request $request): JsonResponse
    {
        $query = Teknisi::query()->withCount('ulasans');

        if ($request->filled('search')) {
            $q = $request->search;
            $query->where(function ($w) use ($q) {
                $w->where('nama', 'like', "%{$q}%")
                  ->orWhere('spesialisasi', 'like', "%{$q}%");
            });
        }

        $teknisis = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $teknisis,
        ]);
    }

    public function createPesanan(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'teknisi_id' => 'required|exists:teknisis,id',
            'deskripsi' => 'required|string',
            'total_biaya' => 'required|numeric|min:0',
            'tanggal_pemesanan' => 'required|date',
        ]);

        $pesanan = Pesanan::create([
            'user_id' => $request->user()->id,
            'teknisi_id' => $validated['teknisi_id'],
            'deskripsi' => $validated['deskripsi'],
            'total_biaya' => $validated['total_biaya'],
            'tanggal_pemesanan' => $validated['tanggal_pemesanan'],
            'status' => 'pending',
        ]);

        $pesanan->load('teknisi');

        return response()->json([
            'success' => true,
            'message' => 'Pesanan berhasil dibuat',
            'data' => $pesanan,
        ], 201);
    }

    public function myPesanans(Request $request): JsonResponse
    {
        $pesanans = Pesanan::with('teknisi', 'pembayaran')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $pesanans,
        ]);
    }

    public function bayarPesanan(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pesanan_id' => 'required|exists:pesanans,id',
            'metode_pembayaran' => 'required|string',
        ]);

        $pesanan = Pesanan::where('id', $validated['pesanan_id'])
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($pesanan->pembayaran) {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan ini sudah dibayar',
            ], 422);
        }

        $pembayaran = Pembayaran::create([
            'pesanan_id' => $pesanan->id,
            'jumlah' => $pesanan->total_biaya,
            'metode_pembayaran' => $validated['metode_pembayaran'],
            'status' => 'dibayar',
            'tanggal_bayar' => now(),
        ]);

        $nomorNota = 'NOTA-' . strtoupper(uniqid());
        $nota = Nota::create([
            'pembayaran_id' => $pembayaran->id,
            'nomor_nota' => $nomorNota,
        ]);

        $pesanan->update(['status' => 'diproses']);

        return response()->json([
            'success' => true,
            'message' => 'Pembayaran berhasil',
            'data' => [
                'pembayaran' => $pembayaran->load('nota'),
            ],
        ], 201);
    }

    public function myNota(Request $request, $pesananId): JsonResponse
    {
        $pesanan = Pesanan::with('teknisi', 'pembayaran.nota')
            ->where('id', $pesananId)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if (!$pesanan->pembayaran || !$pesanan->pembayaran->nota) {
            return response()->json([
                'success' => false,
                'message' => 'Nota belum tersedia',
            ], 404);
        }

        return response()->json([
            'success' => true,
            'data' => $pesanan->pembayaran->nota,
        ]);
    }

    public function createUlasan(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'pesanan_id' => 'required|exists:pesanans,id',
            'rating' => 'required|integer|min:1|max:5',
            'komentar' => 'required|string',
            'tanggal_servis' => 'nullable|date',
        ]);

        $pesanan = Pesanan::where('id', $validated['pesanan_id'])
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $existing = Ulasan::where('pesanan_id', $pesanan->id)->first();
        if ($existing) {
            return response()->json([
                'success' => false,
                'message' => 'Anda sudah memberikan ulasan untuk pesanan ini',
            ], 422);
        }

        $ulasan = Ulasan::create([
            'teknisi_id' => $pesanan->teknisi_id,
            'user_id' => $request->user()->id,
            'pesanan_id' => $pesanan->id,
            'nama_pengulas' => $request->user()->name,
            'rating' => $validated['rating'],
            'komentar' => $validated['komentar'],
            'tanggal_servis' => $validated['tanggal_servis'],
        ]);

        $ulasan->load('teknisi');

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil ditambahkan',
            'data' => $ulasan,
        ], 201);
    }

    public function myUlasans(Request $request): JsonResponse
    {
        $ulasans = Ulasan::with('teknisi', 'pesanan')
            ->where('user_id', $request->user()->id)
            ->latest()
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $ulasans,
        ]);
    }

    public function cancelPesanan(Request $request, $id): JsonResponse
    {
        $pesanan = Pesanan::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        if ($pesanan->status === 'selesai' || $pesanan->status === 'dibatalkan') {
            return response()->json([
                'success' => false,
                'message' => 'Pesanan tidak dapat dibatalkan',
            ], 422);
        }

        $pesanan->update(['status' => 'dibatalkan']);

        return response()->json([
            'success' => true,
            'message' => 'Pesanan dibatalkan',
            'data' => $pesanan,
        ]);
    }

    public function updateUlasan(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'rating' => 'required|integer|min:1|max:5',
            'komentar' => 'required|string',
            'tanggal_servis' => 'nullable|date',
        ]);

        $ulasan = Ulasan::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $ulasan->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Ulasan diperbarui',
            'data' => $ulasan,
        ]);
    }

    public function deleteUlasan(Request $request, $id): JsonResponse
    {
        $ulasan = Ulasan::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->firstOrFail();

        $ulasan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ulasan dihapus',
        ]);
    }
}
