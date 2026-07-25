<?php

namespace App\Actions\Services;

use App\Models\Service;

class ChangeServiceStatus
{
    public function handle(Service $service, bool $active): Service
    {
        $service->forceFill(['active' => $active])->save();

        return $service->refresh();
    }
}
