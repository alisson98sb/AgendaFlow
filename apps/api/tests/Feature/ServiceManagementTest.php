<?php

namespace Tests\Feature;

use App\Models\Service;
use App\Models\Tenant;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ServiceManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_lists_only_services_from_current_tenant(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);

        Service::factory()->for($tenant)->create(['name' => 'Corte masculino']);
        Service::factory()->for($otherTenant)->create(['name' => 'Consulta inicial']);

        $response = $this->withTenant()->getJson('/api/services');

        $response->assertOk()
            ->assertJsonPath('data.0.name', 'Corte masculino')
            ->assertJsonMissing(['name' => 'Consulta inicial']);
    }

    public function test_creates_service_and_does_not_expose_tenant_id(): void
    {
        Tenant::factory()->create(['slug' => 'barbearia-demo']);

        $response = $this->withTenant()->postJson('/api/services', [
            'name' => 'Corte masculino',
            'description' => 'Corte tradicional',
            'durationMinutes' => 30,
            'price' => '45.00',
            'active' => true,
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.name', 'Corte masculino')
            ->assertJsonPath('data.durationMinutes', 30)
            ->assertJsonMissingPath('data.tenant_id')
            ->assertJsonMissingPath('data.tenantId');
    }

    public function test_validates_required_fields(): void
    {
        Tenant::factory()->create(['slug' => 'barbearia-demo']);

        $response = $this->withTenant()->postJson('/api/services', []);

        $response->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'durationMinutes']);
    }

    public function test_prevents_duplicate_name_within_same_tenant(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        Service::factory()->for($tenant)->create(['name' => 'Corte masculino']);

        $response = $this->withTenant()->postJson('/api/services', [
            'name' => 'Corte masculino',
            'durationMinutes' => 30,
        ]);

        $response->assertUnprocessable()->assertJsonValidationErrors(['name']);
    }

    public function test_allows_same_service_name_in_different_tenants(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);
        Service::factory()->for($otherTenant)->create(['name' => 'Corte masculino']);

        $response = $this->withTenant()->postJson('/api/services', [
            'name' => 'Corte masculino',
            'durationMinutes' => 30,
        ]);

        $response->assertCreated();
        $this->assertDatabaseHas('services', [
            'tenant_id' => $tenant->id,
            'name' => 'Corte masculino',
        ]);
    }

    public function test_updates_service(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $service = Service::factory()->for($tenant)->create(['name' => 'Corte']);

        $response = $this->withTenant()->patchJson("/api/services/{$service->id}", [
            'name' => 'Corte masculino',
            'durationMinutes' => 45,
        ]);

        $response->assertOk()
            ->assertJsonPath('data.name', 'Corte masculino')
            ->assertJsonPath('data.durationMinutes', 45);
    }

    public function test_activates_and_deactivates_service(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $service = Service::factory()->for($tenant)->create(['active' => true]);

        $response = $this->withTenant()->patchJson("/api/services/{$service->id}/status", [
            'active' => false,
        ]);

        $response->assertOk()->assertJsonPath('data.active', false);
    }

    public function test_does_not_access_service_from_another_tenant(): void
    {
        Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);
        $service = Service::factory()->for($otherTenant)->create();

        $response = $this->withTenant()->getJson("/api/services/{$service->id}");

        $response->assertNotFound();
    }

    public function test_filters_and_paginates_services(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        Service::factory()->for($tenant)->create(['name' => 'Corte masculino', 'active' => true]);
        Service::factory()->for($tenant)->create(['name' => 'Barba', 'active' => false]);

        $response = $this->withTenant()->getJson('/api/services?search=Corte&active=1&per_page=1');

        $response->assertOk()
            ->assertJsonPath('data.0.name', 'Corte masculino')
            ->assertJsonPath('meta.per_page', 1)
            ->assertJsonMissing(['name' => 'Barba']);
    }

    private function withTenant(): self
    {
        return $this->withHeader('X-Tenant-Slug', 'barbearia-demo');
    }
}
