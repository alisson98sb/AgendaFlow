import type { Service } from '../../services/types/service'

export type Professional = {
  id: number
  name: string
  description: string | null
  active: boolean
  services: Pick<Service, 'id' | 'name' | 'durationMinutes' | 'price'>[]
  createdAt: string
  updatedAt: string
}

export type ProfessionalPayload = {
  name: string
  description: string | null
  active: boolean
  serviceIds: number[]
}
