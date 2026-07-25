<?php

namespace App\Http\Requests\Professionals;

use Illuminate\Foundation\Http\FormRequest;

class SyncProfessionalServicesRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, list<string>>
     */
    public function rules(): array
    {
        return [
            'serviceIds' => ['present', 'array'],
            'serviceIds.*' => ['integer', 'distinct'],
        ];
    }
}
