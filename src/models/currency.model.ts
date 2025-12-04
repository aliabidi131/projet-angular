export interface ExchangeRateResponse {
  base: string;
  date: string;
  rates: { [key: string]: number };
  success: boolean;
}

export interface CurrencyConversion {
  fromCurrency: string;
  toCurrency: string;
  amount: number;
  convertedAmount: number;
  rate: number;
}

export interface Currency {
  code: string;
  name: string;
}
