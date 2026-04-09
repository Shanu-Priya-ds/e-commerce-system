import { calculateDiscount } from "../utils/discountCalculator.js";
import { calculateTax } from "../utils/taxCalculator.js";

export class Product {
    private id: number;
    private title: string;
    private description: string;
    private category: string;
    private price: number;
    private discountPercentage: number;
    private rating: number;
    private sku: string;
    
    private reviews: reviews[];


    constructor(data: Product) {
        this.title = data.title;
        this.id = data.id;
        this.sku = data.sku;
        this.rating = data.rating;
        this.reviews = data.reviews;
        this.discountPercentage = data.discountPercentage;
        this.price = data.price;
        this.description = data.description;
        this.category = data.category;
    }
    
    public displayDetails() {
        const priceWithDiscount = this.getPriceWithDiscount();
        const taxString = calculateTax(this)
        const tax= Number(taxString.replace("$",""));
        const finalPrice = priceWithDiscount + tax;

        console.log("==============Product Details=============");
        console.log(` Name: ${this.title}\n Decription: ${this.description}\n Category: ${this.category}\n Price: $${this.price}\n rating : ${this.rating}\n sku: ${this.sku}\n Discount: ${this.discountPercentage}% \t${calculateDiscount(this.price, this.discountPercentage)}\n Net Price: ${this.getPriceWithDiscount()}\n Tax: ${calculateTax(this)} Final Price: ${finalPrice}`);
    
                    //Output looks like below,
            //==============Product Details=============
            //  Name: Essence Mascara Lash Princess
            //  Decription: The Essence Mascara Lash Princess is a popular mascara known for its volumizing and lengthening effects. Achieve dramatic lashes with this long-lasting and cruelty-free formula.
            //  Category: beauty
            //  Price: $9.99
            //  rating : 2.56
            //  sku: BEA-ESS-ESS-001
            //  Discount: 10.48%       $1.05
            //  Net Price: 8.94
            //  Tax: $0.47 Final Price: 9.41
    }

    getPriceWithDiscount() {
       let discountString:string = calculateDiscount(this.price, this.discountPercentage);
       return this.price - Number(discountString.replace("$",""));
    }

    getPrice():number{
        return this.price;
    }

    getCategory():string{
        return this.category;
    }
}

type reviews = {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

