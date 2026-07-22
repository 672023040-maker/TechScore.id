<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Ulasan;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class UlasanController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Ulasan::query()->with('teknisi', 'user');

        if ($request->filled('teknisi_id')) {
            $query->where('teknisi_id', $request->teknisi_id);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nama_pengulas', 'like', "%{$search}%")
                  ->orWhere('komentar', 'like', "%{$search}%");
            });
        }

        $ulasan = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $ulasan,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'teknisi_id' => 'required|exists:teknisis,id',
            'nama_pengulas' => 'required|string|max:255',
            'rating' => 'required|integer|min:1|max:5',
            'komentar' => 'required|string',
            'tanggal_servis' => 'nullable|date',
        ]);

        $ulasan = Ulasan::create($validated);
        $ulasan->load('teknisi');

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil ditambahkan',
            'data' => $ulasan,
        ], 201);
    }

    public function show(Ulasan $ulasan): JsonResponse
    {
        $ulasan->load('teknisi', 'user');

        return response()->json([
            'success' => true,
            'data' => $ulasan,
        ]);
    }

    public function update(Request $request, Ulasan $ulasan): JsonResponse
    {
        $validated = $request->validate([
            'teknisi_id' => 'required|exists:teknisis,id',
            'nama_pengulas' => 'required|string|max:255',
            'rating' => 'required|integer|min:1|max:5',
            'komentar' => 'required|string',
            'tanggal_servis' => 'nullable|date',
        ]);

        $ulasan->update($validated);
        $ulasan->load('teknisi');

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil diperbarui',
            'data' => $ulasan,
        ]);
    }

    public function destroy(Ulasan $ulasan): JsonResponse
    {
        $ulasan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ulasan berhasil dihapus',
        ]);
    }
}
