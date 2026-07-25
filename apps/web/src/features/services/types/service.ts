export type Service = {
  id: number
  name: string
  description: string | null
  durationMinutes: number
  price: string | null
  active: boolean
  createdAt: string
  updatedAt: string
}

export type ServicePayload = {
  name: string
  description: string | null
  durationMinutes: number
  price: string | null
  active: boolean
}
