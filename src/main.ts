import { Product } from "./models/Product.js";
import { fetchProduct } from "./services/apiService.js";

async function getProductDetails(){
    //fetchProduct returns the Prmomise of resolved Objects, adding await before this method, pause the execution and wait until this method returns promise
    //product variable holds, JSON object
    let product = await fetchProduct();
    //convert the JSON object and return a Product instance
    let productObj = new Product(product);
    productObj.displayDetails();
   // console.log(productObj instanceof Product);
}
             
getProductDetails();