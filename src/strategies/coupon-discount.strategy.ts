
import { IDiscountStrategy } from '../models/discount-strategy.interface';

export class CouponDiscountStrategy implements IDiscountStrategy {
  private readonly validCouponCode = 'SALE20';
  private readonly discountPercentage = 0.20; // 20% discount

  constructor(private couponCode: string) {}

  calculateDiscount(price: number): number {
    if (this.couponCode.toUpperCase() === this.validCouponCode) {
      return price * this.discountPercentage;
    }
    return 0; // No discount if coupon is invalid
  }
}
