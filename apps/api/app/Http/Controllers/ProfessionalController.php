<?php

namespace App\Http\Controllers;

use App\Actions\Professionals\ChangeProfessionalStatus;
use App\Actions\Professionals\CreateProfessional;
use App\Actions\Professionals\SyncProfessionalServices;
use App\Actions\Professionals\UpdateProfessional;
use App\Http\Requests\Professionals\ChangeProfessionalStatusRequest;
use App\Http\Requests\Professionals\StoreProfessionalRequest;
use App\Http\Requests\Professionals\SyncProfessionalServicesRequest;
use App\Http\Requests\Professionals\UpdateProfessionalRequest;
use App\Http\Resources\ProfessionalResource;
use App\Models\Professional;
use App\Policies\ProfessionalPolicy;
use App\Tenancy\TenantContext;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\AnonymousResourceCollection;
use Illuminate\Support\Facades\DB;

class ProfessionalController extends Controller
{
    public function __construct(
        private readonly TenantContext $tenantContext,
        private readonly ProfessionalPolicy $professionalPolicy
    ) {}

    public function index(Request $request): AnonymousResourceCollection
    {
        $perPage = min(max((int) $request->integer('per_page', 10), 1), 50);

        $professionals = Professional::query()
            ->with('services')
            ->where('tenant_id', $this->tenantContext->id())
            ->when($request->filled('search'), fn ($query) => $query->where('name', 'ilike', '%'.$request->string('search')->toString().'%'))
            ->when($request->filled('active'), fn ($query) => $query->where('active', $request->boolean('active')))
            ->when($request->filled('service_id'), function ($query) use ($request) {
                $query->whereHas('services', fn ($serviceQuery) => $serviceQuery->whereKey($request->integer('service_id')));
            })
            ->orderBy('name')
            ->paginate($perPage);

        return ProfessionalResource::collection($professionals);
    }

    public function store(
        StoreProfessionalRequest $request,
        CreateProfessional $createProfessional
    ): ProfessionalResource {
        return ProfessionalResource::make($createProfessional->handle($request->payload()));
    }

    public function show(int $professional): ProfessionalResource
    {
        return ProfessionalResource::make($this->findTenantProfessional($professional)->load('services'));
    }

    public function update(
        int $professional,
        UpdateProfessionalRequest $request,
        UpdateProfessional $updateProfessional
    ): ProfessionalResource {
        return ProfessionalResource::make(
            $updateProfessional->handle($this->findTenantProfessional($professional), $request->payload())
        );
    }

    public function status(
        int $professional,
        ChangeProfessionalStatusRequest $request,
        ChangeProfessionalStatus $changeProfessionalStatus
    ): ProfessionalResource {
        return ProfessionalResource::make(
            $changeProfessionalStatus->handle($this->findTenantProfessional($professional), $request->boolean('active'))
        );
    }

    public function services(
        int $professional,
        SyncProfessionalServicesRequest $request,
        SyncProfessionalServices $syncProfessionalServices
    ): ProfessionalResource {
        $professionalModel = $this->findTenantProfessional($professional);

        DB::transaction(function () use ($professionalModel, $request, $syncProfessionalServices): void {
            $syncProfessionalServices->handle($professionalModel, $request->input('serviceIds', []));
        });

        return ProfessionalResource::make($professionalModel->refresh()->load('services'));
    }

    private function findTenantProfessional(int $professional): Professional
    {
        $professionalModel = Professional::query()
            ->where('tenant_id', $this->tenantContext->id())
            ->whereKey($professional)
            ->firstOrFail();

        abort_unless($this->professionalPolicy->belongsToCurrentTenant($professionalModel, $this->tenantContext), 404);

        return $professionalModel;
    }
}
