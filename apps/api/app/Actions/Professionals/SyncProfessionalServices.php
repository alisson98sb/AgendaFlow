<?php

namespace App\Actions\Professionals;

use App\Models\Professional;
use App\Models\Service;
use App\Tenancy\TenantContext;
use Illuminate\Validation\ValidationException;

class SyncProfessionalServices
{
    public function __construct(private readonly TenantContext $tenantContext) {}

    /**
     * @param  array<int,int>  $serviceIds
     */
    public function handle(Professional $professional, array $serviceIds): void
    {
        $uniqueServiceIds = array_values(array_unique($serviceIds));

        $validCount = Service::query()
            ->where('tenant_id', $this->tenantContext->id())
            ->whereIn('id', $uniqueServiceIds)
            ->count();

        if ($validCount !== count($uniqueServiceIds)) {
            throw ValidationException::withMessages([
                'serviceIds' => ['One or more services do not belong to the current tenant.'],
            ]);
        }

        $professional->services()->sync($uniqueServiceIds);
    }
}
