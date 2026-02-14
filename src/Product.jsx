import React from "react";
import { Link } from "react-router-dom";
import ProductDetail from "./ProductDetail";


function Product({title,price,thumbnail,category,id}){
    return(
        <div className="bg-gray-300 grid">
            <img className="w-52 h-32 object-cover " src={thumbnail}/>
            <div className="text-xs text-gray-400">{category}</div>
            <div className="text-red-400">{title}</div>
            <div className="text-indigo-600">${price}</div>
            <Link to={"/products/" +id}>Veiw Details</Link>
        </div>
        
    )
}

export default Product;