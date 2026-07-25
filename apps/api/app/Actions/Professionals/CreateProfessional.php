<?php

namespace App\Actions\Professionals;

use App\Models\Professional;
use App\Tenancy\TenantContext;
use Illuminate\Support\Facades\DB;

class CreateProfessional
{
    public function __construct(
        private readonly TenantContext $tenantContext,
        private readonly SyncProfessionalServices $syncProfessionalServices
    ) {}

    /**
     * @param  array{name:string,description?:string|null,active?:bool,service_ids?:array<int,int>}  $data
     */
    public function handle(array $data): Professional
    {
        return DB::transaction(function () use ($data): Professional {
            $professional = Professional::query()->create([
                'tenant_id' => $this->tenantContext->id(),
                'name' => $data['name'],
                'description' => $data['description'] ?? null,
                'active' => $data['active'] ?? true,
            ]);

            $this->syncProfessionalServices->handle($professional, $data['service_ids'] ?? []);

            return $professional->load('services')->refresh();
        });
    }
}
