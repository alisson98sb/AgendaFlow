import { Router } from 'express'
import { checkApiHealth } from '../clients/apiClient.js'
import type { GatewayEnv } from '../config/env.js'

export function createHealthRoutes(config: GatewayEnv): Router {
  const router = Router()

  router.get('/health', (_request, response) => {
    response.json({
      status: 'ok',
      service: 'whatsapp-gateway',
    })
  })

  router.get('/health/api', async (_request, response) => {
    const apiStatus = await checkApiHealth(config)

    response.status(apiStatus === 'ok' ? 200 : 503).json({
      status: apiStatus === 'ok' ? 'ok' : 'degraded',
      service: 'whatsapp-gateway',
      dependencies: {
        api: apiStatus,
      },
    })
  })

  return router
}
