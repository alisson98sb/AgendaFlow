<?php

namespace Tests\Feature;

use App\Models\Service;
use App\Models\Tenant;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TenantContextTest extends TestCase
{
    use RefreshDatabase;

    public function test_resolves_tenant_by_header(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        Service::factory()->for($tenant)->create(['name' => 'Corte masculino']);

        $response = $this->withHeader('X-Tenant-Slug', 'barbearia-demo')->getJson('/api/services');

        $response->assertOk()->assertJsonPath('data.0.name', 'Corte masculino');
    }

    public function test_uses_local_fallback_when_header_is_missing(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        Service::factory()->for($tenant)->create(['name' => 'Barba']);

        $response = $this->getJson('/api/services');

        $response->assertOk()->assertJsonPath('data.0.name', 'Barba');
    }

    public function test_rejects_unknown_tenant(): void
    {
        $response = $this->withHeader('X-Tenant-Slug', 'missing')->getJson('/api/services');

        $response->assertBadRequest()->assertJson([
            'code' => 'TENANT_CONTEXT_MISSING',
        ]);
    }

    public function test_rejects_inactive_tenant(): void
    {
        Tenant::factory()->create(['slug' => 'inactive-demo', 'active' => false]);

        $response = $this->withHeader('X-Tenant-Slug', 'inactive-demo')->getJson('/api/services');

        $response->assertForbidden()->assertJson([
            'code' => 'TENANT_INACTIVE',
        ]);
    }

    public function test_does_not_use_fallback_outside_allowed_environments(): void
    {
        $this->app->detectEnvironment(fn (): string => 'production');
        Tenant::factory()->create(['slug' => 'barbearia-demo']);

        $response = $this->getJson('/api/services');

        $response->assertBadRequest()->assertJson([
            'code' => 'TENANT_CONTEXT_MISSING',
        ]);
    }
}
