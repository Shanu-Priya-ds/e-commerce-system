import { Product } from "./models/Product.js";
import { fetchProduct } from "./services/apiService.js";
import { handleError } from "./utils/errorHandler.js";

async function getProductDetails() {
    try {
        //fetchProduct returns the Prmomise of resolved Objects, adding await before this method, pause the execution of rest of the line
        //and wait until this method returns promise
        //product variable holds, JSON object
        let product = await fetchProduct();
        //convert the JSON object and return a Product instance
        let productObj = new Product(product);

        productObj.displayDetails();
    } catch (err) {
        handleError(err);
    } finally {
        console.log("Finally done fetching and reading ")
    }
}

getProductDetails();