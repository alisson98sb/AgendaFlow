<?php

namespace App\Tenancy;

use App\Models\Tenant;
use RuntimeException;

class TenantContext
{
    private ?Tenant $tenant = null;

    public function set(Tenant $tenant): void
    {
        $this->tenant = $tenant;
    }

    public function current(): Tenant
    {
        if (! $this->tenant instanceof Tenant) {
            throw new RuntimeException('Tenant context could not be resolved.');
        }

        return $this->tenant;
    }

    public function id(): int
    {
        return (int) $this->current()->getKey();
    }
}
