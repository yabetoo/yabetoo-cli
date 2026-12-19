import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { loadConfig } from '../config.js'

describe('loadConfig', () => {
  const originalEnv = process.env

  beforeEach(() => {
    process.env = { ...originalEnv }
    delete process.env.YABETOO_API_KEY
    delete process.env.YABETOO_SECRET_KEY
    delete process.env.YABETOO_WEBHOOK_SERVICE_URL
    delete process.env.YABETOO_SSO_URL
    delete process.env.YABETOO_CLI_OAUTH_CLIENT_ID
    delete process.env.YABETOO_ACCOUNT_ID
  })

  afterEach(() => {
    process.env = originalEnv
  })

  it('returns defaults when no env vars are set', () => {
    const config = loadConfig()
    expect(config.webhookServiceUrl).toBe('https://webhook.yabetoo.com')
    expect(config.ssoUrl).toBe('https://sso.yabetoo.com')
    expect(config.oauthClientId).toMatch(/^oauthc_/)
    expect(config.accountId).toBeUndefined()
  })

  it('reads YABETOO_SSO_URL and YABETOO_CLI_OAUTH_CLIENT_ID from env', () => {
    process.env.YABETOO_SSO_URL = 'http://localhost:8000'
    process.env.YABETOO_CLI_OAUTH_CLIENT_ID = 'oauthc_custom'

    const config = loadConfig()
    expect(config.ssoUrl).toBe('http://localhost:8000')
    expect(config.oauthClientId).toBe('oauthc_custom')
  })

  it('reads custom URLs from env', () => {
    process.env.YABETOO_WEBHOOK_SERVICE_URL = 'http://localhost:4000'
    process.env.YABETOO_ACCOUNT_ID = 'acct_123'

    const config = loadConfig()
    expect(config.webhookServiceUrl).toBe('http://localhost:4000')
    expect(config.accountId).toBe('acct_123')
  })
})
