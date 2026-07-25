<?php

namespace App\Http\Controllers;

use App\Actions\Services\ChangeServiceStatus;
use App\Actions\Services\CreateService;
use App\Actions\Services\UpdateService;
use App\Http\Requests\Services\ChangeServiceStatusRequest;
use App\Http\Requests\Services\StoreServiceRequest;
use App\Http\Requests\Services\UpdateServiceRequest;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use App\Policies\ServicePolicy;
use App\Tenancy\TenantContext;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;

class ServiceController extends Controller
{
    public function __construct(
        private readonly TenantContext $tenantContext,
        private readonly ServicePolicy $servicePolicy
    ) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min(max((int) $request->integer('per_page', 10), 1), 50);

        $services = Service::query()
            ->where('tenant_id', $this->tenantContext->id())
            ->when($request->filled('search'), fn ($query) => $query->where('name', 'ilike', '%'.$request->string('search')->toString().'%'))
            ->when($request->filled('active'), fn ($query) => $query->where('active', $request->boolean('active')))
            ->orderBy('name')
            ->paginate($perPage);

        return ServiceResource::collection($services);
    }

    public function store(StoreServiceRequest $request, CreateService $createService): ServiceResource
    {
        return ServiceResource::make($createService->handle($request->payload()));
    }

    public function show(int $service): ServiceResource
    {
        return ServiceResource::make($this->findTenantService($service));
    }

    public function update(int $service, UpdateServiceRequest $request, UpdateService $updateService): ServiceResource
    {
        return ServiceResource::make($updateService->handle($this->findTenantService($service), $request->payload()));
    }

    public function status(
        int $service,
        ChangeServiceStatusRequest $request,
        ChangeServiceStatus $changeServiceStatus
    ): ServiceResource {
        return ServiceResource::make(
            $changeServiceStatus->handle($this->findTenantService($service), $request->boolean('active'))
        );
    }

    private function findTenantService(int $service): Service
    {
        $serviceModel = Service::query()
            ->where('tenant_id', $this->tenantContext->id())
            ->whereKey($service)
            ->firstOrFail();

        abort_unless($this->servicePolicy->belongsToCurrentTenant($serviceModel, $this->tenantContext), 404);

        return $serviceModel;
    }
}
