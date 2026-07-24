import type { GatewayEnv } from '../config/env.js'

export async function checkApiHealth(config: GatewayEnv): Promise<'ok' | 'unavailable'> {
  try {
    const response = await fetch(`${config.apiInternalUrl}/api/health`, {
      headers: {
        Accept: 'application/json',
      },
    })

    if (!response.ok) {
      return 'unavailable'
    }

    const payload = (await response.json()) as { status?: string; service?: string }

    return payload.status === 'ok' && payload.service === 'api'
      ? 'ok'
      : 'unavailable'
  } catch {
    return 'unavailable'
  }
}
