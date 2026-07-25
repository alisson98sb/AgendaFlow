<?php

namespace App\Http\Middleware;

use App\Models\Tenant;
use App\Tenancy\TenantContext;
use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class ResolveDevelopmentTenant
{
    public function __construct(private readonly TenantContext $tenantContext) {}

    /**
     * @param  Closure(Request): Response  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $slug = $request->header('X-Tenant-Slug');

        if (! $slug && app()->environment(['local', 'testing'])) {
            $slug = config('app.development_tenant_slug');
        }

        if (! $slug) {
            return $this->error(
                'Tenant context could not be resolved.',
                'TENANT_CONTEXT_MISSING',
                Response::HTTP_BAD_REQUEST
            );
        }

        $tenant = Tenant::query()->where('slug', $slug)->first();

        if (! $tenant) {
            return $this->error(
                'Tenant context could not be resolved.',
                'TENANT_CONTEXT_MISSING',
                Response::HTTP_BAD_REQUEST
            );
        }

        if (! $tenant->active) {
            return $this->error('Tenant is inactive.', 'TENANT_INACTIVE', Response::HTTP_FORBIDDEN);
        }

        $this->tenantContext->set($tenant);

        return $next($request);
    }

    private function error(string $message, string $code, int $status): JsonResponse
    {
        return response()->json([
            'message' => $message,
            'code' => $code,
        ], $status);
    }
}
