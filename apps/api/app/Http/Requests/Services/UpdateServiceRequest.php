<?php

namespace App\Http\Requests\Services;

use App\Tenancy\TenantContext;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateServiceRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    /**
     * @return array<string, mixed>
     */
    public function rules(TenantContext $tenantContext): array
    {
        $serviceId = (int) $this->route('service');

        return [
            'name' => [
                'sometimes',
                'required',
                'string',
                'min:2',
                'max:120',
                Rule::unique('services', 'name')
                    ->where('tenant_id', $tenantContext->id())
                    ->ignore($serviceId),
            ],
            'description' => ['nullable', 'string', 'max:2000'],
            'durationMinutes' => ['sometimes', 'required', 'integer', 'min:5', 'max:720'],
            'price' => ['nullable', 'numeric', 'min:0', 'max:999999.99', 'decimal:0,2'],
            'active' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function payload(): array
    {
        $payload = [];

        if ($this->has('name')) {
            $payload['name'] = $this->string('name')->toString();
        }

        if ($this->has('description')) {
            $payload['description'] = $this->input('description');
        }

        if ($this->has('durationMinutes')) {
            $payload['duration_minutes'] = $this->integer('durationMinutes');
        }

        if ($this->has('price')) {
            $payload['price'] = $this->input('price');
        }

        if ($this->has('active')) {
            $payload['active'] = $this->boolean('active');
        }

        return $payload;
    }
}
