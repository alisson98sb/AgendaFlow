<?php

namespace App\Policies;

use App\Models\Professional;
use App\Tenancy\TenantContext;

class ProfessionalPolicy
{
    public function belongsToCurrentTenant(Professional $professional, TenantContext $tenantContext): bool
    {
        return (int) $professional->tenant_id === $tenantContext->id();
    }
}
