<?php

namespace App\Actions\Services;

use App\Models\Service;
use App\Tenancy\TenantContext;

class CreateService
{
    public function __construct(private readonly TenantContext $tenantContext) {}

    /**
     * @param  array{name:string,description?:string|null,duration_minutes:int,price?:string|null,active?:bool}  $data
     */
    public function handle(array $data): Service
    {
        return Service::query()->create([
            'tenant_id' => $this->tenantContext->id(),
            'name' => $data['name'],
            'description' => $data['description'] ?? null,
            'duration_minutes' => $data['duration_minutes'],
            'price' => $data['price'] ?? null,
            'active' => $data['active'] ?? true,
        ]);
    }
}
