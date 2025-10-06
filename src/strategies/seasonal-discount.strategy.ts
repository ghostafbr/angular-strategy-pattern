
import { IDiscountStrategy } from '../models/discount-strategy.interface';

export class SeasonalDiscountStrategy implements IDiscountStrategy {
  private readonly discountPercentage = 0.15; // 15% discount for the season

  calculateDiscount(price: number): number {
    return price * this.discountPercentage;
  }
}
