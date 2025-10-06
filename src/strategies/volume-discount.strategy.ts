
import { IDiscountStrategy } from '../models/discount-strategy.interface';

export class VolumeDiscountStrategy implements IDiscountStrategy {
  private readonly requiredQuantity = 5;
  private readonly discountPercentage = 0.10; // 10% discount for volume

  constructor(private quantity: number) {}

  calculateDiscount(price: number): number {
    if (this.quantity >= this.requiredQuantity) {
      return price * this.discountPercentage;
    }
    return 0; // No discount if quantity is not met
  }
}
