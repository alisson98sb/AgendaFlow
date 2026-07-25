<?php

use App\Http\Controllers\ProfessionalController;
use App\Http\Controllers\ServiceController;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'service' => 'api',
    ]);
});

Route::get('/health/database', function () {
    DB::select('select 1');

    return response()->json([
        'status' => 'ok',
        'service' => 'database',
    ]);
});

Route::middleware('development.tenant')->group(function () {
    Route::get('/services', [ServiceController::class, 'index']);
    Route::post('/services', [ServiceController::class, 'store']);
    Route::get('/services/{service}', [ServiceController::class, 'show'])->whereNumber('service');
    Route::patch('/services/{service}', [ServiceController::class, 'update'])->whereNumber('service');
    Route::patch('/services/{service}/status', [ServiceController::class, 'status'])->whereNumber('service');

    Route::get('/professionals', [ProfessionalController::class, 'index']);
    Route::post('/professionals', [ProfessionalController::class, 'store']);
    Route::get('/professionals/{professional}', [ProfessionalController::class, 'show'])->whereNumber('professional');
    Route::patch('/professionals/{professional}', [ProfessionalController::class, 'update'])->whereNumber('professional');
    Route::patch('/professionals/{professional}/status', [ProfessionalController::class, 'status'])->whereNumber('professional');
    Route::put('/professionals/{professional}/services', [ProfessionalController::class, 'services'])->whereNumber('professional');
});
