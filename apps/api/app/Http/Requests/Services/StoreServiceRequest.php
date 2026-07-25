<?php

namespace App\Http\Requests\Services;

use App\Tenancy\TenantContext;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreServiceRequest extends FormRequest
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
        return [
            'name' => [
                'required',
                'string',
                'min:2',
                'max:120',
                Rule::unique('services', 'name')->where('tenant_id', $tenantContext->id()),
            ],
            'description' => ['nullable', 'string', 'max:2000'],
            'durationMinutes' => ['required', 'integer', 'min:5', 'max:720'],
            'price' => ['nullable', 'numeric', 'min:0', 'max:999999.99', 'decimal:0,2'],
            'active' => ['sometimes', 'boolean'],
        ];
    }

    /**
     * @return array<string, mixed>
     */
    public function payload(): array
    {
        return [
            'name' => $this->string('name')->toString(),
            'description' => $this->input('description'),
            'duration_minutes' => $this->integer('durationMinutes'),
            'price' => $this->input('price'),
            'active' => $this->boolean('active', true),
        ];
    }
}
