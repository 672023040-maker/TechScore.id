<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Teknisi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class TeknisiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Teknisi::query()->withCount('ulasans');

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('nama', 'like', "%{$search}%")
                  ->orWhere('spesialisasi', 'like', "%{$search}%");
            });
        }

        $teknisi = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $teknisi,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'spesialisasi' => 'required|string|max:255',
            'no_telepon' => 'nullable|string|max:20',
            'alamat' => 'nullable|string',
            'foto' => 'nullable|string',
        ]);

        $teknisi = Teknisi::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Teknisi berhasil ditambahkan',
            'data' => $teknisi,
        ], 201);
    }

    public function show(Teknisi $teknisi): JsonResponse
    {
        $teknisi->load('ulasans');

        return response()->json([
            'success' => true,
            'data' => $teknisi,
        ]);
    }

    public function update(Request $request, Teknisi $teknisi): JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'spesialisasi' => 'required|string|max:255',
            'no_telepon' => 'nullable|string|max:20',
            'alamat' => 'nullable|string',
            'foto' => 'nullable|string',
        ]);

        $teknisi->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Teknisi berhasil diperbarui',
            'data' => $teknisi,
        ]);
    }

    public function destroy(Teknisi $teknisi): JsonResponse
    {
        $teknisi->delete();

        return response()->json([
            'success' => true,
            'message' => 'Teknisi berhasil dihapus',
        ]);
    }
}
