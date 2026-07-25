<?php

namespace App\Http\Requests\Professionals;

use Illuminate\Foundation\Http\FormRequest;

class UpdateProfessionalRequest extends FormRequest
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
            'name' => ['sometimes', 'required', 'string', 'min:2', 'max:120'],
            'description' => ['nullable', 'string', 'max:2000'],
            'active' => ['sometimes', 'boolean'],
            'serviceIds' => ['sometimes', 'array'],
            'serviceIds.*' => ['integer', 'distinct'],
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

        if ($this->has('active')) {
            $payload['active'] = $this->boolean('active');
        }

        if ($this->has('serviceIds')) {
            $payload['service_ids'] = $this->input('serviceIds', []);
        }

        return $payload;
    }
}
