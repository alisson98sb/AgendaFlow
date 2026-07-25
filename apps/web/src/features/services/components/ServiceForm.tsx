import { useEffect, useState } from 'react'
import { Button } from '../../../components/Button'
import { Field, Input, Textarea } from '../../../components/Field'
import type { ApiError } from '../../../lib/api'
import type { Service, ServicePayload } from '../types/service'

type ServiceFormProps = {
  service?: Service | null
  error?: ApiError | null
  isSubmitting: boolean
  onCancel: () => void
  onSubmit: (payload: ServicePayload) => void
}

export function ServiceForm({
  service,
  error,
  isSubmitting,
  onCancel,
  onSubmit,
}: ServiceFormProps) {
  const [form, setForm] = useState<ServicePayload>({
    name: '',
    description: '',
    durationMinutes: 30,
    price: '',
    active: true,
  })

  useEffect(() => {
    setForm({
      name: service?.name ?? '',
      description: service?.description ?? '',
      durationMinutes: service?.durationMinutes ?? 30,
      price: service?.price ?? '',
      active: service?.active ?? true,
    })
  }, [service])

  return (
    <form
      className="rounded-md border border-zinc-200 bg-white p-5 shadow-sm"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit({
          ...form,
          description: form.description || null,
          price: form.price || null,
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

        <Field
          error={error?.errors?.durationMinutes?.[0]}
          label="Duracao em minutos"
        >
          <Input
            required
            min={5}
            max={720}
            type="number"
            value={form.durationMinutes}
            onChange={(event) =>
              setForm((current) => ({
                ...current,
                durationMinutes: Number(event.target.value),
              }))
            }
          />
        </Field>

        <Field error={error?.errors?.price?.[0]} label="Preco">
          <Input
            inputMode="decimal"
            placeholder="45.00"
            value={form.price ?? ''}
            onChange={(event) =>
              setForm((current) => ({ ...current, price: event.target.value }))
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

      {error && !error.errors ? (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
          {error.message}
        </p>
      ) : null}

      <div className="mt-5 flex flex-wrap gap-2">
        <Button disabled={isSubmitting} type="submit">
          {isSubmitting ? 'Salvando...' : service ? 'Salvar' : 'Cadastrar'}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancelar
        </Button>
      </div>
    </form>
  )
}
