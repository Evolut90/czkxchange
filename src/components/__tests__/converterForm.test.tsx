import { describe, it, expect } from 'vitest'
import '@testing-library/jest-dom/vitest' 
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConverterForm } from '../convertForm'
import type { Currency } from '../../types/currency'

const mockCurrencies: Currency[] = [
  { code: 'USD', amount: 1, rate: 22.345 },
]

// ... same imports and setup ...

describe('ConverterForm', () => {
    it('should calculate conversion correctly', async () => {
      const user = userEvent.setup()
      render(<ConverterForm currencies={mockCurrencies} />)
      
      const input = screen.getByLabelText('Amount in CZK')
      const select = screen.getByLabelText('Select Currency')
      
      await user.type(input, '100')
      await user.selectOptions(select, 'USD')
      
      // Wait for result container to appear
      await waitFor(() => {
        expect(screen.getByText('Result:')).toBeInTheDocument()
      })
      
      // Then check the converted value
      expect(screen.getByText('4.48 USD')).toBeInTheDocument()
    })
  })