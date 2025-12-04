import { describe, it, expect, vi, beforeEach } from 'vitest'
import { fetchExchangeRates } from '../../services/cnbApi'

global.fetch = vi.fn()

describe('fetchExchangeRates', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should parse CNB exchange rates data correctly', async () => {
    const mockData = `25.12.2024 #249
Country|Currency|Amount|Code|Rate
Australia|dollar|1|AUD|15.123
USA|dollar|1|USD|22.345`;

    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      text: async () => mockData,
    })

    const result = await fetchExchangeRates()

    expect(result.date).toBe('25.12.2024')
    expect(result.currencies).toHaveLength(2)
    expect(result.currencies[0]).toEqual({
      code: 'AUD',
      amount: 1,
      rate: 15.123,
    })
  })

  it('should throw error when fetch fails', async () => {
    (global.fetch as any).mockResolvedValueOnce({
      ok: false,
    })

    await expect(fetchExchangeRates()).rejects.toThrow('Failed to fetch exchange rates')
  })
})