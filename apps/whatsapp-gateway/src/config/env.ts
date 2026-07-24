export type GatewayEnv = {
  port: number
  apiInternalUrl: string
  whatsappAuthDir: string
  whatsappApiInternalToken: string
}

export function loadEnv(env = process.env): GatewayEnv {
  const port = Number(env.WHATSAPP_GATEWAY_PORT ?? 3001)
  const apiInternalUrl = env.API_INTERNAL_URL ?? 'http://api'
  const whatsappAuthDir = env.WHATSAPP_AUTH_DIR ?? '/app/auth'
  const whatsappApiInternalToken = env.WHATSAPP_API_INTERNAL_TOKEN

  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('WHATSAPP_GATEWAY_PORT must be a valid TCP port')
  }

  if (!apiInternalUrl.startsWith('http://') && !apiInternalUrl.startsWith('https://')) {
    throw new Error('API_INTERNAL_URL must be an HTTP URL')
  }

  if (!whatsappApiInternalToken) {
    throw new Error('WHATSAPP_API_INTERNAL_TOKEN is required')
  }

  return {
    port,
    apiInternalUrl: apiInternalUrl.replace(/\/$/, ''),
    whatsappAuthDir,
    whatsappApiInternalToken,
  }
}
