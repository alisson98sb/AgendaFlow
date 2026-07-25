<?php

namespace Database\Seeders;

use App\Models\Professional;
use App\Models\Service;
use App\Models\Tenant;
use Illuminate\Database\Seeder;

class DemoTenantSeeder extends Seeder
{
    public function run(): void
    {
        $tenant = Tenant::query()->updateOrCreate(
            ['slug' => 'barbearia-demo'],
            [
                'name' => 'Barbearia Demo',
                'timezone' => 'America/Sao_Paulo',
                'active' => true,
            ]
        );

        $services = collect([
            ['name' => 'Corte masculino', 'description' => 'Corte tradicional ou moderno', 'duration_minutes' => 30, 'price' => '45.00'],
            ['name' => 'Barba', 'description' => 'Modelagem e acabamento de barba', 'duration_minutes' => 25, 'price' => '35.00'],
            ['name' => 'Corte e barba', 'description' => 'Combo completo de corte e barba', 'duration_minutes' => 55, 'price' => '75.00'],
        ])->mapWithKeys(function (array $service) use ($tenant): array {
            $model = Service::query()->updateOrCreate(
                ['tenant_id' => $tenant->id, 'name' => $service['name']],
                $service + ['active' => true]
            );

            return [$service['name'] => $model];
        });

        $professionals = collect([
            'Carlos' => ['Corte masculino', 'Barba', 'Corte e barba'],
            'Joao' => ['Corte masculino', 'Barba'],
        ])->mapWithKeys(function (array $serviceNames, string $name) use ($tenant): array {
            $professional = Professional::query()->updateOrCreate(
                ['tenant_id' => $tenant->id, 'name' => $name],
                ['description' => "Profissional da {$tenant->name}", 'active' => true]
            );

            return [$name => ['model' => $professional, 'serviceNames' => $serviceNames]];
        });

        $professionals->each(function (array $professionalData) use ($services): void {
            $serviceIds = collect($professionalData['serviceNames'])
                ->map(fn (string $name): int => (int) $services[$name]->id)
                ->all();

            $professionalData['model']->services()->sync($serviceIds);
        });
    }
}
