import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError, of } from 'rxjs';
import { ExchangeRateResponse, CurrencyConversion, Currency } from '../models/currency.model';

@Injectable({
  providedIn: 'root'
})
export class CurrencyExchangeService {
  // API sans problème CORS
  private apiUrl = 'https://api.exchangerate.host/latest';

  popularCurrencies: Currency[] = [
    { code: 'USD', name: 'US Dollar' },
    { code: 'EUR', name: 'Euro' },
    { code: 'GBP', name: 'British Pound' },
    { code: 'JPY', name: 'Japanese Yen' },
    { code: 'AUD', name: 'Australian Dollar' },
    { code: 'CAD', name: 'Canadian Dollar' },
    { code: 'CHF', name: 'Swiss Franc' },
    { code: 'CNY', name: 'Chinese Yuan' },
    { code: 'INR', name: 'Indian Rupee' },
    { code: 'MXN', name: 'Mexican Peso' },
    { code: 'BRL', name: 'Brazilian Real' },
    { code: 'ZAR', name: 'South African Rand' },
    { code: 'TND', name: 'Tunisian Dinar' },
    { code: 'EGP', name: 'Egyptian Pound' },
    { code: 'SAR', name: 'Saudi Riyal' },
    { code: 'AED', name: 'UAE Dirham' },
    { code: 'KWD', name: 'Kuwaiti Dinar' },
    { code: 'QAR', name: 'Qatari Riyal' },
    { code: 'JOD', name: 'Jordanian Dinar' },
    { code: 'LBP', name: 'Lebanese Pound' },
    { code: 'ILS', name: 'Israeli Shekel' },
    { code: 'PKR', name: 'Pakistani Rupee' },
    { code: 'BDT', name: 'Bangladeshi Taka' },
    { code: 'THB', name: 'Thai Baht' },
    { code: 'SGD', name: 'Singapore Dollar' },
    { code: 'HKD', name: 'Hong Kong Dollar' },
    { code: 'NZD', name: 'New Zealand Dollar' },
    { code: 'SEK', name: 'Swedish Krona' },
    { code: 'NOK', name: 'Norwegian Krone' },
    { code: 'DKK', name: 'Danish Krone' },
    { code: 'CZK', name: 'Czech Koruna' },
    { code: 'PLN', name: 'Polish Zloty' },
    { code: 'HUF', name: 'Hungarian Forint' },
    { code: 'RON', name: 'Romanian Leu' },
    { code: 'BGN', name: 'Bulgarian Lev' },
    { code: 'HRK', name: 'Croatian Kuna' },
    { code: 'RUB', name: 'Russian Ruble' },
    { code: 'TRY', name: 'Turkish Lira' },
    { code: 'UAH', name: 'Ukrainian Hryvnia' },
    { code: 'GHS', name: 'Ghanaian Cedi' },
    { code: 'NGN', name: 'Nigerian Naira' },
    { code: 'KES', name: 'Kenyan Shilling' },
    { code: 'UGX', name: 'Ugandan Shilling' },
    { code: 'ETB', name: 'Ethiopian Birr' },
    { code: 'MAD', name: 'Moroccan Dirham' },
    { code: 'DZD', name: 'Algerian Dinar' },
    { code: 'LYD', name: 'Libyan Dinar' },
    { code: 'VND', name: 'Vietnamese Dong' },
    { code: 'IDR', name: 'Indonesian Rupiah' },
    { code: 'MYR', name: 'Malaysian Ringgit' },
    { code: 'PHP', name: 'Philippine Peso' },
    { code: 'KRW', name: 'South Korean Won' },
    { code: 'TWD', name: 'Taiwan Dollar' },
    { code: 'CLP', name: 'Chilean Peso' },
    { code: 'COP', name: 'Colombian Peso' },
    { code: 'PEN', name: 'Peruvian Sol' },
    { code: 'ARS', name: 'Argentine Peso' },
    { code: 'UYU', name: 'Uruguayan Peso' },
    { code: 'VEF', name: 'Venezuelan Bolivar' }
  ];

  // Mock data pour fallback
  private mockRates: { [key: string]: { [key: string]: number } } = {
    'USD': {
      'EUR': 0.92, 'GBP': 0.79, 'JPY': 149.50, 'AUD': 1.53, 'CAD': 1.36, 'CHF': 0.88, 'CNY': 7.24, 'INR': 83.12,
      'MXN': 17.05, 'BRL': 4.97, 'ZAR': 18.50, 'TND': 3.10, 'EGP': 49.50, 'SAR': 3.75, 'AED': 3.67, 'KWD': 0.31,
      'QAR': 3.64, 'JOD': 0.71, 'LBP': 89500, 'ILS': 3.65, 'PKR': 278.50, 'BDT': 119.50, 'THB': 35.80, 'SGD': 1.35,
      'HKD': 7.85, 'NZD': 1.72, 'SEK': 10.70, 'NOK': 10.80, 'DKK': 6.85, 'CZK': 24.50, 'PLN': 4.05, 'HUF': 380,
      'RON': 4.60, 'BGN': 1.80, 'HRK': 6.85, 'RUB': 95.50, 'TRY': 34.50, 'UAH': 41.20, 'GHS': 15.20, 'NGN': 1550,
      'KES': 129.50, 'UGX': 3850, 'ETB': 127.50, 'MAD': 10.10, 'DZD': 134.50, 'LYD': 4.85, 'VND': 25300, 'IDR': 16200,
      'MYR': 4.42, 'PHP': 58.50, 'KRW': 1295, 'TWD': 32.40, 'CLP': 950, 'COP': 4150, 'PEN': 3.65, 'ARS': 950, 'UYU': 41.50, 'VEF': 2500
    },
    'EUR': {
      'USD': 1.09, 'GBP': 0.86, 'JPY': 162.50, 'AUD': 1.66, 'CAD': 1.48, 'CHF': 0.96, 'CNY': 7.87, 'INR': 90.30,
      'MXN': 18.54, 'BRL': 5.41, 'ZAR': 20.11, 'TND': 3.37, 'EGP': 53.85, 'SAR': 4.08, 'AED': 3.99, 'KWD': 0.34,
      'QAR': 3.96, 'JOD': 0.77, 'LBP': 97350, 'ILS': 3.97, 'PKR': 302.50, 'BDT': 129.90, 'THB': 38.90, 'SGD': 1.47,
      'HKD': 8.53, 'NZD': 1.87, 'SEK': 11.63, 'NOK': 11.74, 'DKK': 7.45, 'CZK': 26.64, 'PLN': 4.40, 'HUF': 412.50,
      'RON': 5.00, 'BGN': 1.96, 'HRK': 7.45, 'RUB': 103.75, 'TRY': 37.50, 'UAH': 44.79, 'GHS': 16.53, 'NGN': 1685,
      'KES': 140.89, 'UGX': 4185, 'ETB': 138.59, 'MAD': 10.98, 'DZD': 146.30, 'LYD': 5.27, 'VND': 27500, 'IDR': 17614,
      'MYR': 4.81, 'PHP': 63.63, 'KRW': 1409, 'TWD': 35.24, 'CLP': 1033, 'COP': 4511, 'PEN': 3.97, 'ARS': 1033, 'UYU': 45.13, 'VEF': 2717
    },
    'TND': {
      'USD': 0.32, 'EUR': 0.30, 'GBP': 0.25, 'JPY': 48.07, 'AUD': 0.49, 'CAD': 0.44, 'CHF': 0.28, 'CNY': 2.34, 'INR': 26.82,
      'MXN': 5.50, 'BRL': 1.60, 'ZAR': 5.97, 'EGP': 15.94, 'SAR': 1.21, 'AED': 1.18, 'KWD': 0.10, 'QAR': 1.17, 'JOD': 0.23,
      'ILS': 1.18, 'PKR': 86.50, 'BDT': 38.37, 'THB': 11.54, 'SGD': 0.43, 'HKD': 2.53, 'NZD': 0.55, 'SEK': 3.45, 'NOK': 3.48,
      'DKK': 2.21, 'CZK': 7.90, 'PLN': 1.31, 'HUF': 122.50, 'RON': 1.48, 'BGN': 0.58, 'HRK': 2.21, 'RUB': 30.81, 'TRY': 11.13,
      'UAH': 13.32, 'GHS': 4.90, 'NGN': 500, 'KES': 41.80, 'UGX': 1243, 'ETB': 41.10, 'MAD': 3.26, 'DZD': 43.50, 'LYD': 1.57,
      'VND': 8170, 'IDR': 5238, 'MYR': 1.43, 'PHP': 18.86, 'KRW': 417, 'TWD': 10.45, 'CLP': 307, 'COP': 1340, 'PEN': 1.18, 'ARS': 307, 'UYU': 13.40, 'VEF': 807
    }
  };

  constructor(private http: HttpClient) {}

  getExchangeRates(baseCurrency: string = 'USD'): Observable<ExchangeRateResponse> {
    const url = `${this.apiUrl}?base=${baseCurrency}`;

    return this.http.get<any>(url).pipe(
      map(response => {
        // If API returns a structured error (e.g. missing access key), throw to trigger fallback
        if (response && response.success === false) {
          throw new Error(response.error?.info || 'Primary API returned error');
        }

        const rates: { [key: string]: number } = {};
        if (response && response.rates) {
          Object.keys(response.rates).forEach(code => {
            rates[code] = typeof response.rates[code] === 'number'
              ? response.rates[code]
              : parseFloat(response.rates[code]);
          });
        }

        return {
          base: response?.base || baseCurrency,
          date: response?.date || new Date().toISOString().split('T')[0],
          rates: rates,
          success: true
        } as ExchangeRateResponse;
      }),
      catchError(primaryErr => {
        console.warn('Primary API failed or returned error:', primaryErr?.message || primaryErr);
        // Try alternate free API (Frankfurter)
        const altUrl = `https://api.frankfurter.app/latest?from=${baseCurrency}`;
        return this.http.get<any>(altUrl).pipe(
          map(fr => {
            const r = fr?.rates || {};
            return {
              base: fr?.base || baseCurrency,
              date: fr?.date || new Date().toISOString().split('T')[0],
              rates: r,
              success: true
            } as ExchangeRateResponse;
          }),
          catchError(altErr => {
            console.error('Alternate API failed, using mock data:', altErr);
            const rates = this.mockRates[baseCurrency] || this.mockRates['USD'];
            return of({
              base: baseCurrency,
              date: new Date().toISOString().split('T')[0],
              rates: rates,
              success: true
            } as ExchangeRateResponse);
          })
        );
      })
    );
  }

  convertCurrency(
    amount: number,
    fromCurrency: string,
    toCurrency: string
  ): Observable<CurrencyConversion> {
    return this.getExchangeRates(fromCurrency).pipe(
      map(response => {
        const rate = response.rates[toCurrency] || 1;
        const convertedAmount = parseFloat((amount * rate).toFixed(2));

        return {
          fromCurrency,
          toCurrency,
          amount,
          convertedAmount,
          rate
        };
      }),
      catchError(error => {
        console.error('Conversion Error:', error);
        return of({
          fromCurrency,
          toCurrency,
          amount,
          convertedAmount: 0,
          rate: 0
        });
      })
    );
  }

  getCurrencies(): Currency[] {
    return this.popularCurrencies;
  }
}
