import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Button } from '../../../components/Button'
import { EmptyState } from '../../../components/EmptyState'
import { Input } from '../../../components/Field'
import { StatusBadge } from '../../../components/StatusBadge'
import { ApiError } from '../../../lib/api'
import {
  changeProfessionalStatus,
  createProfessional,
  listProfessionals,
  updateProfessional,
  type ProfessionalFilters,
} from '../api/professionalsApi'
import { ProfessionalForm } from '../components/ProfessionalForm'
import type {
  Professional,
  ProfessionalPayload,
} from '../types/professional'
import { listServices } from '../../services/api/servicesApi'

export function ProfessionalsPage() {
  const queryClient = useQueryClient()
  const [filters, setFilters] = useState<ProfessionalFilters>({
    page: 1,
    perPage: 10,
    search: '',
    active: 'all',
  })
  const [editingProfessional, setEditingProfessional] =
    useState<Professional | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [success, setSuccess] = useState('')

  const professionalsQuery = useQuery({
    queryKey: ['professionals', filters],
    queryFn: () => listProfessionals(filters),
  })

  const servicesQuery = useQuery({
    queryKey: ['services', { page: 1, perPage: 50, search: '', active: '1' }],
    queryFn: () =>
      listServices({ page: 1, perPage: 50, search: '', active: '1' }),
  })

  const saveMutation = useMutation({
    mutationFn: (payload: ProfessionalPayload) =>
      editingProfessional
        ? updateProfessional(editingProfessional.id, payload)
        : createProfessional(payload),
    onSuccess: async () => {
      setSuccess(
        editingProfessional
          ? 'Profissional atualizado.'
          : 'Profissional cadastrado.',
      )
      setIsFormOpen(false)
      setEditingProfessional(null)
      await queryClient.invalidateQueries({ queryKey: ['professionals'] })
    },
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, active }: { id: number; active: boolean }) =>
      changeProfessionalStatus(id, active),
    onSuccess: async () => {
      setSuccess('Status do profissional atualizado.')
      await queryClient.invalidateQueries({ queryKey: ['professionals'] })
    },
  })

  const mutationError =
    saveMutation.error instanceof ApiError ? saveMutation.error : null

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-zinc-500">
            Equipe
          </p>
          <h2 className="mt-2 text-3xl font-semibold tracking-normal">
            Profissionais
          </h2>
        </div>
        <Button
          onClick={() => {
            setEditingProfessional(null)
            setIsFormOpen(true)
            saveMutation.reset()
          }}
        >
          Novo profissional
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
          <ProfessionalForm
            error={mutationError}
            isSubmitting={saveMutation.isPending}
            professional={editingProfessional}
            services={servicesQuery.data?.data ?? []}
            onCancel={() => {
              setIsFormOpen(false)
              setEditingProfessional(null)
              saveMutation.reset()
            }}
            onSubmit={(payload) => saveMutation.mutate(payload)}
          />
        </div>
      ) : null}

      <div className="mt-6">
        {professionalsQuery.isLoading ? (
          <p className="text-sm text-zinc-500">Carregando profissionais...</p>
        ) : null}

        {professionalsQuery.isError ? (
          <EmptyState message="Nao foi possivel carregar os profissionais." />
        ) : null}

        {professionalsQuery.data &&
        professionalsQuery.data.data.length === 0 ? (
          <EmptyState message="Nenhum profissional encontrado." />
        ) : null}

        {professionalsQuery.data && professionalsQuery.data.data.length > 0 ? (
          <div className="overflow-hidden rounded-md border border-zinc-200 bg-white">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-zinc-100 text-zinc-600">
                <tr>
                  <th className="px-4 py-3 font-semibold">Nome</th>
                  <th className="px-4 py-3 font-semibold">Servicos</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Acoes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {professionalsQuery.data.data.map((professional) => (
                  <tr key={professional.id}>
                    <td className="px-4 py-3">
                      <p className="font-medium text-zinc-950">
                        {professional.name}
                      </p>
                      {professional.description ? (
                        <p className="text-zinc-500">
                          {professional.description}
                        </p>
                      ) : null}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-1">
                        {professional.services.length > 0
                          ? professional.services.map((service) => (
                              <span
                                className="rounded-full bg-zinc-100 px-2 py-1 text-xs text-zinc-700"
                                key={service.id}
                              >
                                {service.name}
                              </span>
                            ))
                          : '-'}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge active={professional.active} />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Button
                          variant="secondary"
                          onClick={() => {
                            setEditingProfessional(professional)
                            setIsFormOpen(true)
                            saveMutation.reset()
                          }}
                        >
                          Editar
                        </Button>
                        <Button
                          disabled={statusMutation.isPending}
                          variant={professional.active ? 'danger' : 'secondary'}
                          onClick={() =>
                            statusMutation.mutate({
                              id: professional.id,
                              active: !professional.active,
                            })
                          }
                        >
                          {professional.active ? 'Desativar' : 'Ativar'}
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

      {professionalsQuery.data ? (
        <div className="mt-4 flex items-center justify-between text-sm text-zinc-600">
          <span>
            Pagina {professionalsQuery.data.meta.current_page} de{' '}
            {professionalsQuery.data.meta.last_page}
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
              disabled={filters.page >= professionalsQuery.data.meta.last_page}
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
