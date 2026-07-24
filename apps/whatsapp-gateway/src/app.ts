import express from 'express'
import type { GatewayEnv } from './config/env.js'
import { createHealthRoutes } from './routes/healthRoutes.js'
import { logger } from './logger/logger.js'

export function createApp(config: GatewayEnv) {
  const app = express()

  app.disable('x-powered-by')
  app.use(express.json())
  app.use((request, response, next) => {
    response.on('finish', () => {
      logger.info(
        {
          method: request.method,
          path: request.path,
          statusCode: response.statusCode,
        },
        'request completed',
      )
    })
    next()
  })

  app.use(createHealthRoutes(config))

  return app
}
