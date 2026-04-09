export function calculateDiscount(price: number, discountPercentage: number): string {
    let discountedAmount = 0;
    if (discountPercentage && discountPercentage > 0)
        discountedAmount = price * (discountPercentage / 100); //calculate discounted value when the param discountPErcentage is present
    return `$${discountedAmount.toFixed(2)}`;
}