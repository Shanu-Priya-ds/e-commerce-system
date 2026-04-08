import { calculateDiscount } from "../utils/discountCalculator.js";

export class Product {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    discountPercentage: number;
    rating: number;
    //stock: number;
   // tags: string[];
   // brand: string;
    sku: string;
    // weight: number;
    // dimensions: dimension[];
    // warrantyInformation: string;
    // shippingInformation: string;
    // availabilityStatus: string;
    reviews: reviews[];
    taxPercentage:number = 4.75;
    // returnPolicy: string;
    // minimumOrderQuantity: number;
    // meta: meta;
    // thumbnail: string;
    // images: string[];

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
        if(this.category && this.category == "groceries")
            this.taxPercentage = 3;
    }
    
    displayDetails() {
        console.log(`==============Product Details=============\n
                        Name: ${this.title}\n
                        Decription: ${this.description}\n
                        Price: ${this.price}\n
                        rating : ${this.rating}\n
                        sku: ${this.sku}
                    `);
    }

    getPriceWithDiscount() {
       
    }

}



// type dimension = {
//     width: number;
//     height: number;
//     dept: number;
// }

type reviews = {
    rating: number;
    comment: string;
    date: string;
    reviewerName: string;
    reviewerEmail: string;
}

// type meta = {
//     createdAt: string;
//     updatedAt: string;
//     barcode: string;
//     qrCode: string;
// }