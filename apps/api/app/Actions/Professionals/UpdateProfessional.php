<?php

namespace App\Actions\Professionals;

use App\Models\Professional;
use Illuminate\Support\Facades\DB;

class UpdateProfessional
{
    public function __construct(private readonly SyncProfessionalServices $syncProfessionalServices) {}

    /**
     * @param  array{name?:string,description?:string|null,active?:bool,service_ids?:array<int,int>}  $data
     */
    public function handle(Professional $professional, array $data): Professional
    {
        return DB::transaction(function () use ($professional, $data): Professional {
            $professional->fill($data);
            $professional->save();

            if (array_key_exists('service_ids', $data)) {
                $this->syncProfessionalServices->handle($professional, $data['service_ids']);
            }

            return $professional->load('services')->refresh();
        });
    }
}
