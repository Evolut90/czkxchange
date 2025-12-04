import type { ExchangeRates, Currency } from '../types/currency';

export const fetchExchangeRates = async (): Promise<ExchangeRates> => {
  const response = await fetch(
    '/api/cnb/'
  );
  
  if (!response.ok) {
    throw new Error('Failed to fetch exchange rates');
  }
  
  const text = await response.text();
  const lines = text.split('\n').filter(line => line.trim());
  
  // First line contains date: "25.12.2024 #249"
  const dateLine = lines[0];
  const date = dateLine.split('#')[0].trim();
  
  // Skip header line (index 1) and parse currencies
  const currencies: Currency[] = [];
  for (let i = 2; i < lines.length; i++) {
    const parts = lines[i].split('|');
    if (parts.length >= 5) {
      currencies.push({
        code: parts[3],
        amount: parseInt(parts[2]),
        rate: parseFloat(parts[4]),
      });
    }
  }


    // Sort currencies by code (alphabetically)
    const sortedCurrencies: Currency[] = currencies 
    ? [...currencies].sort((a, b) => a.code.localeCompare(b.code))
    : [];
  
  return { date, currencies: sortedCurrencies };
};