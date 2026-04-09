import type { Product } from "../models/Product.js";
import { DataError, HttpError, NetwokError } from "../utils/errorHandler.js";

// fetch('https://dummyjson.com/products/1')
// .then(res => res.json())
// .then(console.log);

/**
 * async function always return Promise which resolves to th eProduct object
 * or return a prmise with reject("errormesage")
 * @returns 
 */
export async function fetchProduct(): Promise<Product> {
    try{
        const response = await fetch(`https://dummyjson.com/products/1`);
        if(!response.ok){
            console.log(response);
            throw new HttpError(response.statusText,response.status);//tested this with invalid uri
        }
        const data = await response.json();
        if(data.title==""){
            throw new DataError("Revieved response from API, required field title is empty.")
        }
        return data;
    }catch(error:any){
        if(error instanceof Error && error.cause && typeof(error.cause)==="object"){ 
            const cause = error.cause as any;
            console.log(cause.code)
            if (cause.code === "ENOTFOUND") {// tested this block, by disabling internet.
                throw new NetwokError("DNS lookup failed");
            }else{ // not a network error , throw the error as it is.
                throw error;
            }
        }
        console.error("Error Message: ", error);
        throw error;
    }
}