// Function to calculate the total price of a product
export function calculateTotalPrice(price: number, quantity: number): number {
  if (price < 0 || quantity < 0 || !Number.isFinite(price) || !Number.isFinite(quantity)) {
    throw new Error("Invalid input: price and quantity must be non-negative finite numbers");
  }
  let discount = 0;
  if (quantity >= 20) {
    discount = 0.2; // 20% discount for 20 or more items
  } else if (quantity >= 10) {
    discount = 0.1; // 10% discount for 10 or more items
  }
  return price * quantity * (1 - discount);
}

// Example usage
const productPrice = 10.99;
const productQuantity = 5;
const totalPrice = calculateTotalPrice(productPrice, productQuantity);

console.log(`Total price for ${productQuantity} items at $${productPrice} each is $${totalPrice}`);

//The calculateTotalPrice function calculates the total price of a product by multiplying the unit price by the quantity, then applying a discount based on quantity thresholds:

//10% discount for 10 or more items
//20% discount for 20 or more items
//No discount otherwise
//It returns the discounted total as a number.

//Suggestions for QA Testing
//Unit Tests: Use a framework like Jest to test various scenarios. Cover:
//Normal cases: e.g., quantity=5 (no discount), 10 (10% discount), 20 (20% discount), 25 (20% discount)
//Edge cases: quantity=0 (total=0), negative quantity (should handle gracefully, perhaps throw error or return 0), very large numbers (e.g., 1e6)
//Boundary values: quantity=9 (no discount), 10 (10%), 19 (10%), 20 (20%)
//Invalid inputs: non-numeric price/quantity (TypeScript prevents this at compile-time, but test runtime behavior if needed)
//Integration Tests: Test the full app output in the console for different inputs.
//Manual Testing: Change productQuantity in the example and run npm run start to verify outputs.
//Suggestions for Code Quality
//!!!Add Input Validation: Check for positive numbers to prevent invalid calculations (e.g., add if (price < 0 || quantity < 0) throw new Error("Invalid input");).
//Use Constants for Discounts: Define discount rates as constants for easier maintenance (e.g., const DISCOUNT_10 = 0.1;).
//JSDoc Comments: Add documentation for clarity:
//Error Handling: Consider returning a default value or throwing errors for edge cases.
//Refactor for Extensibility: Use an array of discount tiers for more levels (e.g., [{min: 20, rate: 0.2}, {min: 10, rate: 0.1}] and loop through them).
//Linting: Run ESLint or similar to enforce style (e.g., consistent spacing, no unused variables).