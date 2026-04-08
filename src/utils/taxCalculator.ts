function calculateTax(price:number, taxPercentage :number):string{
    let tax = price * (taxPercentage/100);
    return `$${tax.toFixed(2)}`;
}