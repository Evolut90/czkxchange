import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { CurrencyList } from '../currencyList'
import type { Currency } from '../../types/currency'

const mockCurrencies: Currency[] = [
  { code: 'USD', amount: 1, rate: 22.345 },
]

describe('CurrencyList', () => {
  it('should render currencies', () => {
    render(<CurrencyList currencies={mockCurrencies} date="25.12.2024" />)
    
    expect(screen.getByText('Exchange Rates')).toBeInTheDocument()
    expect(screen.getByText('USD')).toBeInTheDocument()
  })
})