
export interface IDiscountStrategy {
  /**
   * Calculates the discount amount for a given price.
   * @param price The original price.
   * @returns The discount amount.
   */
  calculateDiscount(price: number): number;
}
