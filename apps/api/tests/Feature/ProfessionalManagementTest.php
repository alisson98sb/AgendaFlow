<?php

namespace Tests\Feature;

use App\Models\Professional;
use App\Models\Service;
use App\Models\Tenant;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class ProfessionalManagementTest extends TestCase
{
    use RefreshDatabase;

    public function test_lists_only_professionals_from_current_tenant(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);
        Professional::factory()->for($tenant)->create(['name' => 'Carlos']);
        Professional::factory()->for($otherTenant)->create(['name' => 'Joao']);

        $response = $this->withTenant()->getJson('/api/professionals');

        $response->assertOk()
            ->assertJsonPath('data.0.name', 'Carlos')
            ->assertJsonMissing(['name' => 'Joao']);
    }

    public function test_creates_professional_with_services(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $service = Service::factory()->for($tenant)->create(['name' => 'Corte masculino']);

        $response = $this->withTenant()->postJson('/api/professionals', [
            'name' => 'Carlos',
            'description' => 'Especialista em cortes masculinos',
            'active' => true,
            'serviceIds' => [$service->id],
        ]);

        $response->assertCreated()
            ->assertJsonPath('data.name', 'Carlos')
            ->assertJsonPath('data.services.0.name', 'Corte masculino')
            ->assertJsonMissingPath('data.tenant_id');
    }

    public function test_updates_professional(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $professional = Professional::factory()->for($tenant)->create(['name' => 'Carlos']);

        $response = $this->withTenant()->patchJson("/api/professionals/{$professional->id}", [
            'name' => 'Carlos Silva',
        ]);

        $response->assertOk()->assertJsonPath('data.name', 'Carlos Silva');
    }

    public function test_activates_and_deactivates_professional(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $professional = Professional::factory()->for($tenant)->create(['active' => true]);

        $response = $this->withTenant()->patchJson("/api/professionals/{$professional->id}/status", [
            'active' => false,
        ]);

        $response->assertOk()->assertJsonPath('data.active', false);
    }

    public function test_rejects_service_from_another_tenant(): void
    {
        Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);
        $otherService = Service::factory()->for($otherTenant)->create();

        $response = $this->withTenant()->postJson('/api/professionals', [
            'name' => 'Carlos',
            'serviceIds' => [$otherService->id],
        ]);

        $response->assertUnprocessable()->assertJsonValidationErrors(['serviceIds']);
    }

    public function test_syncs_services_without_duplicate_pivot_records(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $professional = Professional::factory()->for($tenant)->create();
        $service = Service::factory()->for($tenant)->create();

        $response = $this->withTenant()->putJson("/api/professionals/{$professional->id}/services", [
            'serviceIds' => [$service->id, $service->id],
        ]);

        $response->assertUnprocessable()->assertJsonValidationErrors(['serviceIds.0']);

        $this->withTenant()->putJson("/api/professionals/{$professional->id}/services", [
            'serviceIds' => [$service->id],
        ])->assertOk();

        $this->assertDatabaseCount('professional_services', 1);
    }

    public function test_does_not_access_professional_from_another_tenant(): void
    {
        Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $otherTenant = Tenant::factory()->create(['slug' => 'outra-barbearia']);
        $professional = Professional::factory()->for($otherTenant)->create();

        $response = $this->withTenant()->getJson("/api/professionals/{$professional->id}");

        $response->assertNotFound();
    }

    public function test_filters_and_paginates_professionals(): void
    {
        $tenant = Tenant::factory()->create(['slug' => 'barbearia-demo']);
        $service = Service::factory()->for($tenant)->create(['name' => 'Corte masculino']);
        $professional = Professional::factory()->for($tenant)->create(['name' => 'Carlos', 'active' => true]);
        $professional->services()->sync([$service->id]);
        Professional::factory()->for($tenant)->create(['name' => 'Joao', 'active' => false]);

        $response = $this->withTenant()->getJson("/api/professionals?search=Car&active=1&service_id={$service->id}&per_page=1");

        $response->assertOk()
            ->assertJsonPath('data.0.name', 'Carlos')
            ->assertJsonPath('meta.per_page', 1)
            ->assertJsonMissing(['name' => 'Joao']);
    }

    private function withTenant(): self
    {
        return $this->withHeader('X-Tenant-Slug', 'barbearia-demo');
    }
}
