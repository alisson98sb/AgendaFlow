<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\DB;
use Tests\TestCase;

class HealthTest extends TestCase
{
    public function test_api_health_endpoint_returns_ok(): void
    {
        $response = $this->getJson('/api/health');

        $response->assertOk()->assertExactJson([
            'status' => 'ok',
            'service' => 'api',
        ]);
    }

    public function test_database_health_endpoint_verifies_the_database_connection(): void
    {
        DB::shouldReceive('select')
            ->once()
            ->with('select 1')
            ->andReturn([(object) ['health' => 1]]);

        $response = $this->getJson('/api/health/database');

        $response->assertOk()->assertExactJson([
            'status' => 'ok',
            'service' => 'database',
        ]);
    }
}
