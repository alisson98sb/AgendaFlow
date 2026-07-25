import { useEffect, useState } from 'react'
import { Button } from '../../../components/Button'
import { Field, Input, Textarea } from '../../../components/Field'
import type { ApiError } from '../../../lib/api'
import type { Service } from '../../services/types/service'
import type { Professional, ProfessionalPayload } from '../types/professional'

type ProfessionalFormProps = {
  professional?: Professional | null
  services: Service[]
  error?: ApiError | null
  isSubmitting: boolean
  onCancel: () => void
  onSubmit: (payload: ProfessionalPayload) => void
}

export function ProfessionalForm({
  professional,
  services,
  error,
  isSubmitting,
  onCancel,
  onSubmit,
}: ProfessionalFormProps) {
  const [form, setForm] = useState<ProfessionalPayload>({
    name: '',
    description: '',
    active: true,
    serviceIds: [],
  })

  useEffect(() => {
    setForm({
      name: professional?.name ?? '',
      description: professional?.description ?? '',
      active: professional?.active ?? true,
      serviceIds: professional?.services.map((service) => service.id) ?? [],
    })
  }, [professional])

  function toggleService(serviceId: number) {
    setForm((current) => ({
      ...current,
      serviceIds: current.serviceIds.includes(serviceId)
        ? current.serviceIds.filter((id) => id !== serviceId)
        : [...current.serviceIds, serviceId],
    }))
  }

  return (
    <form
      className="rounded-md border border-zinc-200 bg-white p-5 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({
          ...form,
          description: form.description || null,
        })
      }}
    >
      <div className="grid gap-4 md:grid-cols-2">
        <Field error={error?.errors?.name?.[0]} label="Nome">
          <Input
            required
            maxLength={120}
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
        </Field>

        <label className="flex items-center gap-2 pt-7 text-sm font-medium text-zinc-700">
          <input
            checked={form.active}
            type="checkbox"
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                active: event.target.checked,
              }))
            }
          />
          Ativo
        </label>
      </div>

      <div className="mt-4">
        <Field error={error?.errors?.description?.[0]} label="Descricao">
          <Textarea
            value={form.description ?? ''}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                description: event.target.value,
              }))
            }
          />
        </Field>
      </div>

      <fieldset className="mt-4">
        <legend className="text-sm font-medium text-zinc-700">
          Servicos realizados
        </legend>
        <div className="mt-2 grid gap-2 md:grid-cols-2">
          {services.map((service) => (
            <label
              className="flex items-center gap-2 rounded-md border border-zinc-200 px-3 py-2 text-sm"
              key={service.id}
            >
              <input
                checked={form.serviceIds.includes(service.id)}
                type="checkbox"
                onChange={() => toggleService(service.id)}
              />
              {service.name}
            </label>
          ))}
        </div>
      </fieldset>

      {error && !error.errors ? (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error.message}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting
            ? 'Salvando...'
            : professional
              ? 'Salvar'
              : 'Cadastrar'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
