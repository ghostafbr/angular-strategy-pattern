
import { Component, ChangeDetectionStrategy, signal, computed, effect } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IDiscountStrategy } from './models/discount-strategy.interface';
import { SeasonalDiscountStrategy } from './strategies/seasonal-discount.strategy';
import { VipDiscountStrategy } from './strategies/vip-discount.strategy';
import { CouponDiscountStrategy } from './strategies/coupon-discount.strategy';
import { VolumeDiscountStrategy } from './strategies/volume-discount.strategy';

type DiscountType = 'seasonal' | 'vip' | 'coupon' | 'volume' | 'none';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
})
export class AppComponent {
  // Input signals
  price = signal(150);
  quantity = signal(3);
  selectedStrategy = signal<DiscountType>('seasonal');
  couponCode = signal('');

  // Context for strategy pattern
  private discountStrategy = signal<IDiscountStrategy | null>(null);

  // Computed signals for display
  subtotal = computed(() => this.price() * this.quantity());
  discountAmount = computed(() => {
    const strategy = this.discountStrategy();
    if (strategy) {
      return strategy.calculateDiscount(this.subtotal());
    }
    return 0;
  });
  finalPrice = computed(() => this.subtotal() - this.discountAmount());
  
  strategyDescription = computed(() => {
    switch(this.selectedStrategy()) {
      case 'seasonal': return 'Aplica un 15% de descuento por temporada.';
      case 'vip': return 'Clientes VIP obtienen un 25% de descuento exclusivo.';
      case 'coupon': return "Ingresa el código 'SALE20' para un 20% de descuento.";
      case 'volume': return 'Compras de 5 o más artículos reciben un 10% de descuento.';
      case 'none': return 'No se aplica ningún descuento.';
      default: return '';
    }
  });

  constructor() {
    // This effect will run whenever the inputs change, updating the strategy
    effect(() => {
      this.updateDiscountStrategy();
    });
  }

  updateDiscountStrategy(): void {
    const strategyType = this.selectedStrategy();
    switch (strategyType) {
      case 'seasonal':
        this.discountStrategy.set(new SeasonalDiscountStrategy());
        break;
      case 'vip':
        this.discountStrategy.set(new VipDiscountStrategy());
        break;
      case 'coupon':
        this.discountStrategy.set(new CouponDiscountStrategy(this.couponCode()));
        break;
      case 'volume':
        this.discountStrategy.set(new VolumeDiscountStrategy(this.quantity()));
        break;
      default:
        this.discountStrategy.set(null);
        break;
    }
  }

  // Method to handle radio button changes
  selectStrategy(strategy: string): void {
    this.selectedStrategy.set(strategy as DiscountType);
  }
}
