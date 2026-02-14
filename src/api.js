
import axios from "axios"

export function getProductData(id){
return axios.get("http://dummyjson.com/products/" +id)
}

export function getProductList(){
return axios.get("http://dummyjson.com/products");
}