import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CurrencyExchangeService } from '../../services/currency-exchange.service';
import { Currency, CurrencyConversion, ExchangeRateResponse } from '../../models/currency.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  conversionForm: FormGroup;
  currencies: Currency[] = [];
  conversionResult: CurrencyConversion | null = null;
  exchangeRates: ExchangeRateResponse | null = null;
  loading = false;

  constructor(
    private fb: FormBuilder,
    private currencyService: CurrencyExchangeService
  ) {
    this.conversionForm = this.fb.group({
      amount: [100, [Validators.required, Validators.min(0.01)]],
      fromCurrency: ['USD', Validators.required],
      toCurrency: ['EUR', Validators.required]
    });
  }

  ngOnInit(): void {
    this.currencies = this.currencyService.getCurrencies();
    this.loadExchangeRates();
  }

  loadExchangeRates(): void {
    const baseCurrency = this.conversionForm.get('fromCurrency')?.value || 'USD';
    this.loading = true;

    this.currencyService.getExchangeRates(baseCurrency).subscribe({
      next: (rates) => {
        this.exchangeRates = rates;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading exchange rates:', error);
        this.loading = false;
      }
    });
  }

  convertCurrency(): void {
    if (this.conversionForm.valid) {
      this.loading = true;
      const { amount, fromCurrency, toCurrency } = this.conversionForm.value;

      this.currencyService.convertCurrency(amount, fromCurrency, toCurrency).subscribe({
        next: (result) => {
          this.conversionResult = result;
          this.loading = false;
        },
        error: (error) => {
          console.error('Error converting currency:', error);
          this.loading = false;
        }
      });
    }
  }

  swapCurrencies(): void {
    const fromCurrency = this.conversionForm.get('fromCurrency')?.value;
    const toCurrency = this.conversionForm.get('toCurrency')?.value;

    this.conversionForm.patchValue({
      fromCurrency: toCurrency,
      toCurrency: fromCurrency
    });

    this.loadExchangeRates();
  }

  onBaseCurrencyChange(): void {
    this.loadExchangeRates();
  }

  getTopRates(): { currency: string; rate: number }[] {
    if (!this.exchangeRates) return [];

    return Object.entries(this.exchangeRates.rates)
      .filter(([code]) => this.currencies.some(c => c.code === code))
      .map(([currency, rate]) => ({ currency, rate }))
      .slice(0, 8);
  }
}
