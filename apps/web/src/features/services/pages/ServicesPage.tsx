import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Button } from '../../../components/Button'
import { EmptyState } from '../../../components/EmptyState'
import { Input } from '../../../components/Field'
import { StatusBadge } from '../../../components/StatusBadge'
import { ApiError } from '../../../lib/api'
import {
  changeServiceStatus,
  createService,
  listServices,
  updateService,
  type ServiceFilters,
} from '../api/servicesApi'
import { ServiceForm } from '../components/ServiceForm'
import type { Service, ServicePayload } from '../types/service'

export function ServicesPage() {
  const queryClient = useQueryClient()
  const [filters, setFilters] = useState<ServiceFilters>({
    page: 1,
    perPage: 10,
    search: '',
    active: 'all',
  })
  const [editingService, setEditingService] = useState<Service | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [success, setSuccess] = useState('')

  const servicesQuery = useQuery({
    queryKey: ['services', filters],
    queryFn: () => listServices(filters),
  })

  const saveMutation = useMutation({
    mutationFn: (payload: ServicePayload) =>
      editingService
        ? updateService(editingService.id, payload)
        : createService(payload),
    onSuccess: async () => {
      setSuccess(editingService ? 'Servico atualizado.' : 'Servico cadastrado.')
      setIsFormOpen(false)
      setEditingService(null)
      await queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, active }: { id: number; active: boolean }) =>
      changeServiceStatus(id, active),
    onSuccess: async () => {
      setSuccess('Status do servico atualizado.')
      await queryClient.invalidateQueries({ queryKey: ['services'] })
    },
  })

  const mutationError =
    saveMutation.error instanceof ApiError ? saveMutation.error : null

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-zinc-500">
            Catalogo
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal">
            Servicos
          </h2>
        </div>
        <Button
          onClick={() => {
            setEditingService(null)
            setIsFormOpen(true)
            saveMutation.reset()
          }}
        >
          Novo servico
        </Button>
      </div>

      <div className="mt-6 grid gap-3 md:grid-cols-[1fr_180px]">
        <Input
          placeholder="Buscar por nome"
          value={filters.search}
          onChange={(event) =>
            setFilters((current) => ({
              ...current,
              page: 1,
              search: event.target.value,
            }))
          }
        />
        <select
          className="rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
          value={filters.active}
          onChange={(event) =>
            setFilters((current) => ({
              ...current,
              page: 1,
              active: event.target.value,
            }))
          }
        >
          <option value="all">Todos</option>
          <option value="1">Ativos</option>
          <option value="0">Inativos</option>
        </select>
      </div>

      {success ? (
        <p className="mt-4 rounded-md bg-emerald-50 px-3 py-2 text-sm text-emerald-700">
          {success}
        </p>
      ) : null}

      {isFormOpen ? (
        <div className="mt-6">
          <ServiceForm
            error={mutationError}
            isSubmitting={saveMutation.isPending}
            service={editingService}
            onCancel={() => {
              setIsFormOpen(false)
              setEditingService(null)
              saveMutation.reset()
            }}
            onSubmit={(payload) => saveMutation.mutate(payload)}
          />
        </div>
      ) : null}

      <div className="mt-6">
        {servicesQuery.isLoading ? (
          <p className="text-sm text-zinc-500">Carregando servicos...</p>
        ) : null}

        {servicesQuery.isError ? (
          <EmptyState message="Nao foi possivel carregar os servicos." />
        ) : null}

        {servicesQuery.data && servicesQuery.data.data.length === 0 ? (
          <EmptyState message="Nenhum servico encontrado." />
        ) : null}

        {servicesQuery.data && servicesQuery.data.data.length > 0 ? (
          <div className="overflow-hidden rounded-md border border-zinc-200 bg-white">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-zinc-100 text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Nome</th>
                  <th className="px-4 py-3 font-semibold">Duracao</th>
                  <th className="px-4 py-3 font-semibold">Preco</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Acoes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {servicesQuery.data.data.map((service) => (
                  <tr key={service.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-950">{service.name}</p>
                      {service.description ? (
                        <p className="text-zinc-500">{service.description}</p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">{service.durationMinutes} min</td>
                    <td className="px-4 py-3">
                      {service.price ? `R$ ${service.price}` : '-'}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge active={service.active} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="secondary"
                          onClick={() => {
                            setEditingService(service)
                            setIsFormOpen(true)
                            saveMutation.reset()
                          }}
                        >
                          Editar
                        </Button>
                        <Button
                          disabled={statusMutation.isPending}
                          variant={service.active ? 'danger' : 'secondary'}
                          onClick={() =>
                            statusMutation.mutate({
                              id: service.id,
                              active: !service.active,
                            })
                          }
                        >
                          {service.active ? 'Desativar' : 'Ativar'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      {servicesQuery.data ? (
        <div className="mt-4 flex items-center justify-between text-sm text-zinc-600">
          <span>
            Pagina {servicesQuery.data.meta.current_page} de{' '}
            {servicesQuery.data.meta.last_page}
          </span>
          <div className="flex gap-2">
            <Button
              disabled={filters.page <= 1}
              variant="secondary"
              onClick={() =>
                setFilters((current) => ({
                  ...current,
                  page: Math.max(1, current.page - 1),
                }))
              }
            >
              Anterior
            </Button>
            <Button
              disabled={filters.page >= servicesQuery.data.meta.last_page}
              variant="secondary"
              onClick={() =>
                setFilters((current) => ({ ...current, page: current.page + 1 }))
              }
            >
              Proxima
            </Button>
          </div>
        </div>
      ) : null}
    </section>
  )
}
