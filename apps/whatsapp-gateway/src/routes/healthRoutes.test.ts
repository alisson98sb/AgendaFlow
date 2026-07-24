import { createServer } from 'node:http'
import { describe, expect, it } from 'vitest'
import { createApp } from '../app.js'
import type { GatewayEnv } from '../config/env.js'

const baseConfig: GatewayEnv = {
  port: 3001,
  apiInternalUrl: 'http://127.0.0.1:1',
  whatsappAuthDir: '/tmp/auth',
  whatsappApiInternalToken: 'test-token',
}

function listen(app = createApp(baseConfig)): Promise<{ url: string; close: () => Promise<void> }> {
  const server = createServer(app)

  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const address = server.address()
      if (!address || typeof address === 'string') {
        throw new Error('Unable to bind test server')
      }

      resolve({
        url: `http://127.0.0.1:${address.port}`,
        close: () =>
          new Promise((closeResolve) => {
            server.close(() => closeResolve())
          }),
      })
    })
  })
}

describe('health routes', () => {
  it('returns gateway health', async () => {
    const server = await listen()
    const response = await fetch(`${server.url}/health`)

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      status: 'ok',
      service: 'whatsapp-gateway',
    })

    await server.close()
  })

  it('returns ok when the API is available', async () => {
    const api = await listen(
      createApp({
        ...baseConfig,
        apiInternalUrl: 'http://127.0.0.1:1',
      }),
    )
    const apiHealthServer = createServer((_request, response) => {
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify({ status: 'ok', service: 'api' }))
    })
    const apiUrl = await new Promise<string>((resolve) => {
      apiHealthServer.listen(0, '127.0.0.1', () => {
        const address = apiHealthServer.address()
        if (!address || typeof address === 'string') {
          throw new Error('Unable to bind API test server')
        }
        resolve(`http://127.0.0.1:${address.port}`)
      })
    })
    await api.close()

    const gateway = await listen(createApp({ ...baseConfig, apiInternalUrl: apiUrl }))
    const response = await fetch(`${gateway.url}/health/api`)

    expect(response.status).toBe(200)
    await expect(response.json()).resolves.toEqual({
      status: 'ok',
      service: 'whatsapp-gateway',
      dependencies: { api: 'ok' },
    })

    await gateway.close()
    await new Promise<void>((resolve) => apiHealthServer.close(() => resolve()))
  })

  it('returns degraded when the API is unavailable', async () => {
    const gateway = await listen()
    const response = await fetch(`${gateway.url}/health/api`)

    expect(response.status).toBe(503)
    await expect(response.json()).resolves.toEqual({
      status: 'degraded',
      service: 'whatsapp-gateway',
      dependencies: { api: 'unavailable' },
    })

    await gateway.close()
  })
})
