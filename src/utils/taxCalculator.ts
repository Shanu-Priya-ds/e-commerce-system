import type { Product } from "../models/Product.js";

export function calculateTax(product:Product):string{
     let taxPercentage =  4.75; //default tax percentage
     if(product.getCategory() == "groceries")
            taxPercentage = 3;
    let tax = product.getPrice() * (taxPercentage/100);
    return `$${tax.toFixed(2)}`;
}