export interface Currency {
    code: string;
    amount: number;
    rate: number;
  }
  
  export interface ExchangeRates {
    date: string;
    currencies: Currency[];
  }