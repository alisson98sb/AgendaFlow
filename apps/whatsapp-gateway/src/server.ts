import { createServer } from 'node:http'
import { createApp } from './app.js'
import { loadEnv } from './config/env.js'
import { logger } from './logger/logger.js'

const config = loadEnv()
const server = createServer(createApp(config))

server.listen(config.port, '0.0.0.0', () => {
  logger.info(
    {
      port: config.port,
      apiInternalUrl: config.apiInternalUrl,
      whatsappAuthDir: config.whatsappAuthDir,
    },
    'whatsapp gateway started',
  )
})

function shutdown(signal: NodeJS.Signals) {
  logger.info({ signal }, 'shutting down whatsapp gateway')
  server.close(() => {
    process.exit(0)
  })
}

process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
