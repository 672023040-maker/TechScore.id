<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Pesanan;
use App\Models\Pembayaran;
use App\Models\Teknisi;
use App\Models\Ulasan;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function dashboard(): JsonResponse
    {
        $totalPelanggan = User::where('role', 'pelanggan')->count();
        $totalTeknisi = Teknisi::count();
        $totalPesanan = Pesanan::count();
        $totalPembayaran = Pembayaran::where('status', 'dibayar')->sum('jumlah');
        $totalUlasan = Ulasan::count();

        $pesananByStatus = Pesanan::selectRaw("status, count(*) as total")
            ->groupBy('status')->pluck('total', 'status');

        return response()->json([
            'success' => true,
            'data' => [
                'total_pelanggan' => $totalPelanggan,
                'total_teknisi' => $totalTeknisi,
                'total_pesanan' => $totalPesanan,
                'total_pembayaran' => $totalPembayaran,
                'total_ulasan' => $totalUlasan,
                'pesanan_by_status' => $pesananByStatus,
            ],
        ]);
    }

    public function allPesanans(Request $request): JsonResponse
    {
        $query = Pesanan::with('user', 'teknisi', 'pembayaran');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $q = $request->search;
            $query->where(function ($w) use ($q) {
                $w->whereHas('user', fn($u) => $u->where('name', 'like', "%{$q}%"))
                  ->orWhereHas('teknisi', fn($t) => $t->where('nama', 'like', "%{$q}%"));
            });
        }

        $pesanans = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $pesanans,
        ]);
    }

    public function updatePesananStatus(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|string|in:pending,diproses,selesai,dibatalkan',
        ]);

        $pesanan = Pesanan::findOrFail($id);
        $pesanan->update(['status' => $validated['status']]);

        return response()->json([
            'success' => true,
            'message' => 'Status pesanan diubah',
            'data' => $pesanan,
        ]);
    }

    public function deletePesanan($id): JsonResponse
    {
        $pesanan = Pesanan::findOrFail($id);
        $pesanan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Pesanan dihapus',
        ]);
    }

    public function allPembayarans(Request $request): JsonResponse
    {
        $query = Pembayaran::with('pesanan.user', 'pesanan.teknisi', 'nota');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        $pembayarans = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $pembayarans,
        ]);
    }

    public function updatePembayaranStatus(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|string|in:menunggu,dibayar,gagal,dikembalikan',
        ]);

        $pembayaran = Pembayaran::findOrFail($id);
        $pembayaran->update(['status' => $validated['status']]);

        return response()->json([
            'success' => true,
            'message' => 'Status pembayaran diubah',
            'data' => $pembayaran,
        ]);
    }

    public function allUlasans(Request $request): JsonResponse
    {
        $query = Ulasan::with('user', 'teknisi', 'pesanan');

        if ($request->filled('teknisi_id')) {
            $query->where('teknisi_id', $request->teknisi_id);
        }

        $ulasans = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $ulasans,
        ]);
    }

    public function deleteUlasan($id): JsonResponse
    {
        $ulasan = Ulasan::findOrFail($id);
        $ulasan->delete();

        return response()->json([
            'success' => true,
            'message' => 'Ulasan dihapus',
        ]);
    }

    public function allTeknisis(): JsonResponse
    {
        $teknisis = Teknisi::withCount('ulasans', 'pesanans')->get();

        $result = $teknisis->map(function ($t) {
            return [
                'id' => $t->id,
                'nama' => $t->nama,
                'spesialisasi' => $t->spesialisasi,
                'no_telepon' => $t->no_telepon,
                'alamat' => $t->alamat,
                'rata_rating' => $t->rataRating,
                'total_ulasan' => $t->ulasans_count,
                'total_pesanan' => $t->pesanans_count,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $result,
        ]);
    }

    public function storeTeknisi(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'spesialisasi' => 'required|string|max:255',
            'no_telepon' => 'nullable|string|max:20',
            'alamat' => 'nullable|string',
        ]);

        $teknisi = Teknisi::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Teknisi ditambahkan',
            'data' => $teknisi,
        ], 201);
    }

    public function updateTeknisi(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'spesialisasi' => 'required|string|max:255',
            'no_telepon' => 'nullable|string|max:20',
            'alamat' => 'nullable|string',
        ]);

        $teknisi = Teknisi::findOrFail($id);
        $teknisi->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Teknisi diperbarui',
            'data' => $teknisi,
        ]);
    }

    public function destroyTeknisi($id): JsonResponse
    {
        $teknisi = Teknisi::findOrFail($id);
        $teknisi->delete();

        return response()->json([
            'success' => true,
            'message' => 'Teknisi dihapus',
        ]);
    }

    public function allUsers(Request $request): JsonResponse
    {
        $query = User::query();

        if ($request->filled('role')) {
            $query->where('role', $request->role);
        }

        if ($request->filled('search')) {
            $q = $request->search;
            $query->where(function ($w) use ($q) {
                $w->where('name', 'like', "%{$q}%")
                  ->orWhere('email', 'like', "%{$q}%");
            });
        }

        $users = $query->latest()->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $users,
        ]);
    }

    public function updateUser(Request $request, $id): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|string|email|max:255|unique:users,email,' . $id,
            'role' => 'required|string|in:pelanggan,teknisi,admin',
        ]);

        $user = User::findOrFail($id);
        $user->update($validated);

        if ($request->filled('password')) {
            $request->validate(['password' => 'string|min:8|confirmed']);
            $user->update(['password' => Hash::make($request->password)]);
        }

        return response()->json([
            'success' => true,
            'message' => 'User diperbarui',
            'data' => $user,
        ]);
    }

    public function deleteUser($id): JsonResponse
    {
        $user = User::findOrFail($id);
        $user->delete();

        return response()->json([
            'success' => true,
            'message' => 'User dihapus',
        ]);
    }

    public function gajiTeknisi(): JsonResponse
    {
        $teknisis = Teknisi::withCount('pesanans')->get();

        $result = $teknisis->map(function ($t) {
            $totalPesananSelesai = Pesanan::where('teknisi_id', $t->id)
                ->where('status', 'selesai')->count();

            $gaji = $totalPesananSelesai * 100000;

            return [
                'teknisi_id' => $t->id,
                'nama' => $t->nama,
                'spesialisasi' => $t->spesialisasi,
                'total_pesanan_selesai' => $totalPesananSelesai,
                'gaji_per_pesanan' => 100000,
                'total_gaji' => $gaji,
            ];
        });

        return response()->json([
            'success' => true,
            'data' => $result,
        ]);
    }
}
