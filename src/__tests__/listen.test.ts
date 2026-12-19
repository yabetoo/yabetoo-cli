import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'

const ensureFreshCredentials = vi.fn()
vi.mock('../oauth.js', () => ({ ensureFreshCredentials }))

const { listen } = await import('../commands/listen.js')

describe('listen', () => {
  const fetchMock = vi.fn()

  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
    vi.spyOn(console, 'error').mockImplementation(() => {})
    vi.spyOn(process, 'exit').mockImplementation(((code: number) => {
      throw new Error(`exit ${code}`)
    }) as never)
    delete process.env.YABETOO_ACCOUNT_ID
  })

  afterEach(() => {
    vi.restoreAllMocks()
    fetchMock.mockReset()
    ensureFreshCredentials.mockReset()
  })

  it('refuses --api-key without calling the webhook service', async () => {
    await expect(listen({ forwardTo: 'http://localhost:3000', apiKey: 'sk_test_x' })).rejects.toThrow(
      'exit 1'
    )
    expect(ensureFreshCredentials).not.toHaveBeenCalled()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('exits non-zero when not logged in', async () => {
    ensureFreshCredentials.mockResolvedValueOnce(null)
    await expect(listen({ forwardTo: 'http://localhost:3000' })).rejects.toThrow('exit 1')
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('exits non-zero when no account is selected', async () => {
    ensureFreshCredentials.mockResolvedValueOnce({ accessToken: 'eyJ.sso.jwt' })
    await expect(listen({ forwardTo: 'http://localhost:3000' })).rejects.toThrow('exit 1')
    expect(fetchMock).not.toHaveBeenCalled()
  })
})
