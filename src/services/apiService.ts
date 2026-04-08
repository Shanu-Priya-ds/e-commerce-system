import type { Product } from "../models/Product.js";

// fetch('https://dummyjson.com/products/1')
// .then(res => res.json())
// .then(console.log);

async function fetchProduct(params:number): Promise<Product> {
    try{
      const response = await fetch(`https://dummyjson.com/products/1`);
        const data = await response.json();
         console.log(data.title);
         return data;
    }catch(error){
        console.error("Error Message: ", error);
        throw error;
    }
}