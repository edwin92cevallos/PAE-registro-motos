<?php

namespace App\Http\Controllers;

use App\Models\Moto;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class MotoController extends Controller
{
    /**
     * Categorías permitidas según las decisiones del sistema.
     *
     * @var list<string>
     */
    private const CATEGORIAS_PERMITIDAS = [
        'Deportivas',
        'Naked',
        'Adventure',
        'Sccoter',
        'Touring',
        'Custom',
        'Urbanas',
        'Off-road',
    ];

    /**
     * Listar todas las motos en orden de llegada.
     */
    public function index(): JsonResponse
    {
        $motos = Moto::query()
            ->orderBy('id', 'asc')
            ->get();

        return response()->json([
            'data' => $motos,
        ], 200);
    }

    /**
     * Registrar una nueva moto.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'marca' => ['required', 'string', 'max:50', 'regex:/^[\p{L}\s]+$/u'],
            'categoria' => ['required', 'string', Rule::in(self::CATEGORIAS_PERMITIDAS)],
            'nombre' => ['required', 'string', 'max:100'],
            'cilindraje_cc' => ['required', 'integer', 'min:50', 'max:9999'],
        ]);

        $moto = Moto::create([
            'marca' => trim($validated['marca']),
            'categoria' => $validated['categoria'],
            'nombre' => trim($validated['nombre']),
            'cilindraje_cc' => (int) $validated['cilindraje_cc'],
        ]);

        return response()->json([
            'data' => $moto,
        ], 201);
    }

    /**
     * Actualizar una moto existente.
     */
    public function update(Request $request, Moto $moto): JsonResponse
    {
        $validated = $request->validate([
            'marca' => ['required', 'string', 'max:50', 'regex:/^[\p{L}\s]+$/u'],
            'categoria' => ['required', 'string', Rule::in(self::CATEGORIAS_PERMITIDAS)],
            'nombre' => ['required', 'string', 'max:100'],
            'cilindraje_cc' => ['required', 'integer', 'min:50', 'max:9999'],
        ]);

        $moto->update([
            'marca' => trim($validated['marca']),
            'categoria' => $validated['categoria'],
            'nombre' => trim($validated['nombre']),
            'cilindraje_cc' => (int) $validated['cilindraje_cc'],
        ]);

        return response()->json([
            'data' => $moto->fresh(),
        ], 200);
    }

    /**
     * Eliminar una moto existente.
     */
    public function destroy(Moto $moto): JsonResponse
    {
        $moto->delete();

        return response()->json([
            'deleted' => true,
        ], 200);
    }
}