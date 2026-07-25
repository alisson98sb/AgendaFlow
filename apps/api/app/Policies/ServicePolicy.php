<?php

namespace App\Policies;

use App\Models\Service;
use App\Tenancy\TenantContext;

class ServicePolicy
{
    public function belongsToCurrentTenant(Service $service, TenantContext $tenantContext): bool
    {
        return (int) $service->tenant_id === $tenantContext->id();
    }
}
