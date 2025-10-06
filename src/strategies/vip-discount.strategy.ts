
import { IDiscountStrategy } from '../models/discount-strategy.interface';

export class VipDiscountStrategy implements IDiscountStrategy {
  private readonly discountPercentage = 0.25; // 25% discount for VIP customers

  calculateDiscount(price: number): number {
    return price * this.discountPercentage;
  }
}
