export function calculateDiscount(price:number, discountPercentage:number):string{
    let discountedAmount = onabort;
    if(discountPercentage && discountPercentage>0)
        price *(discountPercentage/100); //calculate discounted value when the param discountPErcentage is present
    return `$${discountedAmount}`;
}

// function calculateDiscount(price:number, discountPercentage:number):number{
//     return price *(discountPercentage/100);
// }