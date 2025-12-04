import { useState, useMemo } from 'react';
import styled from 'styled-components';
import type { Currency } from '../types/currency';

interface ConverterFormProps {
  currencies: Currency[];
}

const Container = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(17, 69, 126, 0.15);
  padding: 24px;
  border-top: 4px solid #11457E;
`;

const Title = styled.h2`
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 16px;
  color: #11457E;
`;

const FormGroup = styled.div`
  margin-bottom: 16px;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #11457E;
  margin-bottom: 8px;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  font-size: 16px;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #11457E;
    box-shadow: 0 0 0 3px rgba(17, 69, 126, 0.1);
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #d1d5db;
  border-radius: 6px;
  font-size: 16px;
  background-color: white;
  cursor: pointer;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: #11457E;
    box-shadow: 0 0 0 3px rgba(17, 69, 126, 0.1);
  }
`;

const ResultContainer = styled.div`
  margin-top: 24px;
  padding: 20px;
  background: linear-gradient(135deg, #e8f0f8 0%, #f0f6fc 100%);
  border-radius: 6px;
  border-left: 4px solid #D7141A;
`;

const ResultLabel = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
`;

const ResultValue = styled.p`
  font-size: 28px;
  font-weight: bold;
  color: #11457E;
`;

export const ConverterForm = ({ currencies }: ConverterFormProps) => {
  const [czkAmount, setCzkAmount] = useState<string>('');
  const [selectedCurrency, setSelectedCurrency] = useState<string>('');

  const convertedAmount = useMemo(() => {
    if (!czkAmount || !selectedCurrency) return null;
    
    const currency = currencies.find((c) => c.code === selectedCurrency);
    if (!currency) return null;
    
    const czkValue = parseFloat(czkAmount);
    if (isNaN(czkValue) || czkValue <= 0) return null;
    
    // Convert CZK to selected currency
    // Rate is for currency.amount units, so: (czkAmount * currency.amount) / rate
    const result = (czkValue * currency.amount) / currency.rate;
    return result;
  }, [czkAmount, selectedCurrency, currencies]);

  return (
    <Container>
      <Title>Currency Converter</Title>
      <FormGroup>
        <Label htmlFor="czk-amount">Amount in CZK</Label>
        <Input
          id="czk-amount"
          type="number"
          value={czkAmount}
          onChange={(e) => setCzkAmount(e.target.value)}
          placeholder="Enter amount"
        />
      </FormGroup>
      <FormGroup>
        <Label htmlFor="currency-select">Select Currency</Label>
        <Select
          id="currency-select"
          value={selectedCurrency}
          onChange={(e) => setSelectedCurrency(e.target.value)}
        >
          <option value="">Choose a currency</option>
          {currencies.map((currency) => (
            <option key={currency.code} value={currency.code}>
              {currency.code}
            </option>
          ))}
        </Select>
      </FormGroup>
      {convertedAmount !== null && (
        <ResultContainer>
          <ResultLabel>Result:</ResultLabel>
          <ResultValue>
            {convertedAmount.toFixed(2)} {selectedCurrency}
          </ResultValue>
        </ResultContainer>
      )}
    </Container>
  );
};