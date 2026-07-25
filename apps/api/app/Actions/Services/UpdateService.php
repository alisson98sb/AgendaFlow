<?php

namespace App\Actions\Services;

use App\Models\Service;

class UpdateService
{
    /**
     * @param  array{name?:string,description?:string|null,duration_minutes?:int,price?:string|null,active?:bool}  $data
     */
    public function handle(Service $service, array $data): Service
    {
        $service->fill($data);
        $service->save();

        return $service->refresh();
    }
}
