<?php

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
