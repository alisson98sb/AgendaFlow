import {
  apiRequest,
  type ApiResource,
  type PaginatedResponse,
} from '../../../lib/api'
import type { Professional, ProfessionalPayload } from '../types/professional'

export type ProfessionalFilters = {
  page: number
  perPage: number
  search: string
  active: string
}

function professionalQuery(filters: ProfessionalFilters) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(filters.perPage),
  })

  if (filters.search) params.set('search', filters.search)
  if (filters.active !== 'all') params.set('active', filters.active)

  return params.toString()
}

export function listProfessionals(filters: ProfessionalFilters) {
  return apiRequest<PaginatedResponse<Professional>>(
    `/api/professionals?${professionalQuery(filters)}`,
  )
}

export function createProfessional(payload: ProfessionalPayload) {
  return apiRequest<ApiResource<Professional>>('/api/professionals', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateProfessional(id: number, payload: ProfessionalPayload) {
  return apiRequest<ApiResource<Professional>>(`/api/professionals/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function changeProfessionalStatus(id: number, active: boolean) {
  return apiRequest<ApiResource<Professional>>(
    `/api/professionals/${id}/status`,
    {
      method: 'PATCH',
      body: JSON.stringify({ active }),
    },
  )
}
