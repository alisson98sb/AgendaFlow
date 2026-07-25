import {
  apiRequest,
  type ApiResource,
  type PaginatedResponse,
} from '../../../lib/api'
import type { Service, ServicePayload } from '../types/service'

export type ServiceFilters = {
  page: number
  perPage: number
  search: string
  active: string
}

function serviceQuery(filters: ServiceFilters) {
  const params = new URLSearchParams({
    page: String(filters.page),
    per_page: String(filters.perPage),
  })

  if (filters.search) params.set('search', filters.search)
  if (filters.active !== 'all') params.set('active', filters.active)

  return params.toString()
}

export function listServices(filters: ServiceFilters) {
  return apiRequest<PaginatedResponse<Service>>(
    `/api/services?${serviceQuery(filters)}`,
  )
}

export function createService(payload: ServicePayload) {
  return apiRequest<ApiResource<Service>>('/api/services', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export function updateService(id: number, payload: ServicePayload) {
  return apiRequest<ApiResource<Service>>(`/api/services/${id}`, {
    method: 'PATCH',
    body: JSON.stringify(payload),
  })
}

export function changeServiceStatus(id: number, active: boolean) {
  return apiRequest<ApiResource<Service>>(`/api/services/${id}/status`, {
    method: 'PATCH',
    body: JSON.stringify({ active }),
  })
}
