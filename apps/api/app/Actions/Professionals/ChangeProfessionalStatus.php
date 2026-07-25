<?php

namespace App\Actions\Professionals;

use App\Models\Professional;

class ChangeProfessionalStatus
{
    public function handle(Professional $professional, bool $active): Professional
    {
        $professional->forceFill(['active' => $active])->save();

        return $professional->refresh()->load('services');
    }
}
